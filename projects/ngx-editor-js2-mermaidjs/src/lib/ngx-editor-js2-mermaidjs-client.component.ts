import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  linkedSignal,
  PendingTasks,
} from '@angular/core';
import mermaidImport, { type Mermaid } from 'mermaid';

let nextDiagramId = 0;

@Component({
  selector: 'ngx-editor-js2-mermaidjs-client',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (result(); as diagram) {
      @if (diagram.url) {
        <div [class]="savedAction() || 'flex-start'">
          <img [src]="diagram.url" alt="Mermaid diagram" (error)="result.set({})" />
        </div>
      } @else {
        <p role="status">Diagram unavailable.</p>
      }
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
export class NgxEditorJs2MermaidjsClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly result = linkedSignal({
    source: this.value,
    computation: (): { url?: string } | undefined => undefined,
  });
  private readonly pendingTasks = inject(PendingTasks);

  constructor() {
    afterRenderEffect((onCleanup) => {
      const source = this.value();
      if (!source.trim()) return;
      let active = true;
      onCleanup(() => { active = false; });
      this.pendingTasks.run(() => this.renderDiagram(source, () => active && this.value() === source));
    });
  }

  private async renderDiagram(source: string, isCurrent: () => boolean) {
    const mermaid = (mermaidImport as Mermaid & { default?: Mermaid }).default ?? mermaidImport;
    try {
      // Mermaid's site config is shared with the editor and host. Never initialize it here.
      const config = mermaid.mermaidAPI.getSiteConfig();
      if (config.securityLevel !== 'strict' ||
          !config.secure?.includes('securityLevel') || !config.secure.includes('secure')) {
        throw new Error('Client diagrams require Mermaid strict mode with protected security settings.');
      }
      const { svg } = await mermaid.render(`ngx-mermaid-client-${++nextDiagramId}`, source);
      if (isCurrent()) {
        // Render as an image, not as active SVG in the document.
        this.result.set({ url: `data:image/svg+xml,${encodeURIComponent(svg)}` });
      }
    } catch (error) {
      if (isCurrent()) {
        console.warn('Could not render saved Mermaid diagram', error);
        this.result.set({});
      }
    }
  }
}
