// External Components
import { Trophy } from 'lucide-react'

// Internal Components
import AnswerReview from './AnswerReview'
import Btn from '../Btn'
import Card from '../Card'
import { describeResult } from '../../utils/quiz'
import PageHeader from '../PageHeader'

// How a Quick Fire or Endless game went. game comes from useQuizGame.
export default function QuizResult({ game: { score, history, start }, mode, onChangeSettings, onOpenStats }) {
  const { emoji, heading, message } = describeResult(mode, score)

  return (
    <div>
      <PageHeader title="🧠 Knowledge Quiz" subtitle="Results" />
      <Card className="quiz-result">
        <p className="quiz-result-emoji">{emoji}</p>
        <h2 className="quiz-result-heading">{heading}</h2>
        <p className="quiz-result-message">{message}</p>
        {history.length > 0 && (
          <div className="quiz-result-review">
            <p className="quiz-result-review-heading">Review</p>
            <AnswerReview history={history} />
          </div>
        )}
        <div className="quiz-result-buttons">
          <Btn onClick={start}>Play again</Btn>
          <Btn variant="secondary" onClick={onChangeSettings}>Change settings</Btn>
          <Btn variant="ghost" onClick={onOpenStats}><Trophy size={13} /> Stats</Btn>
        </div>
      </Card>
    </div>
  )
}
