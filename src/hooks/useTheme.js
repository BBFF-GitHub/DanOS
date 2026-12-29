// External Components
import { useLayoutEffect } from 'react'

// Internal Components
import { useLocalStorage } from './useLocalStorage'

export function useTheme() {
  const [theme, setTheme] = useLocalStorage('danos-theme', 'dark')

  // Before the first paint, so a saved light theme doesn't flash dark
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return { theme, toggle }
}
