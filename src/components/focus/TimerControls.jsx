// External Components
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'

// timer comes from useFocusTimer
export default function TimerControls({ timer: { isRunning, reset, toggle, skip } }) {
  return (
    <div className="focus-controls">
      <button className="focus-control" onClick={reset} title="Reset"><RotateCcw size={16} /></button>
      <button className="focus-toggle" onClick={toggle}>
        {isRunning ? <Pause size={26} /> : <Play className="focus-toggle-play" size={26} />}
      </button>
      <button className="focus-control" onClick={skip} title="Skip phase"><SkipForward size={16} /></button>
    </div>
  )
}
