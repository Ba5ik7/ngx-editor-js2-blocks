import { Component, input, model, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';

export interface ImageValue {
  url: string;
  title: string;
}

@Component({
  selector: 'image-config',
  imports: [ReactiveFormsModule, MatIcon],
  template: `
    <div class="card">
      <form [formGroup]="form" (ngSubmit)="save()">
        <label class="field"
          >Image URL<input
            formControlName="url"
            (input)="failed.set(false)"
            placeholder="/assets/image.svg"
        /></label>
        <label class="field"
          >Title<input formControlName="title" placeholder="Describe this image"
        /></label>
        <div class="alignments">
          @for (alignmentOption of options; track alignmentOption[0]) {
            <button
              type="button"
              [attr.aria-pressed]="alignment() === alignmentOption[0]"
              (click)="alignment.set(alignmentOption[0])"
            >
              {{ alignmentOption[1] }}
            </button>
          }
        </div>
        <div class="actions">
          <button class="secondary" type="button" (click)="cancel.emit()">Cancel</button>
          <button class="primary" type="submit" [disabled]="form.invalid">Save</button>
        </div>
      </form>
      <div class="preview" [class]="alignment()">
        @if (!form.controls.url.value.trim()) {
          <mat-icon>image</mat-icon>
        } @else if (failed()) {
          <span role="status">Image unavailable.</span>
        } @else {
          <img
            [src]="form.controls.url.value.trim()"
            [alt]="form.controls.title.value"
            (error)="failed.set(true)"
          />
        }
      </div>
    </div>
  `,
  styleUrls: ['../../../../shared/block.css', '../../../../shared/fields.css'],
  styles: `
    :host {
      container-type: inline-size;
    }
    .card {
      display: grid;
      grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
      gap: 28px;
    }
    form {
      display: grid;
      gap: 16px;
    }
    .alignments {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .alignments button {
      border: var(--edge);
      color: var(--ink);
      flex: 1;
    }
    .alignments button[aria-pressed='true'] {
      background: var(--tint);
      border-color: var(--link);
      color: var(--on-tint);
    }
    .actions {
      margin-top: 8px;
    }
    .preview {
      background: var(--tint);
      color: var(--on-tint);
      border-radius: var(--radius);
      padding: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 140px;
    }
    .flex-start {
      justify-content: flex-start;
    }
    .flex-end {
      justify-content: flex-end;
    }
    img {
      max-width: 100%;
      max-height: 230px;
      object-fit: contain;
    }
    .stretch img {
      width: 100%;
    }
    @container (max-width:670px) {
      .card {
        grid-template-columns: minmax(0, 1fr);
        gap: 14px;
      }
    }
  `,
})
export class ImageConfigComponent {
  readonly value = input.required<ImageValue>();
  readonly alignment = model.required<string>();
  readonly imageValue = output<ImageValue>();
  readonly cancel = output<void>();
  readonly failed = signal(false);
  readonly options = [
    ['flex-start', 'Left'],
    ['center', 'Center'],
    ['flex-end', 'Right'],
    ['stretch', 'Stretch'],
  ];
  readonly form = new FormGroup({
    url: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
  });
  ngOnInit() {
    this.form.setValue(this.value());
  }
  save() {
    if (this.form.invalid) return;
    const { url, title } = this.form.getRawValue();
    this.imageValue.emit({ url: url.trim(), title: title.trim() });
  }
}
