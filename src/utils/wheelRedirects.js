// Where a redirect's muscle group or year is left in sessionStorage, for the page it opens to pick up
export const WORKOUT_GROUP_KEY = 'workoutGroup'
export const F1_YEAR_KEY = 'f1Year'

// The pages that landing on an entry can open. Some can open at a year or a muscle group.
export const REDIRECT_PAGES = [
  { id: 'f1sim', label: '🏎️ BBFF F1 Tracker', hasYear: true },
  { id: 'workout', label: '🏋️ Workout Guide', hasGroup: true },
  { id: 'fitness', label: '💪 Fitness' },
  { id: 'reno', label: '🏠 House Reno' },
  { id: 'coaching', label: '🎓 Coaching & Quals' },
  { id: 'playstation', label: '🎮 PlayStation' },
  { id: 'projects', label: '📁 My Projects' },
  { id: '92club', label: '⚽ 92 Club' },
  { id: 'quiz', label: '🧠 Knowledge Quiz' },
  { id: 'finance', label: '💷 Finance' },
  { id: 'ideas', label: '💡 Ideas' },
  { id: 'calendar', label: '📅 Calendar' },
  { id: 'shopping', label: '🛒 Shopping' },
  { id: 'focus', label: '⏱️ Focus Timer' },
  { id: 'journal', label: '📓 Journal' },
  { id: 'habits', label: '🔥 Momentum' },
  { id: 'models', label: '🏎️ F1 Models' },
  { id: 'dashboard', label: '📊 Dashboard' },
]

export const MUSCLE_GROUPS = [
  'Biceps', 'Chest', 'Back', 'Shoulders', 'Legs', 'Glutes', 'Triceps', 'Core', 'Neck', 'Chin',
]

const PAGES_BY_ID = new Map(REDIRECT_PAGES.map(page => [page.id, page]))

export function getRedirectPage(id) {
  return PAGES_BY_ID.get(id)
}

// The parts of a redirect's name: its page, then its year or muscle group if it has one
export function getRedirectParts({ page, params }) {
  return [getRedirectPage(page)?.label, params?.year, params?.group].filter(Boolean)
}

// Leaves the year or muscle group where the page being opened looks for it
export function saveRedirectParams({ page, params }) {
  if (page === 'workout' && params?.group) sessionStorage.setItem(WORKOUT_GROUP_KEY, params.group)
  if (page === 'f1sim' && params?.year) sessionStorage.setItem(F1_YEAR_KEY, String(params.year))
}
