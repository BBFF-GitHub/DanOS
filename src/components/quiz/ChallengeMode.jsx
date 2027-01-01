// Internal Components
import ChallengeGame from './ChallengeGame'
import ChallengeHome from './ChallengeHome'
import ChallengeResult from './ChallengeResult'
import { useChallengeGame } from '../../hooks/useChallengeGame'

// Challenges in the chosen topic. They start straight away, and another topic can be chosen after quitting.
export default function ChallengeMode({ topic, customQuestions, onSaveAttempt, onBack }) {
  const game = useChallengeGame(topic, customQuestions, onSaveAttempt)

  if (game.screen === 'home')
    return <ChallengeHome customQuestions={customQuestions} onStart={game.start} onBack={onBack} />

  if (game.screen === 'result') return <ChallengeResult game={game} onBack={onBack} />

  return <ChallengeGame game={game} />
}
