// External Components
import { Plus } from 'lucide-react'
import { useMemo } from 'react'

// Internal Components
import Btn from '../components/Btn'
import DayDetails from '../components/calendar/DayDetails'
import EventForm from '../components/calendar/EventForm'
import EventList from '../components/calendar/EventList'
import { formatDateKey } from '../utils/dates'
import { getEventsByDate, getSortedBirthdays, getUpcomingByType } from '../utils/calendarEvents'
import MonthGrid from '../components/calendar/MonthGrid'
import PageHeader from '../components/PageHeader'
import UpcomingCard from '../components/calendar/UpcomingCard'
import { useEventForm } from '../hooks/useEventForm'
import { useMonthView } from '../hooks/useMonthView'

export default function CalendarPage({ events, setEvents }) {
  const view = useMonthView()
  const eventForm = useEventForm(setEvents)
  const eventsByDate = useMemo(() => getEventsByDate(events), [events])
  const upcoming = useMemo(() => getUpcomingByType(events), [events])
  const birthdays = getSortedBirthdays(events)
  const otherEvents = events.filter(e => e.type !== 'birthday').sort((a, b) => new Date(a.date) - new Date(b.date))
  const { year, month, selectedDay } = view

  function deleteEvent(id) {
    setEvents(prev => prev.filter(e => e.id !== id))
  }

  const actions = { onEdit: eventForm.openEdit, onDelete: deleteEvent }

  return (
    <div>
      <PageHeader
        title="Calendar" subtitle="Events, birthdays, football, reminders"
        action={<Btn onClick={eventForm.openNew}><Plus size={14} /> Add event</Btn>}
      />
      {eventForm.isOpen && (
        <EventForm
          form={eventForm.form} onChange={eventForm.update} onSave={eventForm.save} onCancel={eventForm.close}
          isEditing={eventForm.isEditing}
        />
      )}
      <div className="calendar-layout">
        <div className="calendar-main">
          <MonthGrid view={view} eventsByDate={eventsByDate} />
          {selectedDay && (
            <DayDetails
              date={new Date(year, month, selectedDay)} events={eventsByDate[formatDateKey(year, month, selectedDay)] || []}
              {...actions}
            />
          )}
          <EventList title="🎂 Birthdays" emptyMessage="No birthdays saved yet." events={birthdays} {...actions} />
          <EventList title="📅 Events" emptyMessage={'No events yet. Hit "Add event" to start!'} events={otherEvents} {...actions} />
        </div>
        <div className="calendar-upcoming">
          <UpcomingCard label="Birthdays" emoji="🎂" events={upcoming.birthday} />
          <UpcomingCard label="Football" emoji="⚽" events={upcoming.football} />
          <UpcomingCard label="Reminders" emoji="🔔" events={upcoming.reminder} />
          <UpcomingCard label="Holidays" emoji="✈️" events={upcoming.holiday} />
          <UpcomingCard label="Workouts" emoji="🏋️" events={upcoming.workout} />
          <UpcomingCard label="Events" emoji="📌" events={upcoming.event} />
        </div>
      </div>
    </div>
  )
}
