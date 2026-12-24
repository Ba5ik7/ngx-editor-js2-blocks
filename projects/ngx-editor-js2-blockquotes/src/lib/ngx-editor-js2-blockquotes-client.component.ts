import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ngx-editor-js2-blockquotes-client',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <blockquote [class]="savedAction() || 'display-large'" [innerHTML]="value()"></blockquote>
  `,
  styleUrls: ['../../../shared/block.css', './quote.css'],
})
export class NgxEditorJs2BlockquotesClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();
}
