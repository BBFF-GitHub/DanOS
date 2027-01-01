// External Components
import { ChevronDown, ChevronRight, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'

function getPercentDone({ total, done }) {
  return total > 0 ? Math.round((done / total) * 100) : 0
}

// A project's heading, which opens and closes the tasks inside it. counts is its entry from countTasks.
export default function ProjectCard({ project, counts, onToggle, onDelete, children }) {
  const { name, room, emoji, open } = project
  const Arrow = open ? ChevronDown : ChevronRight

  function handleDelete(event) {
    // A click on the heading itself opens or closes the project
    event.stopPropagation()
    onDelete()
  }

  return (
    <Card className={open ? 'reno-project is-open' : 'reno-project'}>
      <div className="reno-project-header" onClick={onToggle}>
        <Arrow className="reno-project-arrow" size={16} />
        <span className="reno-project-emoji">{emoji}</span>
        <div className="reno-project-text">
          <div className="reno-project-heading">
            <p className="reno-project-name">{name}</p>
            <span className="reno-project-room">{room}</span>
          </div>
          <div className="reno-project-progress">
            <div className="bt-meter reno-project-bar">
              <div className="bt-meter__fill" style={{ width: `${getPercentDone(counts)}%` }} />
            </div>
            <span className="reno-project-count">{counts.done}/{counts.total} done</span>
          </div>
        </div>
        <button className="reno-project-delete" onClick={handleDelete}><Trash2 size={14} /></button>
      </div>
      {open && children}
    </Card>
  )
}
