// External Components
import { useEffect } from 'react'

// Internal Components
import { ALL, filterExercises, SORTED_EXERCISES } from '../utils/exercises'
import { usePagedFilters } from './usePagedFilters'

// Two columns of ten
const PAGE_SIZE = 20

// The Wheel of Decide leaves a muscle group here when it opens this page
const STARTING_GROUP_KEY = 'workoutGroup'

function getStartingFilters() {
  return { group: sessionStorage.getItem(STARTING_GROUP_KEY) || ALL, type: ALL, difficulty: ALL, search: '' }
}

// Filters the exercises, easiest first, a page at a time.
export function useExerciseFilters() {
  const pagedFilters = usePagedFilters(SORTED_EXERCISES, filterExercises, getStartingFilters, PAGE_SIZE)

  // Once it's been used, so the page opens on every group next time
  useEffect(() => sessionStorage.removeItem(STARTING_GROUP_KEY), [])

  return pagedFilters
}
