// Internal Components
import Card from '../Card'
import { EFL_LEAGUES, getLeagueAbbreviation, getLeagueColour } from '../../utils/clubs'

function SummaryNumber({ value, label, tone }) {
  return (
    <div className="club-summary-total">
      <p className="club-summary-number" data-tone={tone}>{value}</p>
      <p className="club-summary-label">{label}</p>
    </div>
  )
}

function LeagueCount({ league, counts }) {
  return (
    <div className="club-summary-league">
      <span className="club-summary-dot" style={{ '--league-colour': getLeagueColour(league) }} />
      <span className="club-summary-count">
        {getLeagueAbbreviation(league)}: <strong>{counts?.visited || 0}/{counts?.total || 0}</strong>
      </span>
    </div>
  )
}

// How far through the 92 you are, shown above every tab
export default function ClubSummary({ data: { clubs, visitedCount, percentVisited, leagueCounts, stats } }) {
  return (
    <Card className="club-summary">
      <div className="club-summary-layout">
        <SummaryNumber value={visitedCount} label={`of ${clubs.length} visited`} tone="accent" />
        <div className="club-summary-progress">
          <div className="club-summary-heading">
            <span>Overall progress</span>
            <span className="club-summary-percent">{percentVisited}%</span>
          </div>
          <div className="bt-meter"><div className="bt-meter__fill" style={{ width: `${percentVisited}%` }} /></div>
          <div className="club-summary-leagues">
            {EFL_LEAGUES.map(league => <LeagueCount key={league} league={league} counts={leagueCounts[league]} />)}
          </div>
        </div>
        <SummaryNumber value={clubs.length - visitedCount} label="remaining" tone="muted" />
        {stats && <SummaryNumber value={stats.games} label="games logged" tone="success" />}
      </div>
    </Card>
  )
}
