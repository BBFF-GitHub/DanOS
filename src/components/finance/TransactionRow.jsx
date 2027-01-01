// External Components
import { Trash2 } from 'lucide-react'

// Internal Components
import CategoryOptions from './CategoryOptions'
import { formatFullDate } from '../../utils/dates'
import { getCategory } from '../../utils/financeCategories'
import SignedAmount from './SignedAmount'

export default function TransactionRow({ transaction, onCategoryChange, onDelete }) {
  const { id, date, description, category, account, amount } = transaction
  const { icon, colour } = getCategory(category)

  return (
    <div className="transaction">
      <div className="transaction-icon" style={{ '--category-colour': colour }}>{icon}</div>
      <div className="transaction-text">
        <p className="transaction-description">{description}</p>
        <p className="transaction-detail">{formatFullDate(new Date(date))}{account && ` · ${account}`}</p>
      </div>
      <select className="transaction-category" value={category || 'Other'} onChange={e => onCategoryChange(id, e.target.value)}>
        <CategoryOptions />
      </select>
      <SignedAmount amount={amount} />
      <button className="transaction-delete" onClick={() => onDelete(id)}><Trash2 size={13} /></button>
    </div>
  )
}
