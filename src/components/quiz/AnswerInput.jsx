const RESULTS = new Map([[true, 'correct'], [false, 'wrong']])

// A box to type an answer in. isCorrect is null until it's been answered, when the box locks and shows how it went.
export default function AnswerInput({ inputRef, value, onChange, onEnter, isCorrect, placeholder, list }) {
  return (
    <input
      className="answer-input" ref={inputRef} value={value} onChange={e => onChange(e.target.value)}
      onKeyDown={e => e.key === 'Enter' && onEnter?.()} placeholder={placeholder} list={list} disabled={isCorrect !== null}
      data-result={RESULTS.get(isCorrect)}
    />
  )
}
