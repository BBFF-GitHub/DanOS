// Internal Components
import Card from '../Card'

const MAX_SHOWN = 20

// The latest sessions that had a task. Older ones were saved with no id, so they're counted from the oldest instead.
export default function SessionLog({ sessions }) {
  if (sessions.length === 0) return null

  return (
    <Card>
      <h3 className="focus-heading">Recent sessions</h3>
      <div className="focus-log">
        {sessions.slice(0, MAX_SHOWN).map(({ id, mins, task, date }, index) => (
          <div key={id ?? sessions.length - index} className="focus-session">
            <span className="focus-session-minutes">⏱ {mins}m</span>
            <span className="focus-session-task">{task}</span>
            <span className="focus-session-date">{date}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
