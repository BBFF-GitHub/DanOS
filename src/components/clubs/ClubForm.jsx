// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import FormField from '../FormField'

// A labelled box for one of an itemForm's fields. Anything else it's given goes on the box itself.
export function ClubFormField({ name, label, itemForm: { form, update }, className, ...props }) {
  return (
    <FormField label={label} className={className}>
      <input {...props} value={form[name]} onChange={e => update({ [name]: e.target.value })} />
    </FormField>
  )
}

// The card around the game and fixture forms. itemForm comes from useItemForm, and children are its fields.
export default function ClubForm({ title, saveLabel, itemForm: { save, close }, children }) {
  return (
    <Card className="club-form">
      <div className="club-form-header">
        <h3 className="club-form-title">{title}</h3>
        <button className="club-form-close" onClick={close}><X size={16} /></button>
      </div>
      <div className="club-form-fields">{children}</div>
      <div className="club-form-buttons">
        <Btn onClick={save}>{saveLabel}</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </Card>
  )
}
