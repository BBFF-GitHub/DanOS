// External Components
import { useMemo } from 'react'

// Internal Components
import { useLocalStorage } from './useLocalStorage'
import { withFullNames } from '../utils/questionNames'

// The user's own questions, and their edits to built-in ones. Any with the old short names get full ones once read.
export function useCustomQuestions() {
  const [saved, setSaved] = useLocalStorage('danos-quiz-custom', {})
  const customQuestions = useMemo(() => withFullNames(saved), [saved])
  const changeCustomQuestions = change => setSaved(prev => change(withFullNames(prev)))

  return [customQuestions, changeCustomQuestions]
}
