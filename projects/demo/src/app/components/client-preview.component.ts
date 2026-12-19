import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, type Type } from '@angular/core';
import type { NgxEditorJsBlock } from '@tmdjr/ngx-editor-js2';
import { NgxEditorJs2BlockquotesClientComponent } from 'ngx-editor-js2-blockquotes';
import { NgxEditorJs2CodemirrorClientComponent } from 'ngx-editor-js2-codemirror';
import { NgxEditorJs2ImageClientComponent } from 'ngx-editor-js2-image';
import { NgxEditorJs2MermaidjsClientComponent } from 'ngx-editor-js2-mermaidjs';
import { NgxEditorJs2MfeLoaderClientComponent } from 'ngx-editor-js2-mfe-loader';
import { NgxEditorJs2PanelClientComponent } from 'ngx-editor-js2-panel';
import { NgxEditorJs2PopQuizClientComponent } from 'ngx-editor-js2-pop-quiz';

const renderers = new Map<string, Type<unknown>>([
  ['NgxEditorJs2BlockquotesComponent', NgxEditorJs2BlockquotesClientComponent],
  ['NgxEditorJs2CodemirrorComponent', NgxEditorJs2CodemirrorClientComponent],
  ['NgxEditorJs2ImageComponent', NgxEditorJs2ImageClientComponent],
  ['NgxEditorJs2MermaidjsComponent', NgxEditorJs2MermaidjsClientComponent],
  ['NgxEditorJs2MfeLoaderComponent', NgxEditorJs2MfeLoaderClientComponent],
  ['NgxEditorJs2PanelComponent', NgxEditorJs2PanelClientComponent],
  ['NgxEditorJs2PopQuizComponent', NgxEditorJs2PopQuizClientComponent],
]);

const disabledMfeExample: NgxEditorJsBlock = {
  blockId: 'client-demo-disabled-mfe',
  sortIndex: Number.POSITIVE_INFINITY,
  componentInstanceName: 'NgxEditorJs2MfeLoaderComponent',
  dataClean: '{"url":"https://example.invalid/remoteEntry.js","remoteName":"Widget","exposedModule":"Widget"}',
};

@Component({
  selector: 'app-client-preview',
  imports: [NgComponentOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2>Read-only block preview</h2>
    <p>This preview shows the add-on blocks only. Try answering the quiz.</p>
    @for (entry of entries(); track entry.id) {
      <ng-container *ngComponentOutlet="entry.component; inputs: entry.inputs" />
    }
  `,
})
export class ClientPreviewComponent {
  readonly blocks = input.required<readonly NgxEditorJsBlock[]>();

  protected readonly entries = computed(() =>
    [...this.blocks(), disabledMfeExample]
      .sort((a, b) => a.sortIndex - b.sortIndex)
      .flatMap(({ blockId, componentInstanceName, dataClean, savedAction }) => {
        const component = renderers.get(componentInstanceName);
        return component ? [{ id: blockId, component, inputs: { value: dataClean, savedAction } }] : [];
      }),
  );
}
