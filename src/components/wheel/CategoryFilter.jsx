// External Components
import { Filter } from 'lucide-react'

// Internal Components
import Card from '../Card'

function FilterButton({ isSelected, colour, onClick, children }) {
  return (
    <button
      className={`wheel-filter ${colour ? 'has-colour' : ''}`} aria-pressed={isSelected} style={{ '--wheel-colour': colour }}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

// Chooses which category is on the wheel. wheel comes from useWheelCategories.
export default function CategoryFilter({ wheel: { categories, allEntries, shownId, setShownId } }) {
  return (
    <Card className="wheel-filter-card">
      <div className="wheel-filter-heading">
        <Filter size={13} />
        <span>Filter by category</span>
      </div>
      <div className="wheel-filters">
        <FilterButton isSelected={shownId === null} onClick={() => setShownId(null)}>All ({allEntries.length})</FilterButton>
        {categories.map(({ id, emoji, name, colour, entries }) => (
          <FilterButton key={id} isSelected={shownId === id} colour={colour} onClick={() => setShownId(id)}>
            {emoji} {name} ({entries.length})
          </FilterButton>
        ))}
      </div>
    </Card>
  )
}
