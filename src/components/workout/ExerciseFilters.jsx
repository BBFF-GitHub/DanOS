// Internal Components
import { ALL, DIFFICULTY_LABELS, TYPE_LABELS } from '../../utils/exercises'

const TYPE_OPTIONS = [
  { value: ALL, label: 'All' },
  ...Object.entries(TYPE_LABELS).map(([value, label]) => ({ value, label })),
]
const DIFFICULTY_OPTIONS = [
  { value: ALL, label: 'All levels' },
  ...Object.entries(DIFFICULTY_LABELS).map(([value, label]) => ({ value: Number(value), label })),
]

// Narrows down the exercises. onChange gets just the filters that changed.
export default function ExerciseFilters({ filters: { search, type, difficulty }, onChange, matchCount }) {
  return (
    <div className="exercise-filters">
      <input
        className="exercise-filters-search" value={search} onChange={e => onChange({ search: e.target.value })}
        placeholder="Search exercises or muscles…"
      />
      <div className="exercise-filters-options">
        {TYPE_OPTIONS.map(({ value, label }) => (
          <button key={value} className="exercise-filter" aria-pressed={type === value} onClick={() => onChange({ type: value })}>
            {label}
          </button>
        ))}
      </div>
      <div className="exercise-filters-options">
        {DIFFICULTY_OPTIONS.map(({ value, label }) => (
          <button
            key={value} className="exercise-filter" data-difficulty={value === ALL ? undefined : value} aria-pressed={difficulty === value}
            onClick={() => onChange({ difficulty: value })}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="exercise-filters-count">{matchCount} exercises</span>
    </div>
  )
}
