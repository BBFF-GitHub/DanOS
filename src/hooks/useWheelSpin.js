// External Components
import { useEffect, useRef, useState } from 'react'

// Internal Components
import { easeSpin, planSpin } from '../utils/wheel'

// Turns the wheel, and says what it landed on. onLand gets the entry once the wheel stops.
export function useWheelSpin(entries, onLand) {
  const [rotation, setRotation] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const [landed, setLanded] = useState(null)
  const frameRef = useRef(null)

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  function spin() {
    if (isSpinning || entries.length < 2) return

    const { winner, turn, duration } = planSpin(rotation, entries.length)
    const startTime = performance.now()

    function turnWheel(now) {
      const progress = Math.min((now - startTime) / duration, 1)

      setRotation(rotation + turn * easeSpin(progress))

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(turnWheel)

        return
      }

      setIsSpinning(false)
      setLanded(entries[winner])
      onLand(entries[winner])
    }

    setLanded(null)
    setIsSpinning(true)
    frameRef.current = requestAnimationFrame(turnWheel)
  }

  return { rotation, isSpinning, landed, spin }
}
