// Internal Components
import Card from '../Card'
import FormField from '../FormField'
import { playRing, RING_STYLES } from '../../utils/timerSounds'

const MIN_SECONDS = 1
const MAX_SECONDS = 10

/** A test is cut short, however long the ring is */
const MAX_TEST_SECONDS = 2

// The sound at the end of each phase. onChange gets just the setting that changed.
export default function RingSettings({ data: { ringStyle, ringDuration }, onChange }) {
  return (
    <Card>
      <h3 className="focus-heading">Ring settings</h3>
      <div className="focus-ring">
        <FormField label="Ring style">
          <div className="focus-ring-styles">
            {RING_STYLES.map(({ value, label }) => (
              <button
                key={value} className="focus-ring-style" aria-pressed={value === ringStyle}
                onClick={() => onChange({ ringStyle: value })}
              >
                {label}
              </button>
            ))}
          </div>
        </FormField>
        <FormField label={<>Ring duration: <strong>{ringDuration}s</strong></>}>
          <input
            className="focus-ring-duration" type="range" min={MIN_SECONDS} max={MAX_SECONDS} value={ringDuration}
            onChange={e => onChange({ ringDuration: Number(e.target.value) })}
          />
          <div className="focus-ring-range"><span>{MIN_SECONDS}s</span><span>{MAX_SECONDS}s</span></div>
        </FormField>
        <button className="focus-ring-test" onClick={() => playRing(ringStyle, Math.min(ringDuration, MAX_TEST_SECONDS))}>
          🔊 Test ring
        </button>
      </div>
    </Card>
  )
}
