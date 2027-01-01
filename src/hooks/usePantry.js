// External Components
import { useMemo, useState } from 'react'

// Internal Components
import { filterPantry, getStock, groupByCategory, PANTRY_FILTERS, toPantryItem } from '../utils/shopping'
import { useItemForm } from './useItemForm'

const NO_ITEMS = []
const EMPTY_ITEM = { name: '', category: '', qty: '', unit: '', minQty: '' }

// What's in the pantry, the filters for it, and the form that adds to it.
export function usePantry(pantryItems, setPantryItems) {
  const items = pantryItems || NO_ITEMS
  const [filters, setFilters] = useState({ search: '', stock: PANTRY_FILTERS[0].value })
  const shown = useMemo(() => filterPantry(items, filters), [items, filters])
  const groups = useMemo(() => groupByCategory(shown), [shown])
  const lowItems = useMemo(() => items.filter(item => getStock(item).isLow), [items])
  const setItems = change => setPantryItems(prev => change(prev || NO_ITEMS))

  const itemForm = useItemForm({
    emptyForm: EMPTY_ITEM, isValid: form => form.name.trim(), setItems, toItem: toPantryItem,
  })

  function changeAmount(id, change) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, getStock(i).amount + change) } : i))
  }

  return {
    filters, groups, lowItems, itemForm, changeAmount, shownCount: shown.length,
    setFilter: changes => setFilters(prev => ({ ...prev, ...changes })),
    deleteItem: id => setItems(prev => prev.filter(i => i.id !== id)),
  }
}
