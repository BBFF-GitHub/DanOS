// Internal Components
import Card from '../Card'
import { formatFocusTime } from '../../utils/focusTimer'

function Stat({ emoji, value, label }) {
  return (
    <div className="focus-stat">
      <p className="focus-stat-emoji">{emoji}</p>
      <p className="focus-stat-value">{value}</p>
      <p className="focus-stat-label">{label}</p>
    </div>
  )
}

export default function FocusStats({ data: { totalFocusMins, sessionsCompleted }, onReset }) {
  return (
    <Card>
      <h3 className="focus-heading">Focus stats</h3>
      <div className="focus-stats">
        <Stat emoji="⏱" value={formatFocusTime(totalFocusMins)} label="Total focus" />
        <Stat emoji="🔥" value={sessionsCompleted} label="Sessions" />
      </div>
      {totalFocusMins > 0 && <button className="focus-stats-reset" onClick={onReset}>Reset stats</button>}
    </Card>
  )
}
