// External Components
import { useState } from 'react'
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'

// What's being worked on, which is saved with each session. It can be left blank.
export default function TaskPicker({ task, onChange }) {
  const [text, setText] = useState('')
  const newTask = text.trim()

  function save() {
    if (!newTask) return

    onChange(newTask)
    setText('')
  }

  if (task) {
    return (
      <div className="focus-task">
        <span className="focus-task-name">🎯 {task}</span>
        <button className="focus-task-clear" onClick={() => onChange('')}><X size={13} /></button>
      </div>
    )
  }

  return (
    <div className="focus-task-form">
      <input
        className="focus-task-input" value={text} onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && save()} placeholder="What are you working on? (optional)"
      />
      <Btn size="sm" onClick={save} disabled={!newTask}>Set</Btn>
    </div>
  )
}
