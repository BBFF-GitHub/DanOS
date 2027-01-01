// Internal Components
import { formatOrdinal, getEventType, getNextBirthdays, getNextEvents } from '../../utils/calendarEvents'

const EVENT_SOON_DAYS = 3

function describeDaysUntil(daysUntil) {
  if (daysUntil === 0) return 'Today'
  if (daysUntil === 1) return 'Tomorrow'

  return `${daysUntil}d`
}

export default function UpcomingTile({ events, settings, onNavigate, onlyBirthdays = false }) {
  const upcoming = onlyBirthdays ? getNextBirthdays(events, settings) : getNextEvents(events, settings.maxItems)
  if (upcoming.length === 0) return <p className="tile-empty">Nothing upcoming.</p>

  return (
    <div className="tile-list">
      {upcoming.map(({ id, type, title, turningAge, daysUntil }) => (
        <button key={id} className="tile-row" onClick={() => onNavigate('calendar')}>
          <span className="tile-row-emoji">{getEventType(type).emoji}</span>
          <p className="tile-row-text">{turningAge ? `${title} turns ${formatOrdinal(turningAge)}` : title}</p>
          <span className={`tile-row-when ${daysUntil <= EVENT_SOON_DAYS ? 'is-soon' : ''}`}>{describeDaysUntil(daysUntil)}</span>
        </button>
      ))}
    </div>
  )
}
