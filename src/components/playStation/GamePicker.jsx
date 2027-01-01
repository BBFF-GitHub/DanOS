// Internal Components
import Card from '../Card'
import { COMPLETE } from '../../utils/trophies'

// The list beside the trophies, for choosing whose to show
export default function GamePicker({ games, selected, onSelect }) {
  return (
    <Card className="game-picker">
      <p className="game-picker-heading">Select game</p>
      <div className="game-picker-list">
        {games.map(({ id, title, platform, platinum, completion }) => (
          <button key={id} className="game-picker-option" aria-pressed={id === selected?.id} onClick={() => onSelect(id)}>
            <div className="game-picker-text">
              <p className="game-picker-title">{title}</p>
              <p className="game-picker-progress" data-tone={completion === COMPLETE ? 'success' : 'muted'}>
                {platform} · {completion}%{platinum ? ' 🏆' : ''}
              </p>
            </div>
          </button>
        ))}
      </div>
    </Card>
  )
}
