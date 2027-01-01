// External Components
import { useMemo } from 'react'

// Internal Components
import Card from '../Card'
import EmptyList from '../EmptyList'
import { formatDuration, getActivityStats, getStreak } from '../../utils/fitness'
import TotalCard from '../TotalCard'

function TypeRow({ type: { value, label, emoji, count }, share }) {
  return (
    <div className="activity-breakdown-row">
      <span className="activity-breakdown-emoji">{emoji}</span>
      <span className="activity-breakdown-label">{label}</span>
      <div className="bt-meter activity-breakdown-bar" data-activity={value}>
        <div className="bt-meter__fill" style={{ width: `${share * 100}%` }} />
      </div>
      <span className="activity-breakdown-count">{count}</span>
    </div>
  )
}

// Totals for the activities the filters leave. The streak always looks at all of them.
export default function ActivityStats({ activities, matches }) {
  const { duration, distance, calories, longestRun, typeCounts } = useMemo(() => getActivityStats(matches), [matches])
  const streak = useMemo(() => getStreak(activities), [activities])

  if (matches.length === 0) return <EmptyList message="No activities to analyse yet." />

  return (
    <div className="activity-stats">
      <div className="total-cards">
        <TotalCard emoji="🏃" value={matches.length} label="Activities" tone="accent" />
        <TotalCard emoji="⏱" value={formatDuration(duration) || '-'} label="Total time" />
        {distance > 0 && <TotalCard emoji="📍" value={`${distance}km`} label="Distance" tone="success" />}
        {calories > 0 && <TotalCard emoji="🔥" value={calories.toLocaleString()} label="Calories" tone="warning" />}
        <TotalCard emoji="🔥" value={`${streak} ${streak === 1 ? 'day' : 'days'}`} label="Streak" tone="danger" />
        {longestRun > 0 && <TotalCard emoji="📍" value={`${longestRun}km`} label="Longest run" tone="run" />}
      </div>
      <Card className="activity-breakdown">
        <h3 className="activity-breakdown-title">Activity breakdown</h3>
        <div className="activity-breakdown-rows">
          {typeCounts.map(t => <TypeRow key={t.value} type={t} share={t.count / matches.length} />)}
        </div>
      </Card>
    </div>
  )
}
