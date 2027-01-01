// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { splitItems } from '../../utils/shopping'

function NewList({ shopping: { listName, setListName, setIsNaming, saveList } }) {
  return (
    <Card className="shopping-new-list">
      <input
        value={listName} onChange={e => setListName(e.target.value)} onKeyDown={e => e.key === 'Enter' && saveList()}
        placeholder="List name..." autoFocus
      />
      <div className="shopping-new-list-buttons">
        <Btn size="sm" onClick={saveList}>Create</Btn>
        <Btn variant="ghost" size="sm" onClick={() => setIsNaming(false)}>Cancel</Btn>
      </div>
    </Card>
  )
}

function ListOption({ list, isOpen, onOpen, onDelete }) {
  function deleteList(e) {
    e.stopPropagation()
    onDelete()
  }

  return (
    <div className={`shopping-option ${isOpen ? 'is-open' : ''}`} onClick={onOpen}>
      <div className="shopping-option-text">
        <p className="shopping-option-name">{list.name}</p>
        <p className="shopping-option-summary">{splitItems(list).needed.length} left · {list.items.length} total</p>
      </div>
      <button className="shopping-action" onClick={deleteList}><X size={13} /></button>
    </div>
  )
}

// Chooses which list is open. shopping comes from useShoppingLists.
export default function ListPicker({ shopping }) {
  const { lists, openList, open, isNaming, deleteList } = shopping

  return (
    <div className="shopping-options">
      {isNaming && <NewList shopping={shopping} />}
      {lists.length === 0 && !isNaming && <p className="shopping-options-empty">No lists yet.</p>}
      {lists.map(list => (
        <ListOption
          key={list.id} list={list} isOpen={list === openList} onOpen={() => open(list.id)}
          onDelete={() => deleteList(list.id)}
        />
      ))}
    </div>
  )
}
