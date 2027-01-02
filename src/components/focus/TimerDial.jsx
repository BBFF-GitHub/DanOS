// Internal Components
import { formatCountdown, getPhaseName, getPhaseSeconds } from '../../utils/focusTimer'

const SIZE = 240
const CENTRE = SIZE / 2
const RADIUS = 96
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// The time left in this phase, with a ring around it that empties as it goes
export default function TimerDial({ timer: { preset, phase, round, remaining } }) {
  const share = remaining / getPhaseSeconds(preset, phase)

  return (
    <svg className="focus-dial" width={SIZE} height={SIZE}>
      <circle className="focus-dial-track" cx={CENTRE} cy={CENTRE} r={RADIUS} />
      <circle
        className="focus-dial-progress" cx={CENTRE} cy={CENTRE} r={RADIUS} strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE * (1 - share)} transform={`rotate(-90 ${CENTRE} ${CENTRE})`}
      />
      <text className="focus-dial-phase" x={CENTRE} y={CENTRE - 18}>{getPhaseName(phase)}</text>
      <text className="focus-dial-time" x={CENTRE} y={CENTRE + 20}>{formatCountdown(remaining)}</text>
      <text className="focus-dial-round" x={CENTRE} y={CENTRE + 44}>Round {round} of {preset.rounds}</text>
    </svg>
  )
}
