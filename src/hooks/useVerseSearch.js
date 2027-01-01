// External Components
import { useState } from 'react'

// Internal Components
import { fetchVerse } from '../utils/pickMeUps'

const NOT_FOUND_MESSAGE = 'Verse not found. Try e.g. "John 3:16"'
const OFFLINE_MESSAGE = 'Could not reach Bible API. Check your internet connection.'

// Looks up Bible verses by their reference.
export function useVerseSearch() {
  const [query, setQuery] = useState('')
  const [verse, setVerse] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function search(reference) {
    if (!reference) return

    setIsLoading(true)
    setError('')
    setVerse(null)

    try {
      const found = await fetchVerse(reference)

      setVerse(found)
      if (!found) setError(NOT_FOUND_MESSAGE)
    } catch {
      setError(OFFLINE_MESSAGE)
    }

    setIsLoading(false)
  }

  return {
    query, setQuery, verse, isLoading, error,
    search: () => search(query.trim()),
    searchFor: reference => {
      setQuery(reference)
      search(reference)
    },
  }
}
