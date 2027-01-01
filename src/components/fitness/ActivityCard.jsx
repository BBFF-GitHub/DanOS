// External Components
import { Pencil, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { EFFORT_LABELS, formatDuration, getActivityType } from '../../utils/fitness'
import { formatWeekdayDate } from '../../utils/dates'

export default function ActivityCard({ activity, onEdit, onDelete }) {
  const { id, type, date, duration, distance, distanceUnit, calories, effort, notes } = activity
  const { value, label, emoji } = getActivityType(type)

  return (
    <Card className="activity" data-activity={value}>
      <div className="activity-icon">{emoji}</div>
      <div className="activity-text">
        <div className="activity-heading">
          <span className="activity-type">{label}</span>
          {effort && <span className="activity-effort" data-effort={effort}>{EFFORT_LABELS[effort]}</span>}
        </div>
        <p className="activity-date">{formatWeekdayDate(new Date(date))}</p>
        <div className="activity-figures">
          {duration > 0 && <span>⏱ {formatDuration(duration)}</span>}
          {distance > 0 && <span>📍 {distance}{distanceUnit || 'km'}</span>}
          {calories > 0 && <span>🔥 {calories} kcal</span>}
        </div>
        {notes && <p className="activity-notes">{notes}</p>}
      </div>
      <div className="activity-actions">
        <button className="activity-action" onClick={() => onEdit(activity)}><Pencil size={12} /></button>
        <button className="activity-action" onClick={() => onDelete(id)}><Trash2 size={12} /></button>
      </div>
    </Card>
  )
}
