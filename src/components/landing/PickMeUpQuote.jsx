// External Components
import { useMemo } from 'react'

// Internal Components
import { getRandomPickMeUp } from '../../utils/pickMeUps'

// One of the saved pick-me-ups, chosen at random each time the page is opened
export default function PickMeUpQuote({ pickmeups }) {
  const quote = useMemo(() => getRandomPickMeUp(pickmeups), [pickmeups])
  if (!quote) return null

  return (
    <div className="landing-quote">
      <p className="landing-quote-text">"{quote.text}"</p>
      {quote.source && <p className="landing-quote-source">- {quote.source}</p>}
    </div>
  )
}
