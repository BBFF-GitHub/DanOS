// Internal Components
import { CHALLENGE_TOPICS, updateOptions } from './quiz'
import { getChallengeBank } from '../quizChallenges'
import { QUESTION_BANK } from '../quizData'

const CHALLENGE_TOPIC_IDS = new Set(CHALLENGE_TOPICS.map(t => t.id))
const DEFAULT_FORMATION = '4-4-2'

/** Every field that any of the question forms has */
export const EMPTY_QUESTION = {
  question: '', answer: '', hint: '', fact: '', nationality: '', cc: '', position: '', shirts: '', clubs: '',
  achievements: '', year: '', formation: '',
}

export const QUESTION_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'builtin', label: 'Built-in' },
  { value: 'custom', label: 'My questions' },
]

// #region Listing
export function isChallengeTopic(topicId) {
  return CHALLENGE_TOPIC_IDS.has(topicId)
}

/** Where a topic's edits to its built-in questions are saved */
export function getEditsKey(topicId) {
  return `${isChallengeTopic(topicId) ? '_coverrides_' : '_overrides_'}${topicId}`
}

export function getQuestionBank(topicId) {
  return isChallengeTopic(topicId) ? getChallengeBank(topicId) : QUESTION_BANK[topicId] || []
}

function getQuestionText({ question, q, answer, a, type, year }) {
  const name = answer || a || ''

  if (question || q) return question || q
  if (type === 'player_profile') return `Player profile: ${name}`

  return type === 'formation' ? `${name} (${year || ''})` : name
}

/** Built-in questions shorten their names (q, a, h and f), while edited ones and the user's own can have either */
function toQuestion(saved) {
  const { type, dual, profile, year, formation, answer, a, positions, hint, h, fact, f } = saved

  return {
    type, dual, profile, year, formation, question: getQuestionText(saved),
    answer: answer || a || positions?.join(' / ') || '', hint: hint ?? h ?? '', fact: fact ?? f ?? '',
  }
}

/** A topic's questions for the Manage page: the built-in ones with any edits, then the user's own */
export function listQuestions(topicId, customQuestions, filter) {
  const edits = customQuestions[getEditsKey(topicId)] || {}
  const builtIn = getQuestionBank(topicId).map((q, index) => (
    { ...toQuestion({ ...q, ...edits[index] }), key: `built-in-${index}`, index, isCustom: false, isEdited: index in edits }
  ))
  const custom = (customQuestions[topicId] || []).map((q, index) => (
    { ...toQuestion(q), key: `custom-${index}`, index, isCustom: true, isEdited: false }
  ))

  if (filter === 'custom') return custom

  return filter === 'builtin' ? builtIn : [...builtIn, ...custom]
}
// #endregion

// #region Editing
/** Which form a question needs: 'player', 'team' or 'standard' */
export function getFormKind(topicId, type) {
  if (topicId === 'guess_player' || type === 'player_profile') return 'player'

  return topicId === 'guess_team' || type === 'formation' ? 'team' : 'standard'
}

export function toQuestionForm({ question, answer, hint, fact, year, formation, profile = {} }) {
  const { nationality = '', cc = '', position = '', shirts = [], clubs = [], achievements = [] } = profile

  return {
    question, answer, hint, fact, nationality, cc, position, shirts: shirts.join(', '), clubs: clubs.join(', '),
    achievements: achievements.join('\n'), year: year || '', formation: formation || '',
  }
}

export function isQuestionValid({ question, answer }, kind) {
  return Boolean(answer.trim() && (kind !== 'standard' || question.trim()))
}

function splitList(text, separator) {
  return text.split(separator).map(item => item.trim()).filter(Boolean)
}

function toProfile({ nationality, cc, position, shirts, clubs, achievements }) {
  return {
    nationality, cc, position, shirts: splitList(shirts, ','), clubs: splitList(clubs, ','),
    achievements: splitList(achievements, '\n'),
  }
}

/** What's saved when a built-in question is edited */
export function toEdit(form, kind) {
  const { question, answer, hint, fact, year, formation } = form

  if (kind === 'player') return { answer, profile: toProfile(form), hint, fact }

  return kind === 'team' ? { answer, year, formation, hint, fact } : { question, answer, hint, fact }
}

/** What's saved for one of the user's own questions */
export function toCustomQuestion(form, kind) {
  const { question, answer, hint, fact, year, formation } = form

  if (kind === 'player') return { type: 'player_profile', a: answer, profile: toProfile(form), h: hint, f: fact }
  if (kind === 'standard') return { question, answer, hint, fact }

  return {
    type: 'formation', a: answer, year, formation: formation || DEFAULT_FORMATION, national: false, lineup: [], h: hint,
    f: fact,
  }
}

/** Saves changes to one of the user's own questions, keeping any options or line-up, which the forms don't show */
export function editCustomQuestion(saved, form, kind) {
  const edited = toCustomQuestion(form, kind)

  if (kind === 'team') return { ...edited, national: saved.national, lineup: saved.lineup }
  if (saved.type !== 'multi') return edited

  const { question: q, answer: a, hint: h, fact: f } = edited

  return { ...saved, q, a, h, f, options: updateOptions(saved.options, saved.a, a) }
}
// #endregion
