// Internal Components
import { MUSCLE_GROUPS } from '../../utils/exercises'

export default function MuscleGroups({ selected, onSelect }) {
  return (
    <div className="muscle-groups">
      {MUSCLE_GROUPS.map(({ name, emoji, count }) => (
        <button key={name} className="muscle-group" aria-pressed={selected === name} onClick={() => onSelect(name)}>
          {emoji} {name} <span className="muscle-group-count">({count})</span>
        </button>
      ))}
    </div>
  )
}
