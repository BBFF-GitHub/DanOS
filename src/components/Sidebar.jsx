// External Components
import { Activity, Brain, CalendarDays, Car, Dumbbell, FolderOpen, Gamepad2, GraduationCap, Hammer, Heart, LayoutDashboard, Lightbulb,
  Moon, NotebookPen, ShoppingCart, Shuffle, Sprout, Sun, Timer, Trophy, Wallet } from 'lucide-react'

const PHASE1 = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'ideas', label: 'Ideas Wall', icon: Lightbulb },
  { id: 'shopping', label: 'Shopping', icon: ShoppingCart },
  { id: 'pickmeup', label: 'Pick-me-up', icon: Heart },
]
const PHASE2 = [
  { id: 'wheel', label: 'Wheel of Decide',  icon: Shuffle },
  { id: '92club', label: '92 Club', icon: Trophy },
  { id: 'coaching', label: 'Coaching & Quals', icon: GraduationCap },
  { id: 'projects', label: 'My Projects', icon: FolderOpen },
  { id: 'reno', label: 'House Reno', icon: Hammer },
]
const PHASE3 = [
  { id: 'fitness', label: 'Fitness', icon: Activity },
  { id: 'workout', label: 'Workout Guide', icon: Dumbbell },
  { id: 'focus', label: 'Focus Timer', icon: Timer },
  { id: 'journal', label: 'Journal', icon: NotebookPen },
  { id: 'habits', label: 'Momentum', icon: Sprout },
  { id: 'quiz', label: 'Knowledge Quiz', icon: Brain },
  { id: 'models', label: 'F1 Models', icon: Car },
]
const PHASE4 = [
  { id: 'finance', label: 'Finance', icon: Wallet },
  { id: 'playstation', label: 'PlayStation', icon: Gamepad2 },
]

const MODULES = [...PHASE1, ...PHASE2, ...PHASE3, ...PHASE4]

export default function Sidebar({ active, onNavigate, theme, onToggleTheme, profilePic, osName='DanOS' }) {
  return (
    <aside className="sidebar">
      <button className="sidebar-home" onClick={() => onNavigate('landing')} title="Go to Home">
        <img className="sidebar-picture" src={profilePic || "/dan.jpeg"} alt="OS" onError={e => { e.target.src = "/dan.jpeg" }} />
        <span className="sidebar-name">{osName}</span>
      </button>
      <nav className="bt-side-nav sidebar-nav">
        {MODULES.map(({ id, label, icon: Icon }) => (
          <button key={id} className="bt-side-nav__item" aria-current={active === id ? 'page' : undefined} onClick={() => onNavigate(id)}>
            <Icon size={15} /> {label}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="bt-side-nav__item" onClick={onToggleTheme}>
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </div>
    </aside>
  )
}
