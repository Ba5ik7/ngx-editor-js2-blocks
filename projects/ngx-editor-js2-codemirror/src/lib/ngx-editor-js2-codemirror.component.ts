import { CdkDrag } from '@angular/cdk/drag-drop';
import { Component, input, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BlockComponent, BlockOptionAction, ToolbarFabDirective } from '@tmdjr/ngx-editor-js2';
import { CodemirrorEditorComponent, CodeMirrorLanguage } from './codemirror-editor.component';
import { MatIcon } from '@angular/material/icon';
import { languageNames } from './codemirror-language';
@Component({
  selector: 'ngx-editor-js2-codemirror',
  host: { class: 'cdk-drag-animating no-toolbar-inline' },
  hostDirectives: [CdkDrag],
  imports: [ToolbarFabDirective, CodemirrorEditorComponent, MatIcon],
  template: `
    <ng-container
      toolbarFab
      [actionCallback]="actionCallbackBind"
      [blockOptionActions]="blockOptionActions()"
      [formControlName]="formControlName()"
      [componentContextPositionIndex]="sortIndex()"
    />
    <section class="source">
      <header>
        {{ languages[savedAction()] }}
        <button type="button" aria-label="Edit code" (click)="code.focus()">
          <mat-icon>edit</mat-icon>
        </button>
      </header>
      <ngx-codemirror-editor
        #code
        [language]="savedAction()"
        [value]="formGroup().get(formControlName())?.value"
        (valueChange)="formGroup().get(formControlName())?.setValue($event)"
      />
    </section>
  `,
  styleUrls: ['../../../shared/block.css', '../../../shared/code.css'],
})
export class NgxEditorJs2CodemirrorComponent implements BlockComponent {
  sortIndex = input<number>(0);
  componentInstanceName = 'NgxEditorJs2CodemirrorComponent';
  autofocus = input<boolean>(true);
  formGroup = input.required<FormGroup>();
  formControlName = input.required<string>();
  blockOptionActions = input<BlockOptionAction[]>(
    Object.keys(languageNames).map((action) => ({ action }))
  );
  savedAction = signal<CodeMirrorLanguage>('typescript');
  actionCallbackBind = this.actionCallback.bind(this);
  actionCallback(action: string, updateFormValue = true) {
    const language = action.replace(/^text\//, '');
    this.savedAction.set(
      Object.hasOwn(languageNames, language) ? (language as CodeMirrorLanguage) : 'typescript'
    );
    if (updateFormValue) this.formGroup().updateValueAndValidity();
  }
  readonly languages = languageNames;
}
