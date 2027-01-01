// External Components
import { Trash2 } from 'lucide-react'

// Internal Components
import { formatDayMonth } from '../../utils/dates'

// A sticky note on the wall
export default function IdeaNote({ idea, onEdit, onDelete }) {
  const { id, title, body, tag, colour, createdAt } = idea

  return (
    <div className="idea" data-note-colour={colour}>
      <div className="idea-header">
        <span className="idea-tag">{tag}</span>
        <div className="idea-actions">
          <button className="idea-action" onClick={() => onEdit(idea)}>✏️</button>
          <button className="idea-action" onClick={() => onDelete(id)}><Trash2 size={11} /></button>
        </div>
      </div>
      <p className="idea-title">{title}</p>
      {body && <p className="idea-body">{body}</p>}
      <p className="idea-date">{formatDayMonth(new Date(createdAt))}</p>
    </div>
  )
}
