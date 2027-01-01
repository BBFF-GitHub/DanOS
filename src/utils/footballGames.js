// Internal Components
import { MS_PER_DAY } from './dates'

// How close a fixture has to be to get a countdown
const COUNTDOWN_DAYS = 7

// #region Games been to
export function hasScore({ homeScore, awayScore }) {
  return homeScore !== '' && awayScore !== '' && homeScore != null
}

function countDifferent(values) {
  return new Set(values.filter(Boolean)).size
}

/** Totals for the games log, or null if it's empty */
export function getGameStats(games) {
  if (games.length === 0) return null

  const scored = games.filter(hasScore)
  const goals = scored.reduce((total, g) => total + Number(g.homeScore) + Number(g.awayScore), 0)

  return {
    games: games.length,
    goals,
    averageGoals: scored.length > 0 ? (goals / scored.length).toFixed(1) : 0,
    countries: countDifferent(games.map(g => g.country)),
    grounds: countDifferent(games.map(g => g.ground)),
  }
}

export function sortNewestFirst(games) {
  return [...games].sort((a, b) => b.date.localeCompare(a.date))
}
// #endregion

// #region Fixtures
/** Splits fixtures into upcoming ones, soonest first, and past ones, latest first */
export function splitFixtures(fixtures) {
  const now = new Date()

  return {
    upcoming: fixtures.filter(f => new Date(f.date) >= now).sort((a, b) => a.date.localeCompare(b.date)),
    past: sortNewestFirst(fixtures.filter(f => new Date(f.date) < now)),
  }
}

/** How long until a fixture, or nothing if it's more than a week away */
export function getCountdown({ date }) {
  const days = Math.round((new Date(date) - new Date()) / MS_PER_DAY)

  if (days > COUNTDOWN_DAYS) return ''
  if (days === 0) return 'Today!'
  if (days === 1) return 'Tomorrow!'

  return `${days}d`
}
// #endregion
