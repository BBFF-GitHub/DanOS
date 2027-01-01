// External Components
import { Upload } from 'lucide-react'
import { useState } from 'react'

// Internal Components
import AccountList from '../components/finance/AccountList'
import Btn from '../components/Btn'
import BudgetList from '../components/finance/BudgetList'
import FinanceOverview from '../components/finance/FinanceOverview'
import ImportDialog from '../components/finance/ImportDialog'
import PageHeader from '../components/PageHeader'
import PageTabs from '../components/PageTabs'
import TransactionList from '../components/finance/TransactionList'
import { useFinance } from '../hooks/useFinance'
import { useStatementImport } from '../hooks/useStatementImport'
import { useTransactionFilters } from '../hooks/useTransactionFilters'

const TABS = [
  { id: 'dashboard', label: '📊 Dashboard' },
  { id: 'transactions', label: '💳 Transactions' },
  { id: 'budgets', label: '🎯 Budgets' },
  { id: 'accounts', label: '🏦 Accounts' },
]

export default function FinancePage({ financeData, setFinanceData }) {
  const [tab, setTab] = useState('dashboard')
  const finance = useFinance(financeData, setFinanceData)
  const transactionFilters = useTransactionFilters(finance.transactions)
  const statementImport = useStatementImport(imported => {
    finance.addTransactions(imported)
    setTab('transactions')
  })

  return (
    <div>
      <PageHeader
        title="💷 Finance" subtitle="Import bank statements · track spending · set budgets"
        action={<Btn onClick={statementImport.open}><Upload size={14} /> Import statement</Btn>}
      />
      <PageTabs tabs={TABS} selected={tab} onSelect={setTab} />
      {statementImport.isOpen && <ImportDialog statementImport={statementImport} accounts={finance.accounts} />}
      {tab === 'dashboard' && (
        <FinanceOverview finance={finance} onImport={statementImport.open} onViewAll={() => setTab('transactions')} />
      )}
      {tab === 'transactions' && <TransactionList finance={finance} transactionFilters={transactionFilters} />}
      {tab === 'budgets' && <BudgetList finance={finance} />}
      {tab === 'accounts' && <AccountList finance={finance} />}
    </div>
  )
}
