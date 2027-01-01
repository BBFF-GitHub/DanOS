// Internal Components
import { ALL, TAGS } from '../../utils/ideas'

const OPTIONS = [ALL, ...TAGS]

export default function TagFilters({ selected, onSelect }) {
  return (
    <div className="idea-filters">
      {OPTIONS.map(tag => (
        <button key={tag} className="idea-filter" aria-pressed={selected === tag} onClick={() => onSelect(tag)}>{tag}</button>
      ))}
    </div>
  )
}
