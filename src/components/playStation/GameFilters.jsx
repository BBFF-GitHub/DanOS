// Internal Components
import { ALL_PLATFORMS, PLATFORMS, PROGRESS_FILTERS } from '../../utils/trophies'

function FilterButton({ isSelected, onSelect, children }) {
  return (<button className="game-filter" aria-pressed={isSelected} onClick={onSelect}>{children}</button>)
}

export default function GameFilters({ filters, onChange }) {
  return (
    <div className="game-filters">
      <input
        className="game-filters-search" value={filters.search} onChange={e => onChange({ search: e.target.value })}
        placeholder="Search games…"
      />
      <div className="game-filters-platforms">
        {[ALL_PLATFORMS, ...PLATFORMS].map(platform => (
          <FilterButton key={platform} isSelected={filters.platform === platform} onSelect={() => onChange({ platform })}>
            {platform}
          </FilterButton>
        ))}
      </div>
      <div className="game-filters-progress">
        {PROGRESS_FILTERS.map(({ value, label }) => (
          <FilterButton key={value} isSelected={filters.progress === value} onSelect={() => onChange({ progress: value })}>
            {label}
          </FilterButton>
        ))}
      </div>
    </div>
  )
}
