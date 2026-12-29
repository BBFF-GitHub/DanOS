// External Components
import { useEffect, useRef, useState } from 'react'

const SUCCESS_MESSAGE_MS = 6000
const NO_JOB = { running: false, message: '', result: '', done: 0, total: 0 }

// Runs one sync at a time and keeps its progress. result is '' while running, then 'success' or 'error'. 
export function useSyncJob() {
  const [job, setJob] = useState(NO_JOB)
  const runningRef = useRef(false)

  // Success messages clear themselves. Errors stay until dismissed, as you may be on another page when one happens.
  useEffect(() => {
    if (job.result !== 'success') return undefined

    const timer = setTimeout(() => setJob(NO_JOB), SUCCESS_MESSAGE_MS)

    return () => clearTimeout(timer)
  }, [job])

  // Work gets a report({ message, done, total }) function, and returns the message to finish on.
  async function run(work) {
    if (runningRef.current) return

    runningRef.current = true
    setJob({ ...NO_JOB, running: true, message: 'Starting…' })

    try {
      const message = await work(progress => setJob(prev => ({ ...prev, ...progress })))

      setJob({ ...NO_JOB, message, result: 'success' })
    } catch (error) {
      setJob({ ...NO_JOB, message: `Sync failed: ${error.message}`, result: 'error' })
    } finally {
      runningRef.current = false
    }
  }

  return { job, run, dismiss: () => setJob(NO_JOB) }
}
