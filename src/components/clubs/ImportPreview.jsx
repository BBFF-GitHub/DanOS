// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { hasScore } from '../../utils/footballGames'

const NO_VALUE = '-'

function PreviewRow({ game, isMatched }) {
  const { date, home, away, homeScore, awayScore, ground } = game

  return (
    <div className="club-preview-row">
      <span className="club-preview-date">{date || NO_VALUE}</span>
      <span className="club-preview-teams">{home} {hasScore(game) ? `${homeScore} - ${awayScore}` : 'vs'} {away}</span>
      <span className="club-preview-ground">{ground || NO_VALUE}</span>
      <span className={isMatched ? 'club-preview-match is-matched' : 'club-preview-match'}>
        {isMatched ? '✓ matched' : 'unmatched'}
      </span>
    </div>
  )
}

// The games found in an export, to check before they're saved
export default function ImportPreview({ preview, onConfirm, onCancel }) {
  return (
    <Card>
      <div className="club-preview-header">
        <h3 className="club-preview-title">{preview.length} games parsed</h3>
        <div className="club-preview-buttons">
          <Btn onClick={onConfirm}>✅ Confirm import</Btn>
          <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
        </div>
      </div>
      <div className="club-preview-rows">
        {preview.map(({ game, club }) => <PreviewRow key={game.id} game={game} isMatched={!!club} />)}
      </div>
      <p className="club-preview-hint">
        "Matched" entries will mark that ground as visited in your team list. Unmatched entries are still imported to your games
        log - you can manually tick off the ground on the Progress tab.
      </p>
    </Card>
  )
}
