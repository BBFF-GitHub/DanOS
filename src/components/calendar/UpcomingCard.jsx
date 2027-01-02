// Internal Components
import Card from '../Card'
import { formatHolidayRange, formatOrdinal, formatTime, getBirthdayCountdown } from '../../utils/calendarEvents'
import { getStartOfDay, getStartOfToday, MS_PER_DAY } from '../../utils/dates'

// Global Variables
const BIRTHDAY_SOON_DAYS = 7
const EVENT_SOON_DAYS = 3

function describeWhen(event, daysUntil) {
  if (event.type === 'holiday') return formatHolidayRange(event)

  const time = event.time && !event.allDay ? ` · ${formatTime(event)}` : ''

  if (daysUntil === 0) return `Today${time}`
  if (daysUntil === 1) return `Tomorrow${time}`

  return `In ${daysUntil} days${time}`
}

function UpcomingBirthday({ event: { title, daysUntil, turningAge } }) {
  return (
    <div className="upcoming-item upcoming-birthday">
      <div className="upcoming-date"><div className="upcoming-day">{formatOrdinal(turningAge)}</div></div>
      <div className="upcoming-text">
        <p className="upcoming-title">{title}</p>
        <p className={`upcoming-when ${daysUntil <= BIRTHDAY_SOON_DAYS ? 'is-soon' : ''}`}>
          {getBirthdayCountdown(daysUntil, `In ${daysUntil} days`)}
        </p>
      </div>
    </div>
  )
}

function UpcomingEvent({ event }) {
  const date = new Date(event.date)
  const daysUntil = Math.round((getStartOfDay(date) - getStartOfToday()) / MS_PER_DAY)

  return (
    <div className="upcoming-item">
      <div className="upcoming-date">
        <div className="upcoming-day">{date.getDate()}</div>
        <div className="upcoming-month">{date.toLocaleString('default', { month: 'short' })}</div>
      </div>
      <div className="upcoming-text">
        <p className="upcoming-title">{event.title}</p>
        <p className={`upcoming-when ${daysUntil <= EVENT_SOON_DAYS ? 'is-soon' : ''}`}>{describeWhen(event, daysUntil)}</p>
      </div>
    </div>
  )
}

// The next few events of one type, from getUpcomingByType. Shows nothing if there aren't any.
export default function UpcomingCard({ label, emoji, events }) {
  if (events.length === 0) return null

  return (
    <Card>
      <h3 className="upcoming-heading"><span>{emoji}</span> Upcoming {label}</h3>
      <div className="upcoming-list">
        {events.map(e => e.type === 'birthday' ? <UpcomingBirthday key={e.id} event={e} /> : <UpcomingEvent key={e.id} event={e} />)}
      </div>
    </Card>
  )
}
