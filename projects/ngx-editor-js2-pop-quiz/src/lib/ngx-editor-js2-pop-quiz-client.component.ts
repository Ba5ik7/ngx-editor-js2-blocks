import { MatIcon } from '@angular/material/icon';
import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';
import { isQuizConfig } from './quiz-config';

@Component({
  selector: 'ngx-editor-js2-pop-quiz-client',
  imports: [MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (quiz(); as quiz) {
      <section class="card">
        <p class="eyebrow">Quick check</p>
        <fieldset>
          <legend [class]="savedAction() || 'display-large'">{{ quiz.question }}</legend>
          <div class="choices">
            @for (choice of quiz.choices; track $index) {
              <button
                type="button"
                [attr.aria-pressed]="selected() === $index"
                (click)="selected.set($index)"
              >
                <mat-icon>{{
                  selected() === $index ? 'radio_button_checked' : 'radio_button_unchecked'
                }}</mat-icon>
                <span>{{ choice.value }}</span>
              </button>
            }
          </div>
        </fieldset>
        @if (selected() !== undefined) {
          <p role="status" class="feedback" [class.correct]="correct()">
            <mat-icon>{{ correct() ? 'check' : 'info' }}</mat-icon
            >{{ feedback() || (correct() ? 'Correct.' : 'Try again.') }}
          </p>
        }
      </section>
    } @else {
      <p class="unavailable" role="status"><mat-icon>info</mat-icon>Quiz unavailable.</p>
    }
  `,
  styleUrls: ['../../../shared/block.css'],
  styles: `
    fieldset {
      margin: 14px 0 0;
      min-width: 0;
      border: 0;
      padding: 0;
    }
    legend {
      padding: 0;
      font-size: 24px;
      font-weight: 600;
      line-height: 1.35;
      max-width: 100%;
    }
    .medium {
      font-size: 18px;
    }
    .display-small {
      font-size: 21px;
    }
    .choices {
      margin-top: 24px;
      display: grid;
      gap: 12px;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
    }
    .choices button {
      background: var(--ngx-color-canvas, #f9f7f0);
      min-height: 54px;
      color: var(--ink);
      text-align: left;
      justify-content: flex-start;
      gap: 14px;
      padding: 12px 16px;
      min-width: 0;
      border: var(--field-edge);
      font: 500 15px/1.5 var(--ngx-font-mono, monospace);
    }
    button span {
      min-width: 0;
      white-space: pre-wrap;
    }
    .choices button:hover,
    .choices button[aria-pressed='true'] {
      background: var(--tint);
      border-color: var(--link);
      color: var(--on-tint);
    }
    .feedback {
      margin: 20px 0 0;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      gap: 14px;
      font-size: 15px;
      font-weight: 600;
      background: var(--ngx-color-accent, #ffd3a8);
      color: var(--deep);
      border-radius: var(--radius);
    }
    .correct {
      background: var(--mint);
      color: var(--on-tint);
    }
  `,
})
export class NgxEditorJs2PopQuizClientComponent {
  readonly value = input.required<string>();
  readonly savedAction = input<string>();

  protected readonly quiz = computed(() => {
    if (!this.value()) return undefined;
    try {
      const quiz: unknown = JSON.parse(this.value());
      if (isQuizConfig(quiz)) return quiz;
    } catch (error) {
      console.warn('Could not parse saved quiz data', error);
    }
    return undefined;
  });
  protected readonly selected = linkedSignal({
    source: this.quiz,
    computation: (): number | undefined => undefined,
  });
  readonly correct = computed(() => {
    const quiz = this.quiz(),
      index = this.selected();
    return quiz && index !== undefined && quiz.choices[index].value === quiz.answer;
  });
  protected readonly feedback = computed(() => {
    const quiz = this.quiz();
    const selection = this.selected();
    if (!quiz || selection === undefined) return '';
    return quiz.choices[selection].value === quiz.answer
      ? quiz.correctResponse
      : quiz.incorrectResponse;
  });
}
