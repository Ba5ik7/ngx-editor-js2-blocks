import { CdkDrag } from '@angular/cdk/drag-drop';
import { Component, input, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BlockComponent, BlockOptionAction, ToolbarFabDirective } from '@tmdjr/ngx-editor-js2';
import { PopQuizConfigComponent } from './pop-quiz-config/pop-quiz-config.component';
@Component({
  selector: 'ngx-editor-js2-pop-quiz',
  host: { class: 'cdk-drag-animating no-toolbar-inline' },
  hostDirectives: [CdkDrag],
  imports: [ToolbarFabDirective, PopQuizConfigComponent],
  template: `
    <ng-container
      toolbarFab
      [actionCallback]="actionCallbackBind"
      [blockOptionActions]="blockOptionActions()"
      [formControlName]="formControlName()"
      [componentContextPositionIndex]="sortIndex()"
    />
    <pop-quiz-config
      [value]="formGroup().get(formControlName())?.value"
      (save)="formGroup().get(formControlName())?.setValue($event)"
    />
  `,
  styleUrl: '../../../shared/block.css',
})
export class NgxEditorJs2PopQuizComponent implements BlockComponent {
  sortIndex = input<number>(0);
  componentInstanceName = 'NgxEditorJs2PopQuizComponent';
  autofocus = input<boolean>(true);
  formGroup = input.required<FormGroup>();
  formControlName = input.required<string>();
  blockOptionActions = input<BlockOptionAction[]>([
    { action: 'medium', icon: 'density_small' },
    { action: 'display-small', icon: 'density_medium' },
    { action: 'display-large', icon: 'density_large' },
  ]);
  savedAction = signal<string>('display-large');
  actionCallbackBind = this.actionCallback.bind(this);
  actionCallback(action: string, updateFormValue = true) {
    this.savedAction.set(action);
    if (updateFormValue) this.formGroup().updateValueAndValidity();
  }
}
