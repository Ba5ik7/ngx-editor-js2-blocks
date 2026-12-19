import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';

@Component({
  selector: 'ngx-editor-js2-image-client',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (image(); as image) {
      @if (failed()) {
        <p role="status">Image unavailable: {{ image.title }}</p>
      } @else {
        <div [class]="savedAction() || 'flex-start'">
          <img [src]="image.url" [alt]="image.title" [title]="image.title"
               (error)="failed.set(true)" />
        </div>
      }
    } @else if (value()) {
      <p role="status">Image unavailable.</p>
    }
  `,
  styles: `
    :host { display: block; margin: 1.5rem 0; }
    div { display: flex; }
    .center { justify-content: center; }
    .flex-end { justify-content: flex-end; }
    .stretch img { width: 100%; }
    img { min-width: 0; max-width: 100%; height: auto; }
  `,
})
export class NgxEditorJs2ImageClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly image = computed(() => {
    const value = this.value();
    if (!value) return undefined;
    try {
      const image: unknown = JSON.parse(value);
      if (image && typeof image === 'object' && 'url' in image &&
          typeof image.url === 'string' && image.url && 'title' in image &&
          typeof image.title === 'string') {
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
