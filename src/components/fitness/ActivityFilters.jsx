// External Components
import { useMemo } from 'react'

// Internal Components
import { ACTIVITY_TYPES, ALL, DATE_RANGES } from '../../utils/fitness'

// Narrows the activities down by date and type. Only types with something logged are offered.
export default function ActivityFilters({ activities, activityFilters: { filters, update } }) {
  const loggedTypes = useMemo(() => new Set(activities.map(a => a.type)), [activities])

  return (
    <div className="activity-filters">
      <div className="activity-filters-group">
        {DATE_RANGES.map(({ value, label }) => (
          <button
            key={value} className="activity-filter" aria-pressed={filters.range === value}
            onClick={() => update({ range: value })}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="activity-filters-group activity-filters-types">
        <button className="activity-filter" aria-pressed={filters.type === ALL} onClick={() => update({ type: ALL })}>
          All types
        </button>
        {ACTIVITY_TYPES.filter(t => loggedTypes.has(t.value)).map(({ value, label, emoji }) => (
          <button
            key={value} className="activity-filter" data-activity={value} aria-pressed={filters.type === value}
            onClick={() => update({ type: value })}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  )
}
