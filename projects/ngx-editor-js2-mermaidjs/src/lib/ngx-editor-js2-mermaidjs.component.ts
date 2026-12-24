import { CdkDrag } from '@angular/cdk/drag-drop';
import { Component, input, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BlockComponent, BlockOptionAction, ToolbarFabDirective } from '@tmdjr/ngx-editor-js2';
import { MatIcon } from '@angular/material/icon';
import { CodemirrorEditorComponent } from './mermaidjs-config/codemirror-editor.component';
import { NgxEditorJs2MermaidjsClientComponent } from './ngx-editor-js2-mermaidjs-client.component';
@Component({
  selector: 'ngx-editor-js2-mermaidjs',
  host: { class: 'cdk-drag-animating no-toolbar-inline' },
  hostDirectives: [CdkDrag],
  imports: [
    ToolbarFabDirective,
    MatIcon,
    CodemirrorEditorComponent,
    NgxEditorJs2MermaidjsClientComponent,
  ],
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
        Mermaid<button type="button" aria-label="Edit diagram" (click)="code.focus()">
          <mat-icon>edit</mat-icon>
        </button>
      </header>
      <ngx-codemirror-editor-test
        #code
        language="text"
        [value]="draft()"
        (valueChange)="draft.set($event)"
      />
    </section>
    <div class="actions">
      <span class="eyebrow">Preview</span>
      <button type="button" class="primary" [disabled]="!draft().trim()" (click)="apply()">
        Apply
      </button>
    </div>
    <ngx-editor-js2-mermaidjs-client [value]="applied()" [savedAction]="savedAction()" />
  `,
  styleUrls: ['../../../shared/block.css', '../../../shared/code.css'],
  styles: '.actions{justify-content:space-between;margin:20px 0}',
})
export class NgxEditorJs2MermaidjsComponent implements BlockComponent {
  sortIndex = input<number>(0);
  componentInstanceName = 'NgxEditorJs2MermaidjsComponent';
  autofocus = input<boolean>(true);
  formGroup = input.required<FormGroup>();
  formControlName = input.required<string>();
  blockOptionActions = input<BlockOptionAction[]>([
    { action: 'flex-start', icon: 'format_align_left' },
    { action: 'center', icon: 'format_align_center' },
    { action: 'flex-end', icon: 'format_align_right' },
    { action: 'stretch', icon: 'format_align_justify' },
  ]);
  savedAction = signal<string>('center');
  actionCallbackBind = this.actionCallback.bind(this);
  actionCallback(action: string, updateFormValue = true) {
    this.savedAction.set(action);
    if (updateFormValue) this.formGroup().updateValueAndValidity();
  }
  readonly draft = signal('');
  readonly applied = signal('');
  ngOnInit() {
    const source = this.formGroup().get(this.formControlName())?.value;
    this.draft.set(source || 'flowchart LR\n  A[Component] --> B[Template] --> C[Browser]');
    this.applied.set(this.draft());
  }
  apply() {
    this.applied.set(this.draft());
    this.formGroup().get(this.formControlName())?.setValue(this.draft());
  }
}
