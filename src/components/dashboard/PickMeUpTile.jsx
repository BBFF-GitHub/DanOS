// External Components
import { useState } from 'react'

const KIND_LABELS = { bible: '📖 Bible verse', quote: '💬 Quote' }

// A random pick-me-up, which stays the same until the dashboard is next opened.
export default function PickMeUpTile({ pickmeups, settings }) {
  const [pickmeup] = useState(() => pickmeups[Math.floor(Math.random() * pickmeups.length)])
  if (!pickmeup) return <p className="tile-empty">No pick-me-ups saved yet.</p>

  return (
    <div>
      <p className="pick-me-up-kind">{KIND_LABELS[pickmeup.type] || '💌 Message'}</p>
      <p className="pick-me-up-text">"{pickmeup.text}"</p>
      {settings.showSource && pickmeup.source && <p className="pick-me-up-source"> -  {pickmeup.source}</p>}
    </div>
  )
}
