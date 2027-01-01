// Internal Components
import { ALL } from '../../utils/f1Models'

const PACKED_OPTIONS = [
  { label: 'All', packed: null },
  { label: '🏠 Displayed', packed: false },
  { label: '📦 Packed', packed: true },
]

// Narrows down the table. onChange gets just the filters that changed.
export default function ModelFilters({ kind, teams, filters, onChange, shownCount }) {
  return (
    <div className="model-filters">
      <input
        className="model-filters-search" value={filters.search} onChange={e => onChange({ search: e.target.value })}
        placeholder={kind.searchHint}
      />
      <select className="model-filters-make" value={filters.make} onChange={e => onChange({ make: e.target.value })}>
        <option value={ALL}>All makes</option>
        {kind.makes.map(m => <option key={m} value={m}>{m}</option>)}
      </select>
      <select className="model-filters-size" value={filters.size} onChange={e => onChange({ size: e.target.value })}>
        <option value={ALL}>All scales</option>
        {kind.sizes.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      {kind.hasTeamFilter && (
        <select className="model-filters-team" value={filters.team} onChange={e => onChange({ team: e.target.value })}>
          <option value={ALL}>All</option>
          {teams.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      )}
      <div className="model-filters-packed">
        {PACKED_OPTIONS.map(({ label, packed }) => (
          <button
            key={label} className="model-filters-option" aria-pressed={filters.packed === packed}
            onClick={() => onChange({ packed })}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="model-filters-count">{shownCount} items</span>
    </div>
  )
}
