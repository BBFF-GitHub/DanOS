// External Components
import { useEffect } from 'react'

// Internal Components
import { ALL, filterExercises, SORTED_EXERCISES } from '../utils/exercises'
import { usePagedFilters } from './usePagedFilters'
import { WORKOUT_GROUP_KEY } from '../utils/wheelRedirects'

// Two columns of ten
const PAGE_SIZE = 20

// Starts on the muscle group that the Wheel of Decide left, if it opened this page
function getStartingFilters() {
  return { group: sessionStorage.getItem(WORKOUT_GROUP_KEY) || ALL, type: ALL, difficulty: ALL, search: '' }
}

// Filters the exercises, easiest first, a page at a time.
export function useExerciseFilters() {
  const pagedFilters = usePagedFilters(SORTED_EXERCISES, filterExercises, getStartingFilters, PAGE_SIZE)

  // Once it's been used, so the page opens on every group next time
  useEffect(() => sessionStorage.removeItem(WORKOUT_GROUP_KEY), [])

  return pagedFilters
}
