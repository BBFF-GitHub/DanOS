// External Components
import { AlertCircle } from 'lucide-react'
import { useRef } from 'react'

// Internal Components
import { getAccountKey } from '../../utils/accounts'

const EXAMPLE_ROWS = [
  { date: '01/03/2025', description: 'TESCO STORES 2034', amount: '-34.52' },
  { date: '03/03/2025', description: 'SALARY PAYMENT', amount: '2150.00' },
  { date: '05/03/2025', description: 'NETFLIX.COM', amount: '-8.99' },
]

function FormatGuide() {
  return (
    <div className="import-format">
      <p className="import-format-heading">Expected CSV format</p>
      <p className="import-format-text">
        Your file needs a header row, plus a <strong>Date</strong> column and either an <strong>Amount</strong> column, or separate <strong>Money In</strong> / <strong>Money Out</strong> columns. Column names don't need to match exactly - DanOS looks for common variations (Date, Transaction Date, Description, Narrative, Amount, Debit, Credit, Paid In, Paid Out, etc).
      </p>
      <div className="import-format-example">
        <table className="bt-table bt-table--compact">
          <thead><tr><th>Date</th><th>Description</th><th>Amount</th></tr></thead>
          <tbody>
            {EXAMPLE_ROWS.map(({ date, description, amount }) => (
              <tr key={description}><td>{date}</td><td>{description}</td><td>{amount}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="import-format-hint">
        Negative amounts (or a separate "Money Out"/"Debit" column) = money leaving the account. Positive amounts (or "Money In"/"Credit") = money coming in.
      </p>
    </div>
  )
}

function HsbcGuide() {
  return (
    <div className="import-hsbc">
      <strong data-tone="warning">HSBC users:</strong> HSBC's app and online banking only offer PDF statements in some regions. If CSV export isn't available to you:
      <br />1. Try <strong>Online Banking → Statements → "Download as CSV"</strong> if present (sometimes hidden under "Other formats")
      <br />2. If only PDF is offered, use a PDF-to-CSV converter, then on the next screen DanOS will let you manually match whichever columns the converter produced
      <br />3. If auto-detection fails, you'll automatically be shown a column-matching screen - just tell DanOS which column is which
    </div>
  )
}

// Explains what kind of file is needed, and asks for one
export default function ImportUpload({ statementImport, accounts }) {
  const { account, setAccount, readFile, error } = statementImport
  const fileRef = useRef()

  function handleFile({ target }) {
    if (target.files[0]) readFile(target.files[0])
  }

  return (
    <div className="import-upload">
      <div className="import-notice import-file-type">
        <strong>File type:</strong> Plain CSV only - not PDF. Most UK banks let you export CSV directly from online banking: <strong>Statements → Export → CSV</strong>.
      </div>
      <FormatGuide />
      <HsbcGuide />
      <div>
        <label className="form-field-label">Account (optional - helps track which account)</label>
        <select className="import-account" value={account} onChange={e => setAccount(e.target.value)}>
          <option value="">No account label</option>
          {accounts.map(a => <option key={getAccountKey(a)} value={a.name}>{a.name}</option>)}
        </select>
      </div>
      <div className="import-drop-zone" onClick={() => fileRef.current.click()}>
        <p className="import-drop-zone-emoji">📁</p>
        <p className="import-drop-zone-heading">Click to choose a CSV file</p>
        <p className="import-drop-zone-hint">or drag and drop your bank export here</p>
        <input ref={fileRef} type="file" className="import-drop-zone-input" accept=".csv,.txt" onChange={handleFile} />
      </div>
      {error && <div className="import-error import-upload-error"><AlertCircle size={15} />{error}</div>}
    </div>
  )
}
