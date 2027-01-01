// Internal Components
import { ENERGY_LEVELS, LIST_NUMBERS, MOODS } from '../../utils/journal'

const NO_ANSWER = '-'

function ChoiceAnswer({ options, answer }) {
  const choice = options.find(o => o.value === answer)

  return (
    <p className="journal-chosen">
      {choice?.emoji || NO_ANSWER} <span className="journal-chosen-label">{choice?.label}</span>
    </p>
  )
}

function TextAnswer({ answer }) {
  return <p className={answer ? 'journal-answer' : 'journal-answer is-empty'}>{answer || NO_ANSWER}</p>
}

function ListAnswer({ answer }) {
  return (
    <div className="journal-list">
      {LIST_NUMBERS.map(number => <TextAnswer key={number} answer={answer?.[number - 1]} />)}
    </div>
  )
}

const ANSWERS = {
  mood: props => <ChoiceAnswer {...props} options={MOODS} />,
  energy: props => <ChoiceAnswer {...props} options={ENERGY_LEVELS} />,
  line: TextAnswer,
  list: ListAnswer,
  text: TextAnswer,
  page: TextAnswer,
}

// What was saved for a section, to read rather than change
export default function SectionAnswer({ section, answer }) {
  const Answer = ANSWERS[section.type]

  return <Answer answer={answer} />
}
