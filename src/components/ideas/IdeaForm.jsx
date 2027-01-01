// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import FormField from '../FormField'
import { NOTE_COLOURS, TAGS } from '../../utils/ideas'

function ColourPicker({ selected, onSelect }) {
  return (
    <div className="idea-form-colours">
      {NOTE_COLOURS.map(colour => (
        <button
          key={colour} className="idea-form-colour" data-note-colour={colour} aria-label={colour}
          aria-pressed={selected === colour} onClick={() => onSelect(colour)}
        />
      ))}
    </div>
  )
}

export default function IdeaForm({ ideaForm: { form, update, save, close, isEditing } }) {
  return (
    <Card className="idea-form">
      <div className="idea-form-header">
        <h3 className="idea-form-title">{isEditing ? 'Edit idea' : 'New idea'}</h3>
        <button className="idea-form-close" onClick={close}><X size={16} /></button>
      </div>
      <div className="idea-form-fields">
        <input value={form.title} onChange={e => update({ title: e.target.value })} placeholder="Idea title..." />
        <textarea
          className="idea-form-body" rows={3} value={form.body} onChange={e => update({ body: e.target.value })}
          placeholder="More details... (optional)"
        />
        <div className="idea-form-options">
          <FormField label="Colour" className="idea-form-colour-field">
            <ColourPicker selected={form.colour} onSelect={colour => update({ colour })} />
          </FormField>
          <FormField label="Tag" className="idea-form-tag-field">
            <select value={form.tag} onChange={e => update({ tag: e.target.value })}>
              {TAGS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </FormField>
        </div>
      </div>
      <div className="idea-form-buttons">
        <Btn onClick={save}>{isEditing ? 'Save changes' : 'Pin it'}</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </Card>
  )
}
