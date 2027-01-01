// Internal Components
import { getStartOfToday, MS_PER_DAY } from './dates'

// In the order a click on a card's status moves through them. Their colours are in index.css, under .coaching.
export const STATUSES = [
  { value: 'interested', label: 'Interested' },
  { value: 'planning', label: 'Planning' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'on-hold', label: 'On hold' },
  { value: 'completed', label: 'Completed ✓' },
]

export const CATEGORIES = [
  'Coaching',
  'Dating & Relationships',
  'Personal Development',
  'Mindset',
  'Business & Entrepreneurship',
  'Fitness Coaching',
  'Spiritual',
  'Qualification',
  'Course',
  'Other',
]

// Shown until something is saved
export const DEFAULT_QUALIFICATIONS = [
  {
    id: 1, title: 'Dating With Gracie', category: 'Dating & Relationships', status: 'in-progress',
    provider: 'Dating With Gracie', url: 'https://www.datingwithgracie.com',
    notes: 'Dating coaching programme  -  building confidence and social skills', targetDate: '', progress: 30,
  },
  {
    id: 2, title: 'Personal Development Reading', category: 'Personal Development', status: 'in-progress',
    provider: 'Self-directed', url: '',
    notes: 'Working through a reading list of key personal development books', targetDate: '', progress: 20,
  },
  {
    id: 3, title: 'Mindset & Positive Thinking', category: 'Mindset', status: 'planning', provider: '', url: '',
    notes: 'Course or programme to work on mindset and positivity', targetDate: '', progress: 0,
  },
]

const STATUS_BY_VALUE = new Map(STATUSES.map(s => [s.value, s]))

export function getStatus(value) {
  return STATUS_BY_VALUE.get(value) || STATUSES[0]
}

/** The status after this one, going back to the first after the last */
export function getNextStatus(value) {
  const index = STATUSES.findIndex(s => s.value === value)

  return STATUSES[(index + 1) % STATUSES.length].value
}

/** How many qualifications have each status, e.g. { planning: 2 }. Leaves out any status with none. */
export function countByStatus(qualifications) {
  const counts = {}

  for (const { status } of qualifications)
    counts[status] = (counts[status] || 0) + 1

  return counts
}

/** Whole days until the target date (0 is today), or null if there isn't one or it has passed */
export function getDaysLeft(targetDate) {
  const daysLeft = Math.round((new Date(targetDate) - getStartOfToday()) / MS_PER_DAY)

  return daysLeft >= 0 ? daysLeft : null
}
