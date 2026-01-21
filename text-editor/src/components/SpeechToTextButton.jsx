'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Mic, Square } from 'lucide-react';

const SpeechToTextButton = ({ quillRef, onChange }) => {
    const [isListening, setIsListening] = useState(false);
    const [speechSupported, setSpeechSupported] = useState(true);
    const recognitionRef = useRef(null);

    // Initialize speech recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn('Speech Recognition API not supported in this browser');
            setSpeechSupported(false);
            return;
        }

        try {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onstart = () => {
                setIsListening(true);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current.onresult = (event) => {
                let transcript = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    transcript += event.results[i][0].transcript;
                }

                if (quillRef.current && transcript.trim()) {
                    const range = quillRef.current.getSelection();
                    const index = range?.index || quillRef.current.getLength();
                    quillRef.current.insertText(index, ` ${transcript.trim()}`);
                    onChange(quillRef.current.root.innerHTML);
                }
            };

            recognitionRef.current.onerror = (event) => {
                setIsListening(false);
                if (event.error === 'network' || event.error === 'service-unavailable') {
                    setSpeechSupported(false);
                }
            };

            setSpeechSupported(true);
        } catch (error) {
            console.warn('Failed to initialize speech recognition:', error);
            setSpeechSupported(false);
        }

        return () => {
            if (recognitionRef.current) {
                try {
                    recognitionRef.current.abort();
                } catch (e) {
                    // Ignore abort errors
                }
            }
        };
    }, [quillRef, onChange]);

    const handleSpeechToggle = () => {
        if (!speechSupported || !recognitionRef.current) {
            console.warn('Speech recognition is not available');
            return;
        }

        try {
            if (isListening) {
                recognitionRef.current.stop();
                setIsListening(false);
            } else {
                recognitionRef.current.start();
            }
        } catch (error) {
            console.warn('Failed to toggle speech recognition:', error);
            setSpeechSupported(false);
        }
    };

    if (!speechSupported) {
        return null;
    }

    return (
        <button
            className={`toolbar-btn ${isListening ? 'listening' : ''}`}
            onClick={handleSpeechToggle}
            title="Speech to Text"
        >
            {isListening ? (
                <Square size={16} fill="currentColor" />
            ) : (
                <Mic size={16} />
            )}
        </button>
    );
};

export default SpeechToTextButton;