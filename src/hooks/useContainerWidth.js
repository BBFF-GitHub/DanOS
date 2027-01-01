// External Components
import { useEffect, useRef, useState } from 'react'

const WIDTH_UNTIL_MEASURED = 900

// The width of whichever element gets the ref, kept up to date as it changes.
export function useContainerWidth() {
  const ref = useRef(null)
  const [width, setWidth] = useState(WIDTH_UNTIL_MEASURED)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))

    observer.observe(ref.current)
    setWidth(Math.floor(ref.current.getBoundingClientRect().width))

    return () => observer.disconnect()
  }, [])

  return [ref, width]
}
