// Internal Components
import { formatLongDate, toDateKey } from './dates'

/** What the filter is set to when it isn't narrowing anything down */
export const ALL = 'all'

/** How many answers a list asks for. Each has its own number, as they're saved in order. */
export const LIST_NUMBERS = [1, 2, 3]

export const MOODS = [
  { value: 5, emoji: '😄', label: 'Great' },
  { value: 4, emoji: '🙂', label: 'Good' },
  { value: 3, emoji: '😐', label: 'Okay' },
  { value: 2, emoji: '😕', label: 'Meh' },
  { value: 1, emoji: '😩', label: 'Rough' },
]

export const ENERGY_LEVELS = [
  { value: 3, emoji: '⚡⚡⚡', label: 'High' },
  { value: 2, emoji: '⚡⚡', label: 'Medium' },
  { value: 1, emoji: '⚡', label: 'Low' },
]

/**
 * The kinds of entry. Each section is a question, and its answer is saved under its key. type picks how it's asked:
 * mood, energy, line (a few words), list (three lines), text or page (a lot of text).
 */
export const TEMPLATES = [
  {
    id: 'daily', label: 'Daily Check-in', emoji: '☀️', description: 'Morning intentions + evening reflection',
    sections: [
      { key: 'mood', type: 'mood', label: 'How are you feeling?' },
      { key: 'energy', type: 'energy', label: 'Energy level' },
      { key: 'word', type: 'line', label: 'One word for today', placeholder: 'e.g. Focused, Chaotic, Hopeful…' },
      { key: 'gratitude', type: 'list', label: '3 things I\'m grateful for' },
      {
        key: 'intentions', type: 'list', label: 'Today I want to…',
        placeholders: ['Finish something', 'Do one thing for me', 'Connect with someone'],
      },
      {
        key: 'brainDump', type: 'text', label: '🧠 Brain dump',
        placeholder: 'What\'s on your mind? Vent, plan, ramble - no rules here.',
      },
      { key: 'wentWell', type: 'text', label: '✅ What went well today?', placeholder: 'Even tiny wins count.' },
      {
        key: 'improve', type: 'text', label: '🔄 What would I do differently?',
        placeholder: 'No self-criticism - just honest reflection.',
      },
    ],
  },
  {
    id: 'vent', label: 'Vent Session', emoji: '😤', description: 'Get it all out - safely',
    sections: [
      { key: 'mood', type: 'mood', label: 'Current mood' },
      {
        key: 'situation', type: 'text', label: '😤 What happened?',
        placeholder: 'Tell it exactly as you\'d tell a mate. Don\'t hold back.',
      },
      {
        key: 'feeling', type: 'text', label: '💭 How is it making you feel?',
        placeholder: 'Name it - frustrated, overlooked, angry, drained…',
      },
      { key: 'control', type: 'text', label: '🎮 What\'s in my control?', placeholder: 'Even one small thing counts.' },
      {
        key: 'reframe', type: 'text', label: '🔭 How might I see this differently in a week?',
        placeholder: 'Future you looking back…',
      },
      {
        key: 'release', type: 'line', label: '✋ One thing I\'m letting go of',
        placeholder: 'Write it here, then leave it here.',
      },
    ],
  },
  {
    id: 'weekly', label: 'Weekly Review', emoji: '📊', description: 'Step back and see the bigger picture',
    sections: [
      {
        key: 'highlight', type: 'text', label: '⭐ Highlight of the week',
        placeholder: 'The moment or win you\'d frame on the wall.',
      },
      {
        key: 'challenge', type: 'text', label: '💪 Biggest challenge I overcame', placeholder: 'What did it teach you?',
      },
      { key: 'gratitude', type: 'list', label: '3 things I\'m grateful for this week' },
      { key: 'energy', type: 'energy', label: 'Overall energy this week' },
      {
        key: 'relationships', type: 'text', label: '🤝 How were my relationships?',
        placeholder: 'Anyone you should reach out to? Anyone who showed up for you?',
      },
      { key: 'nextWeek', type: 'list', label: '3 intentions for next week' },
      { key: 'freeWrite', type: 'text', label: '✍️ Anything else?', placeholder: 'Whatever needs to come out.' },
    ],
  },
  {
    id: 'free', label: 'Free Write', emoji: '✍️', description: 'Blank page, your rules',
    sections: [
      { key: 'mood', type: 'mood', label: 'How are you feeling?' },
      {
        key: 'freeWrite', type: 'page', placeholder: 'Start writing. Don\'t stop until you\'ve said what needs saying.',
      },
    ],
  },
]

const TEMPLATES_BY_ID = new Map(TEMPLATES.map(t => [t.id, t]))
const EMOJIS_BY_MOOD = new Map(MOODS.map(m => [m.value, m.emoji]))

// The answers that sum an entry up best, in the order to try them
const PREVIEW_KEYS = ['brainDump', 'freeWrite', 'situation', 'highlight']
const MAX_PREVIEW_LENGTH = 120

export function getTemplate(id) {
  return TEMPLATES_BY_ID.get(id)
}

export function createEntry(templateId) {
  const now = new Date()

  return { id: String(now.getTime()), date: toDateKey(now), templateId, data: {}, createdAt: now.toISOString() }
}

/** e.g. Thursday 5 March 2026 */
export function formatEntryDate({ date }) {
  return formatLongDate(new Date(`${date}T12:00:00`))
}

/** The entry's mood, or its template's emoji if it doesn't have one */
export function getEntryEmoji({ templateId, data }) {
  return EMOJIS_BY_MOOD.get(data?.mood) || getTemplate(templateId)?.emoji
}

/** The start of what was written, or nothing if it was only short answers */
export function getPreview({ data }) {
  const key = PREVIEW_KEYS.find(k => data?.[k])

  return key ? data[key].slice(0, MAX_PREVIEW_LENGTH) : ''
}

/** The entries from one template, newest first */
export function filterEntries(entries, templateId) {
  return entries
    .filter(e => templateId === ALL || e.templateId === templateId)
    .sort((a, b) => b.date.localeCompare(a.date))
}
