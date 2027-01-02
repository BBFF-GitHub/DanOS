// Internal Components
import { toDateKey } from './dates'

const DAYS_PER_WEEK = 7

/** How far back to look for a streak */
const MAX_STREAK_DAYS = 365

/** How many days a habit's completion rate covers */
const RATE_DAYS = 30

/** How many weeks the heatmap shows, including the one that tomorrow is in */
const HEATMAP_WEEKS = 13

export const HABIT_EMOJIS = [
  '💪', '🏃', '📚', '💧', '🧘', '🥗', '😴', '✍️', '🎯', '🚴', '🏊', '🧹', '💊', '🌿', '🎸', '🤸', '🧠', '❤️', '🌅', '🚫',
]

// Each colour is in index.css, under data-habit-colour
export const HABIT_COLOURS = ['blue', 'green', 'orange', 'red', 'purple', 'sky', 'amber', 'pink', 'mint', 'lime']

// Habits used to be saved with one of these codes, rather than a colour's name
const NAMES_BY_OLD_CODE = {
  '#4f6ef7': 'blue',
  '#22c55e': 'green',
  '#f97316': 'orange',
  '#ef4444': 'red',
  '#a78bfa': 'purple',
  '#0ea5e9': 'sky',
  '#fbbf24': 'amber',
  '#ec4899': 'pink',
  '#14b8a6': 'mint',
  '#84cc16': 'lime',
}

/** Numbered the way getDay does, which is how a habit's custom days are saved */
export const WEEKDAYS = [
  { number: 0, name: 'Sunday' },
  { number: 1, name: 'Monday' },
  { number: 2, name: 'Tuesday' },
  { number: 3, name: 'Wednesday' },
  { number: 4, name: 'Thursday' },
  { number: 5, name: 'Friday' },
  { number: 6, name: 'Saturday' },
]

const WORKING_DAYS = [1, 2, 3, 4, 5]
const WEEKEND_DAYS = [0, 6]

/** The one where the user picks the days */
export const CUSTOM_FREQUENCY = 'custom'

export const FREQUENCIES = [
  { value: 'daily', label: 'Every day' },
  { value: 'weekdays', label: 'Weekdays' },
  { value: 'weekends', label: 'Weekends' },
  { value: CUSTOM_FREQUENCY, label: 'Custom days' },
]

export const EMPTY_HABIT = {
  name: '', emoji: '⭐', colour: HABIT_COLOURS[0], freq: FREQUENCIES[0].value, days: WORKING_DAYS, note: '',
}

/** Midday, so that the clocks changing can't move it to another day */
export function parseDateKey(dateKey) {
  return new Date(`${dateKey}T12:00:00`)
}

function addDays(dateKey, count) {
  const date = parseDateKey(dateKey)
  date.setDate(date.getDate() + count)

  return toDateKey(date)
}

function getDaysFrom(firstDay, count) {
  return Array.from({ length: count }, (_, index) => addDays(firstDay, index))
}

/** A number of days in order, ending with today */
function getLastDays(today, count) {
  return getDaysFrom(addDays(today, 1 - count), count)
}

export function getLastWeek(today) {
  return getLastDays(today, DAYS_PER_WEEK)
}

/** The heatmap's days in weeks, each starting on a Sunday. The last week ends with tomorrow. */
export function getHeatmapWeeks(today) {
  const tomorrow = addDays(today, 1)
  const lastSunday = addDays(tomorrow, -parseDateKey(tomorrow).getDay())
  const sundays = Array.from({ length: HEATMAP_WEEKS }, (_, index) => (
    addDays(lastSunday, (index + 1 - HEATMAP_WEEKS) * DAYS_PER_WEEK)
  ))

  return sundays.map(sunday => getDaysFrom(sunday, DAYS_PER_WEEK).filter(day => day <= tomorrow))
}

/** The name of a habit's colour, however it was saved */
export function getHabitColour({ colour, color: oldCode }) {
  return colour || NAMES_BY_OLD_CODE[oldCode] || HABIT_COLOURS[0]
}

export function getFrequencyLabel(frequency) {
  return FREQUENCIES.find(f => f.value === frequency)?.label || frequency
}

function isScheduled({ freq, days = [] }, dateKey) {
  const weekday = parseDateKey(dateKey).getDay()

  switch (freq) {
    case 'weekdays': return WORKING_DAYS.includes(weekday)
    case 'weekends': return WEEKEND_DAYS.includes(weekday)
    case CUSTOM_FREQUENCY: return days.includes(weekday)
    default: return true
  }
}

/** How a day should look for a habit. Each of these is in index.css, as data-state. */
export function getDayState(habit, dateKey, today) {
  if (dateKey > today) return 'future'
  if (!isScheduled(habit, dateKey)) return 'unscheduled'

  return habit.doneDates.has(dateKey) ? 'done' : 'missed'
}

/** How many scheduled days in a row have been done. Today only counts once it's done, as there's still time. */
function getStreak(habit, doneDates, today) {
  let streak = 0

  for (let daysAgo = doneDates.has(today) ? 0 : 1; daysAgo <= MAX_STREAK_DAYS; daysAgo++) {
    const day = addDays(today, -daysAgo)

    if (isScheduled(habit, day)) {
      if (!doneDates.has(day)) break
      streak++
    }
  }

  return streak
}

/** The first scheduled day after a date. The habit has to have at least one. */
function getNextScheduledDay(habit, dateKey) {
  let day = addDays(dateKey, 1)

  while (!isScheduled(habit, day)) day = addDays(day, 1)

  return day
}

function getBestStreak(habit, doneDates) {
  const scheduledDates = [...doneDates].filter(day => isScheduled(habit, day)).sort()
  let best = 0
  let streak = 0
  let nextDay = null

  for (const day of scheduledDates) {
    streak = day === nextDay ? streak + 1 : 1
    best = Math.max(best, streak)
    nextDay = getNextScheduledDay(habit, day)
  }

  return best
}

/** The percentage of its scheduled days that were done, over the last 30 days */
function getCompletionRate(habit, doneDates, lastDays) {
  const scheduledDays = lastDays.filter(day => isScheduled(habit, day))
  const doneDays = scheduledDays.filter(day => doneDates.has(day))

  return scheduledDays.length > 0 ? Math.round(doneDays.length / scheduledDays.length * 100) : 0
}

/** The saved habits, with the figures that the page shows for each one */
export function addHabitFigures(savedHabits, today) {
  const lastDays = getLastDays(today, RATE_DAYS)

  return savedHabits.map(habit => {
    const doneDates = new Set(habit.completions)

    return {
      ...habit, doneDates, colour: getHabitColour(habit), isScheduledToday: isScheduled(habit, today),
      isDoneToday: doneDates.has(today), streak: getStreak(habit, doneDates, today),
      bestStreak: getBestStreak(habit, doneDates), completionRate: getCompletionRate(habit, doneDates, lastDays),
    }
  })
}

/** The figures for every habit together. habits come from addHabitFigures. */
export function getHabitTotals(habits) {
  const todayHabits = habits.filter(h => h.isScheduledToday)
  const rateSum = habits.reduce((sum, h) => sum + h.completionRate, 0)

  return {
    doneToday: todayHabits.filter(h => h.isDoneToday).length, scheduledToday: todayHabits.length,
    averageRate: habits.length > 0 ? Math.round(rateSum / habits.length) : 0,
    topStreak: Math.max(0, ...habits.map(h => h.streak)),
  }
}
