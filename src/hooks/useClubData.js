// External Components
import { useMemo } from 'react'

// Internal Components
import { countByLeague, countVisited, findClubByGround, sortClubs } from '../utils/clubs'
import { DEFAULT_CLUBS } from '../utils/defaultClubs'
import { getGameStats, sortNewestFirst } from '../utils/footballGames'

const DEFAULTS = { clubs92: DEFAULT_CLUBS, visited: {}, fixtures: [], games: [] }
const RESET_QUESTION = 'Reset to the default 92 clubs? Your visited ticks will be kept where club IDs match.'

// The saved clubs, visits, fixtures and games, with their totals and the ways to change them.
export function useClubData(clubData, setClubData) {
  const savedClubs = clubData.clubs92 || DEFAULTS.clubs92
  const visited = clubData.visited || DEFAULTS.visited
  const games = clubData.games || DEFAULTS.games
  const clubs = useMemo(() => sortClubs(savedClubs), [savedClubs])
  const leagueCounts = useMemo(() => countByLeague(clubs, visited), [clubs, visited])
  const stats = useMemo(() => getGameStats(games), [games])
  const visitedCount = countVisited(visited)

  // change gets what's saved under a name, and returns what to save instead
  function changePart(name, change) {
    setClubData(prev => ({ ...prev, [name]: change(prev[name] || DEFAULTS[name]) }))
  }

  const setClubs = change => changePart('clubs92', change)
  const setVisited = change => changePart('visited', change)
  const setGames = change => changePart('games', change)

  return {
    clubs, visited, games, leagueCounts, stats, visitedCount,
    fixtures: clubData.fixtures || DEFAULTS.fixtures,
    percentVisited: Math.round((visitedCount / clubs.length) * 100),
    setClubs, setGames,
    findClub: groundName => findClubByGround(savedClubs, groundName),
    setFixtures: change => changePart('fixtures', change),
    toggleVisited: id => setVisited(prev => ({ ...prev, [id]: !prev[id] })),
    deleteClub: id => {
      setClubs(prev => prev.filter(c => c.id !== id))
      setVisited(prev => Object.fromEntries(Object.entries(prev).filter(([clubId]) => clubId !== String(id))))
    },
    resetClubs: () => {
      if (window.confirm(RESET_QUESTION)) setClubs(() => DEFAULT_CLUBS)
    },
    importGames: (newGames, visitedIds) => {
      setGames(prev => sortNewestFirst([...prev, ...newGames]))
      setVisited(prev => ({ ...prev, ...Object.fromEntries(visitedIds.map(id => [id, true])) }))
    },
  }
}
