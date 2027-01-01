// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { getPickMeUpKind, PICK_ME_UP_KINDS } from '../../utils/pickMeUps'
import VerseSearch from './VerseSearch'

function KindButtons({ selected, onSelect }) {
  return (
    <div className="pick-me-up-form-kinds">
      {PICK_ME_UP_KINDS.map(({ value, label }) => (
        <button key={value} className="pick-me-up-form-kind" aria-pressed={selected === value} onClick={() => onSelect(value)}>
          {label}
        </button>
      ))}
    </div>
  )
}

function TextFields({ pickMeUpForm: { type, form, update, save, close } }) {
  const { textHint, sourceHint } = getPickMeUpKind(type)

  return (
    <div className="pick-me-up-form-fields">
      <textarea value={form.text} onChange={e => update({ text: e.target.value })} placeholder={textHint} rows={3} />
      <input value={form.source} onChange={e => update({ source: e.target.value })} placeholder={sourceHint} />
      <div className="pick-me-up-form-buttons">
        <Btn onClick={save}>Save</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </div>
  )
}

// Adds a pick-me-up. Verses are looked up, and anything else is typed in. pickMeUpForm comes from usePickMeUpForm.
export default function PickMeUpForm({ pickMeUpForm }) {
  const { type, setType, add, close } = pickMeUpForm

  return (
    <Card className="pick-me-up-form">
      <div className="pick-me-up-form-header">
        <KindButtons selected={type} onSelect={setType} />
        <button className="pick-me-up-form-close" onClick={close}><X size={16} /></button>
      </div>
      {type === 'bible' ? <VerseSearch onAdd={add} /> : <TextFields pickMeUpForm={pickMeUpForm} />}
    </Card>
  )
}
