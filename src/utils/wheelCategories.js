export const DEFAULT_COLOUR = 'var(--bt-series-5)'

/** The wheel's categories until any of them are changed */
export const DEFAULT_CATEGORIES = [
  {
    id: 1, name: 'Workouts & Gym', emoji: '🏋️', colour: 'var(--bt-series-9)',
    entries: [
      'Chest & Triceps', 'Back & Biceps', 'Legs & Glutes', 'Shoulders & Core', 'Full Body HIIT', 'Run  -  5K', 'Run  -  10K',
      'Cycling session', 'Yoga / Stretch', 'Rest day (active)',
    ],
  },
  {
    id: 2, name: 'House Reno', emoji: '🏠', colour: 'var(--bt-gold)',
    entries: [
      'Living room touch-ups', 'Garden tidy', 'Kitchen deep clean', 'Garage sort-out', 'Painting / decorating',
      'Fix something broken', 'Declutter a room', 'DIY project',
    ],
  },
  {
    id: 3, name: 'Coaching & Quals', emoji: '🎓', colour: 'var(--bt-series-7)',
    entries: [
      'Study session', 'Watch coaching webinar', 'Review course notes', 'Practice assessment', 'Portfolio work',
      'Mentor catch-up', 'Read coaching book',
    ],
  },
  {
    id: 4, name: 'PS Sim / F1 Racing', emoji: '🏎️', colour: 'var(--bt-orange-text)',
    entries: [
      'Career mode race', 'Time trial  -  beat PB', 'Online ranked race', 'Setup tuning session', 'Watch replay & analyse',
      'Custom championship race',
    ],
  },
  {
    id: 5, name: 'PlayStation', emoji: '🎮', colour: 'var(--bt-series-5)',
    entries: [
      'Continue current game', 'Trophy hunting session', 'Try a new game', 'Play something relaxing', 'Co-op with a friend',
      'Platinum run',
    ],
  },
  {
    id: 6, name: 'EAFC', emoji: '⚽', colour: 'var(--bt-green-text)',
    entries: [
      'Ultimate Team session', 'Career mode match', 'Squad Battles grind', 'Division Rivals', 'Volta Football',
      'Pro Clubs with mates',
    ],
  },
  {
    id: 7, name: 'F1 Career Mode', emoji: '🏁', colour: 'var(--bt-series-15)',
    entries: [
      'Race weekend', 'Sprint race weekend', 'Testing & development', 'Review standings', 'Update career tracker',
    ],
  },
  {
    id: 8, name: 'BBFF Fantasy F1', emoji: '🏆', colour: 'var(--bt-series-8)',
    entries: [
      'Check standings', 'Plan next race picks', 'Review last race points', 'Check trade deadline', 'Scout driver stats',
    ],
  },
  {
    id: 9, name: 'Chill & Social', emoji: '😎', colour: 'var(--bt-series-14)',
    entries: [
      'Watch a film', 'Catch up with a mate', 'Go for a walk', 'Cook something new', 'Read a book', 'Watch football',
      'Listen to a podcast', 'Do absolutely nothing',
    ],
  },
]

// Categories used to be saved with one of these codes, rather than a colour from the palette
const COLOURS_BY_OLD_CODE = {
  '#f97316': 'var(--bt-series-9)',
  '#f59e0b': 'var(--bt-gold)',
  '#a78bfa': 'var(--bt-series-7)',
  '#ef4444': 'var(--bt-orange-text)',
  '#6b84f8': 'var(--bt-series-5)',
  '#22c55e': 'var(--bt-green-text)',
  '#e11d48': 'var(--bt-series-15)',
  '#0ea5e9': 'var(--bt-series-8)',
  '#34d974': 'var(--bt-series-14)',
  '#4f6ef7': 'var(--bt-series-5)',
}

/** A category's colour, however it was saved. Ones chosen with the colour picker are codes that aren't in the palette. */
export function getCategoryColour({ colour, color: oldCode }) {
  return colour || COLOURS_BY_OLD_CODE[oldCode] || oldCode || DEFAULT_COLOUR
}

/** The code for a colour, as it looks in the current theme. The browser's colour picker only takes codes. */
export function getColourCode(colour) {
  const variable = colour.match(/^var\((.+)\)$/)?.[1]

  return variable ? getComputedStyle(document.documentElement).getPropertyValue(variable).trim() : colour
}

/** Gives each entry a key. The same text can be in the list more than once, so repeats are numbered. */
export function addEntryKeys(entries) {
  const counts = new Map()

  return entries.map(text => {
    const count = (counts.get(text) || 0) + 1
    counts.set(text, count)

    return { text, key: `${text}-${count}` }
  })
}
