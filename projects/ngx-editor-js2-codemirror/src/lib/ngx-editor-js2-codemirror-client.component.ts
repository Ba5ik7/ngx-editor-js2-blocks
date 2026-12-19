import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { defaultHighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { Compartment, EditorState } from '@codemirror/state';
import { EditorView, lineNumbers } from '@codemirror/view';
import { synthwave84 } from '@fsegurai/codemirror-theme-synthwave-84';
import { codeMirrorLanguageExtension } from './codemirror-language';

@Component({
  selector: 'ngx-editor-js2-codemirror-client',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!highlighted()) {
      <pre tabindex="0" aria-label="Code"><code>{{ value() }}</code></pre>
    }
    <div #codeHost></div>
  `,
  styles: `
    :host { display: block; }
    pre {
      overflow: auto;
      padding: 1rem;
      border: 1px solid var(--mat-sys-outline-variant, #d6dbe3);
      border-radius: 8px;
      background: var(--mat-sys-surface-container-low);
    }
  `,
})
export class NgxEditorJs2CodemirrorClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly highlighted = signal(false);
  private readonly codeHost = viewChild.required<ElementRef<HTMLDivElement>>('codeHost');
  private readonly language = new Compartment();
  private view?: EditorView;
  private currentLanguage?: string;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.view?.destroy());
    afterRenderEffect(() => {
      const value = this.value();
      const language = this.savedAction()?.replace(/^text\//, '');
      if (!this.view) {
        this.view = new EditorView({
          parent: this.codeHost().nativeElement,
          doc: value,
          extensions: [
            EditorState.readOnly.of(true),
            EditorView.editable.of(false),
            EditorView.contentAttributes.of({ tabindex: '0', 'aria-label': 'Code' }),
            lineNumbers(),
            syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
            synthwave84,
            this.language.of(codeMirrorLanguageExtension(language)),
          ],
        });
        this.highlighted.set(true);
      } else {
        const { state } = this.view;
        const nextDoc = state.toText(value);
        const docChanged = !state.doc.eq(nextDoc);
        if (docChanged || this.currentLanguage !== language) {
          this.view.dispatch({
            changes: docChanged ? { from: 0, to: state.doc.length, insert: nextDoc } : undefined,
            effects: this.currentLanguage === language
              ? undefined
              : this.language.reconfigure(codeMirrorLanguageExtension(language)),
          });
        }
      }
      this.currentLanguage = language;
    });
  }
}
