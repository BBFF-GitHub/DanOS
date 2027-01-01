// Internal Components
import Card from '../Card'
import { COMPLETE, TROPHY_TYPES } from '../../utils/trophies'

// The open game's details, above its trophies
export default function GameSummary({ game: { title, platform, platinum, psnSynced, completion, counts } }) {
  const types = TROPHY_TYPES.filter(({ value }) => counts.byType[value].total > 0)

  return (
    <Card className="game-summary">
      <div className="game-summary-layout">
        <div className="game-summary-text">
          <div className="game-summary-heading">
            <h2 className="game-summary-title">{title}</h2>
            {platinum && <span className="game-summary-platinum">🏆</span>}
            <span className="game-summary-platform">{platform}</span>
            {psnSynced && <span className="game-summary-synced">PSN synced</span>}
          </div>
          <div className="game-summary-trophies">
            {types.map(({ value, icon }) => (
              <span key={value} className="game-summary-count" data-trophy={value}>
                {icon} {counts.byType[value].earned}/{counts.byType[value].total}
              </span>
            ))}
          </div>
        </div>
        <div className="game-summary-progress">
          <p className="game-summary-percent">{completion}%</p>
          <p className="game-summary-total">{counts.earned} / {counts.total}</p>
        </div>
      </div>
      <div className="bt-meter trophy-meter" data-complete={completion === COMPLETE}>
        <div className="bt-meter__fill" style={{ width: `${completion}%` }} />
      </div>
    </Card>
  )
}
