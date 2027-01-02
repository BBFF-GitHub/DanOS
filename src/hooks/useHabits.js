// External Components
import { useMemo } from 'react'

// Internal Components
import { addHabitFigures, EMPTY_HABIT, getHabitTotals } from '../utils/habits'
import { toDateKey } from '../utils/dates'
import { useItemForm } from './useItemForm'
import { useLocalStorage } from './useLocalStorage'

// The saved habits and their figures, with the form for adding and editing them.
export function useHabits() {
  const [savedHabits, setHabits] = useLocalStorage('danos-habits', [])
  const today = toDateKey(new Date())
  const habits = useMemo(() => addHabitFigures(savedHabits, today), [savedHabits, today])
  const totals = useMemo(() => getHabitTotals(habits), [habits])
  const habitForm = useItemForm({
    emptyForm: EMPTY_HABIT, isValid: form => form.name.trim(), setItems: setHabits,
    toItem: form => ({ ...form, name: form.name.trim() }), getNewFields: () => ({ completions: [], createdAt: today }),
  })

  function toggleToday(id) {
    setHabits(prev => prev.map(habit => {
      if (habit.id !== id) return habit

      const completions = habit.completions || []
      const isDone = completions.includes(today)

      return { ...habit, completions: isDone ? completions.filter(day => day !== today) : [...completions, today] }
    }))
  }

  function deleteHabit(id) {
    if (!window.confirm('Delete this habit and all its history?')) return

    setHabits(prev => prev.filter(h => h.id !== id))
    if (habitForm.editingId === id) habitForm.close()
  }

  return { habits, totals, today, habitForm, toggleToday, deleteHabit }
}
