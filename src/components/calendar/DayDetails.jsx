// Internal Components
import Card from '../Card'
import EventActions from './EventActions'
import {
  formatHolidayRange, formatOrdinal, formatTime, getBirthdayTitle, getEventType, getNextBirthday, isRecurring,
} from '../../utils/calendarEvents'

function describeEvent(event) {
  if (event.type === 'birthday') return `Turning ${formatOrdinal(getNextBirthday(event).turningAge)}`
  if (event.type === 'holiday') return formatHolidayRange(event)
  if (event.allDay) return 'All day'

  return event.time && `⏰ ${formatTime(event)}`
}

function DayEvent({ event, onEdit, onDelete }) {
  const { colour, emoji } = getEventType(event.type)
  const description = describeEvent(event)

  return (
    <div className="calendar-details-item" style={{ borderLeftColor: colour }}>
      <span className="calendar-details-emoji">{emoji}</span>
      <div className="calendar-details-text">
        <p className="calendar-details-title">{event.type === 'birthday' ? getBirthdayTitle(event) : event.title}</p>
        {description && <p className="calendar-details-line">{description}</p>}
        {isRecurring(event) && <p className="calendar-details-repeat">🔁 Repeats {event.recurrence}</p>}
        {event.notes && <p className="calendar-details-line">{event.notes}</p>}
      </div>
      <EventActions event={event} iconSize={13} onEdit={onEdit} onDelete={onDelete} />
    </div>
  )
}

// Everything on the day picked in the calendar.
export default function DayDetails({ date, events, onEdit, onDelete }) {
  return (
    <Card>
      <h3 className="calendar-heading">
        {date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
      </h3>
      {events.length === 0 ? (
        <p className="calendar-empty">Nothing on this day.</p>
      ) : (
        <div className="calendar-details">
          {events.map(e => <DayEvent key={e.id} event={e} onEdit={onEdit} onDelete={onDelete} />)}
        </div>
      )}
    </Card>
  )
}
