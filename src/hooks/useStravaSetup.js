// External Components
import { useState } from 'react'

// Internal Components
import { stravaFetch } from '../utils/strava'

// Connects and disconnects a Strava account. message says how the last step went.
export function useStravaSetup(checkConnection) {
  const [isOpen, setIsOpen] = useState(false)
  const [credentials, setCredentials] = useState({ clientId: '', clientSecret: '' })
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')
  const { clientId, clientSecret } = credentials

  async function saveCredentials() {
    setIsSaving(true)

    try {
      await stravaFetch('/credentials', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client_id: clientId, client_secret: clientSecret }),
      })
      setMessage('Credentials saved. Now click Connect Strava.')
    } catch (error) {
      setMessage(`Strava setup failed: ${error.message}`)
    }

    setIsSaving(false)
  }

  async function connect() {
    try {
      const { url } = await stravaFetch(`/auth-url?client_id=${encodeURIComponent(clientId)}`)

      if (url) {
        window.open(url, '_blank', 'width=600,height=700')
        setMessage('Complete authorisation in the browser window, then come back here.')
      }
    } catch (error) {
      setMessage(`Strava setup failed: ${error.message}`)
    }
  }

  async function disconnect() {
    // The check below shows whether it worked
    await stravaFetch('/disconnect', { method: 'POST' }).catch(() => {})
    checkConnection()
    setMessage('Disconnected from Strava.')
  }

  return {
    isOpen, credentials, isSaving, message, saveCredentials, connect, disconnect,
    toggle: () => setIsOpen(prev => !prev),
    update: changes => setCredentials(prev => ({ ...prev, ...changes })),
  }
}
