// External Components
import { useState } from 'react'

// Internal Components
import { psnFetch } from '../utils/psn'

// Connects a PSN account. step is 'guide' (how to get a token), 'token' (pasting it in) or 'done'.
export function usePsnSignIn(onConnected) {
  const [step, setStep] = useState('guide')
  const [token, setToken] = useState('')
  const [error, setError] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)

  async function connect() {
    const npsso = token.trim()
    if (!npsso) return setError({ message: 'Please paste your NPSSO token' })

    setIsConnecting(true)
    setError(null)

    try {
      await psnFetch('/auth', { method: 'POST', body: JSON.stringify({ npsso }) })
      setStep('done')
      onConnected()
    } catch (err) {
      setError(err)
    }

    setIsConnecting(false)
  }

  return { step, setStep, token, setToken, error, isConnecting, connect }
}
