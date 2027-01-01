// Internal Components
import UKGroundsMap, { LEAGUE_COLOURS } from '../UKGroundsMap'

const TOTAL_CLUBS = 92

const LEAGUE_SHORT_NAMES = {
  'Premier League': 'PL',
  'Championship': 'Champ',
  'League One': 'L1',
  'League Two': 'L2',
}

/** How many clubs each league has, and how many of their grounds are done */
function countByLeague(clubs, visited) {
  const counts = {}

  for (const { id, league } of clubs) {
    counts[league] ??= { total: 0, visited: 0 }
    counts[league].total++

    if (visited[id]) counts[league].visited++
  }

  return counts
}

export default function ClubTile({ clubData }) {
  const { visited = {}, clubs92: clubs = [] } = clubData
  const visitedCount = Object.values(visited).filter(Boolean).length
  const percent = Math.round((visitedCount / (clubs.length || TOTAL_CLUBS)) * 100)
  const leagueCounts = countByLeague(clubs, visited)

  return (
    <div className="club-tile">
      <div className="club-tile-layout">
        {clubs.length > 0 && <UKGroundsMap className="club-tile-map" clubs92={clubs} visited={visited} />}
        <div className="club-tile-summary">
          <div>
            <p className="tile-number" data-tone="accent">{visitedCount}<span className="club-tile-total">/{TOTAL_CLUBS}</span></p>
            <p className="tile-caption">visited ({percent}%)</p>
          </div>
          <div className="bt-meter"><div className="bt-meter__fill" style={{ width: `${percent}%` }} /></div>
        </div>
        <div className="club-tile-legend">
          {Object.entries(LEAGUE_COLOURS).map(([league, colour]) => (
            <div key={league} className="club-tile-league">
              <span className="club-tile-dot" style={{ background: colour }} />
              {LEAGUE_SHORT_NAMES[league]}
              {leagueCounts[league] && <span>{leagueCounts[league].visited}/{leagueCounts[league].total}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
