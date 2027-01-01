// External Components
import { Moon, Settings, Sun } from 'lucide-react'

// Internal Components
import { formatLongDate } from '../../utils/dates'

export default function LandingHeader({ theme, onToggleTheme, onCustomise }) {
  return (
    <div className="landing-header">
      <span className="landing-date">{formatLongDate(new Date())}</span>
      <button className="landing-button" onClick={onToggleTheme}>
        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
      </button>
      <button className="landing-button" onClick={onCustomise}><Settings size={15} /> Customise</button>
    </div>
  )
}
