// External Components
import { useMemo, useState } from 'react'

// Internal Components
import { DEFAULT_CATEGORIES, DEFAULT_COLOUR, getCategoryColour } from '../utils/wheelCategories'
import { useItemForm } from './useItemForm'

const EMPTY_CATEGORY = { name: '', emoji: '🎯', colour: DEFAULT_COLOUR }

// The wheel's categories and their entries, which category is on the wheel, and which is open for editing.
export function useWheelCategories(savedCategories, setWheelData) {
  const categories = useMemo(() => (
    (savedCategories || DEFAULT_CATEGORIES).map(c => ({ ...c, colour: getCategoryColour(c) }))
  ), [savedCategories])
  const allEntries = useMemo(() => categories.flatMap(c => c.entries), [categories])
  // null is every category
  const [shownId, setShownId] = useState(null)
  const [openId, setOpenId] = useState(null)
  const [newEntry, setNewEntry] = useState('')
  // The entry being renamed, as its key and its new text
  const [renaming, setRenaming] = useState(null)
  const shown = categories.find(c => c.id === shownId)

  const categoryForm = useItemForm({
    emptyForm: EMPTY_CATEGORY, isValid: form => form.name.trim(), setItems: setCategories,
    getNewFields: () => ({ entries: [] }),
  })

  function setCategories(change) {
    setWheelData(prev => ({ ...prev, categories: change(prev.categories || DEFAULT_CATEGORIES) }))
  }

  function setOpenEntries(change) {
    setCategories(prev => prev.map(c => c.id === openId ? { ...c, entries: change(c.entries) } : c))
  }

  function toggleOpen(id) {
    setOpenId(openId === id ? null : id)
    setRenaming(null)
  }

  function deleteCategory(id) {
    setCategories(prev => prev.filter(c => c.id !== id))
    if (openId === id) setOpenId(null)
    if (shownId === id) setShownId(null)
  }

  function addEntry() {
    if (!newEntry.trim()) return

    setOpenEntries(prev => [...prev, newEntry.trim()])
    setNewEntry('')
  }

  function saveName(index) {
    if (!renaming.text.trim()) return

    setOpenEntries(prev => prev.with(index, renaming.text.trim()))
    setRenaming(null)
  }

  return {
    categories, allEntries, shownId, setShownId, openId, toggleOpen, categoryForm, deleteCategory, newEntry, setNewEntry,
    addEntry, renaming, setRenaming, saveName,
    shownName: shown?.name || 'All',
    shownEntries: shown ? shown.entries : allEntries,
    deleteEntry: index => setOpenEntries(prev => prev.toSpliced(index, 1)),
  }
}
