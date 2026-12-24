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
import { MatIcon } from '@angular/material/icon';
import {
  codeMirrorLanguageExtension,
  languageNames,
  type CodeMirrorLanguage,
} from './codemirror-language';

@Component({
  selector: 'ngx-editor-js2-codemirror-client',
  imports: [MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="source">
      <header>
        {{ languageName() }}
        <button type="button" aria-label="Copy code" (click)="copy()">
          <span aria-live="polite">{{ copyStatus() }}</span
          ><mat-icon>content_copy</mat-icon>
        </button>
      </header>
      @if (!highlighted()) {
        <pre tabindex="0" aria-label="Code"><code>{{ value() }}</code></pre>
      }
      <div #codeHost></div>
    </section>
  `,
  styleUrls: ['../../../shared/block.css', '../../../shared/code.css'],
})
export class NgxEditorJs2CodemirrorClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly highlighted = signal(false);
  private readonly codeHost = viewChild.required<ElementRef<HTMLDivElement>>('codeHost');
  private readonly language = new Compartment();
  private view?: EditorView;
  private currentLanguage?: string;

  readonly copyStatus = signal('');
  private reset?: ReturnType<typeof setTimeout>;
  languageName() {
    const key = this.savedAction()?.replace(/^text\//, '') as CodeMirrorLanguage;
    return languageNames[key] ?? 'TypeScript';
  }
  async copy() {
    try {
      await navigator.clipboard.writeText(this.value());
      this.copyStatus.set('Copied');
    } catch {
      this.copyStatus.set('Select and copy manually');
    }
    clearTimeout(this.reset);
    this.reset = setTimeout(() => this.copyStatus.set(''), 2500);
  }

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.reset));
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
            lineNumbers({ formatNumber: (n) => String(n).padStart(2, '0') }),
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
            effects:
              this.currentLanguage === language
                ? undefined
                : this.language.reconfigure(codeMirrorLanguageExtension(language)),
          });
        }
      }
      this.currentLanguage = language;
    });
  }
}
