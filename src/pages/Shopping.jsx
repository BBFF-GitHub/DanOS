// External Components
import { Plus, Share2 } from 'lucide-react'
import { useState } from 'react'

// Internal Components
import Btn from '../components/Btn'
import ListsTab from '../components/shopping/ListsTab'
import PageHeader from '../components/PageHeader'
import PageTabs from '../components/PageTabs'
import PantryTab from '../components/shopping/PantryTab'
import ShareDialog from '../components/shopping/ShareDialog'
import { toRestockItem } from '../utils/shopping'
import { usePantry } from '../hooks/usePantry'
import { useShoppingLists } from '../hooks/useShoppingLists'

const RESTOCK_LIST_NAME = 'Pantry restock'

function getTabs(lowCount) {
  return [
    { id: 'lists', label: '🛒 Shopping lists' },
    { id: 'pantry', label: <>📦 Pantry / Stock {lowCount > 0 && <span className="pantry-low-count">{lowCount}</span>}</> },
  ]
}

export default function ShoppingPage({ shoppingLists, setShoppingLists, pantryItems, setPantryItems }) {
  const shopping = useShoppingLists(shoppingLists, setShoppingLists)
  const pantry = usePantry(pantryItems, setPantryItems)
  const [tab, setTab] = useState('lists')
  const [isSharing, setIsSharing] = useState(false)
  const lowCount = pantry.lowItems.length

  function restock() {
    shopping.addItems(pantry.lowItems.map(toRestockItem), RESTOCK_LIST_NAME)
    setTab('lists')
  }

  const listActions = (
    <div className="shopping-actions">
      {shopping.openList && (
        <Btn variant="secondary" onClick={() => setIsSharing(true)}><Share2 size={13} /> Share list</Btn>
      )}
      <Btn onClick={() => shopping.setIsNaming(true)}><Plus size={14} /> New list</Btn>
    </div>
  )
  const pantryActions = lowCount > 0 && (
    <Btn variant="secondary" onClick={restock}><Plus size={13} /> Add {lowCount} low-stock to list</Btn>
  )

  return (
    <div>
      <PageHeader
        title="🛒 Shopping & Pantry" subtitle="Lists, pantry stock, reminders"
        action={tab === 'lists' ? listActions : pantryActions}
      />
      <PageTabs tabs={getTabs(lowCount)} selected={tab} onSelect={setTab} />
      {isSharing && shopping.openList && <ShareDialog list={shopping.openList} onClose={() => setIsSharing(false)} />}
      {tab === 'lists' ? <ListsTab shopping={shopping} /> : <PantryTab pantry={pantry} />}
    </div>
  )
}
