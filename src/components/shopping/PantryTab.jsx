// Internal Components
import EmptyList from '../EmptyList'
import PantryFilters from './PantryFilters'
import PantryForm from './PantryForm'
import PantryGroup from './PantryGroup'

// pantry comes from usePantry
export default function PantryTab({ pantry }) {
  const { itemForm, filters, setFilter, shownCount, groups } = pantry

  return (
    <div>
      <PantryForm itemForm={itemForm} />
      <PantryFilters filters={filters} count={shownCount} onChange={setFilter} />
      {groups.length === 0 && (
        <EmptyList emoji="📦" message="No pantry items yet." hint="Add items above to track your stock levels." />
      )}
      {groups.map(group => <PantryGroup key={group.category} group={group} pantry={pantry} />)}
    </div>
  )
}
