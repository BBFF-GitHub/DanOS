// External Components
import { Heart, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { PICK_ME_UP_FILTERS } from '../../utils/pickMeUps'

function PickMeUpCard({ pickmeup: { type, text, source, favourite }, onFeature, onToggleFavourite, onDelete }) {
  return (
    <Card className="pick-me-up" data-kind={type}>
      <div className="pick-me-up-layout">
        <div className="pick-me-up-content">
          <p className="pick-me-up-words">"{text}"</p>
          {source && <p className="pick-me-up-source"> -  {source}</p>}
        </div>
        <div className="pick-me-up-actions">
          <button className="pick-me-up-action" onClick={onFeature} title="Feature this">✨</button>
          <button className="pick-me-up-action pick-me-up-favourite" aria-pressed={!!favourite} onClick={onToggleFavourite}>
            <Heart size={15} />
          </button>
          <button className="pick-me-up-action" onClick={onDelete}><Trash2 size={14} /></button>
        </div>
      </div>
    </Card>
  )
}

// Every saved pick-me-up, with buttons to narrow them down. data comes from usePickMeUps.
export default function PickMeUpList({ data: { shown, filter, setFilter, feature, toggleFavourite, remove } }) {
  function featureAtTop(id) {
    feature(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div className="pick-me-up-filters">
        {PICK_ME_UP_FILTERS.map(({ value, label }) => (
          <button key={value} className="pick-me-up-filter" aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>
      <div className="pick-me-ups">
        {shown.map(p => (
          <PickMeUpCard
            key={p.id} pickmeup={p} onFeature={() => featureAtTop(p.id)} onToggleFavourite={() => toggleFavourite(p.id)}
            onDelete={() => remove(p.id)}
          />
        ))}
      </div>
    </>
  )
}
