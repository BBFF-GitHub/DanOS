// External Components
import { Plus } from 'lucide-react'
import { useState } from 'react'

// Internal Components
import AllHabits from '../components/habits/AllHabits'
import Btn from '../components/Btn'
import Card from '../components/Card'
import HabitForm from '../components/habits/HabitForm'
import HabitStats from '../components/habits/HabitStats'
import PageHeader from '../components/PageHeader'
import TodayHabits from '../components/habits/TodayHabits'
import { useHabits } from '../hooks/useHabits'

const TABS = [
  { id: 'today', label: '📅 Today' },
  { id: 'all', label: '📋 All habits' },
  { id: 'stats', label: '📊 Stats' },
]

function getSubtitle(habits, { doneToday, scheduledToday, averageRate }) {
  if (habits.length === 0) return 'Your habit & goal tracker'

  return `${doneToday}/${scheduledToday} done today · ${averageRate}% avg last 30 days`
}

function HabitTabs({ selected, onSelect }) {
  return (
    <div className="habit-tabs">
      {TABS.map(({ id, label }) => (
        <button key={id} className="habit-tab" aria-pressed={selected === id} onClick={() => onSelect(id)}>{label}</button>
      ))}
    </div>
  )
}

function NoHabits({ onAdd }) {
  return (
    <Card className="habits-empty">
      <p className="habits-empty-emoji">🌱</p>
      <p className="habits-empty-message">No habits yet</p>
      <p className="habits-empty-hint">Start small  -  add one habit and build from there.</p>
      <Btn onClick={onAdd}><Plus size={14} /> Add your first habit</Btn>
    </Card>
  )
}

export default function HabitTracker() {
  const { habits, totals, today, habitForm, toggleToday, deleteHabit } = useHabits()
  const [tab, setTab] = useState(TABS[0].id)
  const [openId, setOpenId] = useState(null)
  const hasHabits = habits.length > 0

  return (
    <div>
      <PageHeader
        title="🔥 Momentum" subtitle={getSubtitle(habits, totals)}
        action={<Btn onClick={habitForm.openNew}><Plus size={14} /> Add habit / goal</Btn>}
      />
      <div className="habits-intro">
        <strong className="habits-intro-name">Momentum</strong> is your personal habit and goal tracker.
        Add anything you want to build consistency around  -  daily exercise, reading, hydration, a new skill, a goal you're working towards.
        Check in each day, watch your streaks grow, and see your progress over time.
      </div>
      {habitForm.isOpen && <HabitForm key={habitForm.editingId} habitForm={habitForm} />}
      {!hasHabits && !habitForm.isOpen && <NoHabits onAdd={habitForm.openNew} />}
      {hasHabits && (
        <>
          <HabitTabs selected={tab} onSelect={setTab} />
          {tab === 'today' && <TodayHabits habits={habits} today={today} onToggle={toggleToday} />}
          {tab === 'all' && (
            <AllHabits
              habits={habits} today={today} openId={openId} onOpen={setOpenId} onToggleToday={toggleToday}
              onEdit={habitForm.openEdit} onDelete={deleteHabit}
            />
          )}
          {tab === 'stats' && <HabitStats habits={habits} totals={totals} today={today} />}
        </>
      )}
    </div>
  )
}
