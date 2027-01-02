// Internal Components
import Card from '../Card'
import { getFrequencyLabel } from '../../utils/habits'
import HabitHeatmap from './HabitHeatmap'

function Total({ emoji, value, label, tone }) {
  return (
    <Card className="habit-total">
      <p className="habit-total-emoji">{emoji}</p>
      <p className="habit-total-value" data-tone={tone}>{value}</p>
      <p className="habit-total-label">{label}</p>
    </Card>
  )
}

// The value is in the habit's own colour, unless it has a tone
function Stat({ label, value, tone }) {
  return (
    <div>
      <p className="habit-stat-label">{label}</p>
      <p className="habit-stat-value" data-tone={tone}>{value}</p>
    </div>
  )
}

function HabitStatsCard({ habit, today }) {
  const { name, emoji, colour, freq, streak, bestStreak, completionRate, doneDates } = habit

  return (
    <Card data-habit-colour={colour}>
      <div className="habit-stats-header">
        <span className="habit-stats-emoji">{emoji}</span>
        <p className="habit-stats-name">{name}</p>
        <span className="habit-stats-frequency">{getFrequencyLabel(freq)}</span>
      </div>
      <div className="habit-rate">
        <div className="habit-rate-text">
          <span>30-day completion</span><span className="habit-rate-percent">{completionRate}%</span>
        </div>
        <div className="habit-rate-track"><div className="habit-rate-bar" style={{ width: `${completionRate}%` }} /></div>
      </div>
      <div className="habit-stats-figures">
        <Stat label="Current streak" value={`🔥 ${streak} days`} tone="warning" />
        <Stat label="Best streak" value={`🏆 ${bestStreak} days`} />
        <Stat label="Total check-ins" value={doneDates.size} tone="muted" />
      </div>
      <HabitHeatmap habit={habit} today={today} />
    </Card>
  )
}

export default function HabitStats({ habits, totals: { doneToday, scheduledToday, averageRate, topStreak }, today }) {
  return (
    <div className="habit-stats">
      <div className="habit-totals">
        <Total emoji="🌱" value={habits.length} label="Total habits" tone="accent" />
        <Total emoji="✅" value={`${doneToday}/${scheduledToday}`} label="Today done" tone="success" />
        <Total emoji="🔥" value={topStreak} label="Best streak today" tone="warning" />
        <Total emoji="📊" value={`${averageRate}%`} label="Avg 30-day rate" tone="warning" />
      </div>
      {habits.map(habit => <HabitStatsCard key={habit.id} habit={habit} today={today} />)}
    </div>
  )
}
