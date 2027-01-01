const DEFAULT_CATEGORY = 'Other'

export const PANTRY_CATEGORIES = [
  'Tins & Jars', 'Pasta & Rice', 'Sauces', 'Baking', 'Drinks', 'Snacks', 'Fridge', 'Freezer', 'Cleaning',
  DEFAULT_CATEGORY,
]

export const PANTRY_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'low', label: '🔴 Low stock' },
  { value: 'ok', label: '✅ OK' },
]

// #region Shopping lists
export function createList(name) {
  return { id: Date.now(), name, items: [], createdAt: new Date().toISOString() }
}

/** quantity is whatever was typed. If it starts with a number, the item gets buttons to count how many are found. */
export function createItem(name, quantity) {
  const amount = parseInt(quantity, 10)

  return { id: Date.now(), name, qty: quantity, qtyNum: amount > 0 ? amount : null, qtyGot: 0, checked: false }
}

/** Ticks an item off with all of it found, or puts it back with none found */
export function toggleItem(item) {
  const checked = !item.checked

  return { ...item, checked, qtyGot: checked && item.qtyNum ? item.qtyNum : 0 }
}

/** Changes how many of an item have been found, which ticks it off once that's all of them */
export function changeQuantityFound(item, change) {
  const qtyGot = Math.min(Math.max((item.qtyGot || 0) + change, 0), item.qtyNum)

  return { ...item, qtyGot, checked: qtyGot === item.qtyNum }
}

/** Splits a list's items into the ones still needed and the ones that are done */
export function splitItems({ items }) {
  const needed = []
  const done = []
  items.forEach(item => (item.checked ? done : needed).push(item))

  return { needed, done }
}

function describeQuantity({ qty, qtyNum }) {
  if (qtyNum > 1) return ` (×${qtyNum})`

  return qty ? ` (${qty})` : ''
}

/** A list as plain text, to send to someone */
export function getShareText(list) {
  const { needed, done } = splitItems(list)
  const lines = [`🛒 ${list.name}\n`, ...needed.map(item => `• ${item.name}${describeQuantity(item)}`)]
  if (done.length > 0) lines.push('\n✓ Already got:', ...done.map(item => `  ${item.name}`))

  return lines.join('\n')
}
// #endregion

// #region Pantry
/** Fills in what's missing, and says whether there's less than the minimum */
export function getStock({ qty, minQty }) {
  const amount = qty || 0
  const minimum = minQty || 1

  return { amount, minimum, isLow: amount < minimum }
}

/** An amount with its unit, e.g. "2 tins" */
export function formatAmount(amount, unit) {
  return unit ? `${amount} ${unit}` : String(amount)
}

export function toPantryItem({ name, category, qty, unit, minQty }) {
  return {
    name: name.trim(), category: category || DEFAULT_CATEGORY, qty: parseInt(qty, 10) || 0, unit: unit.trim(),
    minQty: parseInt(minQty, 10) || 1,
  }
}

/** A shopping list item for enough of something to get back to its minimum */
export function toRestockItem(pantryItem) {
  const { amount, minimum } = getStock(pantryItem)
  const shortfall = minimum - amount

  return {
    id: Date.now() + Math.random(), name: pantryItem.name, qty: formatAmount(shortfall, pantryItem.unit), qtyNum: shortfall,
    qtyGot: 0, checked: false,
  }
}

/** The matching items, in order of category then name */
export function filterPantry(items, { search, stock }) {
  const text = search.toLowerCase()
  const isShown = item => stock === 'all' || getStock(item).isLow === (stock === 'low')

  return items.filter(item => item.name.toLowerCase().includes(text) && isShown(item))
    .sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
}

/** Groups items by category, as a list of { category, items } */
export function groupByCategory(items) {
  const groups = new Map()

  for (const item of items) {
    const group = groups.get(item.category)

    if (group) group.push(item)
    else groups.set(item.category, [item])
  }

  return [...groups].map(([category, grouped]) => ({ category, items: grouped }))
}
// #endregion
