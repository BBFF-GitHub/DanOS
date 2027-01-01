// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import FormField from '../FormField'
import { TROPHY_TYPES } from '../../utils/trophies'

function TypeButtons({ selected, onSelect }) {
  return (
    <div className="trophy-form-types">
      {TROPHY_TYPES.map(({ value, label, icon }) => (
        <button
          key={value} className="trophy-form-option" data-trophy={value} aria-pressed={selected === value}
          onClick={() => onSelect(value)}
        >
          {icon} {label}
        </button>
      ))}
    </div>
  )
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label className="trophy-form-check">
      <input className="trophy-form-checkbox" type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />{label}
    </label>
  )
}

// Adds or edits a trophy. trophyForm comes from useItemForm.
export default function TrophyForm({ trophyForm: { form, isEditing, update, save, close } }) {
  return (
    <Card className="trophy-form">
      <div className="trophy-form-header">
        <h3 className="trophy-form-title">{isEditing ? 'Edit trophy' : 'Add trophy'}</h3>
        <button className="trophy-form-close" onClick={close}><X size={16} /></button>
      </div>
      <div className="trophy-form-fields">
        <FormField label="Name" className="trophy-form-wide">
          <input value={form.name} onChange={e => update({ name: e.target.value })} autoFocus />
        </FormField>
        <FormField label="Description" className="trophy-form-wide">
          <input value={form.description} onChange={e => update({ description: e.target.value })} />
        </FormField>
        <FormField label="Type" className="trophy-form-type">
          <TypeButtons selected={form.type} onSelect={type => update({ type })} />
        </FormField>
        <div className="trophy-form-checks">
          <Checkbox label="Earned ✓" checked={form.earned} onChange={earned => update({ earned })} />
          <Checkbox label="Hidden 🔒" checked={form.hidden} onChange={hidden => update({ hidden })} />
        </div>
      </div>
      <div className="trophy-form-buttons">
        <Btn onClick={save}>{isEditing ? 'Save' : 'Add trophy'}</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </Card>
  )
}
