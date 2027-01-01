// Internal Components
import { ALL } from '../../hooks/useTransactionFilters'
import Btn from '../Btn'
import Card from '../Card'
import CategoryOptions from './CategoryOptions'
import { getAccountKey } from '../../utils/accounts'
import Pagination from '../Pagination'
import TransactionRow from './TransactionRow'

function Filters({ accounts, transactionFilters }) {
  const { filters, update, clear, isFiltered, matchCount } = transactionFilters

  return (
    <div className="transaction-filters">
      <input
        className="transaction-filters-search" value={filters.search} onChange={e => update({ search: e.target.value })}
        placeholder="Search transactions…"
      />
      <select
        className="transaction-filters-category" value={filters.category} onChange={e => update({ category: e.target.value })}
      >
        <option value={ALL}>All categories</option>
        <CategoryOptions />
      </select>
      {accounts.length > 0 && (
        <select
          className="transaction-filters-account" value={filters.account} onChange={e => update({ account: e.target.value })}
        >
          <option value={ALL}>All accounts</option>
          {accounts.map(a => <option key={getAccountKey(a)} value={a.name}>{a.name}</option>)}
        </select>
      )}
      <input
        type="date" className="transaction-filters-date" value={filters.from} onChange={e => update({ from: e.target.value })}
      />
      <span className="transaction-filters-note">to</span>
      <input type="date" className="transaction-filters-date" value={filters.to} onChange={e => update({ to: e.target.value })} />
      {isFiltered && <Btn size="sm" variant="secondary" onClick={clear}>Clear</Btn>}
      <span className="transaction-filters-note transaction-filters-count">{matchCount} transactions</span>
    </div>
  )
}

export default function TransactionList({ finance, transactionFilters }) {
  const { shown, page, pageCount, setPage } = transactionFilters

  return (
    <div>
      <Filters accounts={finance.accounts} transactionFilters={transactionFilters} />
      <Card className="transaction-list">
        {shown.length === 0 && <p className="transaction-list-empty">No transactions match your filters.</p>}
        {shown.map(t => (
          <TransactionRow
            key={t.id} transaction={t} onCategoryChange={finance.setCategory} onDelete={finance.deleteTransaction}
          />
        ))}
      </Card>
      <Pagination page={page} pageCount={pageCount} onChange={setPage} />
    </div>
  )
}
