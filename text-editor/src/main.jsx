import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import TextEditor from "../src/components/TextEditor.jsx"
import SpeechToText from "../src/components/SpeechToText.jsx"
import VoiceTextEditor from './components/VoiceTextEditor.jsx'
import SmartEditor from './components/SmartEditor.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <>
    <TextEditor />
    <VoiceTextEditor />
    <SmartEditor />
  </>
  // </StrictMode>,
) 