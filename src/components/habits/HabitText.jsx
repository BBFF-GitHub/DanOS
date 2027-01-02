// Internal Components
import { getFrequencyLabel } from '../../utils/habits'

// A habit's name, with how often it's for and any note underneath
export default function HabitText({ habit: { name, freq, note } }) {
  return (
    <div className="habit-text">
      <p className="habit-name">{name}</p>
      <p className="habit-details">{getFrequencyLabel(freq)}{note && ` · ${note}`}</p>
    </div>
  )
}
