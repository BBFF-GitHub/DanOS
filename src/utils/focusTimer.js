const SECONDS_PER_MINUTE = 60
const MINUTES_PER_HOUR = 60
const MS_PER_SECOND = 1000

/** How long each phase lasts is in minutes. The long break comes after every few rounds. */
export const DEFAULT_PRESETS = [
  { id: 'pomodoro', label: 'Pomodoro', work: 25, rest: 5, long: 15, rounds: 4 },
  { id: 'deep', label: 'Deep Work', work: 50, rest: 10, long: 20, rounds: 3 },
  { id: 'short', label: 'Quick Focus', work: 15, rest: 3, long: 10, rounds: 4 },
]

export const EMPTY_PRESET = { label: '', work: 25, rest: 5, long: 15, rounds: 4 }

/** Each phase's name, and which of a preset's lengths it uses. Their colours are in index.css, as [data-phase]. */
const PHASES = {
  work: { name: 'Focus', length: 'work' },
  rest: { name: 'Short Break', length: 'rest' },
  longrest: { name: 'Long Break', length: 'long' },
}

export function getPhaseName(phase) {
  return PHASES[phase].name
}

export function getPhaseSeconds(preset, phase) {
  return preset[PHASES[phase].length] * SECONDS_PER_MINUTE
}

/** A timer that's ready to start a preset's first round. endsAt is when its phase will end, or null if stopped. */
export function createTimer(preset) {
  return { preset, phase: 'work', round: 1, remaining: getPhaseSeconds(preset, 'work'), endsAt: null }
}

/** The timer once its phase is over, stopped at the start of the next. The rounds start again after a long break. */
export function startNextPhase({ preset, phase, round }) {
  if (phase === 'longrest') return createTimer(preset)

  const breakPhase = round % preset.rounds === 0 ? 'longrest' : 'rest'
  const nextPhase = phase === 'work' ? breakPhase : 'work'

  return {
    preset, phase: nextPhase, round: phase === 'work' ? round : round + 1,
    remaining: getPhaseSeconds(preset, nextPhase), endsAt: null,
  }
}

export function getEndTime(secondsLeft) {
  return Date.now() + secondsLeft * MS_PER_SECOND
}

/** Goes by the clock rather than counting ticks, so it's still right if some were late or missed */
export function getSecondsLeft(endsAt) {
  return Math.max(0, Math.round((endsAt - Date.now()) / MS_PER_SECOND))
}

function padTime(number) {
  return String(number).padStart(2, '0')
}

/** e.g. 24:59 */
export function formatCountdown(seconds) {
  return `${padTime(Math.floor(seconds / SECONDS_PER_MINUTE))}:${padTime(seconds % SECONDS_PER_MINUTE)}`
}

/** e.g. 2h 5m */
export function formatFocusTime(minutes) {
  return `${Math.floor(minutes / MINUTES_PER_HOUR)}h ${minutes % MINUTES_PER_HOUR}m`
}
