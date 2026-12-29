// External Components
import { useCallback, useEffect, useState } from 'react'

// How often to look again for a server that isn't answering, e.g. while run.cmd is still starting it
const OFFLINE_RETRY_MS = 15000

/**
 * Tracks whether a helper server is up and signed in. fetchStatus must be a function that never changes, and return
 * { connected, name }. The state is 'checking', 'offline' (no server), 'disconnected' (not signed in) or 'connected'.
 */
export function useConnection(fetchStatus) {
  const [connection, setConnection] = useState({ state: 'checking', name: '' })

  const check = useCallback(async () => {
    try {
      const { connected, name } = await fetchStatus()

      setConnection({ state: connected ? 'connected' : 'disconnected', name: name || '' })
    } catch {
      setConnection({ state: 'offline', name: '' })
    }
  }, [fetchStatus])

  // Coming back to the window also checks, which picks up a Strava sign-in finished in its own window
  useEffect(() => {
    check()
    window.addEventListener('focus', check)

    return () => window.removeEventListener('focus', check)
  }, [check])

  useEffect(() => {
    if (connection.state !== 'offline') return undefined

    const timer = setInterval(check, OFFLINE_RETRY_MS)

    return () => clearInterval(timer)
  }, [connection.state, check])

  return { ...connection, check }
}
