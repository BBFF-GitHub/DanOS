// Internal Components
import { TEMPLATES } from '../../utils/journal'

// Starts a new entry from one of the templates
export default function TemplatePicker({ onPick }) {
  return (
    <div className="journal-templates">
      <p className="journal-heading journal-templates-heading">Start a new entry:</p>
      <div className="journal-templates-list">
        {TEMPLATES.map(({ id, emoji, label, description }) => (
          <button key={id} className="journal-template" onClick={() => onPick(id)}>
            <span className="journal-template-emoji">{emoji}</span>
            <div>
              <p className="journal-template-name">{label}</p>
              <p className="journal-template-description">{description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
