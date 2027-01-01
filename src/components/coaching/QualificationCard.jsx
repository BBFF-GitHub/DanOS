// External Components
import { ExternalLink, Pencil, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { formatFullDate } from '../../utils/dates'
import { getDaysLeft, getStatus } from '../../utils/qualifications'

const COMPLETE_PERCENT = 100
const TARGET_SOON_DAYS = 30

function Progress({ percent }) {
  return (
    <div className={`qualification-progress ${percent === COMPLETE_PERCENT ? 'is-complete' : ''}`}>
      <div className="qualification-progress-line">
        <span className="qualification-progress-label">Progress</span>
        <span className="qualification-progress-percent">{percent}%</span>
      </div>
      <div className="qualification-progress-bar">
        <div className="qualification-progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

function Target({ date }) {
  const daysLeft = getDaysLeft(date)
  if (daysLeft === null) return null

  return (
    <p className={`qualification-target ${daysLeft <= TARGET_SOON_DAYS ? 'is-soon' : ''}`}>
      🎯 Target: {formatFullDate(new Date(date))} ({daysLeft}d left)
    </p>
  )
}

export default function QualificationCard({ qualification, onEdit, onDelete, onNextStatus }) {
  const { id, title, category, provider, url, notes, targetDate, progress } = qualification
  const status = getStatus(qualification.status)

  return (
    <Card className="qualification" data-status={status.value}>
      <div className="qualification-header">
        <div className="qualification-heading">
          <p className="qualification-title">{title}</p>
          <div className="qualification-tags">
            <button className="qualification-status" onClick={() => onNextStatus(id)}>{status.label}</button>
            <span className="qualification-category">{category}</span>
          </div>
        </div>
        <div className="qualification-actions">
          {url && <a className="qualification-link" href={url} target="_blank" rel="noreferrer"><ExternalLink size={13} /></a>}
          <button className="qualification-action" onClick={() => onEdit(qualification)}><Pencil size={13} /></button>
          <button className="qualification-action" onClick={() => onDelete(id)}><Trash2 size={13} /></button>
        </div>
      </div>
      {provider && <p className="qualification-provider">🏛️ {provider}</p>}
      {progress > 0 && <Progress percent={progress} />}
      <Target date={targetDate} />
      {notes && <p className="qualification-notes">{notes}</p>}
    </Card>
  )
}
