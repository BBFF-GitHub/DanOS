// Internal Components
import { usePagedFilters } from './usePagedFilters'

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
  const pagedFilters = usePagedFilters(transactions, filterTransactions, NO_FILTERS, PAGE_SIZE)
  const { filters, update } = pagedFilters

  return {
    ...pagedFilters,
    clear: () => update(NO_FILTERS),
    isFiltered: Object.keys(NO_FILTERS).some(name => filters[name] !== NO_FILTERS[name]),
  }
}
