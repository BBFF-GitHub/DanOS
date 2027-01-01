// External Components
import { AlertCircle } from 'lucide-react'

// Internal Components
import Btn from '../Btn'

const PARTS = [
  { part: 'date', label: 'Date column', hint: 'Required' },
  { part: 'description', label: 'Description column', hint: 'Optional but recommended' },
  {
    part: 'amount', label: 'Amount column (single column, + for in / − for out)', hint: 'Use this OR the two below',
  },
  { part: 'credit', label: 'Money In / Credit column', hint: 'Use with Money Out below' },
  { part: 'debit', label: 'Money Out / Debit column', hint: 'Use with Money In above' },
]

// Columns can share a name, or have none, so each is known by its number
function getColumns({ headers, rows }) {
  return headers.map((header, index) => ({
    index, label: `${index}: ${header || '(blank)'}`, example: rows[0][index] || '',
  }))
}

// Asks which column is which, for a statement whose columns couldn't be worked out
export default function ImportMapping({ statementImport }) {
  const { statement, mapping, setColumn, applyMapping, restart, error } = statementImport
  const columns = getColumns(statement)

  return (
    <div>
      <div className="import-notice import-mapping-notice">
        <AlertCircle size={15} />
        <span>Couldn't automatically detect the columns in this file. Match each field below to the right column from your file, then click Apply.</span>
      </div>
      <p className="import-mapping-heading">Detected columns in your file:</p>
      <div className="import-mapping-columns">
        {columns.map(({ label }) => <span key={label} className="import-mapping-column">{label}</span>)}
      </div>
      <div className="import-mapping-fields">
        {PARTS.map(({ part, label, hint }) => (
          <div key={part} className="import-mapping-field">
            <label className="import-mapping-label">{label}<br /><span className="import-mapping-hint">{hint}</span></label>
            <select
              className="import-mapping-select" value={mapping[part]} onChange={e => setColumn(part, Number(e.target.value))}
            >
              <option value={-1}>- Not used -</option>
              {columns.map(c => <option key={c.index} value={c.index}>{c.label} - e.g. "{c.example}"</option>)}
            </select>
          </div>
        ))}
      </div>
      {error && <div className="import-error import-mapping-error">{error}</div>}
      <div className="import-buttons">
        <Btn onClick={applyMapping}>Apply mapping &amp; preview</Btn>
        <Btn variant="ghost" onClick={restart}>Cancel</Btn>
      </div>
    </div>
  )
}
