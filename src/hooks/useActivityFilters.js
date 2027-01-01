// Internal Components
import { ALL, filterActivities } from '../utils/fitness'
import { usePagedFilters } from './usePagedFilters'

// Two columns of ten
const PAGE_SIZE = 20

const NO_FILTERS = { type: ALL, range: ALL }

// Filters the activities by type and date, newest first, a page at a time.
export function useActivityFilters(activities) {
  return usePagedFilters(activities, filterActivities, NO_FILTERS, PAGE_SIZE)
}
