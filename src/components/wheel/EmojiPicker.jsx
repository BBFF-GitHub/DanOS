// External Components
import { useState } from 'react'

// Internal Components
import { EMOJIS } from '../../utils/emojis'

export default function EmojiPicker({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [typed, setTyped] = useState('')

  function choose(emoji) {
    onChange(emoji)
    setIsOpen(false)
  }

  function chooseTyped(e) {
    if (e.key !== 'Enter' || !typed.trim()) return

    choose(typed.trim())
    setTyped('')
  }

  return (
    <div className="emoji-picker">
      <button className="emoji-picker-toggle" onClick={() => setIsOpen(!isOpen)}>{value}</button>
      {isOpen && (
        <div className="emoji-picker-menu">
          <input
            className="emoji-picker-input" value={typed} onChange={e => setTyped(e.target.value)} onKeyDown={chooseTyped}
            placeholder="Type or paste any emoji…" autoFocus
          />
          <div className="emoji-picker-options">
            {EMOJIS.map(emoji => (
              <button key={emoji} className="emoji-picker-option" onClick={() => choose(emoji)}>{emoji}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
