import { Component, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { isQuizConfig, QuizConfig } from '../quiz-config';

@Component({
  selector: 'pop-quiz-config',
  imports: [ReactiveFormsModule, MatIcon],
  styleUrls: ['../../../../shared/block.css', '../../../../shared/fields.css'],
  template: `
    <section class="card">
      <nav aria-label="Quiz setup">
        @for (label of steps; track label; let i = $index) {
          <button
            type="button"
            [attr.aria-current]="i === step() ? 'step' : null"
            [attr.aria-label]="label"
            [disabled]="i > step() && !canReach(i)"
            (click)="go(i)"
          >
            <span [class.done]="i <= step()">
              @if (i < step()) {
                <mat-icon>check</mat-icon>
              } @else {
                {{ i + 1 }}
              }
            </span>
            <b>{{ label }}</b>
          </button>
        }
      </nav>
      <form [formGroup]="form" (ngSubmit)="next()">
        <div class="body">
          @switch (step()) {
            @case (0) {
              <label class="field"
                >Question<textarea rows="1" formControlName="question"></textarea>
              </label>
            }
            @case (1) {
              <div class="fields" formArrayName="choices">
                @for (choice of choices.controls; track choice; let i = $index) {
                  <div class="option">
                    <label class="field"
                      >Option {{ i + 1 }}<textarea rows="1" [formControlName]="i"></textarea>
                    </label>
                    <button
                      type="button"
                      [attr.aria-label]="'Remove option ' + (i + 1)"
                      [disabled]="choices.length <= 2"
                      (click)="choices.removeAt(i)"
                    >
                      <mat-icon>close</mat-icon>
                    </button>
                  </div>
                }
              </div>
              <button type="button" class="add" (click)="add()">
                <mat-icon>add</mat-icon>Add a choice
              </button>
              @if (duplicates()) {
                <p class="error" role="alert">Each choice must be different.</p>
              }
            }
            @case (2) {
              <label class="field"
                >Correct answer
                <select formControlName="answer">
                  <option value="" disabled>Select an answer</option>
                  @for (choice of choices.controls; track choice) {
                    <option [value]="choice.value">{{ choice.value }}</option>
                  }
                </select>
              </label>
            }
            @case (3) {
              <label class="field"
                >Correct response<textarea rows="1" formControlName="correctResponse"></textarea>
              </label>
              <label class="field"
                >Incorrect response<textarea
                  rows="1"
                  formControlName="incorrectResponse"
                ></textarea>
              </label>
            }
            @case (4) {
              <strong>{{ form.controls.question.value }}</strong>
              <code>{{ form.controls.answer.value }} <mat-icon>check</mat-icon></code>
              <span
                >{{ choices.length }} choices · 1 correct answer · Both responses configured</span
              >
            }
          }
        </div>
        <div class="actions">
          @if (saved()) {
            <span role="status">Quiz saved</span>
          }
          @if (step() > 0) {
            <button type="button" class="secondary" (click)="go(step() - 1)">Back</button>
          }
          <button type="submit" class="primary" [disabled]="!canReach(step() + 1)">
            {{ step() === 4 ? 'Save' : 'Next' }}
          </button>
        </div>
      </form>
    </section>
  `,
  styles: `
    :host {
      container-type: inline-size;
    }
    .card {
      padding: 0;
    }
    nav {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      padding: 14px;
      gap: 4px;
      border-bottom: var(--edge);
    }
    nav button {
      min-width: 0;
      color: var(--muted);
      justify-content: flex-start;
      padding-inline: 5px;
    }
    nav button:disabled {
      opacity: 1;
    }
    nav button[aria-current] {
      color: var(--link);
    }
    nav span {
      display: grid;
      place-items: center;
      flex: none;
      width: 30px;
      height: 30px;
      font: 500 14px var(--ngx-font-mono, monospace);
      border-radius: 50%;
      border: var(--field-edge);
      background: var(--ngx-color-canvas, #f9f7f0);
      color: var(--ink);
    }
    .done {
      background: var(--ngx-color-action, #2249ca);
      color: var(--ngx-color-on-action, #fff);
      border: none;
    }
    b {
      font-weight: 600;
    }
    form {
      padding: 20px;
    }
    .body {
      display: grid;
      align-content: center;
      gap: 14px;
      min-height: 145px;
      grid-template-columns: minmax(0, 1fr);
    }
    .option {
      position: relative;
    }
    .option label {
      padding-right: 44px;
    }
    .option button {
      position: absolute;
      right: 3px;
      top: 10px;
      color: var(--muted);
    }
    .add {
      justify-self: start;
      padding-inline: 0;
    }
    strong {
      font-size: 20px;
    }
    code {
      color: var(--link);
      font: 500 15px/1.5 var(--ngx-font-mono, monospace);
    }
    code mat-icon {
      color: var(--ngx-color-success, #08664c);
      vertical-align: middle;
    }
    .body > span {
      color: var(--muted);
    }
    .actions span {
      margin-right: auto;
    }
    @container (max-width:670px) {
      nav {
        padding: 8px;
      }
      nav button {
        flex-direction: column;
        font-size: 12px;
      }
      form {
        padding: 14px;
      }
    }
    @container (max-width:420px) {
      nav b {
        display: none;
      }
      nav button[aria-current] span {
        outline: 2px solid var(--link);
        outline-offset: 3px;
      }
    }
  `,
})
export class PopQuizConfigComponent {
  readonly value = input<string>();
  readonly save = output<string>();
  readonly steps = ['Question', 'Choices', 'Answer', 'Responses', 'Results'];
  readonly step = signal(0);
  readonly saved = signal(false);
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly required = [Validators.required, Validators.pattern(/\S/)];
  readonly choices = this.fb.array<string>([]);
  readonly form = this.fb.group({
    question: ['', this.required],
    choices: this.choices,
    answer: ['', this.required],
    correctResponse: ['', this.required],
    incorrectResponse: ['', this.required],
  });
  ngOnInit() {
    try {
      const quiz: unknown = JSON.parse(this.value() || 'null');
      if (isQuizConfig(quiz)) {
        const { choices, ...fields } = quiz;
        this.form.patchValue(fields);
        for (const choice of choices) this.add(choice.value);
        this.step.set([0, 1, 2, 3].find((i) => !this.valid(i)) ?? 4);
        return;
      }
    } catch {
      /* Keep malformed data intact until the author saves a replacement. */
    }
    this.add();
    this.add();
  }
  add(value = '') {
    this.choices.push(this.fb.control(value, this.required));
  }
  duplicates() {
    const values = this.choices.value.map((v) => v.trim()).filter(Boolean);
    return values.length !== new Set(values).size;
  }
  valid(i: number) {
    const fields = this.form.controls;
    switch (i) {
      case 0:
        return fields.question.valid;
      case 1:
        return this.choices.length >= 2 && this.choices.valid && !this.duplicates();
      case 2:
        return fields.answer.valid && this.choices.value.includes(fields.answer.value);
      case 3:
        return fields.correctResponse.valid && fields.incorrectResponse.valid;
      default:
        return true;
    }
  }
  canReach(step: number) {
    return this.steps.every((_, i) => i >= step || this.valid(i));
  }
  go(step: number) {
    if (!this.canReach(step)) return;
    if (step === 2 && !this.valid(2)) this.form.controls.answer.reset();
    this.step.set(step);
    this.saved.set(false);
  }
  next() {
    if (this.step() < 4) {
      this.go(this.step() + 1);
      return;
    }
    if (!this.canReach(4)) return;
    const { choices, ...fields } = this.form.getRawValue();
    const quiz: QuizConfig = { ...fields, choices: choices.map((value) => ({ value })) };
    this.save.emit(JSON.stringify(quiz));
    this.saved.set(true);
  }
}
