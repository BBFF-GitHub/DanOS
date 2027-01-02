// Internal Components
import { claudeMessage } from './claudeApi'
import { isChallengeTopic } from './quiz'
import { toCustomQuestion } from './quizQuestions'

/** Enough for three full line-ups, which are the longest replies */
const MAX_TOKENS = 4000

const SYSTEM_PROMPT = 'You are a quiz question generator. Always respond with valid JSON only  -  no markdown, no explanation, no backticks. Just the raw JSON array.'

/** What to ask for in each topic. Any that aren't here can't be generated. */
const PROMPTS = {
  f1_winners: 'Generate 5 F1 Race Winners quiz questions. Format: JSON array of {question,answer,hint,fact} where question=who won a specific Grand Prix in a specific year, answer=winning driver full name, hint=subtle hint, fact=interesting fact.',
  f1_general: 'Generate 5 F1 General Knowledge quiz questions (champions, records, circuits, constructors). Format: JSON array of {question,answer,hint,fact}.',
  football_english: 'Generate 5 English Football quiz questions (Premier League, FA Cup, EFL history). Format: JSON array of {question,answer,hint,fact}.',
  football_world: 'Generate 5 World Cup quiz questions (winners, top scorers, host nations, famous moments). Format: JSON array of {question,answer,hint,fact}.',
  guess_player: `Generate 3 Guess the Player challenges using the player_profile format. Return a JSON array of objects with this exact structure:
{"type":"player_profile","answer":"Full Player Name","profile":{"nationality":"Nationality","countryCode":"gb-eng","position":"Position","clubs":["Club1","Club2"],"shirts":["9"],"achievements":["Achievement 1","Achievement 2"]},"hint":"subtle hint","fact":"interesting fact"}
Use real, well-known footballers. countryCode is the country code for their flag on flagcdn.com, e.g. fr, ar or gb-eng.`,
  guess_team: `Generate 3 Guess the Team (formation) challenges. Return a JSON array of objects:
{"type":"formation","answer":"Team Name","year":"2003-04","national":false,"formation":"4-4-2","lineup":[{"countryCode":"br","position":"GK","name":"Name"},...],"hint":"hint","fact":"fact"}
lineup must have exactly 11 players. Use famous club squads. countryCode is the player's country code on flagcdn.com, e.g. fr, ar or gb-eng. position values: GK, RB, CB, LB, RWB, LWB, CM, CDM, CAM, RM, LM, RAM, LAM, ST, CF, RW, LW`,
  pl_seasons: 'Generate 5 Premier League quiz questions (winners, top scorers, memorable moments). Format: JSON array of {question,answer,options:["A","B","C","D"],hint,fact} with type:"multi" and dual:true.',
  wc_questions: 'Generate 5 World Cup trivia questions. Format: JSON array of {question,answer,options:["A","B","C","D"],hint,fact} with type:"multi" and dual:true.',
}

export function canGenerateQuestions(topicId) {
  return topicId in PROMPTS
}

/** Reads the questions out of Claude's reply, which can come wrapped in a code block */
function parseQuestions(text) {
  let questions

  try {
    questions = JSON.parse(text.replace(/```json|```/g, '').trim())
  } catch {
    throw new Error("the reply wasn't in the right format")
  }

  if (!Array.isArray(questions)) throw new Error("the reply wasn't a list of questions")

  return questions
}

/** Puts a generated question in the format the quiz saves. Answers can come as numbers, but the quiz needs text. */
function toSavedQuestion(generated, topicId) {
  const { question = '', hint = '', fact = '', options } = generated
  const answer = String(generated.answer ?? '')

  if (!isChallengeTopic(topicId)) return toCustomQuestion({ question, answer, hint, fact }, 'standard')
  if (!options) return { ...generated, answer }

  return { ...generated, type: generated.type ?? 'multi', answer, options: options.map(String) }
}

/** Whether a question has everything it needs to be played */
function isUsable({ type, question, answer, options, profile, lineup }) {
  if (!answer) return false
  if (type === 'player_profile') return Boolean(profile)
  if (type === 'formation') return lineup?.length > 0

  return Boolean(question) && (type !== 'multi' || Boolean(options?.includes(answer)))
}

/** Asks Claude for new questions. Returns { questions }, or { error } with what to tell the user. */
export async function generateQuestions(topicId) {
  try {
    const reply = await claudeMessage(PROMPTS[topicId], SYSTEM_PROMPT, MAX_TOKENS)
    const questions = parseQuestions(reply).map(q => toSavedQuestion(q, topicId)).filter(isUsable)

    return questions.length > 0 ? { questions } : { error: 'Failed to generate: there were no usable questions' }
  } catch (err) {
    return { error: `Failed to generate: ${err.message}` }
  }
}

/** What to show for a generated question while it's being reviewed */
export function describeGenerated({ type, question, answer, profile, year, formation, lineup }) {
  if (type === 'player_profile')
    return {
      title: `🕵️ ${answer}`, detail: [profile?.nationality, profile?.position, profile?.clubs?.join(', ')].join(' · '),
    }

  if (type === 'formation')
    return {
      title: `🎽 ${answer}`, detail: [year, formation, lineup.map(p => p.name).join(', ')].filter(Boolean).join(' · '),
    }

  return { title: question, answer }
}
