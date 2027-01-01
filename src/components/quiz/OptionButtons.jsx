const RESULT_MARKS = { correct: '✓ ', wrong: '✗ ' }

/** How an option went once it's been answered. The right one always shows, and the chosen one if it was wrong. */
function getResult(option, { correct, selected, isAnswered }) {
  if (!isAnswered) return undefined
  if (option === correct) return 'correct'

  return option === selected ? 'wrong' : undefined
}

// Multiple choice. Once it's been answered, the buttons show which was right.
export default function OptionButtons({ options, correct, selected, isAnswered, onSelect }) {
  return (
    <div className="challenge-options">
      {options.map(option => {
        const result = getResult(option, { correct, selected, isAnswered })

        return (
          <button
            key={option} className="challenge-option" aria-pressed={option === selected} aria-disabled={isAnswered}
            data-result={result} onClick={() => !isAnswered && onSelect(option)}
          >
            {RESULT_MARKS[result]}{option}
          </button>
        )
      })}
    </div>
  )
}
