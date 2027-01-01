// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import FormField from '../FormField'
import { GENRES, PLATFORMS } from '../../utils/trophies'

// Adds or edits a game. gameForm comes from useItemForm.
export default function GameForm({ gameForm: { form, isEditing, update, save, close } }) {
  return (
    <Card className="game-form">
      <div className="game-form-header">
        <h3 className="game-form-title">{isEditing ? 'Edit game' : 'Add game manually'}</h3>
        <button className="game-form-close" onClick={close}><X size={16} /></button>
      </div>
      <div className="game-form-fields">
        <FormField label="Game title" className="game-form-wide">
          <input
            value={form.title} onChange={e => update({ title: e.target.value })} placeholder="e.g. God of War Ragnarök" autoFocus
          />
        </FormField>
        <FormField label="Platform">
          <select value={form.platform} onChange={e => update({ platform: e.target.value })}>
            {PLATFORMS.map(platform => <option key={platform} value={platform}>{platform}</option>)}
          </select>
        </FormField>
        <FormField label="Genre">
          <select value={form.genre} onChange={e => update({ genre: e.target.value })}>
            <option value="">Select…</option>
            {GENRES.map(genre => <option key={genre} value={genre}>{genre}</option>)}
          </select>
        </FormField>
        <FormField label="Cover art URL (optional)" className="game-form-wide">
          <input value={form.coverUrl} onChange={e => update({ coverUrl: e.target.value })} placeholder="https://…" />
        </FormField>
        <FormField label="Notes" className="game-form-wide">
          <textarea value={form.notes} onChange={e => update({ notes: e.target.value })} rows={2} />
        </FormField>
      </div>
      <div className="game-form-buttons">
        <Btn onClick={save}>{isEditing ? 'Save changes' : 'Add game'}</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </Card>
  )
}
