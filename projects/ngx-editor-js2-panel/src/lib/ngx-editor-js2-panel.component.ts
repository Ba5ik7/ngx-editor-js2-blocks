import { CdkDrag } from '@angular/cdk/drag-drop';
import { NgClass } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import {
  AutofocusDirective,
  BlockComponent,
  BlockOptionAction,
  CleanPasteDataDirective,
  ControlAccessorDirective,
  ToolbarFabDirective,
} from '@tmdjr/ngx-editor-js2';

@Component({
  selector: 'ngx-editor-js2-panel',
  host: { class: 'cdk-drag-animating' },
  hostDirectives: [CdkDrag],
  imports: [
    ReactiveFormsModule,
    ControlAccessorDirective,
    AutofocusDirective,
    ToolbarFabDirective,
    CleanPasteDataDirective,
    MatIcon,
    NgClass,
  ],
  template: `
    <ng-container [formGroup]="formGroup()">
      <strong [class]="savedAction()"
        ><mat-icon>{{ panelIcons[savedAction()] }}</mat-icon
        >{{ savedAction() }}</strong
      >
      <p
        class="panel"
        [ngClass]="savedAction()"
        toolbarFab
        controlAccessor
        contentEditable
        cleanPasteData
        [defaultValue]="formGroup().get(formControlName())?.value"
        [actionCallback]="actionCallbackBind"
        [autofocus]="autofocus()"
        [blockOptionActions]="blockOptionActions()"
        [formControlName]="formControlName()"
        [componentContextPositionIndex]="sortIndex()"
      ></p>
    </ng-container>
  `,
  styleUrls: ['../../../shared/block.css', './panel.css'],
})
export class NgxEditorJs2PanelComponent implements BlockComponent {
  sortIndex = input<number>(0);
  componentInstanceName = 'NgxEditorJs2PanelComponent';
  autofocus = input<boolean>(true);
  formGroup = input.required<FormGroup>();
  formControlName = input.required<string>();
  blockOptionActions = input<BlockOptionAction[]>([
    { action: 'info', icon: 'info' },
    { action: 'note', icon: 'description' },
    { action: 'tip', icon: 'lightbulb' },
    { action: 'warning', icon: 'warning' },
  ]);

  savedAction = signal<string>('info');
  actionCallbackBind = this.actionCallback.bind(this);

  panelIcons: Record<string, string> = {
    info: 'info',
    note: 'description',
    tip: 'lightbulb',
    warning: 'warning',
  };

  actionCallback(action: string, updateFormValue = true) {
    this.savedAction.update(() => action);
    updateFormValue && this.formGroup().updateValueAndValidity();
  }
}
