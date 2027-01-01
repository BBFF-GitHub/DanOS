// External Components
import { Plus } from 'lucide-react'

export default function AddTilePanel({ tiles, onAdd }) {
  return (
    <div className="add-tile">
      <p className="add-tile-heading">Add tile</p>
      {tiles.map(t => (
        <button key={t.id} className="add-tile-option" onClick={() => onAdd(t.id)}>
          {t.label} <Plus size={11} color="var(--accent)" />
        </button>
      ))}
    </div>
  )
}
