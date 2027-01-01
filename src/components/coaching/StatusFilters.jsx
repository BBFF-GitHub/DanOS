// Internal Components
import { STATUSES } from '../../utils/qualifications'

// Picks which status to show. selected is null when showing them all.
export default function StatusFilters({ counts, selected, onSelect }) {
  return (
    <div className="coaching-filters">
      <button className="coaching-filter" aria-pressed={!selected} onClick={() => onSelect(null)}>All statuses</button>
      {STATUSES.map(s => (
        <button
          key={s.value} className="coaching-filter" data-status={s.value} aria-pressed={selected === s.value}
          onClick={() => onSelect(s.value)}
        >
          {s.label} ({counts[s.value] || 0})
        </button>
      ))}
    </div>
  )
}
