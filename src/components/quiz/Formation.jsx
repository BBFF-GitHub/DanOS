// Internal Components
import Flag from './Flag'
import { getFormationRows } from '../../utils/challenges'

/** The lines on the pitch, which index.css draws by name */
const MARKINGS = [
  'outline', 'penalty-area-top', 'goal-area-top', 'halfway-line', 'centre-circle', 'centre-spot', 'penalty-area-bottom',
  'goal-area-bottom', 'corner-top-left', 'corner-top-right', 'corner-bottom-left', 'corner-bottom-right',
]

// National squads show each player's club, and club ones show where they're from
function PlayerBadge({ player: { shortName, club, colour, countryCode }, isNational }) {
  if (isNational) {
    return (
      <div className="pitch-player-badge" style={{ background: colour }}>
        <span className="pitch-player-club">{shortName || club?.slice(0, 3) || '?'}</span>
      </div>
    )
  }

  return (
    <div className="pitch-player-badge">
      {countryCode
        ? <Flag className="pitch-player-flag" country={countryCode} size="medium" />
        : <span className="pitch-player-unknown">?</span>}
    </div>
  )
}

function Pitch({ lineup, isNational }) {
  return (
    <div className="pitch">
      {MARKINGS.map(name => <div key={name} className="pitch-marking" data-marking={name} />)}
      <div className="pitch-rows">
        {getFormationRows(lineup).map(({ number, players }) => (
          <div key={number} className="pitch-row">
            {players.map(player => (
              <div key={player.name} className="pitch-player">
                <PlayerBadge player={player} isNational={isNational} />
                <span className="pitch-player-position">{player.position}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

// A team's line-up, without its name. Ones added by hand have no players, so just their year and formation show.
export default function Formation({ challenge: { lineup, national, year, formation } }) {
  return (
    <>
      <div className="formation-header">
        <p className="challenge-heading">{national ? 'Which national squad is this?' : 'Which club squad is this?'}</p>
        {year && <span className="formation-year">{year}</span>}
      </div>
      {lineup.length > 0 && <Pitch lineup={lineup} isNational={national} />}
      <p className="formation-name">{formation}</p>
    </>
  )
}
