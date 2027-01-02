// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { CUSTOM_FREQUENCY, FREQUENCIES, HABIT_COLOURS, HABIT_EMOJIS, WEEKDAYS } from '../../utils/habits'
import FormField from '../FormField'

function EmojiChoices({ selected, onSelect }) {
  return (
    <div className="habit-form-emojis">
      {HABIT_EMOJIS.map(emoji => (
        <button
          key={emoji} className="habit-form-emoji" aria-pressed={selected === emoji} onClick={() => onSelect(emoji)}
        >
          {emoji}
        </button>
      ))}
    </div>
  )
}

function ColourChoices({ selected, onSelect }) {
  return (
    <div className="habit-form-choices">
      {HABIT_COLOURS.map(colour => (
        <button
          key={colour} className="habit-form-colour" data-habit-colour={colour} aria-label={colour}
          aria-pressed={selected === colour} onClick={() => onSelect(colour)}
        />
      ))}
    </div>
  )
}

function FrequencyChoices({ selected, onSelect }) {
  return (
    <div className="habit-form-choices">
      {FREQUENCIES.map(({ value, label }) => (
        <button key={value} className="habit-form-frequency" aria-pressed={selected === value} onClick={() => onSelect(value)}>
          {label}
        </button>
      ))}
    </div>
  )
}

function DayChoices({ colour, selected, onChange }) {
  function toggle(number) {
    onChange(selected.includes(number) ? selected.filter(n => n !== number) : [...selected, number].sort())
  }

  return (
    <div className="habit-form-days" data-habit-colour={colour}>
      {WEEKDAYS.map(({ number, name }) => (
        <button
          key={number} className="habit-form-day" aria-label={name} aria-pressed={selected.includes(number)}
          onClick={() => toggle(number)}
        >
          {name[0]}
        </button>
      ))}
    </div>
  )
}

// habitForm comes from useHabits
export default function HabitForm({ habitForm: { form, update, save, close, isEditing } }) {
  const { name, emoji, colour, freq, days, note } = form

  return (
    <Card className="habit-form">
      <h3 className="habit-form-title">{isEditing ? 'Edit habit / goal' : 'New habit / goal'}</h3>
      <div className="habit-form-fields">
        <FormField label="Habit / goal name *">
          <input
            className="habit-form-input" value={name} onChange={e => update({ name: e.target.value })} autoFocus
            onKeyDown={e => e.key === 'Enter' && save()} placeholder="e.g. Morning run, Read 20 pages, Save £200/month…"
          />
        </FormField>
        <div className="habit-form-looks">
          <FormField label="Icon" className="habit-form-picker">
            <EmojiChoices selected={emoji} onSelect={choice => update({ emoji: choice })} />
          </FormField>
          <FormField label="Colour" className="habit-form-picker">
            <ColourChoices selected={colour} onSelect={choice => update({ colour: choice })} />
          </FormField>
        </div>
        <FormField label="Frequency" className="habit-form-picker">
          <FrequencyChoices selected={freq} onSelect={choice => update({ freq: choice })} />
          {freq === CUSTOM_FREQUENCY && (
            <DayChoices colour={colour} selected={days} onChange={choices => update({ days: choices })} />
          )}
        </FormField>
        <FormField label="Note / why (optional)">
          <input
            className="habit-form-input" value={note} onChange={e => update({ note: e.target.value })}
            placeholder="Your motivation for this habit or goal…"
          />
        </FormField>
        <div className="habit-form-buttons">
          <Btn onClick={save} disabled={!name.trim()}>{isEditing ? 'Save changes' : 'Add habit / goal'}</Btn>
          <Btn variant="ghost" onClick={close}>Cancel</Btn>
        </div>
      </div>
    </Card>
  )
}
