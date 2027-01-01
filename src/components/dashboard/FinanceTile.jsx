// Internal Components
import { formatPounds, getAccountBalances, getMonthStart, getTotalBalance, getTotals } from '../../utils/money'
import TileFigure from './TileFigure'

function Accounts({ accounts, balances }) {
  return (
    <>
      <div className="tile-accounts-header">
        <p className="tile-heading">Accounts</p>
        <p className="tile-accounts-total">Total: <strong>{formatPounds(getTotalBalance(balances))}</strong></p>
      </div>
      <div className="tile-accounts">
        {accounts.map(({ name, type }) => (
          <div key={name} className="tile-account" data-type={type}>
            <p className="tile-account-name">{name}</p>
            <p className="tile-account-balance" data-tone={balances[name] < 0 ? 'danger' : 'success'}>{formatPounds(balances[name])}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default function FinanceTile({ financeData, settings }) {
  const transactions = financeData?.transactions || []
  const accounts = financeData?.accounts || []
  if (transactions.length === 0 && accounts.length === 0) return <p className="tile-empty">No transactions yet.</p>

  const monthStart = getMonthStart()
  const { income, spend } = getTotals(transactions.filter(t => t.date >= monthStart))

  return (
    <div>
      <p className="tile-heading">This month</p>
      <div className="tile-figures">
        {settings.showIncome && <TileFigure value={formatPounds(income)} label="In" tone="success" />}
        {settings.showSpend && <TileFigure value={formatPounds(spend)} label="Out" tone="danger" />}
        {settings.showNet && (
          <TileFigure value={formatPounds(income - spend)} label="Net" tone={income >= spend ? 'success' : 'danger'} />
        )}
      </div>
      {accounts.length > 0 && <Accounts accounts={accounts} balances={getAccountBalances(accounts, transactions)} />}
    </div>
  )
}
