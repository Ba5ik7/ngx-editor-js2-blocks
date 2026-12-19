import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatCard, MatCardContent } from '@angular/material/card';
import { NgxEditorJs2Component, type NgxEditorJsBlock } from '@tmdjr/ngx-editor-js2';
import { AppService } from '../services/app.service';
import { ClientPreviewComponent } from './client-preview.component';

@Component({
  selector: 'app-document',
  imports: [MatCard, MatCardContent, NgxEditorJs2Component, AsyncPipe, ClientPreviewComponent],
  template: `
    <mat-card appearance="outlined">
      <mat-card-content>
        <ngx-editor-js2
          [blocks]="(appService.ngxEditorJsBlocks$ | async)!"
          [requestBlocks]="appService.requestBlocks$ | async"
          (blocksRequested)="appService.handleBlocks($event)"
          (formChanged)="formChanged($event)"
        ></ngx-editor-js2>
      </mat-card-content>
    </mat-card>
    @if ((appService.ngxEditorJsBlocks$ | async); as originalBlocks) {
      <details>
        <summary #previewTrigger>Show read-only preview</summary>
        @defer (on interaction(previewTrigger)) {
          <app-client-preview [blocks]="latestBlocks() ?? originalBlocks" />
        }
      </details>
    }
  `,
  styles: [
    `
      @use '@angular/material' as mat;
      :host {
        @include mat.card-overrides(
          (
            outlined-outline-width: 0.5px,
            outlined-container-color: var(--mat-sys-surface-container-low),
            outlined-outline-color: var(--mat-sys-on-surface),
          )
        );
      }
    `,
  ],
})
export class DocumentComponent {
  appService = inject(AppService);
  protected readonly latestBlocks = signal<NgxEditorJsBlock[] | undefined>(undefined);

  formChanged(blocks: NgxEditorJsBlock[]) {
    this.latestBlocks.set(blocks);
    console.log('DocumentComponent - formChanged', blocks);
  }
}
