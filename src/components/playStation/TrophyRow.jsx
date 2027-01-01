// External Components
import { Pencil, Trash2 } from 'lucide-react'

// Internal Components
import { formatFullDate } from '../../utils/dates'

// One trophy. Its name stays secret if it's a hidden one that hasn't been earned.
export default function TrophyRow({ trophy, icon, onToggle, onEdit, onDelete }) {
  const { name, description, type, earned, hidden, iconUrl, earnedAt } = trophy
  const isSecret = hidden && !earned

  return (
    <div className={`trophy ${earned ? 'is-earned' : ''} ${isSecret ? 'is-secret' : ''}`} data-trophy={type}>
      {iconUrl && earned
        ? <img className="trophy-image" src={iconUrl} alt="" />
        : <button className="trophy-toggle" onClick={onToggle}>{earned ? icon : '⬜'}</button>}
      <div className="trophy-text">
        <p className="trophy-name">{isSecret ? '🔒 Hidden trophy' : name}</p>
        {!isSecret && description && <p className="trophy-description">{description}</p>}
        {earnedAt && <p className="trophy-date">Earned {formatFullDate(new Date(earnedAt))}</p>}
      </div>
      <div className="trophy-actions">
        {!iconUrl && <button className="trophy-action trophy-undo" onClick={onToggle}>{earned ? 'Undo' : '✓'}</button>}
        <button className="trophy-action" onClick={onEdit}><Pencil size={12} /></button>
        <button className="trophy-action" onClick={onDelete}><Trash2 size={12} /></button>
      </div>
    </div>
  )
}
