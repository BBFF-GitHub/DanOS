// External Components
import { useMemo, useState } from 'react'

// Internal Components
import { ALL, filterActivities } from '../utils/fitness'

// Two columns of ten
const PAGE_SIZE = 20

// Filters the activities by type and date, newest first, a page at a time.
export function useActivityFilters(activities) {
  const [filters, setFilters] = useState({ type: ALL, range: ALL })
  const [selectedPage, setPage] = useState(1)
  const matches = useMemo(() => filterActivities(activities, filters), [activities, filters])
  const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE))

  // Deleting the last activity on the last page leaves one page fewer
  const page = Math.min(selectedPage, pageCount)

  function update(changes) {
    setFilters(prev => ({ ...prev, ...changes }))
    setPage(1)
  }

  return {
    filters, update, matches, page, pageCount, setPage,
    shown: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  }
}
