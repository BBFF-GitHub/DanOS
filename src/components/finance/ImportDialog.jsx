// External Components
import { X } from 'lucide-react'

// Internal Components
import ImportMapping from './ImportMapping'
import ImportPreview from './ImportPreview'
import ImportUpload from './ImportUpload'

const STEPS = { upload: ImportUpload, mapping: ImportMapping, preview: ImportPreview }

// Imports a bank statement. statementImport comes from useStatementImport.
export default function ImportDialog({ statementImport, accounts }) {
  const Step = STEPS[statementImport.step]

  return (
    <div className="bt-modal">
      <div className="bt-modal__panel import-dialog">
        <div className="import-dialog-header">
          <h2 className="import-dialog-title">Import bank statement</h2>
          <button className="import-dialog-close" onClick={statementImport.close}><X size={18} /></button>
        </div>
        <Step statementImport={statementImport} accounts={accounts} />
      </div>
    </div>
  )
}
