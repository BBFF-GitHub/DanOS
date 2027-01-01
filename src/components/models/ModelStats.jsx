// Internal Components
import Card from '../Card'
import { getMakeColour, getModelStats } from '../../utils/f1Models'
import TotalCard from '../TotalCard'

/**
 * A bar for each [value, count] pair, full when the count reaches fullCount. The stylesheet sets each chart's colour by
 * its name, unless getColour picks one for each bar.
 */
function BarChart({ name, title, counts, fullCount, suffix = '', getColour }) {
  return (
    <Card className="model-chart" data-chart={name}>
      <h3 className="model-chart-title">{title}</h3>
      <div className="model-chart-bars">
        {counts.map(([value, count]) => (
          <div key={value} className="model-chart-row">
            <span className="model-chart-label">{value}{suffix}</span>
            <div className="bt-meter model-chart-bar">
              <div
                className="bt-meter__fill"
                style={{ width: `${(count / fullCount) * 100}%`, '--bt-meter-colour': getColour?.(value) }}
              />
            </div>
            <span className="model-chart-count">{count}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default function ModelStats({ cars, helmets }) {
  const { packedCount, displayedCount, byMake, byTeam, byDecade, bySize } = getModelStats(cars)
  const [topTeam] = byTeam

  return (
    <div>
      <div className="total-cards">
        <TotalCard emoji="🏎️" value={cars.length} label="Total cars" tone="accent" />
        <TotalCard emoji="⛑️" value={helmets.length} label="Helmets & others" tone="warning" />
        <TotalCard emoji="🏠" value={displayedCount} label="Displayed" tone="success" />
        <TotalCard emoji="📦" value={packedCount} label="Packed away" tone="muted" />
      </div>
      <div className="model-charts">
        <BarChart name="make" title="Cars by make" counts={byMake} fullCount={cars.length} getColour={getMakeColour} />
        <BarChart name="team" title="Top 10 teams" counts={byTeam} fullCount={topTeam?.[1]} />
        <BarChart name="decade" title="By decade" counts={byDecade} fullCount={cars.length} suffix="s" />
        <BarChart name="size" title="By scale" counts={bySize} fullCount={cars.length} />
      </div>
    </div>
  )
}
