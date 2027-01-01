// External Components
import { Upload } from 'lucide-react'
import { useMemo } from 'react'

// Internal Components
import AccountBalances from './AccountBalances'
import Btn from '../Btn'
import Card from '../Card'
import CategorySpending from './CategorySpending'
import { formatPounds, getMonthlyTrend, getMonthStart, getTotalBalance, getTotals } from '../../utils/money'
import TransactionRow from './TransactionRow'
import TrendChart from './TrendChart'

const MAX_RECENT = 10

function Figure({ label, amount, tone, detail }) {
  return (
    <Card className="finance-figure">
      <p className="finance-figure-label">{label}</p>
      <p className="finance-figure-number" data-tone={tone}>{formatPounds(amount)}</p>
      <p className="finance-figure-detail">{detail}</p>
    </Card>
  )
}

function Figures({ accounts, transactions, balances, thisMonth, lastMonth }) {
  const { income, spend } = getTotals(thisMonth)
  const previous = getTotals(lastMonth)
  const accountCount = `${accounts.length} ${accounts.length === 1 ? 'account' : 'accounts'}`

  return (
    <div className="finance-figures">
      <Figure label="Total balance" amount={getTotalBalance(balances)} tone="accent" detail={`across ${accountCount}`} />
      <Figure label="Spent this month" amount={spend} tone="danger" detail={`vs ${formatPounds(previous.spend)} last month`} />
      <Figure
        label="Income this month" amount={income} tone="success" detail={`vs ${formatPounds(previous.income)} last month`}
      />
      <Figure
        label="Net this month" amount={income - spend} tone={income >= spend ? 'success' : 'danger'}
        detail="income minus spending"
      />
      <Figure
        label="Total transactions" amount={transactions.length} tone="accent" detail={`${thisMonth.length} this month`}
      />
    </div>
  )
}

function NoTransactions({ onImport }) {
  return (
    <Card className="finance-welcome">
      <p className="finance-welcome-emoji">💷</p>
      <p className="finance-welcome-message">No transactions imported yet.</p>
      <p className="finance-welcome-hint">Export a CSV from your bank's online portal and import it here.</p>
      <Btn onClick={onImport}><Upload size={14} /> Import your first statement</Btn>
    </Card>
  )
}

export default function FinanceOverview({ finance, onImport, onViewAll }) {
  const { accounts, transactions, balances } = finance
  const monthStart = getMonthStart()
  const lastMonthStart = getMonthStart(1)
  const thisMonth = useMemo(() => transactions.filter(t => t.date >= monthStart), [transactions, monthStart])
  const lastMonth = useMemo(
    () => transactions.filter(t => t.date >= lastMonthStart && t.date < monthStart),
    [transactions, lastMonthStart, monthStart],
  )
  const trend = useMemo(() => getMonthlyTrend(transactions), [transactions])
  const recent = useMemo(
    () => [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX_RECENT), [transactions],
  )

  if (transactions.length === 0) return <NoTransactions onImport={onImport} />

  return (
    <div>
      <Figures
        accounts={accounts} transactions={transactions} balances={balances} thisMonth={thisMonth} lastMonth={lastMonth}
      />
      <div className="finance-charts">
        <Card>
          <h3 className="finance-heading">Monthly income vs spending</h3>
          <TrendChart months={trend} />
        </Card>
        <CategorySpending transactions={thisMonth} />
      </div>
      {accounts.length > 0 && <AccountBalances accounts={accounts} balances={balances} />}
      <Card>
        <div className="finance-recent-header">
          <h3 className="finance-heading">Recent transactions</h3>
          <button className="finance-view-all" onClick={onViewAll}>View all →</button>
        </div>
        <div className="finance-recent">
          {recent.map(t => (
            <TransactionRow
              key={t.id} transaction={t} onCategoryChange={finance.setCategory} onDelete={finance.deleteTransaction}
            />
          ))}
        </div>
      </Card>
    </div>
  )
}
