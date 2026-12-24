import { Component, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import type { MfeClientRemote } from '../ngx-editor-js2-mfe-loader-client.component';

@Component({
  selector: 'mfe-loader-config',
  imports: [ReactiveFormsModule],
  template: `
    <form class="card" [formGroup]="form" (ngSubmit)="submit()">
      <label class="field"
        >Remote URL<input formControlName="url" placeholder="https://…/remoteEntry.js"
      /></label>
      <div class="fields">
        <label class="field">MFE remote name<input formControlName="remoteName" /></label>
        <label class="field"
          >Exposed module<input formControlName="exposedModule" placeholder="./Component"
        /></label>
      </div>
      @if (error()) {
        <p class="error" role="alert">{{ error() }}</p>
      } @else {
        <p>Use the exported component name and the module exposed by the remote.</p>
      }
      <div class="actions">
        <button type="button" class="secondary" [disabled]="busy()" (click)="cancel.emit()">
          Cancel
        </button>
        <button type="submit" class="primary" [disabled]="form.invalid || busy()">
          {{ busy() ? 'Loading…' : 'Save' }}
        </button>
      </div>
    </form>
  `,
  styleUrls: ['../../../../shared/block.css', '../../../../shared/fields.css'],
  styles: '.fields{margin-top:18px;} p{color:var(--muted);font-size:15px;margin:22px 0 32px;}',
})
export class MfeLoaderConfigComponent {
  readonly value = input.required<MfeClientRemote>();
  readonly error = input('');
  readonly busy = input(false);
  readonly save = output<MfeClientRemote>();
  readonly cancel = output<void>();
  private readonly required = [Validators.required, Validators.pattern(/\S/)];
  readonly form = inject(NonNullableFormBuilder).group({
    url: ['', this.required],
    remoteName: ['', this.required],
    exposedModule: ['', this.required],
  });
  ngOnInit() {
    this.form.patchValue(this.value());
  }
  submit() {
    if (this.form.invalid || this.busy()) return;
    const { url, remoteName, exposedModule } = this.form.getRawValue();
    this.save.emit({
      url: url.trim(),
      remoteName: remoteName.trim(),
      exposedModule: exposedModule.trim(),
    });
  }
}
