// External Components
import { Check, Flame } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { getDayState, getLastWeek } from '../../utils/habits'
import HabitText from './HabitText'

// Ticks a habit off for today, or unticks it
function TodayHabit({ habit: { colour, emoji, isDoneToday, streak }, habit, onToggle }) {
  return (
    <button className="habit-today" data-habit-colour={colour} aria-pressed={isDoneToday} onClick={onToggle}>
      <div className="habit-today-check">
        {isDoneToday ? <Check size={20} strokeWidth={3} /> : <span className="habit-today-emoji">{emoji}</span>}
      </div>
      <HabitText habit={habit} />
      {streak > 0 && (
        <div className="habit-today-streak"><Flame size={14} /><span className="habit-today-streak-days">{streak}</span></div>
      )}
    </button>
  )
}

function WeekView({ habits, today }) {
  const week = getLastWeek(today)

  return (
    <Card className="habit-week">
      <p className="habit-week-heading">This week</p>
      <div className="habit-week-rows">
        {habits.map(habit => (
          <div key={habit.id} className="habit-week-row" data-habit-colour={habit.colour}>
            <span className="habit-week-emoji">{habit.emoji}</span>
            <span className="habit-week-name">{habit.name}</span>
            <div className="habit-week-days">
              {week.map(day => (
                <div
                  key={day} className="habit-week-day" data-state={getDayState(habit, day, today)} title={day}
                  aria-current={day === today ? 'date' : undefined}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

// The habits that are scheduled for today, and how they've gone this week
export default function TodayHabits({ habits, today, onToggle }) {
  const todayHabits = habits.filter(h => h.isScheduledToday)

  return (
    <div className="habit-list">
      {todayHabits.length === 0 && (
        <Card className="habits-none-today"><p className="habits-none-today-message">No habits scheduled for today 🎉</p></Card>
      )}
      {todayHabits.map(habit => <TodayHabit key={habit.id} habit={habit} onToggle={() => onToggle(habit.id)} />)}
      <WeekView habits={todayHabits} today={today} />
    </div>
  )
}
