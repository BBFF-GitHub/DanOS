// Internal Components
import Flag from './Flag'

function PlayerFact({ label, value, country }) {
  return (
    <div className="player-fact">
      <p className="player-fact-label">{label}</p>
      <div className="player-fact-line">
        {country && <Flag className="player-fact-flag" country={country} name={value} />}
        <p className="player-fact-value">{value}</p>
      </div>
    </div>
  )
}

// The clues to who a player is
export default function PlayerProfile({ profile }) {
  const { nationality, countryCode, position, shirts, clubs, achievements } = profile

  return (
    <>
      <p className="challenge-heading player-heading">Who is this player?</p>
      <div className="player-facts">
        <PlayerFact label="🌍 Nationality" value={nationality} country={countryCode} />
        <PlayerFact label="📍 Position" value={position} />
        <PlayerFact label="👕 Shirt numbers" value={shirts.join(', ')} />
        <PlayerFact label="🏟️ Clubs" value={clubs.join(' → ')} />
        <div className="player-fact player-achievements">
          <p className="player-fact-label">🏆 Achievements</p>
          <div className="player-achievements-list">
            {achievements.map(a => <span key={a} className="player-achievement">{a}</span>)}
          </div>
        </div>
      </div>
    </>
  )
}
