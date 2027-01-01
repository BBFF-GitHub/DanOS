// Internal Components
import AnswerInput from './AnswerInput'
import OptionButtons from './OptionButtons'
import PodiumAnswer from './PodiumAnswer'

function getPlaceholder({ type, national }) {
  if (type === 'player_profile') return 'Type the player\'s name...'
  if (type !== 'formation') return 'Type your answer...'

  return national ? 'Type the national team…' : 'Type the club or squad name…'
}

// The right way to answer each type of challenge. game comes from useChallengeGame.
export default function ChallengeAnswer({ game: { challenge, answer, isCorrect, inputRef, setAnswer, submit } }) {
  if (challenge.type === 'podium') {
    return (
      <PodiumAnswer
        names={answer} positions={challenge.positions} isAnswered={isCorrect !== null} inputRef={inputRef} onChange={setAnswer}
      />
    )
  }

  if (challenge.type === 'multi') {
    return (
      <OptionButtons
        options={challenge.options} correct={challenge.answer} selected={answer} isAnswered={isCorrect !== null}
        onSelect={setAnswer}
      />
    )
  }

  return (
    <div className="challenge-text">
      <AnswerInput
        inputRef={inputRef} value={answer} onChange={setAnswer} onEnter={submit} isCorrect={isCorrect}
        placeholder={getPlaceholder(challenge)}
      />
    </div>
  )
}
