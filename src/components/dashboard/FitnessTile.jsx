// Internal Components
import { addUp, getActivityType } from '../../utils/fitness'
import { formatDayMonth, MS_PER_DAY } from '../../utils/dates'
import TileFigure from './TileFigure'

const PERIOD_DAYS = { week: 7, month: 30 }

export default function FitnessTile({ fitnessData, settings }) {
  const activities = fitnessData?.activities || []
  if (activities.length === 0) return <p className="tile-empty">No activities logged yet.</p>

  const now = new Date()
  const recent = activities.filter(a => Math.round((now - new Date(a.date)) / MS_PER_DAY) <= PERIOD_DAYS[settings.period])
  const minutes = addUp(recent, 'duration')
  const distance = addUp(recent, 'distance')
  const [latest] = [...activities].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div>
      <p className="tile-heading">This {settings.period}</p>
      <div className="tile-figures">
        <TileFigure value={recent.length} label="Sessions" tone="success" />
        {minutes > 0 && <TileFigure value={`${Math.round(minutes / 60)}h`} label="Active" tone="accent" />}
        {distance > 0 && <TileFigure value={Math.round(distance * 10) / 10} label="km" tone="warning" />}
      </div>
      <p className="tile-latest">{getActivityType(latest.type).emoji} {formatDayMonth(new Date(latest.date))}</p>
    </div>
  )
}
