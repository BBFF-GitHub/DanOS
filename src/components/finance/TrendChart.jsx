// Internal Components
import { formatPounds } from '../../utils/money'

const WIDTH = 500
const HEIGHT = 160
const PADDING = { top: 12, right: 60, bottom: 28, left: 52 }
const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom

// Where the lines across the chart go, as shares of the highest amount
const GRID_LINES = [0, 0.5, 1]

// There's only room for this much of an amount beside the chart
const MAX_AMOUNT_LENGTH = 7

// Where the month starts in YYYY-MM
const MONTH_START = 5

const LABEL_GAP = 4
const TEXT_DROP = 3

function TrendLine({ name, label, points }) {
  const [lastX, lastY] = points.at(-1)

  return (
    <g data-line={name}>
      <polyline className="trend-chart-line" points={points.map(p => p.join(',')).join(' ')} />
      <circle className="trend-chart-end" cx={lastX} cy={lastY} r="3" />
      <text className="trend-chart-label trend-chart-name" x={lastX + LABEL_GAP + 1} y={lastY + TEXT_DROP}>{label}</text>
    </g>
  )
}

// Income against spending, for a list of { month, income, spend }.
export default function TrendChart({ months }) {
  if (months.length < 2) return <p className="finance-note">Import transactions to see trends.</p>

  const highest = Math.max(...months.flatMap(m => [m.income, m.spend]), 1)
  const getX = index => PADDING.left + index * (PLOT_WIDTH / (months.length - 1))
  const getY = amount => PADDING.top + PLOT_HEIGHT - (amount / highest) * PLOT_HEIGHT

  return (
    <svg className="trend-chart" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      {GRID_LINES.map(share => (
        <g key={share}>
          <line
            className="trend-chart-grid" x1={PADDING.left} x2={WIDTH - PADDING.right} y1={getY(share * highest)}
            y2={getY(share * highest)}
          />
          <text
            className="trend-chart-label" x={PADDING.left - LABEL_GAP} y={getY(share * highest) + TEXT_DROP} textAnchor="end"
          >
            {formatPounds(highest * share).slice(0, MAX_AMOUNT_LENGTH)}
          </text>
        </g>
      ))}
      {months.map(({ month }, index) => (
        <text key={month} className="trend-chart-label" x={getX(index)} y={HEIGHT - LABEL_GAP} textAnchor="middle">
          {month.slice(MONTH_START)}
        </text>
      ))}
      <TrendLine name="income" label="In" points={months.map((m, index) => [getX(index), getY(m.income)])} />
      <TrendLine name="spend" label="Out" points={months.map((m, index) => [getX(index), getY(m.spend)])} />
    </svg>
  )
}
