const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
const ISO_DATE_LENGTH = 10
const YEAR_LENGTH = 4

// A CSV cell, in quotes or not, with the comma after it
const CSV_CELL = /("(?:[^"]|"")*"|[^,]*)(,|$)/g

const NO_COLUMN = -1

// Which column each part of a transaction comes from. Statements have either an amount, or money in and money out.
export const NO_MAPPING = {
  date: NO_COLUMN, description: NO_COLUMN, amount: NO_COLUMN, credit: NO_COLUMN, debit: NO_COLUMN,
}

// What banks call each column, likeliest first
const COLUMN_NAMES = {
  date: ['date', 'transaction date', 'posted date'],
  description: ['description', 'narrative', 'details', 'merchant', 'payee', 'memo', 'reference', 'type'],
  amount: ['amount', 'value', 'transaction amount'],
  credit: ['credit amount', 'credit', 'paid in', 'money in', 'deposit'],
  debit: ['debit amount', 'debit', 'paid out', 'money out', 'withdrawal'],
}

// #region Dates
function padDate(year, month, day) {
  const fullYear = year.length === 2 ? `20${year}` : year

  return `${fullYear}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}

/**
 * A date as YYYY-MM-DD, so dates can be compared as text. Reads DD/MM/YYYY, DD-MM-YY, YYYY-M-D, "12 Jan 2024" and
 * anything else the browser can, or gives the date back as it was.
 */
export function normaliseDate(date) {
  if (!date || ISO_DATE.test(date)) return date

  const [first, second, third] = date.split(date.includes('/') ? '/' : '-')

  if (third) {
    const padded = first.length === YEAR_LENGTH ? padDate(first, second, third) : padDate(third, second, first)
    if (ISO_DATE.test(padded)) return padded
  }

  const parsed = new Date(date)

  return isNaN(parsed) ? date : parsed.toISOString().slice(0, ISO_DATE_LENGTH)
}
// #endregion

// #region Reading a file
function parseRow(line) {
  return line.match(CSV_CELL).filter(Boolean)
    .map(cell => cell.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"').trim())
}

/** A CSV file's column names, and its rows as lists of cells */
export function parseCsv(text) {
  const [header, ...lines] = text.trim().split('\n').filter(l => l.trim())
  if (lines.length === 0) return { headers: [], rows: [] }

  return { headers: header.split(',').map(h => h.replace(/"/g, '').trim()), rows: lines.map(parseRow) }
}

/** The column each part of a transaction is most likely in: an exact name if there is one, or else a close one */
export function detectColumns(headers) {
  const names = headers.map(h => h.toLowerCase())

  function findColumn(likelyNames) {
    const match = likelyNames.find(l => names.includes(l))
    if (match) return names.indexOf(match)

    const closeMatch = likelyNames.find(l => names.some(n => n.includes(l)))

    return closeMatch ? names.findIndex(n => n.includes(closeMatch)) : NO_COLUMN
  }

  return Object.fromEntries(Object.entries(COLUMN_NAMES).map(([part, likelyNames]) => [part, findColumn(likelyNames)]))
}

export function hasNeededColumns({ date, amount, credit, debit }) {
  return date !== NO_COLUMN && [amount, credit, debit].some(column => column !== NO_COLUMN)
}

function parseAmount(text) {
  return parseFloat((text || '0').replace(/[£$,]/g, '').trim()) || 0
}

/** The transactions in a statement's rows, leaving out any with no date, or with no amount or description */
export function readTransactions(rows, mapping) {
  const transactions = []

  for (const cells of rows) {
    const date = cells[mapping.date]
    const description = cells[mapping.description]
    const amount = cells[mapping.amount]
      ? parseAmount(cells[mapping.amount])
      : parseAmount(cells[mapping.credit]) - parseAmount(cells[mapping.debit])

    if (date && (amount !== 0 || description))
      transactions.push({ date: normaliseDate(date), description: description || '(no description)', amount })
  }

  return transactions
}
// #endregion

/** The same for two transactions only when they're the same payment, as far as a statement can tell */
function getTransactionKey({ date, amount, description }) {
  return `${date}|${amount}|${description}`
}

/** Leaves out the imported transactions that are already saved */
export function getNewTransactions(imported, saved) {
  const savedKeys = new Set(saved.map(getTransactionKey))

  return imported.filter(t => !savedKeys.has(getTransactionKey(t)))
}
