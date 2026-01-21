'use client';

import React, { useRef } from 'react';
import { Paperclip } from 'lucide-react';

const FileUploadButton = ({ quillRef, onChange }) => {
    const fileInputRef = useRef(null);

    const handleFileUpload = (event) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();

            reader.onload = (e) => {
                if (quillRef.current) {
                    const range = quillRef.current.getSelection();
                    const index = range?.index || quillRef.current.getLength();

                    if (file.type.startsWith('image/')) {
                        quillRef.current.insertEmbed(index, 'image', e.target?.result);
                    } else {
                        quillRef.current.insertText(index, `[${file.name}]`);
                    }
                    onChange(quillRef.current.root.innerHTML);
                }
            };

            reader.readAsDataURL(file);
        }
    };

    return (
        <>
            <button
                className="toolbar-btn"
                onClick={() => fileInputRef.current?.click()}
                title="Upload File"
            >
                <Paperclip size={16} />
            </button>
            <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                accept="image/*,.pdf,.doc,.docx,.txt"
            />
        </>
    );
};

export default FileUploadButton;