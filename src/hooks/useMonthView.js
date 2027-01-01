// External Components
import { useState } from 'react'

// Which month the calendar shows, and the day picked in it, if any.
export function useMonthView() {
  const [{ year, month }, setView] = useState(() => {
    const today = new Date()

    return { year: today.getFullYear(), month: today.getMonth() }
  })
  const [selectedDay, setSelectedDay] = useState(null)

  // Date turns month -1 or 12 into the year before or after
  function move(months) {
    setView(prev => {
      const date = new Date(prev.year, prev.month + months)

      return { year: date.getFullYear(), month: date.getMonth() }
    })
  }

  return {
    year, month, selectedDay, toggleDay: day => setSelectedDay(prev => prev === day ? null : day),
    showPrevious: () => move(-1), showNext: () => move(1),
  }
}
