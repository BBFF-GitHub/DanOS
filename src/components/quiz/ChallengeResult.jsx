// Internal Components
import AnswerReview from './AnswerReview'
import Btn from '../Btn'
import Card from '../Card'
import CloseButton from './CloseButton'
import { describeChallengeResult } from '../../utils/challenges'
import PageHeader from '../PageHeader'

// How the challenges went. game comes from useChallengeGame.
export default function ChallengeResult({ game: { topic, score, total, history, start, setScreen }, onBack }) {
  const { emoji, message } = describeChallengeResult(score, total)

  return (
    <div className="challenge">
      <PageHeader
        title="⚔️ Challenge Results" subtitle={topic.label} action={<CloseButton onClick={() => setScreen('home')} />}
      />
      <Card className="quiz-result">
        <p className="quiz-result-emoji">{emoji}</p>
        <h2 className="quiz-result-heading">{score} / {total}</h2>
        <p className="quiz-result-message">{message}</p>
        <div className="quiz-result-review"><AnswerReview history={history} /></div>
        <div className="quiz-result-buttons">
          <Btn onClick={() => start(topic)}>Play again</Btn>
          <Btn variant="secondary" onClick={onBack}>Change topic</Btn>
        </div>
      </Card>
    </div>
  )
}
