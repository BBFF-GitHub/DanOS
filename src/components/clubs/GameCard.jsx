// External Components
import { Pencil, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import ClubDate from './ClubDate'
import { hasScore } from '../../utils/footballGames'

const HOME_COUNTRY = 'England'

export default function GameCard({ game, onEdit, onDelete }) {
  const { home, away, homeScore, awayScore, date, ground, competition, country, notes } = game

  return (
    <Card className="club-game">
      <div className="club-game-layout">
        <ClubDate date={date} showYear />
        <div className="club-game-text">
          <div className="club-game-heading">
            <p className="club-game-teams">{home} vs {away}</p>
            {hasScore(game) && <span className="club-game-score">{homeScore} - {awayScore}</span>}
          </div>
          <div className="club-game-details">
            {ground && <span className="club-game-ground">📍 {ground}</span>}
            {competition && <span>🏆 {competition}</span>}
            {country && country !== HOME_COUNTRY && <span>🌍 {country}</span>}
          </div>
          {notes && <p className="club-game-notes">{notes}</p>}
        </div>
        <div className="club-actions">
          <button className="club-action" onClick={onEdit}><Pencil size={13} /></button>
          <button className="club-action" onClick={onDelete}><Trash2 size={13} /></button>
        </div>
      </div>
    </Card>
  )
}
