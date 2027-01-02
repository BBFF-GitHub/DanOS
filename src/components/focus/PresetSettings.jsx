// External Components
import { Plus, Trash2 } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { EMPTY_PRESET } from '../../utils/focusTimer'
import FormField from '../FormField'

const NUMBER_FIELDS = [
  { name: 'work', label: 'Focus (min)' },
  { name: 'rest', label: 'Short break' },
  { name: 'long', label: 'Long break' },
  { name: 'rounds', label: 'Rounds' },
]

function PresetForm({ form, onChange, onAdd }) {
  const isValid = form.label.trim() !== ''
  const update = changes => onChange({ ...form, ...changes })

  function save() {
    onAdd(form)
    onChange(EMPTY_PRESET)
  }

  return (
    <div className="focus-preset-form">
      <input
        className="focus-preset-input" value={form.label} onChange={e => update({ label: e.target.value })}
        placeholder="Preset name"
      />
      <div className="focus-preset-numbers">
        {NUMBER_FIELDS.map(({ name, label }) => (
          <FormField key={name} label={label}>
            <input
              className="focus-preset-input focus-preset-number" type="number" value={form[name]}
              onChange={e => update({ [name]: parseInt(e.target.value) || 0 })}
            />
          </FormField>
        ))}
      </div>
      <Btn size="sm" onClick={save} disabled={!isValid}><Plus size={13} /> Add preset</Btn>
    </div>
  )
}

// The user's own presets, and a form for adding more. The page keeps the form, so hiding the settings doesn't clear it.
export default function PresetSettings({ presets, form, onChange, onAdd, onDelete }) {
  return (
    <Card>
      <h3 className="focus-heading">Custom preset</h3>
      <PresetForm form={form} onChange={onChange} onAdd={onAdd} />
      {presets.length > 0 && (
        <div className="focus-saved-presets">
          {presets.map(({ id, label, work, rest }) => (
            <div key={id} className="focus-saved-preset">
              <span className="focus-saved-preset-text">{label}  -  {work}m focus / {rest}m break</span>
              <button className="focus-saved-preset-delete" onClick={() => onDelete(id)}><Trash2 size={12} /></button>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
