// External Components
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { formatDateKey, toDateKey } from '../../utils/dates'
import { getEventType } from '../../utils/calendarEvents'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const MAX_EMOJIS_PER_DAY = 3

// What a day's background shows. A day can be several of these, and the first match wins.
function getDayState(isSelected, events, isToday) {
  if (isSelected) return 'selected'
  if (events.some(e => e.type === 'holiday')) return 'holiday'

  return isToday ? 'today' : undefined
}

function Day({ day, events, isSelected, isToday, onToggle }) {
  return (
    <div
      className="calendar-day" data-state={getDayState(isSelected, events, isToday)} aria-current={isToday ? 'date' : undefined}
      onClick={() => onToggle(day)}
    >
      <span className="calendar-day-number">{day}</span>
      <div className="calendar-day-emojis">
        {events.slice(0, MAX_EMOJIS_PER_DAY).map(e => (
          <span key={e.id} className="calendar-day-emoji" title={e.title}>{getEventType(e.type).emoji}</span>
        ))}
      </div>
    </div>
  )
}

// A month of days, with an emoji for each event.
export default function MonthGrid({ view, eventsByDate }) {
  const { year, month, selectedDay, toggleDay, showPrevious, showNext } = view
  const todayKey = toDateKey(new Date())
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const blankDays = (new Date(year, month, 1).getDay() + 6) % WEEKDAYS.length
  const monthName = new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' })

  return (
    <Card>
      <div className="calendar-month">
        <button className="calendar-arrow" onClick={showPrevious}><ChevronLeft size={18} /></button>
        <h2 className="calendar-month-name">{monthName}</h2>
        <button className="calendar-arrow" onClick={showNext}><ChevronRight size={18} /></button>
      </div>
      <div className="calendar-weekdays">
        {WEEKDAYS.map(weekday => <div key={weekday} className="calendar-weekday">{weekday}</div>)}
      </div>
      <div className="calendar-days">
        {Array.from({ length: blankDays }, (_, index) => <div key={`blank-${index}`} />)}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1
          const key = formatDateKey(year, month, day)

          return (
            <Day
              key={key} day={day} events={eventsByDate[key] || []} isSelected={day === selectedDay} isToday={key === todayKey}
              onToggle={toggleDay}
            />
          )
        })}
      </div>
    </Card>
  )
}
