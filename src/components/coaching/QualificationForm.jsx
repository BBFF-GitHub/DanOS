// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { CATEGORIES, STATUSES } from '../../utils/qualifications'
import FormField from '../FormField'

// Adds or edits a qualification. onChange gets just the fields that changed.
export default function QualificationForm({ form, onChange, onSave, onCancel, isEditing }) {
  return (
    <Card className="qualification-form">
      <div className="qualification-form-header">
        <h3 className="qualification-form-title">{isEditing ? 'Edit qualification' : 'New qualification'}</h3>
        <button className="qualification-action" onClick={onCancel}><X size={16} /></button>
      </div>
      <div className="qualification-form-fields">
        <FormField label="Title" className="qualification-form-wide">
          <input value={form.title} onChange={e => onChange({ title: e.target.value })} placeholder="e.g. UEFA C Licence" autoFocus />
        </FormField>
        <FormField label="Category">
          <select value={form.category} onChange={e => onChange({ category: e.target.value })}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </FormField>
        <FormField label="Status">
          <select value={form.status} onChange={e => onChange({ status: e.target.value })}>
            {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </FormField>
        <FormField label="Provider / organisation">
          <input value={form.provider} onChange={e => onChange({ provider: e.target.value })} placeholder="e.g. The FA, Coursera…" />
        </FormField>
        <FormField label="Target completion">
          <input type="date" value={form.targetDate} onChange={e => onChange({ targetDate: e.target.value })} />
        </FormField>
        <FormField label="Link / URL" className="qualification-form-wide">
          <input value={form.url} onChange={e => onChange({ url: e.target.value })} placeholder="https://…" />
        </FormField>
        <FormField label={`Progress (${form.progress}%)`} className="qualification-form-wide">
          <input
            className="qualification-form-progress" type="range" min="0" max="100" step="5" value={form.progress}
            onChange={e => onChange({ progress: Number(e.target.value) })}
          />
        </FormField>
        <FormField label="Notes" className="qualification-form-wide">
          <textarea
            value={form.notes} onChange={e => onChange({ notes: e.target.value })} rows={2}
            placeholder="Why you want to do this, key things to remember…"
          />
        </FormField>
      </div>
      <div className="qualification-form-buttons">
        <Btn onClick={onSave}>{isEditing ? 'Save changes' : 'Add'}</Btn>
        <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
      </div>
    </Card>
  )
}
