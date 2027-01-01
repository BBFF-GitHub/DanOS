// External Components
import { useState } from 'react'

/**
 * A form for adding and editing the items in a saved list.
 * emptyForm has every field with its starting value. isValid says whether the form can be saved yet, for when it can't
 * always be. toItem turns the form into what's saved, for when they aren't the same. getNewFields returns anything else
 * to save with a new item, such as when it was added.
 */
export function useItemForm({
  emptyForm, isValid = () => true, setItems, toItem = form => form, getNewFields = () => ({}),
}) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  // Ids can be 0, which is what PSN numbers a game's first trophy
  const isEditing = editingId !== null

  function show(values, id) {
    setForm(values)
    setEditingId(id)
    setIsOpen(true)
  }

  function openEdit(item) {
    const fields = Object.entries(emptyForm).map(([name, emptyValue]) => [name, item[name] ?? emptyValue])

    show(Object.fromEntries(fields), item.id)
  }

  function close() {
    setForm(emptyForm)
    setEditingId(null)
    setIsOpen(false)
  }

  function save() {
    if (!isValid(form)) return

    const item = toItem(form)

    if (isEditing) setItems(prev => prev.map(i => i.id === editingId ? { ...i, ...item } : i))
    else setItems(prev => [...prev, { id: Date.now(), ...item, ...getNewFields() }])

    close()
  }

  return {
    form, isOpen, editingId, isEditing, openNew: () => show(emptyForm, null), openEdit, close, save,
    update: changes => setForm(prev => ({ ...prev, ...changes })),
  }
}
