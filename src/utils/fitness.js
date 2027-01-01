// Internal Components
import { getStartOfDay, getStartOfToday, getWeekStart, MS_PER_DAY, toDateKey } from './dates'

/** What a filter is set to when it isn't narrowing anything down */
export const ALL = 'all'

const OTHER = { value: 'other', label: 'Other', emoji: '💪' }

// Each type's colour is in index.css, under data-activity
export const ACTIVITY_TYPES = [
  { value: 'run', label: 'Run', emoji: '🏃' },
  { value: 'cycle', label: 'Cycle', emoji: '🚴' },
  { value: 'walk', label: 'Walk', emoji: '🚶' },
  { value: 'gym', label: 'Gym', emoji: '🏋️' },
  { value: 'swim', label: 'Swim', emoji: '🏊' },
  { value: 'hike', label: 'Hike', emoji: '🥾' },
  { value: 'yoga', label: 'Yoga', emoji: '🧘' },
  { value: 'hiit', label: 'HIIT', emoji: '⚡' },
  OTHER,
]

export const DATE_RANGES = [
  { value: ALL, label: 'All time' },
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'This month' },
  { value: 'year', label: 'This year' },
]

// Each effort's colour is in index.css, under data-effort
export const EFFORT_LABELS = { 1: 'Easy', 2: 'Light', 3: 'Moderate', 4: 'Hard', 5: 'Max' }

const TYPES_BY_VALUE = new Map(ACTIVITY_TYPES.map(t => [t.value, t]))
const MINUTES_PER_HOUR = 60

// The most days there can be between two activities in the same streak
const MAX_STREAK_GAP = 1

/** A type's name and emoji. One that isn't in the list gets the same as Other. */
export function getActivityType(value) {
  return TYPES_BY_VALUE.get(value) || OTHER
}

/** e.g. 1h 5m, or nothing for no time at all */
export function formatDuration(totalMinutes) {
  if (!totalMinutes) return ''

  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR)
  const minutes = totalMinutes % MINUTES_PER_HOUR

  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
}

/** Adds up one field, such as duration. Activities without it count as 0. */
export function addUp(activities, field) {
  return activities.reduce((total, a) => total + (a[field] || 0), 0)
}

// Dates are saved as YYYY-MM-DD, so they compare as text
function getRangeCheck(range) {
  const today = toDateKey(new Date())
  const weekStart = toDateKey(getWeekStart(new Date()))
  const checks = {
    [ALL]: () => true,
    week: date => date >= weekStart,
    month: date => date.startsWith(today.slice(0, 'YYYY-MM'.length)),
    year: date => date.startsWith(today.slice(0, 'YYYY'.length)),
  }

  return checks[range]
}

/** The activities of one type in one date range, newest first */
export function filterActivities(activities, { type, range }) {
  const isInRange = getRangeCheck(range)

  return activities
    .filter(a => (type === ALL || a.type === type) && isInRange(a.date))
    .sort((a, b) => b.date.localeCompare(a.date))
}

/** How many days in a row have an activity, counting back from today or yesterday */
export function getStreak(activities) {
  const dates = [...new Set(activities.map(a => a.date))].filter(Boolean).sort().reverse()
  const days = [getStartOfToday(), ...dates.map(getStartOfDay)]
  const gaps = dates.map((_, index) => Math.round((days[index] - days[index + 1]) / MS_PER_DAY))
  const streakEnd = gaps.findIndex(gap => gap > MAX_STREAK_GAP)

  return streakEnd === -1 ? dates.length : streakEnd
}

function countByType(activities) {
  const counts = new Map()

  for (const { type } of activities)
    counts.set(type, (counts.get(type) || 0) + 1)

  return ACTIVITY_TYPES
    .map(type => ({ ...type, count: counts.get(type.value) || 0 }))
    .filter(t => t.count > 0)
    .sort((a, b) => b.count - a.count)
}

export function getActivityStats(activities) {
  const runs = activities.filter(a => a.type === 'run')

  return {
    duration: addUp(activities, 'duration'),
    distance: Math.round(addUp(activities, 'distance') * 10) / 10,
    calories: addUp(activities, 'calories'),
    longestRun: Math.max(0, ...runs.map(a => a.distance || 0)),
    typeCounts: countByType(activities),
  }
}
