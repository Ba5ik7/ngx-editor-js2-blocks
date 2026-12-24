# Ngx-EditorJs2 Blocks

DEMO: [https://ba5ik7.github.io/ngx-editor-js2-blocks](https://ba5ik7.github.io/ngx-editor-js2-blocks)

This repository contains custom blocks for [Ngx-EditorJs2](https://github.com/Ba5ik7/ngx-editorjs2). These blocks extend the editor with additional content types that can be used within the editor environment.

## Local Workshop preview

With `ngx-editorjs2` checked out beside this repository and dependencies installed in both, run `npm run preview:workshop`. It builds the editor and seven add-ons, then starts the [demo](http://localhost:4201). Rebuild and restart after changing libraries. The demo uses the sibling editor build when available and falls back to the installed editor package in a standalone checkout.

Switch between Academy and Rewind in light or dark mode. Edit beside the learner view or switch views on narrow screens. Use **Apply** for diagrams and **Save** for images, embeds and quizzes. **Load sample** includes a media example with an empty embed. The learner view requires a host resolver for approved embeds.

**Restore previous** recovers the last document after loading or clearing. **Save JSON** downloads the current blocks as `lesson.json`. Only the theme preference persists across reloads.

## Available Blocks

- **Blockquotes** – style quoted text with multiple display sizes.
- **Codemirror** – embed a CodeMirror editor for code snippets.
- **Image** – edit a URL and title with a live preview and alignment controls.
- **MermaidJS** – render [Mermaid](https://mermaid.js.org/) diagrams inside the editor.
- **MFE Loader** – load micro front‑end modules using Module Federation.
- **Panel** – info, note, tip, and warning panels.
- **Pop Quiz** – create interactive quiz questions.

All of these packages work alongside [Ngx-Editor-Js2](https://www.npmjs.com/package/@tmdjr/ngx-editor-js2).

## Read-only rendering

Each package exports a standalone `NgxEditorJs2…ClientComponent` next to its editor component.
Bind the saved block's `dataClean` to `value` and its optional `savedAction` to `savedAction`.
No editor registration, form group, save callback, or editor services are needed.
The packages declare `@tmdjr/ngx-editor-js2` (`^21.1.0`) as a peer dependency because their entry points also export the editor components.

| Package suffix | Client export | Selector suffix |
| --- | --- | --- |
| `blockquotes` | `NgxEditorJs2BlockquotesClientComponent` | `blockquotes-client` |
| `codemirror` | `NgxEditorJs2CodemirrorClientComponent` | `codemirror-client` |
| `image` | `NgxEditorJs2ImageClientComponent` | `image-client` |
| `mermaidjs` | `NgxEditorJs2MermaidjsClientComponent` | `mermaidjs-client` |
| `mfe-loader` | `NgxEditorJs2MfeLoaderClientComponent` | `mfe-loader-client` |
| `panel` | `NgxEditorJs2PanelClientComponent` | `panel-client` |
| `pop-quiz` | `NgxEditorJs2PopQuizClientComponent` | `pop-quiz-client` |

For example, import `NgxEditorJs2ImageClientComponent` from `@tmdjr/ngx-editor-js2-image`
and add it to your standalone component's `imports`:

```html
<ngx-editor-js2-image-client
  [value]="block.dataClean"
  [savedAction]="block.savedAction"
/>
```

### Rendering a saved document or custom blocks

This repository supplies only the seven add-on renderers, not a core document viewer
or Header and Paragraph clients. In a host that handles the built-ins, use an
Angular `NgComponentOutlet` to dispatch the add-ons and your custom components by
the **saved editor** `componentInstanceName`. Pass the same two inputs to custom
clients, and sort a copy of the saved block array rather than mutating it.

```ts
// Add your own built-in/custom renderers (if available) and other add-ons to this map.
readonly renderers = new Map<string, Type<unknown>>([
  ['NgxEditorJs2ImageComponent', NgxEditorJs2ImageClientComponent],
]);
readonly orderedBlocks = computed(() =>
  [...this.blocks()].sort((a, b) => a.sortIndex - b.sortIndex),
);
```

```html
@for (block of orderedBlocks(); track block.blockId) {
  @if (renderers.get(block.componentInstanceName); as renderer) {
    <ng-container *ngComponentOutlet="renderer; inputs: {
      value: block.dataClean, savedAction: block.savedAction
    }" />
  } @else {
    <p>Unsupported block: {{ block.componentInstanceName }}</p>
  }
}
```

Import `NgComponentOutlet` from `@angular/common` for this template. The demo's
**Read only** pane renders the lesson from editor snapshots. Quiz answers
are local to each client instance and do not change the saved quiz. CodeMirror
supports highlighting and selection/copy, without editing.

Mermaid uses the host's existing strict configuration, refuses to render if its
security settings are not protected, and displays the generated SVG as an image,
not interactive markup. Keep the site's Mermaid security configuration fixed
while diagrams are rendering. A site CSP must permit `data:` images for diagrams.

MFE Loader does not fetch a saved URL on its own. To enable trusted embeds,
provide `NGX_EDITOR_JS2_MFE_CLIENT_RESOLVER` from `@tmdjr/ngx-editor-js2-mfe-loader`.
The resolver receives `{url, remoteName, exposedModule}` and can return an Angular
component type or a promise of one. Return `undefined` for unapproved entries.
For example, match all three fields against an application-owned allowlist before
returning a local component or loading an approved remote. The component runs
with the application's privileges and should expose viewer behavior only.

## Getting Started

### Installation, Building, and Running

To use the blocks in your project, clone the repository and install the dependencies:

```sh
# Clone the repo
git clone https://github.com/Ba5ik7/ngx-editor-js2-blocks.git

# Navigate to the project directory
cd ngx-editor-js2-blocks

# Install dependencies
npm install

# Build All Libraries
npm run build-all-libraries

# Serve Demo Application
npm run watch-demo

# Visit localhost:4201
```

## Creating a Custom Block

To create a new block, implement the `BlockComponent` interface as shown below.

For a step‑by‑step example, see [docs/create-panel-block.md](docs/create-panel-block.md) to build a panel block similar to Atlassian Confluence panels.

### BlockComponent Interface

Each block must implement the following interface:

```typescript
export interface BlockComponent {
  sortIndex: InputSignal<number>;
  componentInstanceName: string;
  formControlName: InputSignal<string>;
  formGroup: InputSignal<FormGroup>;
  blockOptionActions: InputSignal<BlockOptionAction[]>;
  savedAction: Signal<string>;
  actionCallback?: (action: string) => void;
}
```

### BlockComponent Properties

| Property              | Type                              | Description |
|-----------------------|---------------------------------|-------------|
| `sortIndex`          | `InputSignal<number>`           | The index position of the block within the editor. |
| `componentInstanceName` | `string`                   | The unique identifier for the block component. |
| `formControlName`     | `InputSignal<string>`          | The form control name for binding. |
| `formGroup`          | `InputSignal<FormGroup>`       | The form group containing this block. |
| `blockOptionActions` | `InputSignal<BlockOptionAction[]>` | A list of available block actions. |
| `savedAction`        | `Signal<string>`               | Stores the currently selected action. |
| `actionCallback`     | `(action: string) => void`     | Function to execute when an action is triggered. |

### BlockOptionAction Interface

Each block can have a set of toolbar options defined using `BlockOptionAction`. These define the actions available for formatting or customization.

```typescript
export interface BlockOptionAction {
  action: string;
  icon?: string;
  text?: string;
}
```

### Styling Considerations

For the toolbar floating action button (`toolbarFab`) to work correctly, add the following SCSS styles inside your block component’s `:host` selector:

```scss
:host {
  display: block;
  position: relative;
}
```

### Required Directives Explained

Your block component should include the following directives:

```html
<p
  controlAccessor
  contentEditable
  toolbarFab
  cleanPasteData
  [ngClass]="savedAction()"
  [defaultValue]="formGroup().get(formControlName())?.value"
  [actionCallback]="actionCallbackBind"
  [autofocus]="autofocus()"
  [blockOptionActions]="blockOptionActions()"
  [formControlName]="formControlName()"
  [componentContextPositionIndex]="sortIndex()"
></p>
```

#### Directive Breakdown
- **`controlAccessor`** → Provides reactive form control binding.
- **`contentEditable`** → Makes the block content editable.
- **`toolbarFab`** → Enables floating action toolbar behavior.
- **`cleanPasteData`** → Cleans up pasted content to remove unwanted formatting.
- **`[ngClass]`** → Binds styling based on the selected action.
- **`[defaultValue]`** → Sets the initial content from the form control.
- **`[actionCallback]`** → Registers the action handler.
- **`[autofocus]`** → Automatically focuses the block on creation.
- **`[blockOptionActions]`** → Passes available toolbar actions.
- **`[formControlName]`** → Links the component to the form field.
- **`[componentContextPositionIndex]`** → Keeps track of the block’s order.

## Usage

Once your block component is implemented, you can integrate it into Ngx-EditorJs2 by importing and registering it in the provider `NGX_EDITORJS_OPTIONS` Consumer Supported Blocks array.

```ts
import { NGX_EDITORJS_OPTIONS } from '@tmdjr/ngx-editor-js2';
import { NgxEditorJs2ImageComponent } from '@tmdjr/ngx-editor-js2-image';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: NGX_EDITORJS_OPTIONS,
      useValue: {
        consumerSupportedBlocks: [
          {
            // Customize the block name.
            name: 'Image',
            component: NgxEditorJs2ImageComponent,
            // Must match the component name.
            componentInstanceName: 'NgxEditorJs2ImageComponent',
          },
        ],
      },
    },
  ],
};
```

## Contributing

Feel free to submit pull requests to enhance or add new block components.

## License

MIT License © 2025 [Wesley DuSell](https://github.com/ba5ik7)