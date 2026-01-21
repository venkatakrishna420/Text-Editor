import React, { useState, useRef } from "react";

export default function SpeechToText() {
    const [recording, setRecording] = useState(false);
    const [audioURL, setAudioURL] = useState(null);
    const mediaRecorderRef = useRef(null);
    const chunksRef = useRef([]);

    const startRecording = async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            alert("Your browser does not support audio recording");
            return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        chunksRef.current = [];

        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                chunksRef.current.push(e.data);
            }
        };

        mediaRecorder.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: "audio/webm" });
            const url = URL.createObjectURL(blob);
            setAudioURL(url);
        };

        mediaRecorder.start();
        setRecording(true);
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            setRecording(false);
        }
    };

    return (
        <div className="p-4 border rounded-md max-w-md mx-auto">
            <h2 className="text-xl font-bold mb-2">Speech Recorder</h2>

            <div className="flex gap-2 mb-2">
                <button
                    className={`px-4 py-2 rounded ${recording ? "bg-red-500 text-white" : "bg-green-500 text-white"
                        }`}
                    onClick={recording ? stopRecording : startRecording}
                >
                    {recording ? "Stop Recording" : "Start Recording"}
                </button>
                <button
                    className="px-4 py-2 bg-gray-300 rounded"
                    onClick={() => setAudioURL(null)}
                >
                    Clear
                </button>
            </div>

            {audioURL && (
                <audio controls className="w-full mt-2">
                    <source src={audioURL} type="audio/webm" />
                    Your browser does not support the audio element.
                </audio>
            )}
        </div>
    );
}