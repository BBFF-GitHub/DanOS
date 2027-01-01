export const MS_PER_DAY = 24 * 60 * 60 * 1000

const DAYS_PER_WEEK = 7

/** A date as YYYY-MM-DD, the way events are saved. month counts from 0, as it does in Date. */
export function formatDateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function toDateKey(date) {
  return formatDateKey(date.getFullYear(), date.getMonth(), date.getDate())
}

/** e.g. 5 Mar */
export function formatDayMonth(date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

/** e.g. 5 Mar 2026 */
export function formatFullDate(date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

/** e.g. Thu, 5 Mar 2026 */
export function formatWeekdayDate(date) {
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

/** e.g. Thursday 5 March 2026 */
export function formatLongDate(date) {
  return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

/** e.g. 14:05 */
export function formatTime(date) {
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export function getStartOfDay(date) {
  const start = new Date(date)
  start.setHours(0, 0, 0, 0)

  return start
}

export function getStartOfToday() {
  return getStartOfDay(new Date())
}

/** The start of the Monday on or before a date. getDay counts from Sunday. */
export function getWeekStart(date) {
  const start = getStartOfDay(date)
  const daysSinceMonday = (start.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK

  start.setDate(start.getDate() - daysSinceMonday)

  return start
}
