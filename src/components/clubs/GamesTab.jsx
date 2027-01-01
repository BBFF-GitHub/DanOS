// External Components
import { Plus } from 'lucide-react'
import { useMemo } from 'react'

// Internal Components
import Btn from '../Btn'
import EmptyList from '../EmptyList'
import GameCard from './GameCard'
import GameForm from './GameForm'
import { sortNewestFirst } from '../../utils/footballGames'

const STATS = [
  { name: 'games', label: '🏟️ Games logged' },
  { name: 'goals', label: '⚽ Total goals' },
  { name: 'averageGoals', label: '📊 Avg goals/game' },
  { name: 'countries', label: '🌍 Countries' },
  { name: 'grounds', label: '📍 Grounds' },
]

function GameStats({ stats }) {
  return (
    <div className="club-stats">
      {STATS.map(({ name, label }) => (
        <div key={name} className="club-stat">
          <p className="club-stat-number">{stats[name]}</p>
          <p className="club-stat-label">{label}</p>
        </div>
      ))}
    </div>
  )
}

// Every game you've been to, at any ground
export default function GamesTab({ data: { games, stats, setGames }, gameForm }) {
  const newestFirst = useMemo(() => sortNewestFirst(games), [games])

  return (
    <div>
      <div className="club-games-header">
        <div>{stats && <GameStats stats={stats} />}</div>
        <Btn onClick={gameForm.openNew}><Plus size={14} /> Log game</Btn>
      </div>
      {gameForm.isOpen && <GameForm gameForm={gameForm} />}
      {games.length === 0 ? (
        <EmptyList
          emoji="🏟️" message="No games logged yet."
          hint="Log any game - EFL, non-league, European, international - it all counts."
        />
      ) : (
        <div className="club-games">
          {newestFirst.map(game => (
            <GameCard
              key={game.id} game={game} onEdit={() => gameForm.openEdit(game)}
              onDelete={() => setGames(prev => prev.filter(g => g.id !== game.id))}
            />
          ))}
        </div>
      )}
    </div>
  )
}
