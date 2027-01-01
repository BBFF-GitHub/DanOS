// External Components
import { ChevronRight } from 'lucide-react'

// Internal Components
import AnswerFeedback from './AnswerFeedback'
import Btn from '../Btn'
import Card from '../Card'
import { CHALLENGE_PROMPTS } from '../../utils/challenges'
import ChallengeAnswer from './ChallengeAnswer'
import CloseButton from './CloseButton'
import Formation from './Formation'
import PageHeader from '../PageHeader'
import PlayerProfile from './PlayerProfile'

function ChallengeCard({ game }) {
  const { topic, challenge, isCorrect, isAnswered } = game

  return (
    <Card className="challenge-card">
      <div className="quiz-question-topic">
        <span className="quiz-question-emoji">{topic.emoji}</span><span>{CHALLENGE_PROMPTS[challenge.type]}</span>
      </div>
      {challenge.question && <p className="challenge-question">{challenge.question}</p>}
      {challenge.profile && <PlayerProfile profile={challenge.profile} />}
      {challenge.lineup && <Formation challenge={challenge} />}
      <ChallengeAnswer game={game} />
      {!isAnswered && challenge.hint && <p className="challenge-hint">💡 {challenge.hint}</p>}
      {isAnswered && (
        <AnswerFeedback isCorrect={isCorrect} label="Answer:" answer={challenge.answer} fact={challenge.fact} />
      )}
      <div className="challenge-buttons">
        {isAnswered ? (
          <>
            <Btn onClick={game.next}>Next challenge <ChevronRight size={14} /></Btn>
            <Btn variant="ghost" size="sm" onClick={() => game.setScreen('result')}>See results</Btn>
          </>
        ) : <Btn onClick={game.submit} disabled={!game.canSubmit}>Submit answer</Btn>}
      </div>
    </Card>
  )
}

// A challenge being played. game comes from useChallengeGame.
export default function ChallengeGame({ game }) {
  const { topic, challenge, isAnswered, score, total } = game

  return (
    <div className="challenge" data-type={challenge.type}>
      <PageHeader
        title="⚔️ Challenge Mode" subtitle={topic.label}
        action={<CloseButton label="Quit" onClick={() => game.setScreen('home')} />}
      />
      <div className="challenge-progress">
        <span className="quiz-progress-count">Challenge {isAnswered ? total : total + 1}</span>
        <span className="challenge-score" data-tone="success">✓ {score}</span>
      </div>
      <ChallengeCard game={game} />
    </div>
  )
}
