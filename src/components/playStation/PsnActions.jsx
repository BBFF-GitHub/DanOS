// External Components
import { Plus, RefreshCw, Wifi, WifiOff } from 'lucide-react'

// Internal Components
import Btn from '../Btn'

function PsnStatus({ isConnected, name }) {
  return (
    <div className={isConnected ? 'psn-status is-connected' : 'psn-status'}>
      {isConnected ? <><Wifi size={13} /> {name || 'PSN connected'}</> : <><WifiOff size={13} /> Not connected</>}
    </div>
  )
}

// The page's buttons, with whether PSN is connected. psn comes from usePsnSync.
export default function PsnActions({ psn: { state, name, job, sync }, onConnect, onAddGame }) {
  const isConnected = state === 'connected'

  return (
    <div className="psn-actions">
      <PsnStatus isConnected={isConnected} name={name} />
      {isConnected ? (
        <Btn variant="secondary" onClick={sync} disabled={job.running}>
          <RefreshCw className={job.running ? 'psn-loader' : ''} size={13} /> {job.running ? 'Syncing…' : 'Sync PSN'}
        </Btn>
      ) : <Btn variant="secondary" onClick={onConnect}><Wifi size={13} /> Connect PSN</Btn>}
      <Btn onClick={onAddGame}><Plus size={14} /> Add game</Btn>
    </div>
  )
}
