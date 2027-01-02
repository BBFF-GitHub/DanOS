// Internal Components
import { getBankSize, QUESTION_BANK } from '../quizData'
import { getChallengeBank, getChallengeTopics, getDualModeQuestions } from '../quizChallenges'

const MIXED_TOPIC_ID = 'mixed'
const MAX_ATTEMPTS = 100
const DUAL_QUESTIONS = getDualModeQuestions()

/** The shortest answer that counts as right for being part of the full one */
const MIN_PARTIAL_LENGTH = 3

/** The share of right answers that makes a great score */
const GREAT_SCORE = 0.7

/** Each topic's colour is in index.css, as [data-topic] */
export const QUIZ_TOPICS = [
  {
    id: 'f1_winners', label: 'F1 Race Winners', emoji: '🏎️',
    description: 'Who won each Grand Prix from 1993 to present',
  },
  { id: 'f1_general', label: 'F1 General', emoji: '🏁', description: 'Constructors, records, champions, circuits' },
  { id: 'football_english', label: 'English Football', emoji: '⚽', description: 'Premier League, EFL, FA Cup history' },
  { id: 'football_world', label: 'World Cup', emoji: '🌍', description: 'FIFA World Cup history - all tournaments' },
  { id: MIXED_TOPIC_ID, label: 'Mixed Bag', emoji: '🎲', description: 'All topics combined - keep you on your toes' },
]

/** The topics with questions of their own, so not the mixed one */
export const QUESTION_TOPICS = QUIZ_TOPICS.filter(t => t.id !== MIXED_TOPIC_ID)

export const CHALLENGE_TOPICS = getChallengeTopics()

const CHALLENGE_TOPIC_IDS = new Set(CHALLENGE_TOPICS.map(t => t.id))

const TOPICS_BY_ID = new Map([...QUIZ_TOPICS, ...CHALLENGE_TOPICS].map(t => [t.id, t]))

export const MODES = [
  { id: 'quickfire', label: 'Quick Fire', emoji: '⚡', description: '10 questions · score at the end', total: 10 },
  { id: 'endless', label: 'Endless', emoji: '♾️', description: 'Keep going until you get one wrong', total: Infinity },
  {
    id: 'challenge', label: 'Challenge Mode', emoji: '⚔️',
    description: 'Podiums, multi-choice, guess the player & team',
  },
]

const MODE_LABELS = Object.fromEntries(MODES.map(({ id, label }) => [id, label]))

export const TOTAL_QUESTIONS = QUESTION_TOPICS.reduce((total, t) => total + getBankSize(t.id), 0)

// #region Topics
export function getTopic(id) {
  return TOPICS_BY_ID.get(id)
}

export function isChallengeTopic(id) {
  return CHALLENGE_TOPIC_IDS.has(id)
}

/** Where the edits to a topic's built-in questions are saved. Changing these would lose any that already are. */
export function getEditsKey(topicId) {
  return `${isChallengeTopic(topicId) ? '_coverrides_' : '_overrides_'}${topicId}`
}

/** How much there is to play in a topic, e.g. "46 questions" */
export function describeTopicSize(id, isChallenge, customQuestions) {
  if (isChallenge) return `${getChallenges(id, customQuestions).length} challenges`

  return `${id === MIXED_TOPIC_ID ? TOTAL_QUESTIONS : getBankSize(id)} questions`
}
// #endregion

// #region Questions
export function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)]
}

/** A copy of a list in a random order, with every order equally likely */
export function shuffle(items) {
  const shuffled = [...items]

  for (let last = shuffled.length - 1; last > 0; last--) {
    const chosen = Math.floor(Math.random() * (last + 1));
    [shuffled[last], shuffled[chosen]] = [shuffled[chosen], shuffled[last]]
  }

  return shuffled
}

/** A topic's questions: the built-in ones with any edits, then the user's own, then challenges that suit a quiz */
function getTopicQuestions(topicId, customQuestions) {
  const edits = customQuestions[getEditsKey(topicId)] || {}
  const builtIn = (QUESTION_BANK[topicId] || []).map((q, index) => (
    { ...(edits[index] || q), key: `built-in-${index}` }
  ))
  const custom = (customQuestions[topicId] || []).map((q, index) => ({ ...q, key: `custom-${index}` }))
  const dual = (DUAL_QUESTIONS[topicId] || []).map((q, index) => ({ ...q, key: `dual-${index}` }))

  return [...builtIn, ...custom, ...dual].map(q => ({ ...q, topicId, key: `${topicId}-${q.key}` }))
}

/** A random question that hasn't been used yet, or null if there are none left. usedKeys is a Set of question keys. */
export function pickQuestion(topicId, usedKeys, customQuestions) {
  const topicIds = topicId === MIXED_TOPIC_ID ? QUESTION_TOPICS.map(t => t.id) : [topicId]

  for (const id of shuffle(topicIds)) {
    const available = getTopicQuestions(id, customQuestions).filter(q => !usedKeys.has(q.key))
    if (available.length > 0) return pickRandom(available)
  }

  return null
}

/** One of the user's own questions as a challenge. Ones from the standard form have no type, so need a typed answer. */
function toChallenge(saved) {
  const { type, profile } = saved

  if (type === 'player_profile') return { ...saved, profile: { shirts: [], clubs: [], achievements: [], ...profile } }

  return type ? saved : { ...saved, type: 'free' }
}

/** Multiple-choice options after the right answer has changed from oldAnswer to newAnswer */
export function updateOptions(options, oldAnswer, newAnswer) {
  return options.includes(newAnswer) ? options : options.map(option => option === oldAnswer ? newAnswer : option)
}

/** Puts an edited answer into a challenge. A podium that no longer has every name becomes a typed answer. */
function withAnswer(challenge, answer) {
  const { type, answer: oldAnswer, options, positions } = challenge

  if (type === 'multi') return { ...challenge, answer, options: updateOptions(options, oldAnswer, answer) }
  if (type !== 'podium') return { ...challenge, answer }

  const names = answer.split('/').map(name => name.trim()).filter(Boolean)

  return { ...challenge, ...(names.length === positions.length ? { positions: names } : { type: 'free', answer }) }
}

/** A built-in challenge with the user's edit, if there is one. Edits only have the fields that their form does. */
function applyEdit(challenge, edit) {
  if (!edit) return challenge

  const { answer, ...others } = edit
  const edited = { ...challenge, ...others }

  return answer ? withAnswer(edited, answer.trim()) : edited
}

/** A topic's challenges: the built-in ones with any edits, then the user's own */
export function getChallenges(topicId, customQuestions) {
  const edits = customQuestions[getEditsKey(topicId)] || {}
  const builtIn = getChallengeBank(topicId).map((challenge, index) => applyEdit(challenge, edits[index]))

  return [...builtIn, ...(customQuestions[topicId] || []).map(toChallenge)]
}
// #endregion

// #region Answers
function normalise(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()
}

/** Whether one is part of the other, and long enough not to be a fluke */
function isPartOf(part, whole) {
  return part.length >= MIN_PARTIAL_LENGTH && whole.includes(part)
}

/** Whether a name is just the other one's surname */
function isSurnameOf(surname, fullName) {
  const words = fullName.split(' ')

  return words.length > 1 && words.at(-1) === surname
}

export function checkAnswer(userAnswer, correctAnswer) {
  const given = normalise(userAnswer)
  const correct = normalise(correctAnswer)

  return given === correct || isPartOf(given, correct) || isPartOf(correct, given) ||
    isSurnameOf(given, correct) || isSurnameOf(correct, given)
}
// #endregion

// #region Results
export function isGreatScore(score, total) {
  return score >= total * GREAT_SCORE
}

function getResultEmoji(score, total) {
  if (score === total) return '🏆'
  if (isGreatScore(score, total)) return '⭐'

  return score > 0 ? '👍' : '😅'
}

function getResultMessage(score, total) {
  if (score === total) return 'Perfect score! You\'re a proper expert!'

  return isGreatScore(score, total) ? 'Great score!' : 'Keep practising!'
}

/** What to say at the end of a game */
export function describeResult({ id, total }, score) {
  const emoji = getResultEmoji(score, total)

  if (id === 'endless')
    return { emoji, heading: `${score} in a row!`, message: `You got ${score} correct before your first wrong answer` }

  return { emoji, heading: `${score} / ${total}`, message: getResultMessage(score, total) }
}
// #endregion

// #region Attempts
function getPercent(score, total) {
  return total > 0 ? Math.round((score / total) * 100) : 0
}

export function createAttempt({ topic, modeId, score, total }) {
  return {
    date: new Date().toISOString(), topic: topic.id, topicLabel: topic.label, mode: modeId, score, total,
    pct: getPercent(score, total),
  }
}

/** Puts a new attempt first, and lets go of the oldest once there are too many */
export function addAttempt(attempts, attempt) {
  return [attempt, ...attempts].slice(0, MAX_ATTEMPTS)
}

/** How an attempt went, for the list of recent ones */
export function describeAttempt({ topic, topicLabel, mode, score, total }) {
  return {
    emoji: getTopic(topic)?.emoji || '🧠', title: `${topicLabel} · ${MODE_LABELS[mode]}`,
    result: mode === 'endless' ? `${score} streak` : `${score}/${total}`,
  }
}

export function getAttemptTotals(attempts) {
  const totalPercent = attempts.reduce((total, a) => total + a.pct, 0)
  const streaks = attempts.filter(a => a.mode === 'endless').map(a => a.score)

  return {
    attempts: attempts.length,
    averagePercent: Math.round(totalPercent / (attempts.length || 1)),
    bestStreak: Math.max(0, ...streaks),
    perfectScores: attempts.filter(a => a.pct === 100).length,
  }
}

/** The attempts at each of QUESTION_TOPICS, by topic id */
function groupByTopic(attempts) {
  const attemptsByTopic = new Map(QUESTION_TOPICS.map(t => [t.id, []]))

  attempts.forEach(attempt => attemptsByTopic.get(attempt.topic)?.push(attempt))

  return attemptsByTopic
}

/** Each topic that's been played, with its number of attempts, best score and overall score */
export function getTopicStats(attempts) {
  const attemptsByTopic = groupByTopic(attempts)

  return QUESTION_TOPICS.map(topic => {
    const played = attemptsByTopic.get(topic.id)
    const score = played.reduce((total, a) => total + a.score, 0)
    const questions = played.reduce((total, a) => total + a.total, 0)

    return {
      ...topic, attempts: played.length, best: Math.max(0, ...played.map(a => a.pct)), percent: getPercent(score, questions),
    }
  }).filter(t => t.attempts > 0)
}
// #endregion
