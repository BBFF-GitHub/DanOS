// External Components
import { useMemo } from 'react'

// Internal Components
import Card from '../Card'
import { COMPLETE } from '../../utils/trophies'
import TotalCard from '../TotalCard'

function CompletionRow({ game: { title, platinum, completion } }) {
  const isComplete = completion === COMPLETE

  return (
    <div className="game-completion">
      <p className="game-completion-title" title={title}>{title}{platinum ? ' 🏆' : ''}</p>
      <div className="bt-meter trophy-meter" data-complete={isComplete}>
        <div className="bt-meter__fill" style={{ width: `${completion}%` }} />
      </div>
      <span className="game-completion-percent" data-tone={isComplete ? 'platinum' : 'muted'}>{completion}%</span>
    </div>
  )
}

// Totals for every game, then each one's completion, highest first
export default function StatsTab({ data: { games, stats } }) {
  const mostComplete = useMemo(() => [...games].sort((a, b) => b.completion - a.completion), [games])
  const { gold, silver, bronze } = stats.earnedByType

  return (
    <div>
      <div className="trophy-totals">
        <TotalCard emoji="🎮" label="Games tracked" value={stats.games} tone="accent" />
        <TotalCard emoji="🏆" label="Platinums" value={stats.platinums} tone="platinum" />
        <TotalCard emoji="🥇" label="Gold" value={gold} tone="gold" />
        <TotalCard emoji="🥈" label="Silver" value={silver} tone="silver" />
        <TotalCard emoji="🥉" label="Bronze" value={bronze} tone="bronze" />
        <TotalCard emoji="⭐" label="Trophy score" value={stats.score.toLocaleString()} tone="success" />
        <TotalCard emoji="📊" label="Avg completion" value={`${stats.averageCompletion}%`} tone="muted" />
        <TotalCard emoji="✅" label="Earned total" value={stats.earned} tone="success" />
      </div>
      <Card>
        <h3 className="game-completions-heading">Game completion</h3>
        <div className="game-completions">{mostComplete.map(game => <CompletionRow key={game.id} game={game} />)}</div>
      </Card>
    </div>
  )
}
