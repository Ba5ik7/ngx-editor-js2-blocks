import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';
import type { QuizConfig } from './ngx-editor-js2-pop-quiz.service';

@Component({
  selector: 'ngx-editor-js2-pop-quiz-client',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (quiz(); as quiz) {
      <fieldset>
        <legend [class]="savedAction() || 'display-large'">{{ quiz.question }}</legend>
        @for (choice of quiz.choices; track $index) {
          <button type="button" [attr.aria-pressed]="selected() === $index"
                  (click)="selected.set($index)">{{ choice.value }}</button>
        }
      </fieldset>
      <p role="status">{{ feedback() }}</p>
    } @else if (value()) {
      <p role="status">Quiz unavailable.</p>
    }
  `,
  styles: `
    :host { display: block; margin: 1.5rem 0; }
    fieldset { border: 1px solid var(--mat-sys-outline-variant, currentColor); }
    button { margin: 0.25rem; }
    button[aria-pressed='true'] { outline: 2px solid currentColor; }
    .medium { font: var(--mat-sys-body-medium); }
    .display-small { font: var(--mat-sys-display-small); }
    .display-large { font: var(--mat-sys-display-large); }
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
  protected readonly feedback = computed(() => {
    const quiz = this.quiz();
    const selection = this.selected();
    if (!quiz || selection === undefined) return '';
    return quiz.choices[selection].value === quiz.answer
      ? quiz.correctResponse
      : quiz.incorrectResponse;
  });
}

function isQuizConfig(quiz: unknown): quiz is QuizConfig {
  const isChoice = (choice: unknown): choice is { value: string } =>
    !!choice && typeof choice === 'object' && 'value' in choice &&
      typeof choice.value === 'string' && !!choice.value;

  return !!quiz && typeof quiz === 'object' &&
    'question' in quiz && typeof quiz.question === 'string' && !!quiz.question &&
    'answer' in quiz && typeof quiz.answer === 'string' && !!quiz.answer &&
    'correctResponse' in quiz && typeof quiz.correctResponse === 'string' &&
    'incorrectResponse' in quiz && typeof quiz.incorrectResponse === 'string' &&
    'choices' in quiz && Array.isArray(quiz.choices) && quiz.choices.length >= 2 &&
    quiz.choices.every(isChoice) && quiz.choices.some((choice) => choice.value === quiz.answer);
}
