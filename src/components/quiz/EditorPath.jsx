// External Components
import { useState } from 'react'

const FILE_PATH = 'V:\\Code\\DanOS\\src\\quizChallenges.js'
const COPIED_MESSAGE_MS = 1500

// Where to change a team's line-up, as the form can't
export default function EditorPath() {
  const [isCopied, setIsCopied] = useState(false)

  async function copyPath() {
    await navigator.clipboard.writeText(FILE_PATH)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), COPIED_MESSAGE_MS)
  }

  return (
    <div className="editor-path">
      <p className="editor-path-about">
        For formation questions, editing the answer name, hint and fact is supported here.
        For full lineup changes, open the file in your editor:
      </p>
      <div className="editor-path-file">
        <code className="editor-path-name">{FILE_PATH}</code>
        <button className="editor-path-copy" onClick={copyPath}>{isCopied ? '✓ Copied!' : '📋 Copy path'}</button>
      </div>
      <p className="editor-path-tip">
        Tip: In VS Code press <kbd className="editor-path-key">Ctrl+P</kbd> and paste the path to jump straight to the file.
      </p>
    </div>
  )
}
