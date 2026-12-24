import { MatIcon } from '@angular/material/icon';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  linkedSignal,
  PendingTasks,
} from '@angular/core';
import mermaidImport, { type Mermaid } from 'mermaid';

let nextDiagramId = 0;

@Component({
  selector: 'ngx-editor-js2-mermaidjs-client',
  imports: [MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (result(); as diagram) {
      @if (diagram.url) {
        <div class="diagram" [class]="savedAction() || 'flex-start'">
          <img [src]="diagram.url" alt="Mermaid diagram" (error)="result.set({})" />
        </div>
      } @else {
        <p class="unavailable" role="status"><mat-icon>info</mat-icon>Diagram unavailable.</p>
      }
    }
  `,
  styleUrls: ['../../../shared/block.css', '../../../shared/media.css'],
})
export class NgxEditorJs2MermaidjsClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly result = linkedSignal({
    source: this.value,
    computation: (): { url?: string } | undefined => undefined,
  });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly pendingTasks = inject(PendingTasks);

  constructor() {
    afterRenderEffect((onCleanup) => {
      const source = this.value();
      if (!source.trim()) {
        this.result.set({});
        return;
      }
      let active = true;
      const observer = new MutationObserver(() => this.updatePalette());
      onCleanup(() => {
        active = false;
        observer.disconnect();
      });
      this.pendingTasks.run(() =>
        this.renderDiagram(source, () => active && this.value() === source, observer)
      );
    });
  }

  private svg = '';
  private updatePalette() {
    // Data images cannot inherit theme variables. Style the isolated SVG without
    // changing Mermaid's shared site config or injecting markup into the page.
    const doc = new DOMParser().parseFromString(this.svg, 'image/svg+xml');
    const style = getComputedStyle(this.host.nativeElement);
    const token = (name: string, fallback: string) =>
      style.getPropertyValue('--ngx-color-' + name).trim() || fallback;
    const fills = [token('tint', '#e4ebfc'), token('mint', '#dcece6'), token('accent', '#ffd3a8')];
    const deep = token('deep', '#142342');
    const link = token('secondary', '#2148bd');
    const rewind = document.documentElement.getAttribute('data-ngx-theme')?.startsWith('rewind');
    doc.querySelectorAll('g.node').forEach((node, index) => {
      const shape = node.querySelector<SVGRectElement>('rect');
      if (!shape || shape.style.fill) return;
      shape.style.fill = fills[index % 3];
      shape.style.stroke = rewind ? deep : 'none';
      shape.setAttribute('rx', rewind ? '4' : '10');
      const text = rewind || index % 3 === 2 ? deep : token('text', '#152340');
      node
        .querySelectorAll<HTMLElement>('.nodeLabel, .nodeLabel p, text, tspan')
        .forEach((label) => {
          label.style.color = text;
          label.style.fill = text;
        });
    });
    doc.querySelectorAll<SVGElement>('.flowchart-link, marker path').forEach((path) => {
      path.style.stroke = link;
      if (path.closest('marker')) path.style.fill = link;
    });
    const svg = doc.querySelector('parsererror')
      ? this.svg
      : new XMLSerializer().serializeToString(doc);
    this.result.set({ url: 'data:image/svg+xml,' + encodeURIComponent(svg) });
  }

  private async renderDiagram(
    source: string,
    isCurrent: () => boolean,
    observer: MutationObserver
  ) {
    const mermaid = (mermaidImport as Mermaid & { default?: Mermaid }).default ?? mermaidImport;
    try {
      // Mermaid's site config is shared with the editor and host. Never initialize it here.
      const config = mermaid.mermaidAPI.getSiteConfig();
      if (
        config.securityLevel !== 'strict' ||
        !config.secure?.includes('securityLevel') ||
        !config.secure.includes('secure')
      ) {
        throw new Error(
          'Client diagrams require Mermaid strict mode with protected security settings.'
        );
      }
      const { svg } = await mermaid.render(`ngx-mermaid-client-${++nextDiagramId}`, source);
      if (isCurrent()) {
        // Render as an image, not as active SVG in the document.
        this.svg = svg;
        this.updatePalette();
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-ngx-theme'],
        });
      }
    } catch (error) {
      if (isCurrent()) {
        console.warn('Could not render saved Mermaid diagram', error);
        this.result.set({});
      }
    }
  }
}
