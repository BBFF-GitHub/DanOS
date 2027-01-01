// Internal Components
import { PANTRY_FILTERS } from '../../utils/shopping'

export default function PantryFilters({ filters: { search, stock }, count, onChange }) {
  return (
    <div className="pantry-filters">
      <input
        className="pantry-filters-search" value={search} onChange={e => onChange({ search: e.target.value })}
        placeholder="Search pantry…"
      />
      <div className="pantry-filters-stock">
        {PANTRY_FILTERS.map(({ value, label }) => (
          <button key={value} className="pantry-filter" aria-pressed={stock === value} onClick={() => onChange({ stock: value })}>
            {label}
          </button>
        ))}
      </div>
      <span className="pantry-filters-count">{count} items</span>
    </div>
  )
}
