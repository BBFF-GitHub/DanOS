// Internal Components
import { MODULES } from '../../utils/modules'

export default function PinnedModules({ pinnedIds, onNavigate }) {
  const pinned = MODULES.filter(m => pinnedIds.includes(m.id))
  if (pinned.length === 0) return null

  return (
    <div className="landing-modules">
      {pinned.map(({ id, label, emoji, colour, description }) => (
        <button key={id} className="bt-card bt-card--interactive landing-module" onClick={() => onNavigate(id)}>
          <div className="landing-module-emoji" style={{ '--module-colour': colour }}>{emoji}</div>
          <div>
            <p className="landing-module-name">{label}</p>
            <p className="landing-module-description">{description}</p>
          </div>
        </button>
      ))}
    </div>
  )
}
