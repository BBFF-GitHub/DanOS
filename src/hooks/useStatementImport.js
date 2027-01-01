// External Components
import { useState } from 'react'

// Internal Components
import { detectColumns, hasNeededColumns, NO_MAPPING, parseCsv, readTransactions } from '../utils/bankStatement'
import { guessCategory } from '../utils/financeCategories'

const NO_STATEMENT = { headers: [], rows: [] }

const ERRORS = {
  pdf: 'PDF files can\'t be read directly. Use a PDF-to-CSV converter first, then check the column headers match the format below before importing.',
  empty: 'No data found in this file. Make sure it\'s a plain CSV (comma-separated) file.',
  mapping: 'No valid transactions found with this column mapping. Double check the Date and Amount (or Money In / Money Out) columns are set correctly.',
}

/** Takes a bank statement from file to transactions. step is 'upload', 'mapping' (when the columns can't be worked out)
 * or 'preview', and onImport gets the transactions once they've been checked. */
export function useStatementImport(onImport) {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState('upload')
  const [account, setAccount] = useState('')
  const [statement, setStatement] = useState(NO_STATEMENT)
  const [mapping, setMapping] = useState(NO_MAPPING)
  const [preview, setPreview] = useState([])
  const [error, setError] = useState('')

  function restart() {
    setStep('upload')
    setStatement(NO_STATEMENT)
    setPreview([])
  }

  function close() {
    restart()
    setError('')
    setIsOpen(false)
  }

  // False if the columns chosen don't give any transactions
  function showPreview(rows, columns) {
    const transactions = readTransactions(rows, columns)
    const importedAt = Date.now()

    setPreview(transactions.map((t, index) => (
      { ...t, id: `imp_${importedAt}_${index}`, category: guessCategory(t.description), account }
    )))
    if (transactions.length > 0) setStep('preview')

    return transactions.length > 0
  }

  async function readFile(file) {
    if (file.name.toLowerCase().endsWith('.pdf')) return setError(ERRORS.pdf)

    setError('')

    try {
      const { headers, rows } = parseCsv(await file.text())
      const columns = detectColumns(headers)
      if (rows.length === 0) return setError(ERRORS.empty)

      setStatement({ headers, rows })
      setMapping(columns)
      if (!hasNeededColumns(columns) || !showPreview(rows, columns)) setStep('mapping')
    } catch (err) {
      setError(`Could not read this file: ${err.message}`)
    }
  }

  return {
    isOpen, step, account, setAccount, statement, mapping, preview, error, readFile, restart, close,
    open: () => setIsOpen(true),
    remap: () => setStep('mapping'),
    setColumn: (part, column) => setMapping(prev => ({ ...prev, [part]: column })),
    applyMapping: () => setError(showPreview(statement.rows, mapping) ? '' : ERRORS.mapping),
    setCategory: (id, category) => setPreview(prev => prev.map(t => t.id === id ? { ...t, category } : t)),
    confirm: () => {
      onImport(preview)
      close()
    },
  }
}
