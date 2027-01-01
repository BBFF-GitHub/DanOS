// External Components
import { useState } from 'react'

// Internal Components
import { addAttempt, createAttempt } from '../utils/quiz'
import ChallengeMode from '../components/quiz/ChallengeMode'
import ManageQuestions from '../components/quiz/ManageQuestions'
import QuizGame from '../components/quiz/QuizGame'
import QuizHome from '../components/quiz/QuizHome'
import QuizResult from '../components/quiz/QuizResult'
import QuizStats from '../components/quiz/QuizStats'
import { useCustomQuestions } from '../hooks/useCustomQuestions'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useQuestionEditor } from '../hooks/useQuestionEditor'
import { useQuizGame } from '../hooks/useQuizGame'

// screen is 'home', 'playing', 'result', 'challenge', 'stats' or 'manage'
export default function QuizPage() {
  const [customQuestions, setCustomQuestions] = useCustomQuestions()
  const [attempts, setAttempts] = useLocalStorage('danos-quiz-stats', [])
  const [screen, setScreen] = useState('home')
  const [mode, setMode] = useState(null)
  const [topic, setTopic] = useState(null)
  const editor = useQuestionEditor(customQuestions, setCustomQuestions)
  const goHome = () => setScreen('home')

  function saveAttempt(details) {
    const attempt = createAttempt(details)

    setAttempts(prev => addAttempt(prev, attempt))
  }

  const game = useQuizGame({
    topic, mode, customQuestions, onSaveAttempt: saveAttempt, onStart: () => setScreen('playing'),
    onFinish: () => setScreen('result'),
  })

  function changeMode(newMode) {
    setMode(newMode)
    setTopic(null)
  }

  function changeSettings() {
    changeMode(null)
    goHome()
  }

  if (screen === 'playing') return <QuizGame game={game} mode={mode} onQuit={goHome} />
  if (screen === 'stats') return <QuizStats attempts={attempts} onClear={() => setAttempts([])} onBack={goHome} />
  if (screen === 'manage') return <ManageQuestions editor={editor} onBack={goHome} />

  if (screen === 'challenge') {
    return (
      <ChallengeMode topic={topic} customQuestions={customQuestions} onSaveAttempt={saveAttempt} onBack={goHome} />
    )
  }

  if (screen === 'result')
    return <QuizResult game={game} mode={mode} onChangeSettings={changeSettings} onOpenStats={() => setScreen('stats')} />

  return (
    <QuizHome
      mode={mode} topic={topic} customQuestions={customQuestions} hasStats={attempts.length > 0}
      onSelectMode={changeMode} onSelectTopic={setTopic}
      onStart={mode?.id === 'challenge' ? () => setScreen('challenge') : game.start} onOpen={setScreen}
    />
  )
}
