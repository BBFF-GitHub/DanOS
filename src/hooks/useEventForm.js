// Internal Components
import { useItemForm } from './useItemForm'

const EMPTY_FORM = {
  title: '', date: '', dateTo: '', time: '', allDay: true, type: 'event', notes: '',
  recurrence: 'none', recurrenceEnd: '',
}

// The calendar's form for adding and editing events.
export function useEventForm(setEvents) {
  return useItemForm({ emptyForm: EMPTY_FORM, isValid: form => form.title && form.date, setItems: setEvents })
}
