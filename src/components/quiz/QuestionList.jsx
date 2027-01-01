// External Components
import { Pencil, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { isChallengeTopic } from '../../utils/quizQuestions'

function DualButton({ isDual, onToggle }) {
  return (
    <button
      className="question-dual" aria-pressed={isDual} onClick={onToggle}
      title={isDual ? 'Remove from Quickfire/Endless' : 'Add to Quickfire/Endless'}
    >
      {isDual ? '⚡QF' : '+QF'}
    </button>
  )
}

function QuestionActions({ question, canBeDual, editor: { openEdit, deleteQuestion, resetEdit, toggleDual } }) {
  const { index, dual, isCustom, isEdited } = question

  if (isCustom) {
    return (
      <div className="question-actions">
        <button className="question-action" title="Edit" onClick={() => openEdit(question)}><Pencil size={13} /></button>
        <button className="question-action question-delete" title="Delete" onClick={() => deleteQuestion(index)}>
          <Trash2 size={13} />
        </button>
      </div>
    )
  }

  return (
    <div className="question-actions">
      {canBeDual && <DualButton isDual={Boolean(dual)} onToggle={() => toggleDual(question)} />}
      <button className="question-action" title="Edit answer" onClick={() => openEdit(question)}><Pencil size={13} /></button>
      {isEdited && (
        <button className="question-reset" title="Reset to original" onClick={() => resetEdit(index)}>Reset</button>
      )}
    </div>
  )
}

function QuestionRow({ question, canBeDual, editor }) {
  const { question: text, answer, hint, dual, isCustom, isEdited } = question

  return (
    <div className="question">
      <div className="question-details">
        <div className="question-heading">
          {isCustom && <span className="question-label" data-label="custom">Custom</span>}
          {isEdited && <span className="question-label" data-label="edited">Edited</span>}
          {canBeDual && !isCustom && dual && <span className="question-label" data-label="dual">Also in Quickfire</span>}
          <p className="question-text">{text}</p>
        </div>
        <p className="question-answer">✓ {answer}</p>
        {hint && <p className="question-hint">💡 {hint}</p>}
      </div>
      <QuestionActions question={question} canBeDual={canBeDual} editor={editor} />
    </div>
  )
}

// editor comes from useQuestionEditor
export default function QuestionList({ editor }) {
  const { topic, filter, questions } = editor
  const canBeDual = isChallengeTopic(topic.id)
  const emptyMessage = filter === 'custom' ? 'No custom questions yet  -  add one above.' : 'No questions found.'

  return (
    <Card className="question-list">
      <div className="question-list-scroll">
        {questions.length === 0 && <p className="question-list-empty">{emptyMessage}</p>}
        {questions.map(q => <QuestionRow key={q.key} question={q} canBeDual={canBeDual} editor={editor} />)}
      </div>
    </Card>
  )
}
