// External Components
import { Pencil, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import ClubDate from './ClubDate'
import { getCountdown } from '../../utils/footballGames'
import { getLeagueColour } from '../../utils/clubs'

export default function FixtureCard({ fixture, isPast, onEdit, onDelete }) {
  const { home, away, date, venue, league, ticketUrl, notes } = fixture
  const countdown = isPast ? '' : getCountdown(fixture)

  return (
    <Card
      className={isPast ? 'club-fixture is-past' : 'club-fixture'} style={{ '--league-colour': getLeagueColour(league) }}
    >
      <div className="club-fixture-layout">
        <ClubDate date={date} />
        <div className="club-game-text">
          <div className="club-game-heading">
            <p className="club-fixture-teams">{home} vs {away}</p>
            {league && <span className="club-league">{league}</span>}
            {countdown && <span className="club-fixture-countdown">{countdown}</span>}
          </div>
          {venue && <p className="club-fixture-venue">📍 {venue}</p>}
          {notes && <p className="club-fixture-notes">{notes}</p>}
        </div>
        <div className="club-actions">
          {ticketUrl && <a className="club-fixture-tickets" href={ticketUrl} target="_blank" rel="noreferrer">🎟️</a>}
          <button className="club-action" onClick={onEdit}><Pencil size={13} /></button>
          <button className="club-action" onClick={onDelete}><Trash2 size={13} /></button>
        </div>
      </div>
    </Card>
  )
}
