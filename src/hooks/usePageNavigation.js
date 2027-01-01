// External Components
import { useState } from 'react'

// Internal Components
import { openF1Tracker } from '../utils/f1Tracker'

/** The page on show, and how to change it. */
export function usePageNavigation() {
  const [page, setPage] = useState('landing')

  /** The Wheel of Decide can land on an F1 season, which opens in the separate BBFF F1 Tracker app. It leaves the year in
   * sessionStorage. */
  function navigate(target) {
    if (target !== 'f1sim') {
      setPage(target)

      return
    }

    const year = sessionStorage.getItem('f1Year')

    sessionStorage.removeItem('f1Year')
    openF1Tracker(year)
  }

  return { page, navigate }
}
