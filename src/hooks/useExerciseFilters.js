// External Components
import { useEffect, useMemo, useState } from 'react'

// Internal Components
import { ALL, filterExercises } from '../utils/exercises'

// Two columns of ten
const PAGE_SIZE = 20

// The Wheel of Decide leaves a muscle group here when it opens this page
const STARTING_GROUP_KEY = 'workoutGroup'

// Filters the exercises, easiest first, a page at a time.
export function useExerciseFilters() {
  const [filters, setFilters] = useState(() => ({
    group: sessionStorage.getItem(STARTING_GROUP_KEY) || ALL, type: ALL, difficulty: ALL, search: '',
  }))
  const [page, setPage] = useState(1)
  const matches = useMemo(() => filterExercises(filters), [filters])

  // Once it's been used, so the page opens on every group next time
  useEffect(() => sessionStorage.removeItem(STARTING_GROUP_KEY), [])

  function update(changes) {
    setFilters(prev => ({ ...prev, ...changes }))
    setPage(1)
  }

  return {
    filters, update, page, setPage,
    matchCount: matches.length,
    pageCount: Math.ceil(matches.length / PAGE_SIZE),
    shown: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  }
}
