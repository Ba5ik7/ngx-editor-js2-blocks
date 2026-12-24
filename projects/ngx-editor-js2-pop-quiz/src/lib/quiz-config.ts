export interface QuizConfig {
  question: string;
  choices: { value: string }[];
  answer: string;
  correctResponse: string;
  incorrectResponse: string;
}

export function isQuizConfig(quiz: unknown): quiz is QuizConfig {
  const isChoice = (choice: unknown): choice is { value: string } =>
    !!choice &&
    typeof choice === 'object' &&
    'value' in choice &&
    typeof choice.value === 'string' &&
    !!choice.value;

  return (
    !!quiz &&
    typeof quiz === 'object' &&
    'question' in quiz &&
    typeof quiz.question === 'string' &&
    !!quiz.question &&
    'answer' in quiz &&
    typeof quiz.answer === 'string' &&
    !!quiz.answer &&
    'correctResponse' in quiz &&
    typeof quiz.correctResponse === 'string' &&
    'incorrectResponse' in quiz &&
    typeof quiz.incorrectResponse === 'string' &&
    'choices' in quiz &&
    Array.isArray(quiz.choices) &&
    quiz.choices.length >= 2 &&
    quiz.choices.every(isChoice) &&
    quiz.choices.some((choice) => choice.value === quiz.answer)
  );
}
