// External Components
import { useMemo, useState } from 'react'

const NO_RULES = {}
const EMPTY_FORM = { entry: '', page: '', params: {} }

// The pages that landing on some entries can open. They're saved as { [entry]: { page, params } }.
export function useWheelRedirects(savedRules, setWheelData) {
  const rules = savedRules || NO_RULES
  const redirects = useMemo(() => (
    Object.entries(rules).filter(([, rule]) => rule.page).map(([entry, rule]) => ({ entry, ...rule }))
  ), [rules])
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingEntry, setEditingEntry] = useState(null)
  const getRedirect = entry => rules[entry]?.page ? rules[entry] : null

  const setRules = change => setWheelData(prev => ({ ...prev, entryRules: change(prev.entryRules || NO_RULES) }))
  const saveRedirect = (entry, page, params) => setRules(prev => ({ ...prev, [entry]: { page, params } }))

  function addRedirect() {
    saveRedirect(form.entry, form.page, form.params)
    setForm(EMPTY_FORM)
  }

  // Opens an entry's redirect, or the form for adding one if it doesn't have one yet
  function openFor(entry) {
    setIsOpen(true)

    if (getRedirect(entry)) setEditingEntry(entry)
    else setForm({ ...EMPTY_FORM, entry })
  }

  return {
    redirects, getRedirect, isOpen, form, editingEntry, saveRedirect, addRedirect, openFor,
    toggleOpen: () => setIsOpen(prev => !prev),
    updateForm: changes => setForm(prev => ({ ...prev, ...changes })),
    toggleEditing: entry => setEditingEntry(editingEntry === entry ? null : entry),
    deleteRedirect: entry => setRules(prev => (
      Object.fromEntries(Object.entries(prev).filter(([name]) => name !== entry))
    )),
  }
}
