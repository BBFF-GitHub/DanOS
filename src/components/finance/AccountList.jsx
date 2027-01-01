// External Components
import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'

// Internal Components
import AccountCard from './AccountCard'
import { ACCOUNT_TYPES, getAccountKey } from '../../utils/accounts'
import Btn from '../Btn'
import Card from '../Card'
import EmptyList from '../EmptyList'
import FormField from '../FormField'

function countByAccount(transactions) {
  const counts = {}

  for (const { account } of transactions)
    counts[account] = (counts[account] || 0) + 1

  return counts
}

function AccountForm({ accountForm }) {
  const { form, update, save, close } = accountForm

  return (
    <Card className="finance-form">
      <div className="finance-form-fields">
        <FormField label="Account name">
          <input
            value={form.name} onChange={e => update({ name: e.target.value })} placeholder="e.g. Barclays Current" autoFocus
          />
        </FormField>
        <FormField label="Type">
          <select value={form.type} onChange={e => update({ type: e.target.value })}>
            {ACCOUNT_TYPES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </FormField>
        <FormField label="Bank / institution">
          <input value={form.institution} onChange={e => update({ institution: e.target.value })} placeholder="e.g. Barclays" />
        </FormField>
        <FormField label="Starting balance (£)">
          <input
            type="number" step="0.01" className="finance-form-amount" value={form.startingBalance}
            onChange={e => update({ startingBalance: e.target.value })} placeholder="0.00"
          />
        </FormField>
        <Btn onClick={save}>Add account</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
      <p className="finance-form-hint">
        Starting balance is the balance on the account before any imported transactions - e.g. what your balance was on the first day of your statement history. DanOS adds all imported transactions on top of this.
      </p>
    </Card>
  )
}

export default function AccountList({ finance }) {
  const { accounts, transactions, balances, accountForm, setStartingBalance, deleteAccount } = finance
  const [editingKey, setEditingKey] = useState(null)
  const transactionCounts = useMemo(() => countByAccount(transactions), [transactions])

  function saveStartingBalance(startingBalance) {
    setStartingBalance(editingKey, startingBalance)
    setEditingKey(null)
  }

  return (
    <div>
      <div className="finance-intro">
        <p className="finance-intro-text">Add account labels to organise your imported statements.</p>
        <Btn onClick={accountForm.openNew}><Plus size={14} /> Add account</Btn>
      </div>
      {accountForm.isOpen && <AccountForm accountForm={accountForm} />}
      {accounts.length === 0 ? (
        <EmptyList
          emoji="🏦" message="No accounts added yet."
          hint="Add account labels so you can tag which account each import belongs to."
        />
      ) : (
        <div className="accounts">
          {accounts.map(account => {
            const key = getAccountKey(account)

            return (
              <AccountCard
                key={key} account={account} balance={balances[account.name]} isEditing={editingKey === key}
                transactionCount={transactionCounts[account.name] || 0} onEdit={() => setEditingKey(key)}
                onSave={saveStartingBalance} onCancel={() => setEditingKey(null)} onDelete={() => deleteAccount(key)}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
