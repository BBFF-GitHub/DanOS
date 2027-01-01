// Internal Components
import { CHALLENGE_TOPICS, describeTopicSize } from '../../utils/quiz'
import CloseButton from './CloseButton'
import PageHeader from '../PageHeader'

export default function ChallengeHome({ customQuestions, onStart, onBack }) {
  return (
    <div>
      <PageHeader
        title="⚔️ Challenge Mode" subtitle="Podiums, multi-choice, player & team guessers"
        action={<CloseButton onClick={onBack} />}
      />
      <div className="challenge-topics">
        {CHALLENGE_TOPICS.map(t => (
          <button key={t.id} className="challenge-topic" data-topic={t.id} onClick={() => onStart(t)}>
            <span className="challenge-topic-emoji">{t.emoji}</span>
            <div>
              <p className="challenge-topic-label">{t.label}</p>
              <p className="challenge-topic-description">
                {t.description} · {describeTopicSize(t.id, true, customQuestions)}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
