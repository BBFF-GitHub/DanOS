// External Components
import { useRef, useState } from 'react'

// Internal Components
import { describeChallenge, getEmptyAnswer, isAnswerComplete, isChallengeCorrect } from '../utils/challenges'
import { getChallenges, pickRandom, shuffle } from '../utils/quiz'

/** Gives the challenge time to appear before its box is focused */
const FOCUS_DELAY_MS = 50

// What changes with each challenge. isCorrect is null until it's been answered.
function createTurn(challenge) {
  const { options } = challenge
  const shown = options ? { ...challenge, options: shuffle(options) } : challenge

  return { challenge: shown, answer: getEmptyAnswer(challenge), isCorrect: null }
}

function createGame(topic, customQuestions) {
  const challenges = getChallenges(topic.id, customQuestions)
  const challenge = pickRandom(challenges)

  return { ...createTurn(challenge), topic, challenges, used: new Set([challenge]), score: 0, history: [] }
}

// A game of challenges in one topic. screen is 'playing', 'result' or 'home' (where another topic can be chosen).
export function useChallengeGame(firstTopic, customQuestions, onSaveAttempt) {
  const [game, setGame] = useState(() => createGame(firstTopic, customQuestions))
  const [screen, setScreen] = useState('playing')
  const inputRef = useRef(null)
  const { topic, challenges, challenge, answer, isCorrect, used, score, history } = game
  const isAnswered = isCorrect !== null
  const canSubmit = !isAnswered && isAnswerComplete(answer)
  const total = history.length

  function start(newTopic) {
    setGame(createGame(newTopic, customQuestions))
    setScreen('playing')
    setTimeout(() => inputRef.current?.focus(), FOCUS_DELAY_MS)
  }

  function submit() {
    if (!canSubmit) return

    const isRight = isChallengeCorrect(challenge, answer)
    const userAnswer = Array.isArray(answer) ? answer.join(' / ') : answer
    const answered = { number: total + 1, ...describeChallenge(challenge), userAnswer, isCorrect: isRight }

    setGame({ ...game, isCorrect: isRight, score: isRight ? score + 1 : score, history: [...history, answered] })
  }

  function next() {
    const available = challenges.filter(c => !used.has(c))

    if (available.length === 0) {
      onSaveAttempt({ topic, modeId: 'challenge', score, total })
      setScreen('result')
      return
    }

    const nextChallenge = pickRandom(available)
    setGame({ ...game, ...createTurn(nextChallenge), used: new Set(used).add(nextChallenge) })
  }

  return {
    topic, challenge, answer, isCorrect, isAnswered, canSubmit, score, total, history, screen, setScreen, inputRef, start,
    submit, next, setAnswer: newAnswer => setGame(prev => ({ ...prev, answer: newAnswer })),
  }
}
