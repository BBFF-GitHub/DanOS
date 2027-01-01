// Internal Components
import Card from '../Card'
import EventActions from './EventActions'
import { formatDayMonth } from '../../utils/dates'
import {
  formatEventDate, getBirthdayCountdown, getBirthdayTitle, getEventType, getNextBirthday, isRecurring,
} from '../../utils/calendarEvents'

const BIRTHDAY_SOON_DAYS = 14

function BirthdayWhen({ event }) {
  const { daysUntil } = getNextBirthday(event)

  return (
    <>
      {formatDayMonth(new Date(event.date))}{' · '}
      <span className={daysUntil <= BIRTHDAY_SOON_DAYS ? 'calendar-list-soon' : undefined}>
        {getBirthdayCountdown(daysUntil, `${daysUntil}d away`)}
      </span>
    </>
  )
}

// A scrolling list of saved events, used for the birthdays and for everything else.
export default function EventList({ title, emptyMessage, events, onEdit, onDelete }) {
  return (
    <Card>
      <h3 className="calendar-heading">{title} ({events.length})</h3>
      {events.length === 0 ? (
        <p className="calendar-empty">{emptyMessage}</p>
      ) : (
        <div className="calendar-list">
          {events.map(event => {
            const isBirthday = event.type === 'birthday'

            return (
              <div key={event.id} className="calendar-list-item">
                <span className="calendar-list-emoji">{getEventType(event.type).emoji}</span>
                <div className="calendar-list-text">
                  <p className="calendar-list-title">
                    {isBirthday ? getBirthdayTitle(event) : event.title}{!isBirthday && isRecurring(event) && ' 🔁'}
                  </p>
                  <p className="calendar-list-when">{isBirthday ? <BirthdayWhen event={event} /> : formatEventDate(event)}</p>
                </div>
                <EventActions event={event} iconSize={12} onEdit={onEdit} onDelete={onDelete} />
              </div>
            )
          })}
        </div>
      )}
    </Card>
  )
}
