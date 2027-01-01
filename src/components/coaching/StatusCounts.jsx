// Internal Components
import { STATUSES } from '../../utils/qualifications'

export default function StatusCounts({ counts }) {
  return (
    <div className="grid-stats coaching-counts">
      {STATUSES.map(s => (
        <div key={s.value} className="coaching-count" data-status={s.value}>
          <p className="coaching-count-number">{counts[s.value] || 0}</p>
          <p className="coaching-count-label">{s.label}</p>
        </div>
      ))}
    </div>
  )
}
