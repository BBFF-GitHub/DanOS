// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import StravaSetup from './StravaSetup'
import SyncProgress from '../SyncProgress'
import { useStravaSetup } from '../../hooks/useStravaSetup'

function getStatusText({ state, name }) {
  if (state === 'offline') return '⚠️ Strava server not running. Start DanOS with run.cmd'
  if (state === 'checking') return 'Checking…'
  if (state === 'connected') return name ? `✅ Connected as ${name}` : '✅ Connected'

  return '○ Not connected'
}

function StravaButtons({ strava: { state, check, sync, job }, setup }) {
  if (state === 'offline') return <Btn variant="ghost" size="sm" onClick={check}>Retry</Btn>

  if (state === 'connected') {
    return (
      <>
        <Btn variant="strava" size="sm" onClick={sync} disabled={job.running}>{job.running ? '⟳ Syncing...' : '⟳ Sync now'}</Btn>
        <Btn variant="ghost" size="sm" onClick={setup.disconnect}>Disconnect</Btn>
      </>
    )
  }

  return (
    <>
      <Btn variant="secondary" size="sm" onClick={setup.toggle}>⚙️ Setup</Btn>
      {setup.credentials.clientId && <Btn variant="strava" size="sm" onClick={setup.connect}>Connect Strava</Btn>}
      <Btn variant="ghost" size="sm" onClick={check}>Check connection</Btn>
    </>
  )
}

// The Strava connection, with the buttons to set it up and sync. strava comes from useStravaSync.
export default function StravaSync({ strava }) {
  const setup = useStravaSetup(strava.check)
  const isConnected = strava.state === 'connected'

  return (
    <Card className="strava">
      <div className="strava-header">
        <div className="strava-status">
          <div className="strava-logo">🚴</div>
          <div>
            <p className="strava-title">Strava Sync</p>
            <p className="strava-state">{getStatusText(strava)}</p>
          </div>
        </div>
        <div className="strava-buttons"><StravaButtons strava={strava} setup={setup} /></div>
      </div>
      {setup.isOpen && !isConnected && (
        <StravaSetup
          credentials={setup.credentials} onChange={setup.update} onSave={setup.saveCredentials} isSaving={setup.isSaving}
        />
      )}
      {setup.message && !isConnected && <p className="strava-message">{setup.message}</p>}
      {strava.job.message && (
        <div className="strava-progress"><SyncProgress job={strava.job} onDismiss={strava.dismiss} /></div>
      )}
    </Card>
  )
}
