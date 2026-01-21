'use client';

import React, { useRef, useEffect, useState } from 'react';
import Quill from 'quill';
import EditorToolbar from './EditorToolbar';
import EmojiPickerComponent from './EmojiPickerComponent';
import SpeechToTextButton from './SpeechToTextButton';
import FileUploadButton from './FileUploadButton';
import MentionsSuggestions from './MentionsSuggestions';
import 'quill/dist/quill.snow.css';
import './SmartEditor.css';

const SmartEditor = ({
    value = '',
    onChange = () => { },
    placeholder = 'Start typing...',
    features = {
        bold: true,
        italic: true,
        bulletList: true,
        undoRedo: true,
        fontSize: true,
        speechToText: true,
        emoji: true,
        fileUpload: true,
        mentions: true,
    },
    mentions = [],
    onMention = null,
}) => {
    const editorRef = useRef(null);
    const quillRef = useRef(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [mentionSuggestions, setMentionSuggestions] = useState([]);
    const [showMentions, setShowMentions] = useState(false);
    const [mentionIndex, setMentionIndex] = useState(0);

    const modules = {
        toolbar: false, // We'll create a custom toolbar
    };

    // Initialize Quill editor
    useEffect(() => {
        if (!editorRef.current || quillRef.current) return;

        const editor = new Quill(editorRef.current, {
            theme: 'snow',
            placeholder: placeholder,
            modules: modules,
        });

        quillRef.current = editor;

        // Set initial value if provided
        if (value) {
            editor.root.innerHTML = value;
        }

        // Handle text changes and mention detection
        editor.on('text-change', () => {
            const content = editor.root.innerHTML;
            onChange(content);

            // Handle mention detection
            if (features.mentions) {
                const text = editor.getText();
                const lastAtSign = text.lastIndexOf('@');

                if (lastAtSign !== -1 && lastAtSign === text.length - 1) {
                    setShowMentions(true);
                    setMentionIndex(0);
                    setMentionSuggestions(mentions);
                } else if (lastAtSign !== -1) {
                    const searchText = text.substring(lastAtSign + 1).toLowerCase();
                    const filtered = mentions.filter((m) =>
                        m.name.toLowerCase().includes(searchText)
                    );
                    if (filtered.length > 0) {
                        setMentionSuggestions(filtered);
                        setShowMentions(true);
                    } else {
                        setShowMentions(false);
                    }
                } else {
                    setShowMentions(false);
                }
            }
        });

        return () => {
            if (quillRef.current) {
                quillRef.current = null;
            }
        };
    }, [features.mentions, mentions, onChange]);

    // Handle mention selection
    const selectMention = (mention) => {
        if (quillRef.current) {
            const text = quillRef.current.getText();
            const lastAtSign = text.lastIndexOf('@');

            if (lastAtSign !== -1) {
                quillRef.current.deleteText(lastAtSign, text.length - lastAtSign);
                quillRef.current.insertText(lastAtSign, `@${mention.name} `);
                onChange(quillRef.current.root.innerHTML);
            }
        }

        setShowMentions(false);
        if (onMention) {
            onMention(mention);
        }
    };

    return (
        <div className="smart-editor-container">
            <div className="smart-editor-wrapper">
                {/* Custom Toolbar */}
                <div className="toolbar-container">
                    <EditorToolbar features={features} quillRef={quillRef} />

                    {/* Additional Toolbar Items */}
                    <div className="toolbar-extra-items">
                        {features.speechToText && <SpeechToTextButton quillRef={quillRef} onChange={onChange} />}

                        {features.emoji && (
                            <EmojiPickerComponent
                                showEmojiPicker={showEmojiPicker}
                                onShowToggle={setShowEmojiPicker}
                                quillRef={quillRef}
                                onChange={onChange}
                            />
                        )}

                        {features.fileUpload && <FileUploadButton quillRef={quillRef} onChange={onChange} />}
                    </div>
                </div>

                {/* Quill Editor */}
                <div ref={editorRef} className="smart-editor" />

                {/* Mention Suggestions */}
                {features.mentions && (
                    <MentionsSuggestions
                        showMentions={showMentions}
                        mentionSuggestions={mentionSuggestions}
                        mentionIndex={mentionIndex}
                        onSelectMention={selectMention}
                        onMentionIndexChange={setMentionIndex}
                        onHideMentions={() => setShowMentions(false)}
                    />
                )}
            </div>
        </div>
    );
};

export default SmartEditor;