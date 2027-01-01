// External Components
import { X } from 'lucide-react'

// Internal Components
import { ACTIVITY_TYPES, EFFORT_LABELS } from '../../utils/fitness'
import Btn from '../Btn'
import Card from '../Card'
import FormField from '../FormField'

function TypePicker({ selected, onSelect }) {
  return (
    <div className="activity-form-types">
      {ACTIVITY_TYPES.map(({ value, label, emoji }) => (
        <button
          key={value} className="activity-form-type" data-activity={value} aria-pressed={selected === value}
          onClick={() => onSelect(value)}
        >
          {emoji} {label}
        </button>
      ))}
    </div>
  )
}

function EffortField({ effort, onChange }) {
  const label = <>Effort: <span className="activity-form-effort-level" data-effort={effort}>{EFFORT_LABELS[effort]}</span></>

  return (
    <FormField label={label} className="activity-form-effort">
      <input
        type="range" min="1" max="5" className="activity-form-effort-slider" data-effort={effort} value={effort}
        onChange={e => onChange(Number(e.target.value))}
      />
    </FormField>
  )
}

// Logs or edits an activity. Strava saves 0 for figures it doesn't have, which show as empty here.
export default function ActivityForm({ activityForm: { form, update, save, close, isEditing } }) {
  return (
    <Card className="activity-form">
      <div className="activity-form-header">
        <h3 className="activity-form-title">{isEditing ? 'Edit activity' : 'Log activity'}</h3>
        <button className="activity-form-close" onClick={close}><X size={16} /></button>
      </div>
      <TypePicker selected={form.type} onSelect={type => update({ type })} />
      <div className="activity-form-fields">
        <FormField label="Date">
          <input type="date" value={form.date} onChange={e => update({ date: e.target.value })} />
        </FormField>
        <FormField label="Duration (mins)">
          <input
            type="number" value={form.duration || ''} onChange={e => update({ duration: e.target.value })} placeholder="45"
          />
        </FormField>
        <div className="activity-form-distance">
          <FormField label="Distance" className="activity-form-distance-amount">
            <input
              type="number" step="0.01" value={form.distance || ''} onChange={e => update({ distance: e.target.value })}
              placeholder="5.0"
            />
          </FormField>
          <FormField label="Unit" className="activity-form-distance-unit">
            <select value={form.distanceUnit} onChange={e => update({ distanceUnit: e.target.value })}>
              <option value="km">km</option>
              <option value="mi">mi</option>
            </select>
          </FormField>
        </div>
        <FormField label="Calories">
          <input
            type="number" value={form.calories || ''} onChange={e => update({ calories: e.target.value })} placeholder="350"
          />
        </FormField>
        <EffortField effort={form.effort} onChange={effort => update({ effort })} />
        <FormField label="Notes" className="activity-form-notes">
          <input value={form.notes} onChange={e => update({ notes: e.target.value })} placeholder="How did it go?" />
        </FormField>
      </div>
      <div className="activity-form-buttons">
        <Btn onClick={save}>{isEditing ? 'Save changes' : 'Log it'}</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </Card>
  )
}
