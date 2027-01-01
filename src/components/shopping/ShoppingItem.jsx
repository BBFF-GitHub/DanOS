// External Components
import { CheckCircle2, Circle, Trash2 } from 'lucide-react'

// Internal Components
import QuantityStepper from './QuantityStepper'

function ItemQuantity({ item: { qty, qtyNum, qtyGot }, onChange }) {
  const found = qtyGot || 0

  if (qtyNum) {
    return (
      <QuantityStepper
        label={`${found}/${qtyNum}`} tone={found >= qtyNum ? 'success' : undefined} canDecrease={found > 0}
        canIncrease={found < qtyNum} onChange={onChange}
      />
    )
  }

  return qty ? <span className="shopping-item-quantity">{qty}</span> : null
}

// shopping comes from useShoppingLists
export default function ShoppingItem({ item, shopping: { toggleItem, changeFound, deleteItem } }) {
  return (
    <div className={`shopping-item ${item.checked ? 'is-done' : ''}`}>
      <button className="shopping-item-toggle" onClick={() => toggleItem(item.id)}>
        {item.checked ? <CheckCircle2 size={18} /> : <Circle size={18} />}
      </button>
      <p className="shopping-item-name">{item.name}</p>
      <ItemQuantity item={item} onChange={change => changeFound(item.id, change)} />
      <button className="shopping-action" onClick={() => deleteItem(item.id)}><Trash2 size={13} /></button>
    </div>
  )
}
