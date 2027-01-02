// External Components
import { Check, Pencil, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import HabitHeatmap from './HabitHeatmap'
import HabitText from './HabitText'

function Figure({ value, label, tone }) {
  return (
    <div className="habit-figure">
      <p className="habit-figure-value" data-tone={tone}>{value}</p>
      <p className="habit-figure-label">{label}</p>
    </div>
  )
}

function HabitHistory({ habit: { streak, bestStreak, completionRate, doneDates }, habit, today }) {
  const figures = [
    { label: '🔥 Current streak', value: `${streak} days` },
    { label: '🏆 Best streak', value: `${bestStreak} days` },
    { label: '📊 30-day rate', value: `${completionRate}%` },
    { label: '📅 Total done', value: `${doneDates.size} times` },
  ]

  return (
    <div className="habit-history">
      <div className="habit-history-figures">
        {figures.map(({ label, value }) => (
          <div key={label}>
            <p className="habit-history-label">{label}</p>
            <p className="habit-history-value">{value}</p>
          </div>
        ))}
      </div>
      <HabitHeatmap habit={habit} today={today} />
    </div>
  )
}

function HabitRow({ habit, today, isOpen, onToggleOpen, onToggleToday, onEdit, onDelete }) {
  const { colour, emoji, streak, completionRate, isScheduledToday, isDoneToday } = habit

  return (
    <Card className="habit" data-habit-colour={colour}>
      <div className="habit-heading">
        <div className="habit-emoji">{emoji}</div>
        <HabitText habit={habit} />
        <div className="habit-actions">
          {streak > 0 && <Figure value={`🔥${streak}`} label="streak" tone="warning" />}
          <Figure value={`${completionRate}%`} label="30d" />
          {isScheduledToday && (
            <button className="habit-check" aria-pressed={isDoneToday} onClick={onToggleToday}>
              {isDoneToday && <Check size={14} strokeWidth={3} />}
            </button>
          )}
          <button className="habit-action habit-action-open" aria-expanded={isOpen} onClick={onToggleOpen}>
            {isOpen ? '▲' : '▼'}
          </button>
          <button className="habit-action" onClick={onEdit}><Pencil size={13} /></button>
          <button className="habit-action habit-action-delete" onClick={onDelete}><Trash2 size={13} /></button>
        </div>
      </div>
      {isOpen && <HabitHistory habit={habit} today={today} />}
    </Card>
  )
}

// Every habit, where one at a time can be opened to show its history. openId is null when none are.
export default function AllHabits({ habits, today, openId, onOpen, onToggleToday, onEdit, onDelete }) {
  return (
    <div className="habit-list">
      {habits.map(habit => (
        <HabitRow
          key={habit.id} habit={habit} today={today} isOpen={openId === habit.id}
          onToggleOpen={() => onOpen(openId === habit.id ? null : habit.id)} onToggleToday={() => onToggleToday(habit.id)}
          onEdit={() => onEdit(habit)} onDelete={() => onDelete(habit.id)}
        />
      ))}
    </div>
  )
}
