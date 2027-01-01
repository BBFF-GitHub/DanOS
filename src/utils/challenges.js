// Internal Components
import { isGreatScore } from './quiz'

const PODIUM_SIZE = 3

/** What each type of challenge asks for */
export const CHALLENGE_PROMPTS = {
  podium: '🥇 Guess the podium in order',
  multi: '🔘 Multiple choice',
  free: '✍️ Free answer',
  player_profile: '🕵️ Guess the player',
  formation: '🎽 Guess the team from the formation',
}

/** Suggestions for the podium boxes: F1 drivers, then World Cup teams */
export const PODIUM_NAMES = [
  'Michael Schumacher', 'Lewis Hamilton', 'Max Verstappen', 'Sebastian Vettel', 'Ayrton Senna', 'Mika Hakkinen',
  'Fernando Alonso', 'Kimi Raikkonen', 'Damon Hill', 'Nigel Mansell', 'Alain Prost', 'Rubens Barrichello',
  'Valtteri Bottas', 'Nico Rosberg', 'David Coulthard', 'Mark Webber', 'Daniel Ricciardo', 'Jenson Button',
  'Ralf Schumacher', 'Juan Pablo Montoya', 'Charles Leclerc', 'Lando Norris', 'Carlos Sainz Jr', 'Sergio Perez',
  'George Russell', 'Pierre Gasly', 'Esteban Ocon', 'Lance Stroll', 'Oscar Piastri', 'Felipe Massa', 'Jarno Trulli',
  'Giancarlo Fisichella', 'Eddie Irvine', 'Robert Kubica', 'Nick Heidfeld',
  'England', 'Brazil', 'Germany', 'France', 'Italy', 'Argentina', 'Netherlands', 'Spain', 'Portugal', 'Uruguay',
  'Croatia', 'Belgium', 'Hungary', 'Poland', 'Czechoslovakia',
]

// #region Answers
/** An empty answer: a name for each step of a podium, or one piece of text for anything else */
export function getEmptyAnswer({ type }) {
  return type === 'podium' ? Array(PODIUM_SIZE).fill('') : ''
}

export function isAnswerComplete(answer) {
  return Array.isArray(answer) ? answer.every(name => name.trim()) : Boolean(answer.trim())
}

export function isPlaceCorrect(name, correctName) {
  return name.toLowerCase().trim() === correctName.toLowerCase()
}

/** Free text can be part of the answer, or start with its first two words */
function isTextCorrect(text, correctText) {
  const given = text.toLowerCase().trim()
  const correct = correctText.toLowerCase()

  return correct.includes(given) || given.includes(correct.split(' ').slice(0, 2).join(' '))
}

export function isChallengeCorrect({ type, positions, answer: correct }, answer) {
  if (type === 'podium') return positions.every((name, index) => isPlaceCorrect(answer[index], name))

  return type === 'multi' ? answer === correct : isTextCorrect(answer, correct)
}

/** A challenge's question and answer in words, as some only have a profile, a line-up or a podium */
export function describeChallenge({ type, question, answer, positions }) {
  return { question: question || CHALLENGE_PROMPTS[type], answer: answer || positions.join(' / ') }
}

/** What to say at the end of a challenge */
export function describeChallengeResult(score, total) {
  if (score === total) return { emoji: '🏆', message: 'Perfect!' }

  if (isGreatScore(score, total)) return { emoji: '⭐', message: 'Great effort!' }

  return { emoji: '👍', message: 'Keep practising!' }
}
// #endregion

// #region Formations
const MIDFIELD_ROW = 2
const CENTRE = 1

/** Which row of the pitch each position plays in, from attack to goal */
const ROWS = {
  ST: 0, CF: 0, RW: 0, LW: 0, SS: 0, RAM: 1, CAM: 1, LAM: 1, RM: 1, LM: 1, CM: 2, CDM: 3,
  RB: 4, CB: 4, LB: 4, RWB: 4, LWB: 4, GK: 5,
}

/** Where each position plays across its row, from left to right. Any that aren't here play in the centre. */
const SIDES = { LW: 0, LM: 0, LAM: 0, LB: 0, LWB: 0, ST: 1.5, RM: 2, RAM: 2, RW: 2, RB: 2, RWB: 2 }

/** Splits a line-up into the rows of the pitch, as a list of { number, players } */
export function getFormationRows(lineup) {
  const rows = new Map()

  for (const player of lineup) {
    const number = ROWS[player.position] ?? MIDFIELD_ROW
    rows.set(number, [...(rows.get(number) || []), player])
  }

  const getSide = ({ position }) => SIDES[position] ?? CENTRE

  return [...rows].sort(([a], [b]) => a - b).map(([number, players]) => (
    { number, players: players.sort((a, b) => getSide(a) - getSide(b)) }
  ))
}
// #endregion
