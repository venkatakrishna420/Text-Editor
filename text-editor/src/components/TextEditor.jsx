import { useState, useMemo } from 'react';
import SmartEditor from './SmartEditor';
import { Copy, Download } from 'lucide-react';
import { toast } from 'sonner';

const SAMPLE_MENTIONS = [
  { id: '1', name: 'John Doe' },
  { id: '2', name: 'Jane Smith' },
  { id: '3', name: 'Mike Johnson' },
  { id: '4', name: 'Sarah Williams' },
  { id: '5', name: 'Alex Brown' },
];

export default function TextEditor() {
  const [editorContent, setEditorContent] = useState('');
  const [features, setFeatures] = useState({
    bold: true,
    italic: true,
    bulletList: true,
    undoRedo: true,
    fontSize: true,
    speechToText: true,
    emoji: true,
    fileUpload: true,
    mentions: true,
  });

  const toggleFeature = (feature) => {
    setFeatures((prev) => ({
      ...prev,
      [feature]: !prev[feature],
    }));
  };

  const generateCodeSnippet = useMemo(() => {
    const enabled = Object.entries(features)
      .filter(([, v]) => v)
      .map(([k]) => `    ${k}: true,`)
      .join('\n');

    return `import SmartEditor from '@smart-text-editor/editor';

export default function MyComponent() {
  const [content, setContent] = useState('');

  return (
    <SmartEditor
      value={content}
      onChange={setContent}
      placeholder="Start typing..."
      features={{
${enabled}
      }}
    />
  );
}`;
  }, [features]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateCodeSnippet);
    toast.success('Code copied!');
  };

  const downloadCode = () => {
    const a = document.createElement('a');
    a.href = `data:text/plain;charset=utf-8,${encodeURIComponent(generateCodeSnippet)}`;
    a.download = 'SmartEditor-usage.jsx';
    a.click();
    toast.success('File downloaded!');
  };

  return (
    <main className="min-h-screen bg-white text-black px-6 py-12">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Header */}
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Smart Text Editor</h1>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            A configurable rich text editor with mentions, speech-to-text,
            emoji, uploads and more.
          </p>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Feature Panel */}
          <section className="sticky top-8  rounded-xl p-6 border border-neutral-800">
            <h2 className="text-xl font-semibold mb-4">Features</h2>

            <div className="space-y-3">
              {Object.entries(features).map(([name, enabled]) => (
                <label
                  key={name}
                  className="flex items-center gap-3 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={() => toggleFeature(name)}
                    className="h-4 w-4 accent-indigo-500"
                  />
                  <span className="capitalize text-sm">
                    {name.replace(/([A-Z])/g, ' $1')}
                  </span>
                </label>
              ))}
            </div>

            {/* Code Snippet */}
            <div className="mt-6">
              <h3 className="font-medium mb-2">Usage Code</h3>
              <pre className="div text-xs rounded-lg p-4 max-h-64 overflow-auto">
                {generateCodeSnippet}
              </pre>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={copyToClipboard}
                  className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg text-sm"
                >
                  <Copy size={16} /> Copy
                </button>
                <button
                  onClick={downloadCode}
                  className="flex-1 flex items-center justify-center gap-2 bg-neutral-700 hover:bg-neutral-600 py-2 rounded-lg text-sm"
                >
                  <Download size={16} /> Download
                </button>
              </div>
            </div>
          </section>

          {/* Editor */}
          <section className="lg:col-span-2  rounded-xl p-6 border border-neutral-800">
            <h2 className="text-xl font-semibold mb-1">Live Preview</h2>
            <p className="text-sm text-neutral-400 mb-4">
              Try typing <strong>@</strong> to mention users
            </p>

            <SmartEditor
              value={editorContent}
              onChange={setEditorContent}
              placeholder="Start typing..."
              features={features}
              mentions={SAMPLE_MENTIONS}
              onMention={(m) => console.log('Mentioned:', m)}
            />

            {editorContent && (
              <div className="mt-6">
                <h3 className="font-medium mb-2">Content Output</h3>
                <div
                  className="prose prose-invert max-w-none div p-4 rounded-lg"
                  dangerouslySetInnerHTML={{ __html: editorContent }}
                />
              </div>
            )}
          </section>
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-neutral-500">
          Built with Accio JOB
        </footer>
      </div>
    </main>
  );
}