// External Components
import { Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { formatAmount, getStock } from '../../utils/shopping'
import QuantityStepper from './QuantityStepper'

function PantryItem({ item, pantry: { changeAmount, deleteItem } }) {
  const { amount, minimum, isLow } = getStock(item)

  return (
    <div className={`pantry-item ${isLow ? 'is-low' : ''}`}>
      <div className="pantry-item-text">
        <p className="pantry-item-name">{item.name}</p>
        <p className="pantry-item-minimum">Min: {formatAmount(minimum, item.unit)}</p>
      </div>
      {isLow && <span className="pantry-item-low">Low stock</span>}
      <QuantityStepper
        label={formatAmount(amount, item.unit)} tone={isLow ? 'danger' : 'success'} canDecrease={amount > 0}
        onChange={change => changeAmount(item.id, change)}
      />
      <button className="shopping-action" onClick={() => deleteItem(item.id)}><Trash2 size={13} /></button>
    </div>
  )
}

// Everything in one category. pantry comes from usePantry.
export default function PantryGroup({ group: { category, items }, pantry }) {
  return (
    <Card className="pantry-group">
      <div className="pantry-group-heading">{category} <span className="pantry-group-count">({items.length})</span></div>
      {items.map(item => <PantryItem key={item.id} item={item} pantry={pantry} />)}
    </Card>
  )
}
