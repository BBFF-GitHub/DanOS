// Internal Components
import Btn from '../Btn'
import CategoryOptions from './CategoryOptions'
import { formatDayMonth } from '../../utils/dates'
import SignedAmount from './SignedAmount'

// The last check of a statement's transactions, and their categories, before they're saved
export default function ImportPreview({ statementImport }) {
  const { preview, setCategory, restart, remap, confirm, close } = statementImport

  return (
    <div>
      <div className="import-preview-header">
        <p className="import-preview-summary">
          <strong data-tone="success">{preview.length} transactions</strong> found - check categories before importing:
        </p>
        <div className="import-preview-actions">
          <Btn size="sm" variant="secondary" onClick={restart}>← Back</Btn>
          <Btn size="sm" variant="ghost" onClick={remap}>Remap columns</Btn>
        </div>
      </div>
      <div className="import-preview-list">
        {preview.map(({ id, date, description, category, amount }) => (
          <div key={id} className="import-preview-row">
            <span className="import-preview-date">{formatDayMonth(new Date(date))}</span>
            <span className="import-preview-description">{description}</span>
            <select className="import-preview-category" value={category} onChange={e => setCategory(id, e.target.value)}>
              <CategoryOptions />
            </select>
            <SignedAmount amount={amount} />
          </div>
        ))}
      </div>
      <div className="import-buttons">
        <Btn onClick={confirm}>Import {preview.length} transactions</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </div>
  )
}
