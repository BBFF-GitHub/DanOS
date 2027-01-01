// External Components
import { useMemo, useState } from 'react'

// Internal Components
import {
  addTrophyCounts, ALL_PLATFORMS, filterGames, getTrophyStats, PLATFORMS, PROGRESS_FILTERS, setGameTrophies,
} from '../utils/trophies'
import { useItemForm } from './useItemForm'

const NO_GAMES = []
const EMPTY_GAME = { title: '', platform: PLATFORMS[0], coverUrl: '', genre: '', notes: '' }
const EMPTY_TROPHY = { name: '', description: '', type: 'bronze', earned: false, hidden: false }

// The saved games with their trophy counts, which one is open, and the ways to change them.
export function usePlayStation(psData, setPsData) {
  const savedGames = psData.games || NO_GAMES
  const games = useMemo(() => savedGames.map(addTrophyCounts), [savedGames])
  const stats = useMemo(() => getTrophyStats(games), [games])
  const [selectedId, setSelectedId] = useState(null)
  const [filters, setFilters] = useState({ platform: ALL_PLATFORMS, progress: PROGRESS_FILTERS[0].value, search: '' })
  const shown = useMemo(() => filterGames(games, filters), [games, filters])

  const setGames = change => setPsData(prev => ({ ...prev, games: change(prev.games || NO_GAMES) }))

  // Changes the trophies of the game that's open
  function setTrophies(change) {
    setGames(prev => prev.map(g => g.id === selectedId ? setGameTrophies(g, change(g.trophies || [])) : g))
  }

  const gameForm = useItemForm({
    emptyForm: EMPTY_GAME, isValid: form => form.title.trim(), setItems: setGames,
    getNewFields: () => ({ trophies: [], platinum: false }),
  })

  const trophyForm = useItemForm({
    emptyForm: EMPTY_TROPHY, isValid: form => form.name.trim(), setItems: setTrophies,
  })

  function deleteGame(id) {
    if (!window.confirm('Delete this game?')) return

    setGames(prev => prev.filter(g => g.id !== id))
    if (id === selectedId) setSelectedId(null)
  }

  return {
    games, stats, filters, shown, gameForm, trophyForm, deleteGame,
    selected: games.find(g => g.id === selectedId),
    select: setSelectedId,
    setFilter: changes => setFilters(prev => ({ ...prev, ...changes })),
    toggleTrophy: id => setTrophies(prev => prev.map(t => t.id === id ? { ...t, earned: !t.earned } : t)),
    deleteTrophy: id => setTrophies(prev => prev.filter(t => t.id !== id)),
  }
}
