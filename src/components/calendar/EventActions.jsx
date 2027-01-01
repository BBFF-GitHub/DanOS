// External Components
import { Pencil, Trash2 } from 'lucide-react'

// The edit and delete buttons beside an event.
export default function EventActions({ event, iconSize, onEdit, onDelete }) {
  return (
    <div className="calendar-actions">
      <button className="calendar-action" onClick={() => onEdit(event)} title="Edit"><Pencil size={iconSize} /></button>
      <button className="calendar-action" onClick={() => onDelete(event.id)} title="Delete"><Trash2 size={iconSize} /></button>
    </div>
  )
}
