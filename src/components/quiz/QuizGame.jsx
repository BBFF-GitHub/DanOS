// External Components
import { ChevronRight } from 'lucide-react'

// Internal Components
import AnswerFeedback from './AnswerFeedback'
import AnswerInput from './AnswerInput'
import Btn from '../Btn'
import Card from '../Card'
import CloseButton from './CloseButton'
import { getTopic } from '../../utils/quiz'
import PageHeader from '../PageHeader'

const MIN_STREAK_SHOWN = 3

function GameProgress({ game: { number, score, streak }, mode }) {
  return (
    <div className="quiz-progress">
      {mode.id === 'quickfire' ? (
        <div className="quiz-progress-bar">
          <div className="bt-meter"><div className="bt-meter__fill" style={{ width: `${((number - 1) / mode.total) * 100}%` }} /></div>
          <p className="quiz-progress-number">Question {number} of {mode.total}</p>
        </div>
      ) : <p className="quiz-progress-count">Question {number}</p>}
      <div className="quiz-scores">
        <span className="quiz-score" data-tone="success">✓ {score}</span>
        {streak >= MIN_STREAK_SHOWN && <span className="quiz-score" data-tone="gold">🔥 {streak}</span>}
      </div>
    </div>
  )
}

function QuestionCard({ game, topic: { emoji, label } }) {
  const { question, answer, isCorrect, isAnswered, isHintShown, isLast } = game

  return (
    <Card className="quiz-question">
      <div className="quiz-question-topic"><span className="quiz-question-emoji">{emoji}</span><span>{label}</span></div>
      <p className="quiz-question-text">{question.question}</p>
      {isHintShown && !isAnswered && <div className="quiz-question-hint">💡 Hint: {question.hint}</div>}
      <div className="quiz-question-answer">
        <AnswerInput
          inputRef={game.inputRef} value={answer} onChange={game.setAnswer} onEnter={game.submit} isCorrect={isCorrect}
          placeholder="Type your answer…"
        />
        {!isAnswered && <Btn onClick={game.submit} disabled={!answer.trim()}>Submit</Btn>}
        {!isAnswered && !isHintShown && <Btn variant="ghost" onClick={game.showHint}>Hint</Btn>}
      </div>
      {isAnswered && (
        <AnswerFeedback isCorrect={isCorrect} label="The answer was:" answer={question.answer} fact={question.fact} />
      )}
      {game.canContinue && (
        <div className="quiz-question-next">
          <Btn onClick={game.next}>{isLast ? 'See results' : 'Next question'} <ChevronRight size={14} /></Btn>
        </div>
      )}
    </Card>
  )
}

// A Quick Fire or Endless game being played. game comes from useQuizGame.
export default function QuizGame({ game, mode, onQuit }) {
  const topic = getTopic(game.question.topicId)

  return (
    <div>
      <PageHeader
        title="🧠 Knowledge Quiz" subtitle={`${topic.label} · ${mode.label}`}
        action={<CloseButton label="Quit" onClick={onQuit} />}
      />
      <GameProgress game={game} mode={mode} />
      <QuestionCard game={game} topic={topic} />
    </div>
  )
}
