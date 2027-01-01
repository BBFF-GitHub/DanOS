// Whether an answer was right, what it should have been if not, and a fact about it
export default function AnswerFeedback({ isCorrect, label, answer, fact }) {
  return (
    <div className="answer-feedback" data-result={isCorrect ? 'correct' : 'wrong'}>
      <p className="answer-feedback-heading">{isCorrect ? '✅ Correct!' : '❌ Not quite'}</p>
      {!isCorrect && answer && <p className="answer-feedback-answer">{label} <strong>{answer}</strong></p>}
      {fact && <p className="answer-feedback-fact">💡 {fact}</p>}
    </div>
  )
}
