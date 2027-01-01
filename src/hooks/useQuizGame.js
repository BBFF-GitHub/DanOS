// External Components
import { useRef, useState } from 'react'

// Internal Components
import { checkAnswer, pickQuestion } from '../utils/quiz'

/** How long a wrong answer stays up before an endless game ends */
const GAME_OVER_DELAY_MS = 2200

/** Gives the question time to appear before its box is focused */
const FOCUS_DELAY_MS = 50

const NEW_GAME = { question: null, number: 1, score: 0, streak: 0, usedKeys: new Set(), history: [] }

// isCorrect is null until the question has been answered
const NEW_TURN = { answer: '', isHintShown: false, isCorrect: null }

// A Quick Fire or Endless game. onSaveAttempt gets the final score, and onStart and onFinish change the screen.
export function useQuizGame({ topic, mode, customQuestions, onSaveAttempt, onStart, onFinish }) {
  const [game, setGame] = useState(NEW_GAME)
  const [turn, setTurn] = useState(NEW_TURN)
  const inputRef = useRef(null)
  const { question, number, score, streak, usedKeys, history } = game
  const isAnswered = turn.isCorrect !== null
  const isLast = number >= mode?.total
  const updateTurn = changes => setTurn(prev => ({ ...prev, ...changes }))

  function ask(nextGame) {
    setGame(nextGame)
    setTurn(NEW_TURN)
    setTimeout(() => inputRef.current?.focus(), FOCUS_DELAY_MS)
  }

  function start() {
    const firstQuestion = pickQuestion(topic.id, NEW_GAME.usedKeys, customQuestions)
    if (!firstQuestion) return

    ask({ ...NEW_GAME, question: firstQuestion })
    onStart()
  }

  function finish(total) {
    onSaveAttempt({ topic, modeId: mode.id, score, total })
    onFinish()
  }

  function submit() {
    if (!turn.answer.trim() || isAnswered) return

    const isCorrect = checkAnswer(turn.answer, question.answer)
    const isGameOver = !isCorrect && mode.id === 'endless'
    const answered = { number, question: question.question, answer: question.answer, userAnswer: turn.answer, isCorrect }
    const streakAfterWrong = isGameOver ? streak : 0

    updateTurn({ isCorrect })
    setGame({
      ...game, history: [...history, answered], score: isCorrect ? score + 1 : score,
      streak: isCorrect ? streak + 1 : streakAfterWrong,
    })
    if (isGameOver) setTimeout(() => finish(history.length + 1), GAME_OVER_DELAY_MS)
  }

  function next() {
    if (isLast) return finish(mode.total)

    const nextUsedKeys = new Set(usedKeys).add(question.key)
    const nextQuestion = pickQuestion(topic.id, nextUsedKeys, customQuestions)
    if (!nextQuestion) return onFinish()

    ask({ ...game, question: nextQuestion, number: number + 1, usedKeys: nextUsedKeys })
  }

  return {
    question, number, score, streak, history, inputRef, isAnswered, isLast, start, submit, next, ...turn,
    canContinue: isAnswered && (turn.isCorrect || mode.id !== 'endless'),
    setAnswer: answer => updateTurn({ answer }),
    showHint: () => updateTurn({ isHintShown: true }),
  }
}
