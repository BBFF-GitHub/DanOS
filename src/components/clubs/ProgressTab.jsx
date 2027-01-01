// External Components
import { CheckCircle2, Circle } from 'lucide-react'

// Internal Components
import ClubFilters from './ClubFilters'
import { getInitials, getLeagueAbbreviation, getLeagueColour } from '../../utils/clubs'

// Three initials need smaller letters to fit the badge
const SHORT_INITIALS = 2

function ClubCard({ club: { name, ground, league }, isVisited, onToggle }) {
  const Tick = isVisited ? CheckCircle2 : Circle
  const initials = getInitials(name)

  return (
    <div
      className={isVisited ? 'club is-visited' : 'club'} style={{ '--league-colour': getLeagueColour(league) }}
      onClick={onToggle}
    >
      <div className="club-tick"><Tick size={14} /></div>
      <div className="club-badge">
        <span className={initials.length > SHORT_INITIALS ? 'club-initials is-long' : 'club-initials'}>{initials}</span>
      </div>
      <div className="club-text">
        <p className="club-name">{name}</p>
        <p className="club-ground">{ground}</p>
      </div>
      <span className="club-league">{getLeagueAbbreviation(league)}</span>
    </div>
  )
}

// Every club, to tick off once you've been to its ground
export default function ProgressTab({ data: { clubs, visited, toggleVisited }, clubFilters }) {
  const { filters, shown, setFilter } = clubFilters

  return (
    <>
      <ClubFilters clubs={clubs} filters={filters} onChange={setFilter} />
      <div className="clubs">
        {shown.map(club => (
          <ClubCard key={club.id} club={club} isVisited={!!visited[club.id]} onToggle={() => toggleVisited(club.id)} />
        ))}
      </div>
    </>
  )
}
