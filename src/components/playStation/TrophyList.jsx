// Internal Components
import TrophyRow from './TrophyRow'
import { TROPHY_TYPES } from '../../utils/trophies'

// A game's trophies, grouped by type
export default function TrophyList({ game: { trophies = [], counts }, onToggle, onEdit, onDelete }) {
  const types = TROPHY_TYPES.filter(({ value }) => counts.byType[value].total > 0)

  return types.map(({ value, label, icon }) => (
    <div key={value} className="trophy-group">
      <div className="trophy-group-heading">
        <span className="trophy-group-icon">{icon}</span>
        <span className="trophy-group-label">{label}</span>
        <span className="trophy-group-count">({counts.byType[value].earned}/{counts.byType[value].total})</span>
      </div>
      <div className="trophy-group-list">
        {trophies.filter(t => t.type === value).map(trophy => (
          <TrophyRow
            key={trophy.id} trophy={trophy} icon={icon} onToggle={() => onToggle(trophy.id)} onEdit={() => onEdit(trophy)}
            onDelete={() => onDelete(trophy.id)}
          />
        ))}
      </div>
    </div>
  ))
}
