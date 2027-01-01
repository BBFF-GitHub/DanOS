// External Components
import { useMemo } from 'react'

// Internal Components
import { getSlices, WHEEL_CENTRE, WHEEL_RADIUS, WHEEL_SIZE } from '../../utils/wheel'
import LandedResult from './LandedResult'
import { useWheelSpin } from '../../hooks/useWheelSpin'
import WheelSlices from './WheelSlices'

// Global Variables
const RING_GAP = 4
const HUB_RADIUS = 22

function NoEntries() {
  return (
    <div className="wheel-empty">
      <p className="wheel-empty-emoji">🎡</p>
      <p>No entries in this filter.</p>
    </div>
  )
}

// The wheel and its button. onLand gets the entry it lands on, and getRedirect says what page that opens, if any.
export default function SpinWheel({ entries, getRedirect, onLand, onNavigate }) {
  const { rotation, isSpinning, landed, spin } = useWheelSpin(entries, onLand)
  const slices = useMemo(() => getSlices(entries), [entries])

  if (entries.length === 0) return <NoEntries />

  return (
    <div className="wheel">
      <div className="wheel-dial">
        <div className="wheel-pointer">▼</div>
        <svg width={WHEEL_SIZE} height={WHEEL_SIZE} viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}>
          <circle className="wheel-ring" cx={WHEEL_CENTRE} cy={WHEEL_CENTRE} r={WHEEL_RADIUS + RING_GAP} />
          <g transform={`rotate(${rotation}, ${WHEEL_CENTRE}, ${WHEEL_CENTRE})`}>
            <WheelSlices slices={slices} />
            <circle className="wheel-hub" cx={WHEEL_CENTRE} cy={WHEEL_CENTRE} r={HUB_RADIUS} />
          </g>
        </svg>
      </div>
      <button className="bt-btn bt-btn--accent bt-btn--lg" disabled={isSpinning} onClick={spin}>
        {isSpinning ? 'Spinning…' : '🎡  Spin!'}
      </button>
      {landed && !isSpinning && <LandedResult entry={landed} redirect={getRedirect(landed)} onNavigate={onNavigate} />}
    </div>
  )
}
