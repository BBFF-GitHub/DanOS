// Internal Components
import Card from '../Card'
import ListPicker from './ListPicker'
import ShoppingList from './ShoppingList'

function NoListOpen() {
  return (
    <Card>
      <div className="shopping-empty">
        <p className="shopping-empty-emoji">🛒</p>
        <p className="shopping-empty-message">Select or create a list to get started</p>
      </div>
    </Card>
  )
}

// shopping comes from useShoppingLists
export default function ListsTab({ shopping }) {
  return (
    <div className="shopping-lists">
      <ListPicker shopping={shopping} />
      <div>{shopping.openList ? <ShoppingList shopping={shopping} /> : <NoListOpen />}</div>
    </div>
  )
}
