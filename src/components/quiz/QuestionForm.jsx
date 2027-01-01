// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import EditorPath from './EditorPath'
import FormField from '../FormField'

const HINT = { name: 'hint', label: 'Hint', placeholder: 'A subtle clue' }
const FACT = { name: 'fact', label: 'Interesting fact', placeholder: 'Shown after answering' }

/** The boxes in each kind of form. They're in two columns, apart from the wide ones. */
const FIELDS = {
  player: [
    { name: 'answer', label: 'Player name (answer) *', placeholder: 'e.g. Thierry Henry' },
    { name: 'nationality', label: 'Nationality', placeholder: 'e.g. French' },
    { name: 'countryCode', label: 'Country code (for flag)', placeholder: 'e.g. fr, gb-eng, ar' },
    { name: 'position', label: 'Position', placeholder: 'e.g. Striker' },
    { name: 'shirts', label: 'Shirt numbers (comma-separated)', placeholder: 'e.g. 14, 12' },
    { name: 'clubs', label: 'Clubs (comma-separated, in order)', placeholder: 'e.g. Monaco, Arsenal, Barcelona' },
    {
      name: 'achievements', label: 'Achievements (one per line)', isLong: true, isWide: true,
      placeholder: 'World Cup 2022\n8× Ballon d\'Or\nChampions League 2015',
    },
    HINT,
    FACT,
  ],
  standard: [
    {
      name: 'question', label: 'Question', isRequired: true, isWide: true,
      placeholder: 'e.g. Who won the 2023 British Grand Prix?',
    },
    { name: 'answer', label: 'Answer', isRequired: true, isWide: true, placeholder: 'e.g. Max Verstappen' },
    { ...HINT, label: 'Hint (optional)' },
    { ...FACT, label: 'Interesting fact (optional)' },
  ],
  team: [
    { name: 'answer', label: 'Squad/team name (answer) *', placeholder: 'e.g. Arsenal Invincibles' },
    { name: 'year', label: 'Year / season', placeholder: 'e.g. 2003-04' },
    { name: 'formation', label: 'Formation', placeholder: 'e.g. 4-3-3' },
    { ...HINT, startsRow: true },
    FACT,
  ],
}

function getFieldClass({ isWide, startsRow }) {
  if (isWide) return 'question-form-wide'

  return startsRow ? 'question-form-new-row' : undefined
}

function QuestionField({ field, value, onChange, autoFocus }) {
  const { name, label, placeholder, isLong, isRequired } = field
  const inputProps = { value, placeholder, onChange: e => onChange({ [name]: e.target.value }) }

  return (
    <FormField
      className={getFieldClass(field)} label={isRequired ? <>{label} <span data-tone="danger">*</span></> : label}
    >
      {isLong
        ? <textarea className="question-form-long" rows={3} {...inputProps} />
        : <input autoFocus={autoFocus} {...inputProps} />}
    </FormField>
  )
}

function getTitle({ isEditing, isEditingBuiltIn }) {
  if (isEditingBuiltIn) return 'Edit built-in question'

  return isEditing ? 'Edit question' : 'Add new question'
}

function getSaveLabel({ kind, isEditing }) {
  if (kind !== 'standard') return 'Save'

  return isEditing ? 'Save changes' : 'Add question'
}

// Adds or edits a question. editor comes from useQuestionEditor.
export default function QuestionForm({ editor }) {
  const { form, kind, isValid, isEditingBuiltIn, update, save, closeForm } = editor

  return (
    <Card className="question-form">
      <h3 className="question-form-title">{getTitle(editor)}</h3>
      {isEditingBuiltIn && (
        <p className="question-form-about">Edits override the built-in. Reset any time to restore the original.</p>
      )}
      {kind === 'team' && <EditorPath />}
      <div className="question-form-fields">
        {FIELDS[kind].map((field, index) => (
          <QuestionField
            key={field.name} field={field} value={form[field.name]} onChange={update} autoFocus={index === 0}
          />
        ))}
      </div>
      <div className="question-form-buttons">
        <Btn onClick={save} disabled={!isValid}>{getSaveLabel(editor)}</Btn>
        <Btn variant="ghost" onClick={closeForm}>Cancel</Btn>
      </div>
    </Card>
  )
}
