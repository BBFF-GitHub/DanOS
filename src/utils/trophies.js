export const TROPHY_TYPES = [
  { value: 'platinum', label: 'Platinum', icon: '🏆', points: 300 },
  { value: 'gold', label: 'Gold', icon: '🥇', points: 90 },
  { value: 'silver', label: 'Silver', icon: '🥈', points: 30 },
  { value: 'bronze', label: 'Bronze', icon: '🥉', points: 15 },
]

export const PLATFORMS = ['PS5', 'PS4', 'PS3', 'PS2', 'PS1', 'PSVR2']

export const GENRES = [
  'Action', 'Adventure', 'RPG', 'Sports', 'Racing', 'FPS', 'Puzzle', 'Horror', 'Platform', 'Simulation', 'Strategy',
  'Fighting', 'Other',
]

/** What the platform filter is set to when it isn't narrowing anything down */
export const ALL_PLATFORMS = 'All'

/** A game's completion, as a percentage, once every trophy is earned */
export const COMPLETE = 100

export const PROGRESS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'platinum', label: '🏆 Platinum' },
  { value: 'incomplete', label: 'Incomplete' },
]

// #region Counting
/** How many trophies there are and how many are earned, overall and by type */
export function countTrophies(trophies) {
  const byType = Object.fromEntries(TROPHY_TYPES.map(({ value }) => [value, { total: 0, earned: 0 }]))
  const counts = { total: trophies.length, earned: 0, byType }

  for (const { type, earned } of trophies) {
    const count = byType[type] || byType.bronze
    count.total++

    if (earned) {
      count.earned++
      counts.earned++
    }
  }

  return counts
}

/** The share of a game's trophies that are earned, or null if it has none */
function getEarnedPercent({ total, earned }) {
  return total > 0 ? Math.round((earned / total) * 100) : null
}

/** Adds a game's trophy counts and completion. PSN's own figure comes first, as it weighs trophies by their value. */
export function addTrophyCounts(game) {
  const counts = countTrophies(game.trophies || [])
  const psnProgress = game.psnSynced ? game.progress : 0

  return { ...game, counts, completion: psnProgress || getEarnedPercent(counts) || 0 }
}

/** Totals across every game. Each needs its counts (see addTrophyCounts). */
export function getTrophyStats(games) {
  const earnedByType = Object.fromEntries(TROPHY_TYPES.map(({ value }) => (
    [value, games.reduce((total, g) => total + g.counts.byType[value].earned, 0)]
  )))
  const percents = games.map(g => getEarnedPercent(g.counts) ?? (g.progress || 0))

  return {
    earnedByType,
    games: games.length,
    platinums: games.filter(g => g.platinum).length,
    earned: games.reduce((total, g) => total + g.counts.earned, 0),
    score: TROPHY_TYPES.reduce((total, { value, points }) => total + earnedByType[value] * points, 0),
    averageCompletion: Math.round(percents.reduce((total, percent) => total + percent, 0) / (games.length || 1)),
  }
}
// #endregion

// #region Games
/** Gives a game new trophies. It counts as platinum once its platinum trophy is earned. */
export function setGameTrophies(game, trophies) {
  return { ...game, trophies, platinum: trophies.some(t => t.type === 'platinum' && t.earned) }
}

export function filterGames(games, { platform, progress, search }) {
  const text = search.toLowerCase()

  return games.filter(game => {
    if (platform !== ALL_PLATFORMS && game.platform !== platform) return false
    if (progress === 'platinum' && !game.platinum) return false
    if (progress === 'incomplete' && game.platinum) return false

    return game.title.toLowerCase().includes(text)
  })
}
// #endregion
