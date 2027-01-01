// External Components
import { useMemo } from 'react'

// Internal Components
import { getNoteColour, NOTE_COLOURS, TAGS } from '../utils/ideas'
import { useItemForm } from './useItemForm'

const EMPTY_FORM = { title: '', body: '', colour: NOTE_COLOURS[0], tag: TAGS[0] }

// The saved ideas, with the form for adding and editing them.
export function useIdeas(savedIdeas, setIdeas) {
  const ideas = useMemo(() => savedIdeas.map(i => ({ ...i, colour: getNoteColour(i) })), [savedIdeas])
  const ideaForm = useItemForm({
    emptyForm: EMPTY_FORM, isValid: form => form.title.trim(), setItems: setIdeas,
    getNewFields: () => ({ createdAt: new Date().toISOString() }),
  })

  return { ideas, ideaForm, deleteIdea: id => setIdeas(prev => prev.filter(i => i.id !== id)) }
}
