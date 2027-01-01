export const LEAGUE_COLOURS = {
  'Premier League': 'var(--bt-series-5)',
  'Championship': 'var(--bt-gold)',
  'League One': 'var(--bt-green-text)',
  'League Two': 'var(--bt-orange-text)',
}

/** The leagues that make up the 92, highest first */
export const EFL_LEAGUES = Object.keys(LEAGUE_COLOURS)

/** What the league filter is set to when it isn't narrowing anything down */
export const ALL_LEAGUES = 'All'

export const VISIT_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'visited', label: '✅ Done' },
  { value: 'unvisited', label: '⬜ To go' },
]

const OTHER_LEAGUE_COLOUR = 'var(--bt-ink-muted)'
const LEAGUE_RANKS = new Map(EFL_LEAGUES.map((league, index) => [league, index]))

const LEAGUE_ABBREVIATIONS = {
  'Premier League': 'PL',
  'Championship': 'Ch',
  'League One': 'L1',
  'League Two': 'L2',
}

const MAX_ABBREVIATION_LENGTH = 4
const MAX_INITIALS = 3

// #region Leagues
export function getLeagueColour(league) {
  return LEAGUE_COLOURS[league] || OTHER_LEAGUE_COLOUR
}

export function getLeagueAbbreviation(league) {
  return LEAGUE_ABBREVIATIONS[league] || league.slice(0, MAX_ABBREVIATION_LENGTH)
}

/** Leagues outside the 92 that clubs have been added from */
export function getOtherLeagues(clubs) {
  return [...new Set(clubs.map(c => c.league))].filter(league => !LEAGUE_RANKS.has(league))
}

/** How many clubs each league has, and how many of their grounds have been visited */
export function countByLeague(clubs, visited) {
  const counts = {}

  for (const { id, league } of clubs) {
    counts[league] ??= { total: 0, visited: 0 }
    counts[league].total++

    if (visited[id]) counts[league].visited++
  }

  return counts
}
// #endregion

// #region Clubs
/** e.g. 'Nottm Forest' to 'NF' */
export function getInitials(name) {
  return name.split(' ').map(word => word[0]).filter(Boolean).slice(0, MAX_INITIALS).join('').toUpperCase()
}

/** visited has true under the id of each club whose ground has been visited */
export function countVisited(visited) {
  return Object.values(visited).filter(Boolean).length
}

/** By league, highest first, then by name. Leagues outside the 92 come last. */
export function sortClubs(clubs) {
  const getRank = ({ league }) => LEAGUE_RANKS.get(league) ?? LEAGUE_RANKS.size

  return [...clubs].sort((a, b) => getRank(a) - getRank(b) || a.name.localeCompare(b.name))
}

export function filterClubs(clubs, visited, { league, visit, search }) {
  const text = search.toLowerCase()

  return clubs.filter(club => {
    if (league !== ALL_LEAGUES && club.league !== league) return false
    if (visit === 'visited' && !visited[club.id]) return false
    if (visit === 'unvisited' && visited[club.id]) return false

    return club.name.toLowerCase().includes(text) || !!club.ground?.toLowerCase().includes(text)
  })
}

/** The club that plays at a ground, which can be part of the ground's name or the club's own name */
export function findClubByGround(clubs, groundName) {
  const name = groundName?.toLowerCase().trim()
  if (!name) return undefined

  return clubs.find(club => {
    const ground = club.ground?.toLowerCase()

    return club.name?.toLowerCase() === name || ground?.includes(name) || name.includes(ground)
  })
}
// #endregion
