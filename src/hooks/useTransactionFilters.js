// External Components
import { useMemo, useState } from 'react'

const PAGE_SIZE = 50

/** What a filter is set to when it isn't narrowing anything down */
export const ALL = 'All'
const NO_FILTERS = { search: '', category: ALL, account: ALL, from: '', to: '' }

function filterTransactions(transactions, { search, category, account, from, to }) {
  const searchTerm = search.toLowerCase()

  return transactions
    .filter(t => (
      (category === ALL || t.category === category) && (account === ALL || t.account === account)
      && (!from || t.date >= from) && (!to || t.date <= to) && t.description.toLowerCase().includes(searchTerm)
    ))
    .sort((a, b) => b.date.localeCompare(a.date) || String(b.id || '').localeCompare(String(a.id || '')))
}

// Searches and filters the transactions, newest first, a page at a time.
export function useTransactionFilters(transactions) {
  const [filters, setFilters] = useState(NO_FILTERS)
  const [page, setPage] = useState(1)
  const matches = useMemo(() => filterTransactions(transactions, filters), [transactions, filters])

  function update(changes) {
    setFilters(prev => ({ ...prev, ...changes }))
    setPage(1)
  }

  return {
    filters, update, page, setPage,
    clear: () => update(NO_FILTERS),
    isFiltered: Object.keys(NO_FILTERS).some(name => filters[name] !== NO_FILTERS[name]),
    matchCount: matches.length,
    pageCount: Math.ceil(matches.length / PAGE_SIZE),
    shown: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  }
}
