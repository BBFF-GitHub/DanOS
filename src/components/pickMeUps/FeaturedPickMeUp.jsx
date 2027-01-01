// External Components
import { RefreshCw } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { getPickMeUpKind } from '../../utils/pickMeUps'

// The one shown large at the top of the page
export default function FeaturedPickMeUp({ pickmeup: { type, text, source }, onAnother }) {
  return (
    <Card className="pick-me-up-featured">
      <div className="pick-me-up-featured-emoji">{getPickMeUpKind(type).emoji}</div>
      <p className="pick-me-up-featured-text">"{text}"</p>
      {source && <p className="pick-me-up-featured-source"> -  {source}</p>}
      <button className="pick-me-up-another" onClick={onAnother}><RefreshCw size={13} /> Another one</button>
    </Card>
  )
}
