// External Components
import { useState } from 'react'

// Internal Components
import { generateQuestions } from '../utils/questionGenerator'

/**
 * Questions written by Claude, to look over before they're added.
 * review is null, or a list of { id, question, isSelected }.
 */
export function useQuestionGenerator(topicId, onAdd) {
  const [review, setReview] = useState(null)
  const [error, setError] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const selected = (review || []).filter(r => r.isSelected)
  const close = () => setReview(null)

  async function generate() {
    setIsGenerating(true)
    setError('')
    close()

    const result = await generateQuestions(topicId)

    if (result.error) setError(result.error)
    else setReview(result.questions.map((question, id) => ({ id, question, isSelected: true })))

    setIsGenerating(false)
  }

  function addSelected() {
    onAdd(selected.map(r => r.question))
    close()
  }

  return {
    review, error, isGenerating, selectedCount: selected.length, generate, addSelected, close,
    toggle: id => setReview(prev => prev.map(r => r.id === id ? { ...r, isSelected: !r.isSelected } : r)),
  }
}
