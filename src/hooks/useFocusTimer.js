// External Components
import { useEffect, useRef, useState } from 'react'

// Internal Components
import { createTimer, DEFAULT_PRESETS, getEndTime, getSecondsLeft, startNextPhase } from '../utils/focusTimer'

// The countdown. onFinish gets the preset and phase each time one runs out, but not when it's skipped.
export function useFocusTimer(onFinish) {
  const [timer, setTimer] = useState(() => createTimer(DEFAULT_PRESETS[0]))
  const tickRef = useRef(null)
  const { preset, phase, remaining, endsAt } = timer
  const isRunning = endsAt !== null

  function tick() {
    const secondsLeft = getSecondsLeft(endsAt)

    if (secondsLeft > 0) {
      setTimer({ ...timer, remaining: secondsLeft })
      return
    }

    // Several ticks can arrive at once if the computer was asleep, and only the first should finish the phase
    tickRef.current = null
    setTimer(startNextPhase(timer))
    onFinish(preset, phase)
  }

  // Lets the worker below use the latest timer, without starting again each second
  useEffect(() => { tickRef.current = isRunning ? tick : null })

  useEffect(() => {
    if (!isRunning) return

    // Browsers slow down a page's own timers while its tab is in the background, but not a worker's
    const worker = new Worker(new URL('../utils/ticker.worker.js', import.meta.url), { type: 'module' })
    worker.onmessage = () => tickRef.current?.()

    return () => worker.terminate()
  }, [isRunning])

  return {
    ...timer, isRunning,
    choosePreset: newPreset => setTimer(createTimer(newPreset)),
    reset: () => setTimer(createTimer(preset)),
    skip: () => setTimer(startNextPhase(timer)),
    toggle: () => setTimer({ ...timer, endsAt: isRunning ? null : getEndTime(remaining) }),
  }
}
