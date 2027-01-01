// External Components
import { useState } from 'react'

// Internal Components
import { createEntry } from '../utils/journal'
import { useLocalStorage } from './useLocalStorage'

// The saved entries, and the one that's open, if any. Changes to an open entry are only kept once it's saved.
export function useJournal() {
  const [entries, setEntries] = useLocalStorage('danos-journal', [])
  const [openEntry, setOpenEntry] = useState(null)
  const [isEditing, setIsEditing] = useState(false)

  function show(entry, editing) {
    setOpenEntry(entry)
    setIsEditing(editing)
  }

  function close() {
    show(null, false)
  }

  function save() {
    setEntries(prev => (
      prev.some(e => e.id === openEntry.id) ? prev.map(e => e.id === openEntry.id ? openEntry : e) : [openEntry, ...prev]
    ))
    close()
  }

  function deleteEntry() {
    if (!window.confirm('Delete this entry?')) return

    setEntries(prev => prev.filter(e => e.id !== openEntry.id))
    close()
  }

  return {
    entries, openEntry, isEditing, close, save, deleteEntry,
    write: templateId => show(createEntry(templateId), true),
    read: entry => show(entry, false),
    edit: () => setIsEditing(true),
    setAnswer: (key, answer) => setOpenEntry(prev => ({ ...prev, data: { ...prev.data, [key]: answer } })),
  }
}
