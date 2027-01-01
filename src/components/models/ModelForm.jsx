// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import FormField from '../FormField'

// Adds or edits a model. onChange gets just the fields that changed.
export default function ModelForm({ kind, form, onChange, onSave, onCancel, isEditing }) {
  return (
    <Card className="model-form">
      <div className="model-form-header">
        <h3 className="model-form-title">{isEditing ? 'Edit' : 'Add'} {kind.name}</h3>
        <button className="model-form-close" onClick={onCancel}><X size={16} /></button>
      </div>
      <div className="model-form-fields">
        {kind.fields.map(({ name, label, type, min, max, placeholder }, index) => (
          <FormField key={name} label={label}>
            <input
              type={type} min={min} max={max} value={form[name]} onChange={e => onChange({ [name]: e.target.value })}
              placeholder={placeholder} autoFocus={index === 0}
            />
          </FormField>
        ))}
        <FormField label="Make">
          <select value={form.make} onChange={e => onChange({ make: e.target.value })}>
            <option value="">Select…</option>
            {kind.makes.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </FormField>
        <FormField label="Scale">
          <select value={form.size} onChange={e => onChange({ size: e.target.value })}>
            {kind.sizes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </FormField>
        <label className="model-form-packed">
          <input type="checkbox" checked={form.packed} onChange={e => onChange({ packed: e.target.checked })} /> Packed away
        </label>
      </div>
      <div className="model-form-buttons">
        <Btn onClick={onSave}>{isEditing ? 'Save changes' : 'Add to collection'}</Btn>
        <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
      </div>
    </Card>
  )
}
