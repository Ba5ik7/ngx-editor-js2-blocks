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
    <strong [class]="variant()"
      ><mat-icon>{{ icon() }}</mat-icon
      >{{ variant() }}</strong
    >
    <p [class]="variant()" [innerHTML]="value()"></p>
  `,
  styleUrls: ['../../../shared/block.css', './panel.css'],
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
