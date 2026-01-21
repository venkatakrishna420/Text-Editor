# API Documentation

Complete API reference for the Speech-to-Text Editor library.

## Components

### RichTextEditor

The main editor component combining Quill with speech-to-text and mention support.

```jsx
import { RichTextEditor } from "speech-to-text-editor";

<RichTextEditor
  ref={editorRef}
  placeholder="Start typing..."
  features={{ speechToText: true, mentions: true }}
  onContentChange={(content) => console.log(content)}
/>;
```

#### Props

##### `placeholder?: string`

Placeholder text shown when editor is empty.

- Default: `"Start typing..."`
- Type: `string`

##### `features?: Object`

Feature configuration object.

```ts
{
  speechToText: boolean; // Enable/disable speech input
  mentions: boolean; // Enable/disable @mentions
  formatting: boolean; // Enable/disable text formatting
  undo: boolean; // Enable/disable undo
  redo: boolean; // Enable/disable redo
}
```

##### `onContentChange?: (content: EditorContent) => void`

Called when editor content changes.

```ts
type EditorContent = {
  html: string; // Rendered HTML content
  content: any; // Quill Delta format
};
```

##### `mentions?: Array<{id: string, label: string}>`

Available mentions for autocomplete.

```ts
[
  { id: "1", label: "Alice Johnson" },
  { id: "2", label: "Bob Smith" },
];
```

##### `onMentionTrigger?: (data: {index: number, text: string}) => void`

Called when user types `@` character.

- `index`: Cursor position
- `text`: Current editor text

##### `className?: string`

CSS class for styling the container.

##### `style?: React.CSSProperties`

Inline styles for the container.

##### `readOnly?: boolean`

Disable editing.

- Default: `false`

#### Ref Methods

Access editor functionality through ref:

```jsx
const editorRef = useRef(null);

// Get current HTML
const html = editorRef.current.getHTML();

// Insert text at cursor
editorRef.current.insertText("Hello ");

// Speech control
editorRef.current.startSpeech();
editorRef.current.stopSpeech();

// Selection management
const selection = editorRef.current.getSelection();
editorRef.current.setSelection(0, 10);

// Access Quill directly
const quill = editorRef.current.getQuill();
```

## Hooks

### useEditor

Manage Quill editor instances with easy API access.

```jsx
import { useEditor } from "speech-to-text-editor";

const {
  editorRef,
  quillRef,
  isReady,
  getContent,
  getHTML,
  setContent,
  setHTML,
  insertText,
  insertEmbed,
  getSelection,
  setSelection,
} = useEditor(options);
```

#### Parameters

##### `options?: Object`

Quill configuration options:

```ts
{
  theme: 'snow' | 'bubble'
  modules: Object           // Quill modules
  formats: string[]         // Allowed formats
  [key]: any               // Any Quill option
}
```

#### Return Values

##### `editorRef: RefObject<HTMLDivElement>`

Container element for Quill.

##### `quillRef: RefObject<Quill>`

Direct access to Quill instance.

##### `isReady: boolean`

Indicates if editor is initialized.

##### `getContent(): Delta`

Get content in Quill Delta format.

##### `getHTML(): string`

Get content as HTML string.

##### `setContent(content: Delta): void`

Set content from Delta format.

##### `setHTML(html: string): void`

Set content from HTML string.

##### `insertText(index: number, text: string, formats?: Object): void`

Insert text with optional formatting.

##### `insertEmbed(index: number, type: string, value: any): void`

Insert embedded content (images, videos, etc).

##### `getSelection(): Range | null`

Get current cursor/selection position.

##### `setSelection(index: number, length?: number): void`

Set cursor or selection range.

### useSpeechRecognition

Web Speech API integration with state management.

```jsx
import { useSpeechRecognition } from "speech-to-text-editor";

const {
  isListening,
  transcript,
  interimTranscript,
  error,
  isSupported,
  startListening,
  stopListening,
  abortListening,
  resetTranscript,
} = useSpeechRecognition(options);
```

#### Parameters

##### `options?: Object`

Speech recognition configuration:

```ts
{
  language: string; // Default: 'en-US'
  continuous: boolean; // Default: true
  interimResults: boolean; // Default: true
}
```

#### Return Values

##### `isListening: boolean`

Whether recognition is currently active.

##### `transcript: string`

Final recognized text from current session.

##### `interimTranscript: string`

Temporary transcript while listening.

##### `error: string | null`

Error message if recognition failed.

##### `isSupported: boolean`

Browser supports Web Speech API.

##### `startListening(): void`

Start speech recognition.

##### `stopListening(): void`

Stop recording (finalize transcript).

##### `abortListening(): void`

Abort recognition and discard transcript.

##### `resetTranscript(): void`

Clear current transcript.

### useFeatureToggle

Dynamic feature management without rebuilds.

```jsx
import { useFeatureToggle } from "speech-to-text-editor";

const { features, toggleFeature, setFeature, isEnabled } =
  useFeatureToggle(initialFeatures);
```

#### Parameters

##### `initialFeatures?: Object`

Initial feature state:

```ts
{
  speechToText: boolean
  mentions: boolean
  formatting: boolean
  undo: boolean
  redo: boolean
  [key]: boolean
}
```

#### Return Values

##### `features: Object`

Current feature state object.

##### `toggleFeature(name: string): void`

Toggle feature on/off.

##### `setFeature(name: string, enabled: boolean): void`

Set feature to specific state.

##### `isEnabled(name: string): boolean`

Check if feature is enabled.

## Modules

### MentionBlot

Custom Quill Blot for @mention support.

```jsx
import { MentionBlot } from "speech-to-text-editor";

// Automatically registered with Quill
```

#### Features

- Styled mention rendering
- Data attributes for mention tracking
- Click handlers support

### SpeechToTextModule

Quill module for speech integration.

```jsx
import { SpeechToTextModule } from "speech-to-text-editor";

// Registered as 'modules/speechToText'
new Quill("#editor", {
  modules: {
    speechToText: {
      language: "en-US",
      continuous: true,
    },
  },
});
```

#### Methods

##### `startListening(): void`

Begin speech recognition.

##### `stopListening(): void`

Stop recognition.

##### `abortListening(): void`

Cancel recognition.

##### `insertText(text: string): void`

Insert text at cursor position.

#### Events

- `speech-start`: Recognition started
- `speech-end`: Recognition ended
- `speech-interim`: Interim results available
- `speech-error`: Error occurred

## Type Definitions

### EditorContent

```ts
type EditorContent = {
  html: string;
  content: any;
};
```

### Mention

```ts
type Mention = {
  id: string;
  label: string;
};
```

### Range

```ts
type Range = {
  index: number;
  length: number;
};
```

### Delta

```ts
type Delta = {
  ops: Array<{
    insert?: string | Object;
    delete?: number;
    retain?: number;
    attributes?: Object;
  }>;
};
```

## Events

### Editor Events

Listen to editor events through Quill instance:

```jsx
const quill = editorRef.current.getQuill();

quill.on("text-change", (delta, oldDelta, source) => {
  console.log("Content changed");
});

quill.on("selection-change", (range, oldRange, source) => {
  console.log("Selection changed");
});
```

### Speech Events

Listen through Quill or custom handlers:

```jsx
quill.on("speech-start", () => console.log("Started"));
quill.on("speech-end", () => console.log("Stopped"));
quill.on("speech-interim", (text) => console.log("Interim:", text));
quill.on("speech-error", (error) => console.log("Error:", error));
```

## Configuration Examples

### Minimal Setup

```jsx
<RichTextEditor />
```

### Full Featured

```jsx
<RichTextEditor
  placeholder="Write something..."
  features={{
    speechToText: true,
    mentions: true,
    formatting: true,
    undo: true,
    redo: true,
  }}
  mentions={users}
  onContentChange={(content) => {
    console.log(content.html);
  }}
  onMentionTrigger={showMentions}
/>
```

### Read-Only

```jsx
<RichTextEditor readOnly={true} style={{ opacity: 0.8 }} />
```

## Browser Compatibility

| Feature         | Chrome | Firefox | Safari | Edge |
| --------------- | ------ | ------- | ------ | ---- |
| Quill Editor    | ✅     | ✅      | ✅     | ✅   |
| Web Speech API  | ✅     | ⚠️      | ✅     | ✅   |
| @Mentions       | ✅     | ✅      | ✅     | ✅   |
| Feature Toggles | ✅     | ✅      | ✅     | ✅   |

⚠️ Firefox requires feature flag or polyfill

## Performance Tips

1. **Lazy load the editor**

   ```jsx
   const Editor = dynamic(() => import("./RichTextEditor"), { ssr: false });
   ```

2. **Memoize callbacks**

   ```jsx
   const handleChange = useCallback((content) => {...}, [])
   ```

3. **Debounce content changes**

   ```jsx
   const debouncedChange = useDebouncedCallback(handleChange, 300);
   ```

4. **Use read-only mode for display**
   ```jsx
   <RichTextEditor readOnly={true} />
   ```

## Migration Guide

### From Quill Directly

```jsx
// Before
const quill = new Quill('#editor', { theme: 'snow' })

// After
const { quillRef, isReady } = useEditor()
const editorRef = useEditor().editorRef
<RichTextEditor ref={editorRef} />
```

### Adding Features

```jsx
// Before
// No speech support, manual mention handling

// After
<RichTextEditor
  features={{ speechToText: true, mentions: true }}
  onMentionTrigger={handleMentions}
/>
```