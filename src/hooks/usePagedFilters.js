// External Components
import { useMemo, useState } from 'react'

/**
 * Filters a list, a page at a time. filterItems gets the list and the filters, and must be the same function each time.
 * startingFilters can be a function, if they need working out.
 */
export function usePagedFilters(items, filterItems, startingFilters, pageSize) {
  const [filters, setFilters] = useState(startingFilters)
  const [selectedPage, setPage] = useState(1)
  const matches = useMemo(() => filterItems(items, filters), [items, filterItems, filters])
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize))

  // Deleting the last item on the last page leaves one page fewer
  const page = Math.min(selectedPage, pageCount)

  function update(changes) {
    setFilters(prev => ({ ...prev, ...changes }))
    setPage(1)
  }

  return {
    filters, update, matches, matchCount: matches.length, page, pageCount, setPage,
    shown: matches.slice((page - 1) * pageSize, page * pageSize),
  }
}
