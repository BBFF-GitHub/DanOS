// External Components
import { Plus } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import ShoppingItem from './ShoppingItem'
import { splitItems } from '../../utils/shopping'

function NewItem({ shopping: { newItem, updateNewItem, addItem } }) {
  const addOnEnter = e => e.key === 'Enter' && addItem()

  return (
    <div className="shopping-new-item">
      <input
        className="shopping-new-item-name" value={newItem.name} onChange={e => updateNewItem({ name: e.target.value })}
        onKeyDown={addOnEnter} placeholder="Add item..."
      />
      <input
        className="shopping-new-item-quantity" value={newItem.quantity} onKeyDown={addOnEnter} placeholder="Qty"
        onChange={e => updateNewItem({ quantity: e.target.value })}
      />
      <Btn onClick={addItem}><Plus size={14} /></Btn>
    </div>
  )
}

// The list that's open, with what's still needed first. shopping comes from useShoppingLists.
export default function ShoppingList({ shopping }) {
  const { openList, clearDone } = shopping
  const { needed, done } = splitItems(openList)

  return (
    <Card>
      <div className="shopping-list-header">
        <div>
          <h2 className="shopping-list-title">{openList.name}</h2>
          <p className="shopping-list-summary">{needed.length} needed · {done.length} done</p>
        </div>
        {done.length > 0 && <Btn variant="secondary" size="sm" onClick={clearDone}>Clear done</Btn>}
      </div>
      <NewItem shopping={shopping} />
      {openList.items.length === 0 && <p className="shopping-list-empty">Nothing on the list yet.</p>}
      <div className="shopping-items">
        {needed.map(item => <ShoppingItem key={item.id} item={item} shopping={shopping} />)}
        {done.length > 0 && <div className="shopping-items-heading">DONE</div>}
        {done.map(item => <ShoppingItem key={item.id} item={item} shopping={shopping} />)}
      </div>
    </Card>
  )
}
