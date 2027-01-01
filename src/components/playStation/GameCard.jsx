// External Components
import { Pencil, Trash2 } from 'lucide-react'

// Internal Components
import { TROPHY_TYPES } from '../../utils/trophies'

const HALFWAY = 50
const COMPLETE = 100

function getTone(completion) {
  if (completion === COMPLETE) return 'success'

  return completion >= HALFWAY ? 'accent' : 'muted'
}

function hideBrokenImage(event) {
  event.target.style.display = 'none'
}

function GameCover({ game: { title, coverUrl, platform, platinum, psnSynced } }) {
  return (
    <div className="game-cover">
      {coverUrl
        ? <img className="game-cover-image" src={coverUrl} alt={title} onError={hideBrokenImage} />
        : <span className="game-cover-emoji">🎮</span>}
      {platinum && <span className="game-cover-platinum">🏆</span>}
      <span className="game-cover-platform">{platform}</span>
      {psnSynced && <span className="game-cover-psn">PSN</span>}
    </div>
  )
}

export default function GameCard({ game, onOpen, onEdit, onDelete }) {
  const { title, platinum, completion, counts } = game
  const earnedTypes = TROPHY_TYPES.filter(({ value }) => counts.byType[value].earned > 0)

  return (
    <div className={`bt-card bt-card--interactive game ${platinum ? 'is-platinum' : ''}`} onClick={onOpen}>
      <GameCover game={game} />
      <div className="game-details">
        <p className="game-title" title={title}>{title}</p>
        <div className="game-trophies">
          {earnedTypes.map(({ value, icon }) => (
            <span key={value} className="game-trophy-count" data-trophy={value}>{icon}{counts.byType[value].earned}</span>
          ))}
        </div>
        <div className="game-progress">
          <span className="game-progress-count">{counts.earned}/{counts.total} trophies</span>
          <span className="game-progress-percent" data-tone={getTone(completion)}>{completion}%</span>
        </div>
        <div className="bt-meter game-meter"><div className="bt-meter__fill" style={{ width: `${completion}%` }} /></div>
        <div className="game-actions" onClick={e => e.stopPropagation()}>
          <button className="game-action" onClick={onEdit}><Pencil size={13} /></button>
          <button className="game-action" onClick={onDelete}><Trash2 size={13} /></button>
        </div>
      </div>
    </div>
  )
}
