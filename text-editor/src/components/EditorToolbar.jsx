'use client';

import React from 'react';

const EditorToolbar = ({ features, quillRef }) => {
    return (
        <div className="smart-editor-toolbar">
            {features.bold && (
                <button
                    className="toolbar-btn"
                    onClick={() => {
                        if (quillRef.current) {
                            const format = quillRef.current.getFormat();
                            quillRef.current.format('bold', !format.bold);
                        }
                    }}
                    title="Bold"
                >
                    <strong>B</strong>
                </button>
            )}

            {features.italic && (
                <button
                    className="toolbar-btn"
                    onClick={() => {
                        if (quillRef.current) {
                            const format = quillRef.current.getFormat();
                            quillRef.current.format('italic', !format.italic);
                        }
                    }}
                    title="Italic"
                >
                    <em>I</em>
                </button>
            )}

            {features.bulletList && (
                <button
                    className="toolbar-btn"
                    onClick={() => {
                        if (quillRef.current) {
                            const format = quillRef.current.getFormat();
                            quillRef.current.format('list', format.list === 'bullet' ? false : 'bullet');
                        }
                    }}
                    title="Bullet List"
                >
                    ●
                </button>
            )}

            {features.fontSize && (
                <select
                    className="toolbar-select"
                    onChange={(e) => {
                        if (quillRef.current) {
                            quillRef.current.format('size', e.target.value);
                        }
                    }}
                    title="Font Size"
                >
                    <option value="">Normal</option>
                    <option value="small">Small</option>
                    <option value="large">Large</option>
                    <option value="huge">Huge</option>
                </select>
            )}

            {features.undoRedo && (
                <>
                    <button
                        className="toolbar-btn"
                        onClick={() => {
                            if (quillRef.current?.history) {
                                quillRef.current.history.undo();
                            }
                        }}
                        title="Undo"
                    >
                        ↶
                    </button>
                    <button
                        className="toolbar-btn"
                        onClick={() => {
                            if (quillRef.current?.history) {
                                quillRef.current.history.redo();
                            }
                        }}
                        title="Redo"
                    >
                        ↷
                    </button>
                </>
            )}
        </div>
    );
};

export default EditorToolbar;