// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import FormField from '../FormField'
import { PROJECT_COLOURS, STATUSES } from '../../utils/projects'

function ColourPicker({ selected, onSelect }) {
  return (
    <div className="project-form-colours">
      {PROJECT_COLOURS.map(colour => (
        <button
          key={colour} className="project-form-colour" data-project-colour={colour} aria-label={colour}
          aria-pressed={selected === colour} onClick={() => onSelect(colour)}
        />
      ))}
    </div>
  )
}

export default function ProjectForm({ projectForm: { form, update, save, close, isEditing } }) {
  return (
    <Card className="project-form">
      <div className="project-form-header">
        <h3 className="project-form-title">{isEditing ? 'Edit project' : 'New project'}</h3>
        <button className="project-form-close" onClick={close}><X size={16} /></button>
      </div>
      <div className="project-form-fields">
        <div className="project-form-heading">
          <FormField label="Icon" className="project-form-icon">
            <input value={form.emoji} onChange={e => update({ emoji: e.target.value })} />
          </FormField>
          <FormField label="Name" className="project-form-name">
            <input value={form.name} onChange={e => update({ name: e.target.value })} placeholder="Project name" autoFocus />
          </FormField>
        </div>
        <FormField label="Status">
          <select value={form.status} onChange={e => update({ status: e.target.value })}>
            {STATUSES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </FormField>
        <FormField label="Description" className="project-form-wide">
          <input
            value={form.description} onChange={e => update({ description: e.target.value })}
            placeholder="What is this project?"
          />
        </FormField>
        <FormField label="URL" className="project-form-wide">
          <input value={form.url} onChange={e => update({ url: e.target.value })} placeholder="https://…" />
        </FormField>
        <FormField label="Tags (comma separated)">
          <input value={form.tags} onChange={e => update({ tags: e.target.value })} placeholder="Gaming, Football, F1" />
        </FormField>
        <FormField label="Colour" className="project-form-colour-field">
          <ColourPicker selected={form.colour} onSelect={colour => update({ colour })} />
        </FormField>
      </div>
      <div className="project-form-buttons">
        <Btn onClick={save}>{isEditing ? 'Save changes' : 'Add project'}</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </Card>
  )
}
