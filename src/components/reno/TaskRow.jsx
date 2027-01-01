// External Components
import { CheckCircle2, Circle, Pencil, Trash2 } from 'lucide-react'

export default function TaskRow({ task: { text, priority, notes, done }, onToggle, onEdit, onDelete }) {
  return (
    <div className={done ? 'reno-task is-done' : 'reno-task'}>
      <button className="reno-task-toggle" onClick={onToggle}>
        {done ? <CheckCircle2 size={16} /> : <Circle size={16} />}
      </button>
      <span className="reno-task-priority" data-priority={priority} />
      <p className="reno-task-text">{text}</p>
      {notes && <span className="reno-task-notes">{notes}</span>}
      <button className="reno-task-action" onClick={onEdit}><Pencil size={12} /></button>
      <button className="reno-task-action" onClick={onDelete}><Trash2 size={12} /></button>
    </div>
  )
}
