// External Components
import { useState } from 'react'

// Internal Components
import { getPickMeUpKind, getRandomPickMeUp } from '../../utils/pickMeUps'

// A random pick-me-up, which stays the same until the dashboard is next opened.
export default function PickMeUpTile({ pickmeups, settings }) {
  const [pickmeup] = useState(() => getRandomPickMeUp(pickmeups))
  if (!pickmeup) return <p className="tile-empty">No pick-me-ups saved yet.</p>

  return (
    <div>
      <p className="pick-me-up-kind">{getPickMeUpKind(pickmeup.type).label}</p>
      <p className="pick-me-up-text">"{pickmeup.text}"</p>
      {settings.showSource && pickmeup.source && <p className="pick-me-up-source"> -  {pickmeup.source}</p>}
    </div>
  )
}
