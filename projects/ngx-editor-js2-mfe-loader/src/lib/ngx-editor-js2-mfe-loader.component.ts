import { CdkDrag } from '@angular/cdk/drag-drop';
import { Component, input, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BlockComponent, BlockOptionAction, ToolbarFabDirective } from '@tmdjr/ngx-editor-js2';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { ViewChild, ViewContainerRef } from '@angular/core';
import { MfeLoaderConfigComponent } from './mfe-loader-config/mfe-loader-config.component';
import type { MfeClientRemote } from './ngx-editor-js2-mfe-loader-client.component';
@Component({
  selector: 'ngx-editor-js2-mfe-loader',
  host: { class: 'cdk-drag-animating no-toolbar-inline' },
  hostDirectives: [CdkDrag],
  imports: [ToolbarFabDirective, MfeLoaderConfigComponent],
  template: `
    <ng-container
      toolbarFab
      [actionCallback]="actionCallbackBind"
      [blockOptionActions]="blockOptionActions()"
      [formControlName]="formControlName()"
      [componentContextPositionIndex]="sortIndex()"
    />
    @if (editing()) {
      <mfe-loader-config
        [value]="value()"
        [busy]="busy()"
        [error]="error()"
        (cancel)="editing.set(false)"
        (save)="load($event, true)"
      />
    } @else {
      <div class="actions">
        <button type="button" class="secondary" (click)="edit()">
          {{ value().url ? 'Edit' : 'Configure' }} embed
        </button>
      </div>
    }
    <div [hidden]="editing()"><ng-container #mfeHost /></div>
  `,
  styleUrl: '../../../shared/block.css',
})
export class NgxEditorJs2MfeLoaderComponent implements BlockComponent {
  sortIndex = input<number>(0);
  componentInstanceName = 'NgxEditorJs2MfeLoaderComponent';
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
  @ViewChild('mfeHost', { read: ViewContainerRef, static: true }) private host!: ViewContainerRef;
  readonly value = signal<MfeClientRemote>({ url: '', remoteName: '', exposedModule: '' });
  readonly editing = signal(true);
  readonly busy = signal(false);
  readonly error = signal('');

  ngOnInit() {
    try {
      const data = JSON.parse(this.formGroup().get(this.formControlName())?.value || '{}');
      if (
        [data?.url, data?.remoteName, data?.exposedModule].every(
          (item) => typeof item === 'string' && item.trim()
        )
      ) {
        this.value.set(data);
        void this.load(data, false);
      }
    } catch {
      this.error.set('Check the saved remote settings.');
    }
  }
  edit() {
    this.error.set('');
    this.editing.set(true);
  }
  async load(remote: MfeClientRemote, save: boolean) {
    this.busy.set(true);
    this.error.set('');
    try {
      const exports = await loadRemoteModule({
        type: 'module',
        remoteEntry: remote.url,
        exposedModule: './' + remote.exposedModule.replace(/^\.\//, ''),
      });
      const component = exports[remote.remoteName];
      if (!component) throw new Error('Missing remote export');
      const oldCount = this.host.length;
      this.host.createComponent(component);
      if (oldCount) this.host.remove(0);
      this.value.set(remote);
      if (save) this.formGroup().get(this.formControlName())?.setValue(JSON.stringify(remote));
      this.editing.set(false);
    } catch {
      this.error.set(
        'Embedded component unavailable. Check the URL, remote name and exposed module.'
      );
    } finally {
      this.busy.set(false);
    }
  }
}
