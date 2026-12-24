import { CdkDrag } from '@angular/cdk/drag-drop';
import { Component, input, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BlockComponent, BlockOptionAction, ToolbarFabDirective } from '@tmdjr/ngx-editor-js2';
import { ImageConfigComponent, ImageValue } from './image-config/image-config.component';
import { NgxEditorJs2ImageClientComponent } from './ngx-editor-js2-image-client.component';
@Component({
  selector: 'ngx-editor-js2-image',
  host: { class: 'cdk-drag-animating no-toolbar-inline' },
  hostDirectives: [CdkDrag],
  imports: [ToolbarFabDirective, ImageConfigComponent, NgxEditorJs2ImageClientComponent],
  template: `
    <ng-container
      toolbarFab
      [actionCallback]="actionCallbackBind"
      [blockOptionActions]="blockOptionActions()"
      [formControlName]="formControlName()"
      [componentContextPositionIndex]="sortIndex()"
    />
    @if (editing()) {
      <image-config
        [value]="value()"
        [alignment]="savedAction()"
        (alignmentChange)="savedAction.set($event)"
        (cancel)="cancel()"
        (imageValue)="save($event)"
      />
    } @else {
      @if (value().url) {
        <ngx-editor-js2-image-client
          [value]="formGroup().get(formControlName())?.value"
          [savedAction]="savedAction()"
        />
      }
      <div class="actions">
        <button class="secondary" type="button" (click)="edit()">
          {{ value().url ? 'Edit image' : 'Add image' }}
        </button>
      </div>
    }
  `,
  styleUrl: '../../../shared/block.css',
})
export class NgxEditorJs2ImageComponent implements BlockComponent {
  sortIndex = input<number>(0);
  componentInstanceName = 'NgxEditorJs2ImageComponent';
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
    if (updateFormValue && !this.editing()) this.formGroup().updateValueAndValidity();
  }
  readonly value = signal<ImageValue>({ url: '', title: '' });
  readonly editing = signal(false);
  private originalAlignment = 'center';

  ngOnInit() {
    try {
      const data = JSON.parse(this.formGroup().get(this.formControlName())?.value || '{}');
      if (typeof data?.url === 'string')
        this.value.set({ url: data.url, title: typeof data.title === 'string' ? data.title : '' });
    } catch {
      /* Invalid images can be repaired in the form. */
    }
    if (!this.value().url) this.edit();
  }
  edit() {
    this.originalAlignment = this.savedAction();
    this.editing.set(true);
  }
  cancel() {
    this.savedAction.set(this.originalAlignment);
    this.editing.set(false);
  }
  save(value: ImageValue) {
    this.value.set(value);
    this.formGroup().get(this.formControlName())?.setValue(JSON.stringify(value));
    this.editing.set(false);
  }
}
