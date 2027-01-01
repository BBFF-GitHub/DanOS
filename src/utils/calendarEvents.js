// Internal Components
import { formatDateKey, formatDayMonth, formatFullDate, getStartOfToday, MS_PER_DAY, toDateKey } from './dates'

const UPCOMING_DAYS = 60
const MAX_UPCOMING_PER_TYPE = 5

// Repeating events and birthdays are worked out from the start of last year to the end of the year after next
const YEARS_BACK = 1
const YEARS_AHEAD = 2

// Stops a repeat that would otherwise go on for ever
const MAX_REPEATS = 1000

const RECURRENCE_STEPS = {
  weekly: date => date.setDate(date.getDate() + 7),
  monthly: date => date.setMonth(date.getMonth() + 1),
  yearly: date => date.setFullYear(date.getFullYear() + 1),
}

export const EVENT_TYPES = [
  { value: 'event', label: 'Event', colour: 'var(--bt-series-5)', emoji: '📌' },
  { value: 'birthday', label: 'Birthday', colour: 'var(--bt-orange-text)', emoji: '🎂' },
  { value: 'reminder', label: 'Reminder', colour: 'var(--bt-gold)', emoji: '🔔' },
  { value: 'football', label: 'Football', colour: 'var(--bt-green-text)', emoji: '⚽' },
  { value: 'holiday', label: 'Holiday', colour: 'var(--bt-series-7)', emoji: '✈️' },
  { value: 'workout', label: 'Workout', colour: 'var(--bt-series-9)', emoji: '🏋️' },
]

export const RECURRENCE_OPTIONS = [
  { value: 'none', label: 'Does not repeat' },
  { value: 'weekly', label: 'Every week' },
  { value: 'monthly', label: 'Every month' },
  { value: 'yearly', label: 'Every year' },
]

export function getEventType(type) {
  return EVENT_TYPES.find(t => t.value === type) || EVENT_TYPES[0]
}

export function isRecurring(event) {
  return !!event.recurrence && event.recurrence !== 'none'
}

// #region Birthdays
/** e.g. 21st */
export function formatOrdinal(number) {
  const suffixes = ['th', 'st', 'nd', 'rd']
  const lastTwoDigits = number % 100

  return number + (suffixes[(lastTwoDigits - 20) % 10] || suffixes[lastTwoDigits] || suffixes[0])
}

export function getNextBirthday(event) {
  const today = getStartOfToday()
  const birthDate = new Date(event.date)
  const next = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate())

  if (next < today) next.setFullYear(today.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate())

  return {
    nextDate: next,
    daysUntil: Math.round((next - today) / MS_PER_DAY),
    turningAge: next.getFullYear() - birthDate.getFullYear(),
  }
}

/** Puts the age before the last word, e.g. "Oscar's bday" becomes "Oscar's 30th bday". One word gets it after. */
export function getBirthdayTitle(event) {
  const age = formatOrdinal(getNextBirthday(event).turningAge)
  const words = event.title.trim().split(/\s+/)

  if (words.length === 1) return `${event.title} (${age})`

  const lastWord = words.pop()

  return `${words.join(' ')} ${age} ${lastWord}`
}

/** later is what to say when it's more than a day away. */
export function getBirthdayCountdown(daysUntil, later) {
  if (daysUntil === 0) return 'Today! 🎉'
  if (daysUntil === 1) return 'Tomorrow!'

  return later
}

/** Birthdays in the order they fall in a year, whatever year each person was born. */
export function getSortedBirthdays(events) {
  // The MM-DD part of YYYY-MM-DD
  const getMonthAndDay = event => event.date.slice(5)

  return events
    .filter(e => e.type === 'birthday')
    .sort((a, b) => getMonthAndDay(a).localeCompare(getMonthAndDay(b)))
}
// #endregion

// #region Event dates and times
export function formatTime(event) {
  if (event.allDay) return 'All day'
  if (!event.time) return ''

  const [hours, minutes] = event.time.split(':').map(Number)

  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')}${hours >= 12 ? 'pm' : 'am'}`
}

export function formatHolidayRange(event) {
  const startDate = new Date(event.date)

  if (!event.dateTo) return formatFullDate(startDate)

  const endDate = new Date(event.dateTo)
  const nights = Math.round((endDate - startDate) / MS_PER_DAY)

  return `${formatDayMonth(startDate)}  -  ${formatFullDate(endDate)} · ${nights} night${nights !== 1 ? 's' : ''}`
}

/** When an event is, for the list of every event. */
export function formatEventDate(event) {
  if (event.type === 'holiday') return formatHolidayRange(event)

  return [formatFullDate(new Date(event.date)), formatTime(event)].filter(Boolean).join(' · ')
}
// #endregion

// #region Calendar days
/** Moves a date on to the event's next repeat. */
function stepRecurrence(date, recurrence) {
  RECURRENCE_STEPS[recurrence]?.(date)
}

function getBirthdayKeys(event, firstYear, lastYear) {
  const birthDate = new Date(event.date)
  const keys = []

  for (let year = firstYear; year <= lastYear; year++)
    keys.push(formatDateKey(year, birthDate.getMonth(), birthDate.getDate()))

  return keys
}

function getHolidayKeys(event) {
  const endDate = new Date(event.dateTo)
  const keys = []

  for (const date = new Date(event.date); date <= endDate; date.setDate(date.getDate() + 1)) keys.push(toDateKey(date))

  return keys
}

function getRecurringKeys(event, firstYear, lastYear) {
  const windowStart = new Date(firstYear, 0, 1)
  const windowEnd = new Date(lastYear, 11, 31)
  const endDate = event.recurrenceEnd ? new Date(event.recurrenceEnd) : windowEnd
  const date = new Date(event.date)
  const keys = []

  for (let repeats = 0; date <= endDate && date <= windowEnd && repeats < MAX_REPEATS; repeats++) {
    if (date >= windowStart) keys.push(toDateKey(date))

    stepRecurrence(date, event.recurrence)
  }

  return keys
}

/** Every day an event shows on. */
function getEventKeys(event) {
  const thisYear = new Date().getFullYear()
  const firstYear = thisYear - YEARS_BACK
  const lastYear = thisYear + YEARS_AHEAD

  if (event.type === 'birthday') return getBirthdayKeys(event, firstYear, lastYear)
  if (event.type === 'holiday' && event.dateTo) return getHolidayKeys(event)
  if (isRecurring(event)) return getRecurringKeys(event, firstYear, lastYear)

  return [event.date]
}

/** The events on each day, by YYYY-MM-DD. An event is only listed once a day. */
export function getEventsByDate(events) {
  const eventsByDate = {}

  events.forEach(event => {
    getEventKeys(event).forEach(key => {
      eventsByDate[key] ??= []

      if (!eventsByDate[key].some(e => e.id === event.id)) eventsByDate[key].push(event)
    })
  })

  return eventsByDate
}
// #endregion

// #region Upcoming events
/** The first repeat from today on, or null if the event has stopped repeating. */
function getNextOccurrence(event, today) {
  const date = new Date(event.date)

  for (let repeats = 0; date < today && repeats < MAX_REPEATS; repeats++) stepRecurrence(date, event.recurrence)

  return event.recurrenceEnd && date > new Date(event.recurrenceEnd) ? null : date
}

function getUpcomingBirthdays(events) {
  return events
    .filter(e => e.type === 'birthday' && getNextBirthday(e).daysUntil <= UPCOMING_DAYS)
    .sort((a, b) => getNextBirthday(a).daysUntil - getNextBirthday(b).daysUntil)
}

/** Events of one type from today on. Repeating ones get the date of their next repeat. */
function getUpcomingEvents(events, type) {
  const today = getStartOfToday()
  const lastDate = new Date(today)
  lastDate.setDate(lastDate.getDate() + UPCOMING_DAYS)

  const isUpcoming = event => {
    const date = new Date(event.date).setHours(0, 0, 0, 0)

    return date >= today && date <= lastDate
  }

  return events
    .filter(e => e.type === type)
    .map(e => isRecurring(e) ? { ...e, date: getNextOccurrence(e, today) } : e)
    .filter(e => e.date && isUpcoming(e))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
}

function addNextDate(event, today) {
  if (event.type === 'birthday') return { ...event, ...getNextBirthday(event) }

  const nextDate = isRecurring(event) ? getNextOccurrence(event, today) : new Date(event.date)

  return { ...event, nextDate, daysUntil: nextDate && Math.round((nextDate - today) / MS_PER_DAY) }
}

/** The next few events of any type, soonest first. Each gets its nextDate and daysUntil, and birthdays a turningAge. */
export function getNextEvents(events, maxItems) {
  const today = getStartOfToday()

  return events
    .map(e => addNextDate(e, today))
    .filter(e => e.nextDate && e.daysUntil >= 0)
    .sort((a, b) => a.nextDate - b.nextDate)
    .slice(0, maxItems)
}

/** The next few birthdays, soonest first, with the same extras as getNextEvents. */
export function getNextBirthdays(events, { maxItems, daysAhead }) {
  const birthdays = events.filter(e => e.type === 'birthday')

  return getNextEvents(birthdays, birthdays.length).filter(e => e.daysUntil <= daysAhead).slice(0, maxItems)
}

/** The next few events of each type. */
export function getUpcomingByType(events) {
  return Object.fromEntries(EVENT_TYPES.map(({ value }) => {
    const upcoming = value === 'birthday' ? getUpcomingBirthdays(events) : getUpcomingEvents(events, value)

    return [value, upcoming.slice(0, MAX_UPCOMING_PER_TYPE)]
  }))
}
// #endregion
