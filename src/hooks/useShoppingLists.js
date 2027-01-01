// External Components
import { useState } from 'react'

// Internal Components
import { changeQuantityFound, createItem, createList, toggleItem } from '../utils/shopping'

const EMPTY_ITEM = { name: '', quantity: '' }

// The saved shopping lists, which one is open, and the boxes for adding a list and an item.
export function useShoppingLists(lists, setLists) {
  const [openId, setOpenId] = useState(null)
  const [listName, setListName] = useState('')
  const [isNaming, setIsNaming] = useState(false)
  const [newItem, setNewItem] = useState(EMPTY_ITEM)

  const setItems = (listId, change) => (
    setLists(prev => prev.map(l => l.id === listId ? { ...l, items: change(l.items) } : l))
  )
  const changeItem = (id, change) => setItems(openId, prev => prev.map(i => i.id === id ? change(i) : i))

  function addList(name, items = []) {
    const list = createList(name)

    setLists(prev => [...prev, { ...list, items }])
    setOpenId(list.id)
  }

  function saveList() {
    if (!listName.trim()) return

    addList(listName.trim())
    setListName('')
    setIsNaming(false)
  }

  function deleteList(id) {
    setLists(prev => prev.filter(l => l.id !== id))
    if (openId === id) setOpenId(null)
  }

  function addItem() {
    if (!newItem.name.trim()) return

    const item = createItem(newItem.name.trim(), newItem.quantity.trim())
    setItems(openId, prev => [...prev, item])
    setNewItem(EMPTY_ITEM)
  }

  // Adds to the open list, or to a new one if none is open
  function addItems(items, newListName) {
    if (openId) setItems(openId, prev => [...prev, ...items])
    else addList(newListName, items)
  }

  return {
    lists, listName, setListName, isNaming, setIsNaming, saveList, deleteList, newItem, addItem, addItems,
    openList: lists.find(l => l.id === openId),
    open: setOpenId,
    updateNewItem: changes => setNewItem(prev => ({ ...prev, ...changes })),
    toggleItem: id => changeItem(id, toggleItem),
    changeFound: (id, change) => changeItem(id, item => changeQuantityFound(item, change)),
    deleteItem: id => setItems(openId, prev => prev.filter(i => i.id !== id)),
    clearDone: () => setItems(openId, prev => prev.filter(i => !i.checked)),
  }
}
