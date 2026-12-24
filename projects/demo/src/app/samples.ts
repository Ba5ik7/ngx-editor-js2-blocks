import type { NgxEditorJsBlock } from '@tmdjr/ngx-editor-js2';

type Example = [component: string, style: string, value: string];

const lesson: Example[] = [
  ['HeaderBlockComponent', 'h2', 'From component to screen'],
  [
    'ParagraphBlockComponent',
    'medium',
    'Text interpolation displays a component value in the template. When the value changes, Angular updates the text that the learner sees.',
  ],
  [
    'NgxEditorJs2CodemirrorComponent',
    'typescript',
    "export class CourseCard {\n  title = 'Learn Angular';\n}",
  ],
  [
    'NgxEditorJs2MermaidjsComponent',
    'center',
    'flowchart LR\n  A[Component] --> B[Template] --> C[Browser]',
  ],
  [
    'NgxEditorJs2PanelComponent',
    'tip',
    'Use double braces to display a value. For example, {{ title }} reads the title property.',
  ],
  [
    'NgxEditorJs2PopQuizComponent',
    'display-large',
    JSON.stringify({
      question: 'Which expression displays the course title?',
      choices: [
        { value: '{{ title }}' },
        { value: '(click)="title"' },
        { value: '[title]="title"' },
      ],
      answer: '{{ title }}',
      correctResponse: 'Correct. Interpolation displays the value of title.',
      incorrectResponse: 'Try again. Double braces display a value as text.',
    }),
  ],
  [
    'NgxEditorJs2BlockquotesComponent',
    'display-small',
    'A template describes what to show.<br>The component supplies the values.',
  ],

  [
    'NgxEditorJs2ImageComponent',
    'center',
    JSON.stringify({
      url: 'workshop/academy-light/paper-airplane.svg',
      title: 'Blue paper airplane',
    }),
  ],
];

const alternate: Example[] = [
  ['HeaderBlockComponent', 'h2', 'Embedded content'],
  [
    'NgxEditorJs2PanelComponent',
    'info',
    'Use a trusted remote in the editor. The learner view shows a fallback until the host provides a resolver.',
  ],
  ['NgxEditorJs2MfeLoaderComponent', 'display-large', ''],
  ['HeaderBlockComponent', 'h2', 'Image settings'],
  [
    'ParagraphBlockComponent',
    'medium',
    'Add an image URL and description, then save to replace the placeholder.',
  ],
  ['NgxEditorJs2ImageComponent', 'center', ''],
];

export const samples = {
  'Templates & bindings': lesson,
  'Media & embeds': alternate,
  'Blank document': [['ParagraphBlockComponent', 'medium', '']],
} satisfies Record<string, Example[]>;

export type Sample = keyof typeof samples;

export function createDocument(name: Sample): NgxEditorJsBlock[] {
  return samples[name].map(([componentInstanceName, savedAction, dataClean], sortIndex) => ({
    blockId: name.replace(/[^a-z]/gi, '') + '-' + sortIndex,
    sortIndex,
    componentInstanceName,
    savedAction,
    dataClean,
  }));
}
