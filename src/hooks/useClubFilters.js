// External Components
import { useMemo, useState } from 'react'

// Internal Components
import { ALL_LEAGUES, filterClubs, VISIT_FILTERS } from '../utils/clubs'

// The Progress tab's filters, and the clubs they leave.
export function useClubFilters(clubs, visited) {
  const [filters, setFilters] = useState({ league: ALL_LEAGUES, visit: VISIT_FILTERS[0].value, search: '' })
  const shown = useMemo(() => filterClubs(clubs, visited, filters), [clubs, visited, filters])

  return { filters, shown, setFilter: changes => setFilters(prev => ({ ...prev, ...changes })) }
}
