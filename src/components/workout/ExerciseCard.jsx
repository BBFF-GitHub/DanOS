// External Components
import { ChevronDown, ChevronRight, ExternalLink } from 'lucide-react'
import { useState } from 'react'

// Internal Components
import Card from '../Card'
import { DIFFICULTY_LABELS, getVideoSearchUrl, TYPE_LABELS } from '../../utils/exercises'

function ExerciseDetails({ exercise }) {
  const { equipment, muscles } = exercise

  return (
    <div className="exercise-details">
      <div className="exercise-details-text">
        <p className="exercise-equipment"><strong>Equipment:</strong> {equipment}</p>
        <div className="exercise-muscles">
          {muscles.map(muscle => <span key={muscle} className="exercise-muscle">{muscle}</span>)}
        </div>
      </div>
      <a
        href={getVideoSearchUrl(exercise)} target="_blank" rel="noreferrer"
        className="bt-btn bt-btn--sm bt-btn--youtube exercise-video"
      >
        <ExternalLink size={12} /> Watch on YouTube
      </a>
    </div>
  )
}

// An exercise, which opens to show its equipment and a link to videos of it
export default function ExerciseCard({ exercise }) {
  const [isOpen, setIsOpen] = useState(false)
  const { name, muscles, type, difficulty } = exercise
  const Chevron = isOpen ? ChevronDown : ChevronRight

  return (
    <Card className="exercise">
      <div className={`exercise-header ${isOpen ? 'is-open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        <Chevron className="exercise-chevron" size={13} />
        <div className="exercise-text">
          <p className="exercise-name">{name}</p>
          <p className="exercise-summary">{muscles.join(' · ')}</p>
        </div>
        <span className="exercise-tag" data-exercise-type={type}>{TYPE_LABELS[type]}</span>
        <span className="exercise-tag" data-difficulty={difficulty}>{DIFFICULTY_LABELS[difficulty]}</span>
      </div>
      {isOpen && <ExerciseDetails exercise={exercise} />}
    </Card>
  )
}
