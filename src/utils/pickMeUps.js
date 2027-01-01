const BIBLE_API_URL = 'https://bible-api.com'

export const PICK_ME_UP_KINDS = [
  { value: 'bible', label: '📖 Bible verse', filterLabel: '📖 Bible', emoji: '📖' },
  {
    value: 'quote', label: '💬 Quote', filterLabel: '💬 Quotes', emoji: '💬', textHint: 'Quote text...', sourceHint: 'Author',
  },
  {
    value: 'message', label: '💌 Message', filterLabel: '💌 Messages', emoji: '💌', textHint: 'Message...',
    sourceHint: 'From (e.g. Mum)',
  },
]

const ALL = 'all'
const FAVOURITES = 'favourites'

export const PICK_ME_UP_FILTERS = [
  { value: ALL, label: 'All' },
  ...PICK_ME_UP_KINDS.map(({ value, filterLabel }) => ({ value, label: filterLabel })),
  { value: FAVOURITES, label: '⭐ Favourites' },
]

const DEFAULT_PICK_ME_UPS = [
  { type: 'bible', text: 'I can do all things through Christ who strengthens me.', source: 'Philippians 4:13' },
  {
    type: 'bible', source: 'Jeremiah 29:11',
    text: 'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.',
  },
  { type: 'quote', text: 'The secret of getting ahead is getting started.', source: 'Mark Twain' },
  {
    type: 'quote', source: 'A.A. Milne',
    text: 'You are braver than you believe, stronger than you seem, and smarter than you think.',
  },
]

/** Anything that isn't a verse or a quote counts as a message */
export function getPickMeUpKind(type) {
  return PICK_ME_UP_KINDS.find(k => k.value === type) || PICK_ME_UP_KINDS.at(-1)
}

/** The starter pick-me-ups, each with a new id */
export function createDefaultPickMeUps() {
  return DEFAULT_PICK_ME_UPS.map(p => ({ ...p, id: Date.now() + Math.random(), favourite: false }))
}

export function filterPickMeUps(pickmeups, filter) {
  if (filter === ALL) return pickmeups
  if (filter === FAVOURITES) return pickmeups.filter(p => p.favourite)

  return pickmeups.filter(p => p.type === filter)
}

/** One at random, or undefined if there aren't any */
export function getRandomPickMeUp(pickmeups) {
  return pickmeups[Math.floor(Math.random() * pickmeups.length)]
}

/** Looks up a Bible reference, e.g. John 3:16. Returns null if there's no such verse. */
export async function fetchVerse(reference) {
  const response = await fetch(`${BIBLE_API_URL}/${encodeURIComponent(reference)}`)
  const verse = await response.json()

  return verse.error ? null : { text: verse.text.trim(), source: verse.reference }
}
