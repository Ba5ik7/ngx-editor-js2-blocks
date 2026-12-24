import { MatIcon } from '@angular/material/icon';
import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';

@Component({
  selector: 'ngx-editor-js2-image-client',
  imports: [MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (image(); as image) {
      @if (failed()) {
        <p class="unavailable" role="status"><mat-icon>info</mat-icon>Image unavailable.</p>
      } @else {
        <div class="picture" [class]="savedAction() || 'flex-start'">
          <img
            [src]="image.url"
            [alt]="image.title"
            [title]="image.title"
            (error)="failed.set(true)"
          />
        </div>
      }
    } @else {
      <p class="unavailable" role="status"><mat-icon>info</mat-icon>Image unavailable.</p>
    }
  `,
  styleUrls: ['../../../shared/block.css', '../../../shared/media.css'],
})
export class NgxEditorJs2ImageClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly image = computed(() => {
    const value = this.value();
    if (!value) return undefined;
    try {
      const image: unknown = JSON.parse(value);
      if (
        image &&
        typeof image === 'object' &&
        'url' in image &&
        typeof image.url === 'string' &&
        image.url &&
        'title' in image &&
        typeof image.title === 'string'
      ) {
        return { url: image.url, title: image.title };
      }
    } catch (error) {
      console.warn('Could not parse saved image data', error);
    }
    return undefined;
  });
  protected readonly failed = linkedSignal({
    source: () => this.image()?.url,
    computation: () => false,
  });
}
