import { MatIcon } from '@angular/material/icon';
import { NgComponentOutlet } from '@angular/common';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  inject,
  InjectionToken,
  input,
  linkedSignal,
  type Type,
} from '@angular/core';

export interface MfeClientRemote {
  readonly url: string;
  readonly remoteName: string;
  readonly exposedModule: string;
}

export type MfeClientResolver = (
  remote: MfeClientRemote
) => Type<unknown> | undefined | Promise<Type<unknown> | undefined>;

export const NGX_EDITOR_JS2_MFE_CLIENT_RESOLVER = new InjectionToken<MfeClientResolver>(
  'NGX_EDITOR_JS2_MFE_CLIENT_RESOLVER'
);

@Component({
  selector: 'ngx-editor-js2-mfe-loader-client',
  imports: [MatIcon, NgComponentOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!value() || !resolveRemote) {
      <p class="unavailable" role="status">
        <mat-icon>info</mat-icon>Embedded component unavailable.
      </p>
    } @else if (result(); as remote) {
      @if (remote.component; as component) {
        <ng-container *ngComponentOutlet="component" />
      } @else {
        <p class="unavailable" role="status">
          <mat-icon>info</mat-icon>Embedded component unavailable.
        </p>
      }
    } @else {
      <p role="status">Loading embedded component…</p>
    }
  `,
  styleUrls: ['../../../shared/block.css'],
})
export class NgxEditorJs2MfeLoaderClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly resolveRemote = inject(NGX_EDITOR_JS2_MFE_CLIENT_RESOLVER, { optional: true });
  protected readonly result = linkedSignal({
    source: this.value,
    computation: (): { component?: Type<unknown> } | undefined => undefined,
  });

  constructor() {
    afterRenderEffect((onCleanup) => {
      const source = this.value();
      const resolve = this.resolveRemote;
      if (!source || !resolve) return;
      let active = true;
      onCleanup(() => {
        active = false;
      });
      void this.loadRemote(source, resolve, () => active && this.value() === source);
    });
  }

  private async loadRemote(source: string, resolve: MfeClientResolver, isCurrent: () => boolean) {
    try {
      const remote: unknown = JSON.parse(source);
      const component = isMfeClientRemote(remote) ? await resolve(remote) : undefined;
      if (isCurrent()) this.result.set({ component });
    } catch (error) {
      if (isCurrent()) {
        console.warn('Could not load saved embedded component', error);
        this.result.set({});
      }
    }
  }
}

function isMfeClientRemote(remote: unknown): remote is MfeClientRemote {
  return (
    !!remote &&
    typeof remote === 'object' &&
    'url' in remote &&
    typeof remote.url === 'string' &&
    !!remote.url &&
    'remoteName' in remote &&
    typeof remote.remoteName === 'string' &&
    !!remote.remoteName &&
    'exposedModule' in remote &&
    typeof remote.exposedModule === 'string' &&
    !!remote.exposedModule
  );
}
