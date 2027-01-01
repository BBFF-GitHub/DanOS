// External Components
import { useState } from 'react'

// Internal Components
import { PICK_ME_UP_KINDS } from '../utils/pickMeUps'

const EMPTY_FORM = { text: '', source: '' }

// The form for adding a pick-me-up. Closing it keeps what's been typed, until something is added.
export function usePickMeUpForm(onAdd) {
  const [isOpen, setIsOpen] = useState(false)
  const [type, setType] = useState(PICK_ME_UP_KINDS[0].value)
  const [form, setForm] = useState(EMPTY_FORM)

  function add(fields) {
    onAdd({ type, ...fields })
    setForm(EMPTY_FORM)
    setIsOpen(false)
  }

  return {
    isOpen, type, setType, form, add,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    update: changes => setForm(prev => ({ ...prev, ...changes })),
    save: () => {
      if (form.text.trim()) add(form)
    },
  }
}
