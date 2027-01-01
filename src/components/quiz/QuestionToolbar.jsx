// External Components
import { Plus } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { canGenerateQuestions } from '../../utils/questionGenerator'
import { QUESTION_FILTERS } from '../../utils/quizQuestions'
import QuestionGenerator from './QuestionGenerator'

// editor comes from useQuestionEditor
export default function QuestionToolbar({ editor: { topic, filter, setFilter, editCount, openNew, addQuestions } }) {
  return (
    <div className="question-toolbar">
      <Btn size="sm" onClick={openNew}><Plus size={13} /> Add question</Btn>
      {canGenerateQuestions(topic.id) && <QuestionGenerator topicId={topic.id} onAdd={addQuestions} />}
      {editCount > 0 && (
        <span className="question-toolbar-edits">✏️ {editCount} built-in question{editCount === 1 ? '' : 's'} edited</span>
      )}
      <div className="question-filters">
        {QUESTION_FILTERS.map(({ value, label }) => (
          <button key={value} className="question-filter" aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
