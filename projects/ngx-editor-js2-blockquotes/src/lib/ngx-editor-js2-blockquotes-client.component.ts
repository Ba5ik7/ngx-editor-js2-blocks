import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ngx-editor-js2-blockquotes-client',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <blockquote [class]="savedAction() || 'display-large'" [innerHTML]="value()"></blockquote>
  `,
  styles: `
    :host { display: block; }
    blockquote {
      margin: 20px 0;
      padding: 5px 0 5px 1em;
      border-left: 5px solid var(--mat-sys-primary, currentColor);
    }
    .medium { font: var(--mat-sys-body-medium); font-weight: 100; }
    .display-small { font: var(--mat-sys-display-small); font-weight: 100; }
    .display-large { font: var(--mat-sys-display-large); font-weight: 100; }
  `,
})
export class NgxEditorJs2BlockquotesClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();
}
