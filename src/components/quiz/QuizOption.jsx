// External Components
import { Check } from 'lucide-react'

// A mode or topic to choose. Topics have a topicId, which sets their colour.
export default function QuizOption({ option: { emoji, label }, description, topicId, isSelected, onSelect }) {
  return (
    <button className="quiz-option" data-topic={topicId} aria-pressed={isSelected} onClick={onSelect}>
      <span className="quiz-option-emoji">{emoji}</span>
      <div className="quiz-option-text">
        <p className="quiz-option-label">{label}</p>
        <p className="quiz-option-description">{description}</p>
      </div>
      {isSelected && <Check className="quiz-option-tick" size={14} />}
    </button>
  )
}
