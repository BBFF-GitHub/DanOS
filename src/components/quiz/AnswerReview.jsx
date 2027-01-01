// Every question from a game that's just finished, with how each one went
export default function AnswerReview({ history }) {
  return (
    <div className="answer-review">
      {history.map(({ number, question, answer, userAnswer, isCorrect }) => (
        <div key={number} className="answer-review-item" data-result={isCorrect ? 'correct' : 'wrong'}>
          <span className="answer-review-icon">{isCorrect ? '✅' : '❌'}</span>
          <div className="answer-review-text">
            <p className="answer-review-question">{question}</p>
            <p className="answer-review-answer">
              Answer: <strong>{answer}</strong>{!isCorrect && <> · You said: <em>{userAnswer}</em></>}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
