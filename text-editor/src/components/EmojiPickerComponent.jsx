'use client';

import React, { useRef } from 'react';
import { Smile } from 'lucide-react';

const commonEmojis = ['😀', '😂', '❤️', '👍', '🔥', '✨', '🎉', '😍', '🙌', '💯', '👏', '🚀', '💡', '📝', '⭐'];

const EmojiPickerComponent = ({
    showEmojiPicker,
    onShowToggle,
    quillRef,
    onChange,
}) => {
    const emojiButtonRef = useRef(null);

    const handleEmojiSelect = (emoji) => {
        if (quillRef.current) {
            const range = quillRef.current.getSelection();
            const index = range?.index || quillRef.current.getLength();
            quillRef.current.insertText(index, emoji);
            onChange(quillRef.current.root.innerHTML);
            onShowToggle(false);
        }
    };

    return (
        <div className="toolbar-emoji-wrapper">
            <button
                ref={emojiButtonRef}
                className="toolbar-btn"
                onClick={() => onShowToggle(!showEmojiPicker)}
                title="Add Emoji"
            >
                <Smile size={16} />
            </button>
            {showEmojiPicker && (
                <div className="emoji-picker-container">
                    <div className="emoji-grid">
                        {commonEmojis.map((emoji) => (
                            <button
                                key={emoji}
                                className="emoji-btn"
                                onClick={() => handleEmojiSelect(emoji)}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmojiPickerComponent;