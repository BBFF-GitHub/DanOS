// External Components
import { Pencil, Trash2 } from 'lucide-react'
import { useRef } from 'react'

// Internal Components
import Card from '../Card'
import { formatPounds } from '../../utils/money'
import { getAccountIcon } from '../../utils/accounts'

function StartingBalanceForm({ startingBalance, onSave, onCancel }) {
  const inputRef = useRef()
  const save = () => onSave(parseFloat(inputRef.current.value) || 0)

  function handleKeyDown({ key }) {
    if (key === 'Enter') save()
    else if (key === 'Escape') onCancel()
  }

  return (
    <div className="starting-balance-form">
      <input
        ref={inputRef} type="number" step="0.01" className="starting-balance-input" defaultValue={startingBalance}
        onKeyDown={handleKeyDown} autoFocus
      />
      <button className="starting-balance-save" onClick={save}>Save</button>
      <button className="starting-balance-cancel" onClick={onCancel}>Cancel</button>
    </div>
  )
}

export default function AccountCard({
  account, balance, transactionCount, isEditing, onEdit, onSave, onCancel, onDelete,
}) {
  const { name, type, institution, startingBalance = 0 } = account

  return (
    <Card className="account">
      <div className="account-icon" data-type={type}>{getAccountIcon(type)}</div>
      <div className="account-text">
        <div className="account-heading">
          <p className="account-name">{name}</p>
          <span className="account-type">{type}</span>
        </div>
        <p className="account-detail">{institution} · {transactionCount} transactions imported</p>
        {isEditing ? <StartingBalanceForm startingBalance={startingBalance} onSave={onSave} onCancel={onCancel} /> : (
          <button className="starting-balance" onClick={onEdit}>
            <Pencil size={10} /> Starting balance: {formatPounds(startingBalance)}
          </button>
        )}
      </div>
      <div className="account-current">
        <p className="account-current-amount" data-tone={balance < 0 ? 'danger' : 'success'}>{formatPounds(balance)}</p>
        <p className="account-current-label">current balance</p>
      </div>
      <button className="account-delete" onClick={onDelete}><Trash2 size={16} /></button>
    </Card>
  )
}
