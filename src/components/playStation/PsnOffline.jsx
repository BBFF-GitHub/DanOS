// External Components
import { WifiOff } from 'lucide-react'

// Shown while the PSN server isn't running
export default function PsnOffline({ onRetry }) {
  return (
    <div className="psn-offline">
      <WifiOff className="psn-offline-icon" size={15} />
      <span>PSN server not running, but you can still add trophies by hand. To sync, start DanOS with <code>run.cmd</code>.</span>
      <button className="psn-offline-retry" onClick={onRetry}>Retry ↻</button>
    </div>
  )
}
