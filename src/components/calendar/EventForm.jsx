// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { EVENT_TYPES, isRecurring, RECURRENCE_OPTIONS } from '../../utils/calendarEvents'
import { formatFullDate } from '../../utils/dates'
import FormField from '../FormField'

// These always last all day, and have no repeat setting: birthdays come round every year anyway
const ALL_DAY_TYPES = ['birthday', 'holiday']

function getHint(form) {
  if (form.type === 'birthday')
    return '💡 Enter the actual date of birth  -  DanOS calculates age and shows it every year automatically.'

  if (form.type === 'holiday') return '✈️ Holiday spans will show across all days on the calendar.'
  if (!isRecurring(form)) return ''

  const { label } = RECURRENCE_OPTIONS.find(r => r.value === form.recurrence)
  const end = form.recurrenceEnd
    ? `until ${formatFullDate(new Date(form.recurrenceEnd))}`
    : '(no end date  -  repeats indefinitely, 2 years shown at a time)'

  return `🔁 This will repeat ${label.toLowerCase()} from the start date ${end}.`
}

function DateInput({ name, form, onChange, min }) {
  return (<input type="date" value={form[name]} min={min} onChange={e => onChange({ [name]: e.target.value })} />)
}

function DateFields({ form, onChange }) {
  if (form.type === 'holiday') {
    return (
      <>
        <FormField label="From"><DateInput name="date" form={form} onChange={onChange} /></FormField>
        <FormField label="To (return date)"><DateInput name="dateTo" form={form} onChange={onChange} min={form.date} /></FormField>
      </>
    )
  }

  return (
    <>
      <FormField label={form.type === 'birthday' ? 'Date of birth' : 'Date'}><DateInput name="date" form={form} onChange={onChange} /></FormField>
      <FormField label="Time">
        <div className="event-form-times">
          <label className="event-form-all-day">
            <input
              className="event-form-checkbox" type="checkbox" checked={form.allDay}
              onChange={e => onChange({ allDay: e.target.checked })}
            />
            All day
          </label>
          {!form.allDay && (
            <input className="event-form-time" type="time" value={form.time} onChange={e => onChange({ time: e.target.value })} />
          )}
        </div>
      </FormField>
    </>
  )
}

function RepeatFields({ form, onChange }) {
  return (
    <>
      <FormField label="Repeat">
        <select value={form.recurrence} onChange={e => onChange({ recurrence: e.target.value })}>
          {RECURRENCE_OPTIONS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
        </select>
      </FormField>
      {isRecurring(form) && (
        <FormField label="Repeat until (optional)">
          <DateInput name="recurrenceEnd" form={form} onChange={onChange} min={form.date} />
        </FormField>
      )}
    </>
  )
}

// Adds or edits an event. onChange gets just the fields that changed.
export default function EventForm({ form, onChange, onSave, onCancel, isEditing }) {
  const hint = getHint(form)

  function changeType(type) {
    onChange({ type, allDay: ALL_DAY_TYPES.includes(type) || form.allDay })
  }

  return (
    <Card className="event-form">
      <h3 className="event-form-title">{isEditing ? 'Edit event' : 'New event'}</h3>
      <div className="event-form-fields">
        <FormField label="Title">
          <input value={form.title} onChange={e => onChange({ title: e.target.value })} placeholder="Event name" autoFocus />
        </FormField>
        <FormField label="Type">
          <select value={form.type} onChange={e => changeType(e.target.value)}>
            {EVENT_TYPES.map(t => <option key={t.value} value={t.value}>{t.emoji} {t.label}</option>)}
          </select>
        </FormField>
        <DateFields form={form} onChange={onChange} />
        <FormField label="Notes (optional)" className="event-form-notes">
          <input value={form.notes} onChange={e => onChange({ notes: e.target.value })} placeholder="Any extra details" />
        </FormField>
        {!ALL_DAY_TYPES.includes(form.type) && <RepeatFields form={form} onChange={onChange} />}
      </div>
      {hint && <p className="event-form-hint">{hint}</p>}
      <div className="event-form-buttons">
        <Btn onClick={onSave}>{isEditing ? 'Save changes' : 'Save event'}</Btn>
        <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
      </div>
    </Card>
  )
}
