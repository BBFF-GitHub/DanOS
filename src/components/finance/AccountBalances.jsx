// Internal Components
import Card from '../Card'
import { formatPounds, getTotalBalance } from '../../utils/money'
import { getAccountKey } from '../../utils/accounts'

function AccountBalance({ account, balance }) {
  return (
    <div className="account-balance" data-type={account.type}>
      <p className="account-balance-bank">{account.institution || account.type}</p>
      <p className="account-balance-name">{account.name}</p>
      <p className="account-balance-amount" data-tone={balance < 0 ? 'danger' : 'success'}>{formatPounds(balance)}</p>
      <p className="account-balance-note">calculated from transactions</p>
    </div>
  )
}

export default function AccountBalances({ accounts, balances }) {
  return (
    <Card className="account-balances">
      <div className="account-balances-header">
        <h3 className="finance-heading">Account balances</h3>
        <p className="account-balances-total">Total: <strong>{formatPounds(getTotalBalance(balances))}</strong></p>
      </div>
      <div className="account-balances-list">
        {accounts.map(a => <AccountBalance key={getAccountKey(a)} account={a} balance={balances[a.name]} />)}
      </div>
    </Card>
  )
}
