// External Components
import { Check, X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { describeGenerated } from '../../utils/questionGenerator'
import { useQuestionGenerator } from '../../hooks/useQuestionGenerator'

function GeneratedQuestion({ item: { question, isSelected }, onToggle }) {
  const { title, detail, answer } = describeGenerated(question)

  return (
    <div className="generated-question" data-selected={isSelected} onClick={onToggle}>
      <div className="generated-question-tick">{isSelected && <Check size={10} />}</div>
      <div className="generated-question-text">
        <p className="generated-question-title">{title}</p>
        {detail && <p className="generated-question-detail">{detail}</p>}
        {answer && <p className="generated-question-answer">✓ {answer}</p>}
      </div>
    </div>
  )
}

function ReviewDialog({ generator: { review, selectedCount, generate, addSelected, close, toggle } }) {
  return (
    <div className="bt-modal">
      <div className="bt-modal__panel generator-dialog">
        <div className="generator-dialog-header">
          <h3 className="generator-dialog-title">✨ AI Generated  -  Review & Add</h3>
          <button className="generator-dialog-close" onClick={close}><X size={16} /></button>
        </div>
        <p className="generator-dialog-about">
          Tick the ones you want to add. Always review AI answers before saving  -  they may need corrections.
        </p>
        <div className="generated-questions">
          {review.map(item => <GeneratedQuestion key={item.id} item={item} onToggle={() => toggle(item.id)} />)}
        </div>
        <div className="generator-dialog-buttons">
          <Btn onClick={addSelected} disabled={selectedCount === 0}>Add {selectedCount} selected</Btn>
          <Btn variant="ghost" onClick={generate}>Regenerate</Btn>
          <Btn variant="ghost" onClick={close}>Cancel</Btn>
        </div>
      </div>
    </div>
  )
}

// Asks Claude for new questions, which are looked over before they're added
export default function QuestionGenerator({ topicId, onAdd }) {
  const generator = useQuestionGenerator(topicId, onAdd)
  const { review, error, isGenerating, generate } = generator

  return (
    <div className="generator">
      <Btn size="sm" variant="secondary" onClick={generate} disabled={isGenerating}>
        {isGenerating ? '⟳ Generating...' : '✨ Generate with AI'}
      </Btn>
      {error && <p className="generator-error">{error}</p>}
      {review && <ReviewDialog generator={generator} />}
    </div>
  )
}
