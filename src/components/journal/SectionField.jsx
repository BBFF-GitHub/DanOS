// Internal Components
import { ENERGY_LEVELS, LIST_NUMBERS, MOODS } from '../../utils/journal'

const TEXT_ROWS = 5
const PAGE_ROWS = 16

function ChoiceField({ options, answer, onChange }) {
  return (
    <div className="journal-choices">
      {options.map(({ value, emoji, label }) => (
        <button key={value} className="journal-choice" aria-pressed={answer === value} onClick={() => onChange(value)}>
          <span className="journal-choice-emoji">{emoji}</span>
          <span className="journal-choice-label">{label}</span>
        </button>
      ))}
    </div>
  )
}

function LineField({ section, answer = '', onChange }) {
  return (
    <input
      className="journal-input" value={answer} onChange={e => onChange(e.target.value)} placeholder={section.placeholder}
    />
  )
}

function ListField({ section: { placeholders }, answer = [], onChange }) {
  // Always saves every line, so the ones not filled in yet keep their place
  function setLine(number, text) {
    onChange(LIST_NUMBERS.map(n => n === number ? text : answer[n - 1] || ''))
  }

  return (
    <div className="journal-list">
      {LIST_NUMBERS.map(number => (
        <div key={number} className="journal-list-line">
          <span className="journal-list-number">{number}.</span>
          <input
            className="journal-input" value={answer[number - 1] || ''} onChange={e => setLine(number, e.target.value)}
            placeholder={placeholders?.[number - 1]}
          />
        </div>
      ))}
    </div>
  )
}

function TextField({ section, answer = '', onChange, rows = TEXT_ROWS }) {
  return (
    <textarea
      className="journal-input journal-input-long" rows={rows} value={answer} onChange={e => onChange(e.target.value)}
      placeholder={section.placeholder}
    />
  )
}

const FIELDS = {
  mood: props => <ChoiceField {...props} options={MOODS} />,
  energy: props => <ChoiceField {...props} options={ENERGY_LEVELS} />,
  line: LineField,
  list: ListField,
  text: TextField,
  page: props => <TextField {...props} rows={PAGE_ROWS} />,
}

// The right kind of field for a section
export default function SectionField({ section, answer, onChange }) {
  const Field = FIELDS[section.type]

  return <Field section={section} answer={answer} onChange={onChange} />
}
