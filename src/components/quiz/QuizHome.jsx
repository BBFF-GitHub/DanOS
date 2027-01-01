// External Components
import { BookOpen, Trophy } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { CHALLENGE_TOPICS, describeTopicSize, MODES, QUIZ_TOPICS, TOTAL_QUESTIONS } from '../../utils/quiz'
import PageHeader from '../PageHeader'
import QuizOption from './QuizOption'

function HomeActions({ hasStats, onOpen }) {
  return (
    <div className="quiz-actions">
      {hasStats && <Btn variant="secondary" size="sm" onClick={() => onOpen('stats')}><Trophy size={13} /> Stats</Btn>}
      <Btn variant="secondary" size="sm" onClick={() => onOpen('manage')}><BookOpen size={13} /> Manage questions</Btn>
    </div>
  )
}

// Choosing a mode, then a topic. onOpen goes to another screen.
export default function QuizHome({
  mode, topic, customQuestions, hasStats, onSelectMode, onSelectTopic, onStart, onOpen,
}) {
  const isChallenge = mode?.id === 'challenge'
  const topics = isChallenge ? CHALLENGE_TOPICS : QUIZ_TOPICS

  return (
    <div>
      <PageHeader
        title="🧠 Knowledge Quiz" subtitle={`${TOTAL_QUESTIONS} questions · works offline`}
        action={<HomeActions hasStats={hasStats} onOpen={onOpen} />}
      />
      <Card className="quiz-step">
        <h3 className="quiz-step-heading">1. Choose a game mode</h3>
        <div className="quiz-modes">
          {MODES.map(m => (
            <QuizOption
              key={m.id} option={m} description={m.description} isSelected={mode?.id === m.id} onSelect={() => onSelectMode(m)}
            />
          ))}
        </div>
      </Card>
      {mode && (
        <Card className="quiz-step">
          <h3 className="quiz-step-heading">2. Choose a topic</h3>
          <div className="quiz-topics">
            {topics.map(t => (
              <QuizOption
                key={t.id} option={t} topicId={t.id}
                description={`${t.description} · ${describeTopicSize(t.id, isChallenge, customQuestions)}`}
                isSelected={topic?.id === t.id} onSelect={() => onSelectTopic(t)}
              />
            ))}
          </div>
        </Card>
      )}
      {topic && (
        <div className="quiz-start">
          <Btn className="quiz-start-button" onClick={onStart}>
            {isChallenge ? `Start ${topic.label} challenges →` : 'Start Quiz →'}
          </Btn>
        </div>
      )}
    </div>
  )
}
