import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

const panelIcons = {
  info: 'info',
  note: 'description',
  tip: 'lightbulb',
  warning: 'warning',
};

@Component({
  selector: 'ngx-editor-js2-panel-client',
  imports: [MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside [class]="variant()">
      <mat-icon>{{ icon() }}</mat-icon>
      <div [innerHTML]="value()"></div>
    </aside>
  `,
  styles: `
    :host { display: block; }
    aside {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin: 1rem 0;
      padding: 8px 12px;
      line-height: 1.6;
      border-left: 5px solid currentColor;
      border-radius: 4px;
    }
    mat-icon { flex-shrink: 0; }
    .info { background: #e8f0fe; color: #1a73e8; }
    .note { background: #ece7f6; color: #673ab7; }
    .tip { background: #e6f4ea; color: #107c41; }
    .warning { background: #fff4e5; color: #f57c00; }
  `,
})
export class NgxEditorJs2PanelClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly variant = computed(() => {
    const action = this.savedAction();
    return action === 'note' || action === 'tip' || action === 'warning' ? action : 'info';
  });
  protected readonly icon = computed(() => panelIcons[this.variant()]);
}
