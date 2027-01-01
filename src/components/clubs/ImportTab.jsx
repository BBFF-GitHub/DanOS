// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import ImportGuide from './ImportGuide'
import ImportPreview from './ImportPreview'
import { useGroundsImport } from '../../hooks/useGroundsImport'

const PLACEHOLDER = `Paste CSV export here, or one ground/team name per line, e.g.:

Anfield
Old Trafford
Etihad Stadium

or full CSV:

Date,Home,Away,Score,Ground,...
01/09/2023,Liverpool,Newcastle,2-1,Anfield,...`

const SERVER_STATUSES = {
  checking: { label: '⟳ Checking server...', tone: 'muted' },
  running: { label: '✅ My Grounds server running', tone: 'success' },
  offline: { label: '⚠️ My Grounds server not running', tone: 'danger' },
}

function ServerStatus({ state, onRetry }) {
  const { label, tone } = SERVER_STATUSES[state]

  return (
    <div className="club-server">
      <span data-tone={tone}>{label}</span>
      {state === 'offline' && <span className="club-server-hint">Start DanOS with <code>run.cmd</code></span>}
      <button className="club-server-retry" onClick={onRetry}>Retry</button>
    </div>
  )
}

function ExportBox({ text, onChange, onParse, onClear, isParsing }) {
  return (
    <Card>
      <h3 className="club-export-title">Paste your myGrounds export</h3>
      <p className="club-export-hint">
        Accepts CSV format (from a full export) or a plain list of ground/club names (one per line). Both will mark matching
        grounds as visited and add games to your log where details are available.
      </p>
      <textarea
        className="club-export-text" rows={10} value={text} onChange={e => onChange(e.target.value)} placeholder={PLACEHOLDER}
      />
      <div className="club-export-buttons">
        <Btn onClick={onParse} disabled={isParsing || !text.trim()}>{isParsing ? 'Parsing...' : 'Parse & preview'}</Btn>
        {text && <Btn variant="ghost" onClick={onClear}>Clear</Btn>}
      </div>
    </Card>
  )
}

// Brings in games from the myGrounds app
export default function ImportTab({ data }) {
  const groundsImport = useGroundsImport(data)
  const { text, message, preview } = groundsImport

  return (
    <div className="club-import">
      <ImportGuide />
      <ServerStatus state={groundsImport.serverState} onRetry={groundsImport.checkServer} />
      <ExportBox
        text={text} onChange={groundsImport.setText} onParse={groundsImport.parse} onClear={groundsImport.clear}
        isParsing={groundsImport.isParsing}
      />
      {message && <div className="club-import-message" data-message={message.tone}>{message.text}</div>}
      {preview.length > 0 && (
        <ImportPreview preview={preview} onConfirm={groundsImport.confirm} onCancel={groundsImport.cancel} />
      )}
    </div>
  )
}
