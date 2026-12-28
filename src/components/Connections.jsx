import React from 'react'
import Btn from './Btn'
import SyncProgress from './SyncProgress'

const STATE_LABELS = { checking: 'Checking…', offline: 'Server not running', disconnected: 'Not connected', connected: 'Connected' }
const STATE_COLOURS = { checking: 'var(--text-muted)', offline: 'var(--danger)', disconnected: 'var(--warning)', connected: 'var(--success)' }

/** The dashboard's row of accounts: whether each is connected, and its sync. */
export default function Connections({ accounts, onNavigate }) {
  return (
    <div className="connections">
      {accounts.map(({ label, page, state, name, job, sync, dismiss }) => (
        <div key={page} className="bt-card connections__account">
          <div className="connections__line">
            <span className="connections__dot" style={{ background: STATE_COLOURS[state] }} />
            <strong>{label}</strong>
            <span className="connections__state">{STATE_LABELS[state]}{name && ` as ${name}`}</span>
            {state === 'connected'
              ? <Btn variant="secondary" size="sm" onClick={sync} disabled={job.running}>{job.running ? 'Syncing…' : 'Sync'}</Btn>
              : <Btn variant="ghost" size="sm" onClick={() => onNavigate(page)}>{state === 'disconnected' ? 'Connect' : 'Open'}</Btn>}
          </div>
          <SyncProgress job={job} onDismiss={dismiss} />
        </div>
      ))}
    </div>
  )
}
