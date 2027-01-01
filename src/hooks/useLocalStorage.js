// External Components
import { useState } from 'react'

export const STORAGE_ERROR_EVENT = 'danos-storage-error'

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value) => {
    // Use React's functional update so we always operate on the latest state
    setStoredValue(prev => {
      const valueToStore = value instanceof Function ? value(prev) : value

      // Caught in here because an error thrown while React updates would blank the whole app
      try {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      } catch (error) {
        console.error('localStorage error:', error)
        // Once React has finished updating, so the warning can show
        setTimeout(() => window.dispatchEvent(new Event(STORAGE_ERROR_EVENT)))
      }

      return valueToStore
    })
  }

  return [storedValue, setValue]
}
