import React, { useState, useEffect, useRef } from "react";

const VoiceTextEditor = () => {
    const [text, setText] = useState("");
    const [listening, setListening] = useState(false);
    const recognitionRef = useRef(null);

    useEffect(() => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech Recognition API not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.interimResults = true;
        recognition.continuous = false;

        recognition.onresult = (event) => {
            const transcript = Array.from(event.results)
                .map((result) => result[0].transcript)
                .join("");
            setText(transcript);
        };

        recognition.onend = () => {
            setListening(false);
        };

        recognitionRef.current = recognition;
    }, []);

    const handleListen = () => {
        if (!recognitionRef.current) return;

        if (listening) {
            recognitionRef.current.stop(); // Stop if already listening
        } else {
            try {
                recognitionRef.current.start(); // Start listening
                setListening(true);
            } catch (err) {
                console.error("Speech recognition start failed:", err);
            }
        }
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "300px" }}>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Speak something..."
                style={{ padding: "8px", fontSize: "16px", border: "2px solid black" }}
            />
            <button onClick={handleListen} style={{ padding: "8px", fontSize: "16px" }}>
                {listening ? "Stop Listening" : "Start Listening"}
            </button>
        </div>
    );
};

export default VoiceTextEditor;