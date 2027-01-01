// Internal Components
import Card from '../Card'

// The latest spins, newest first
export default function SpinHistory({ spins, onClear }) {
  return (
    <Card>
      <div className="wheel-panel-header">
        <h3 className="wheel-panel-title">Recent spins</h3>
        <button className="wheel-history-clear" onClick={onClear}>Clear</button>
      </div>
      <div className="wheel-history">
        {spins.map(({ id, entry, category, time }, index) => (
          <div key={id} className="wheel-history-spin">
            <div className="wheel-history-text">
              <p className="wheel-history-entry">{entry}</p>
              <p className="wheel-history-details">{category} · {time}</p>
            </div>
            {index === 0 && <span className="wheel-history-latest">Latest</span>}
          </div>
        ))}
      </div>
    </Card>
  )
}
