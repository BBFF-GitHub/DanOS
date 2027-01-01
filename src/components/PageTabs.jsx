// Internal Components
import Btn from './Btn'

// The buttons that switch between a page's sections. tabs is a list of { id, label }.
export default function PageTabs({ tabs, selected, onSelect }) {
  return (
    <div className="page-tabs">
      {tabs.map(({ id, label }) => (
        <Btn key={id} variant={selected === id ? 'primary' : 'secondary'} size="sm" onClick={() => onSelect(id)}>{label}</Btn>
      ))}
    </div>
  )
}
