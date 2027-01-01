// Internal Components
import { F1_TRACKER_PROJECT } from './f1Tracker'

// Each colour is in index.css, under data-project-colour
export const PROJECT_COLOURS = [
  'blue', 'green', 'red', 'amber', 'purple', 'orange', 'sky', 'pink', 'mint', 'crimson',
]

export const STATUSES = [
  { value: 'active', label: '🟢 Active' },
  { value: 'wip', label: '🟡 In progress' },
  { value: 'paused', label: '⏸️ Paused' },
  { value: 'idea', label: '💡 Idea' },
]

const DEFAULT_PROJECTS = [
  {
    id: 1, name: 'EAFC Career Mode Tracker', emoji: '⚽',
    description: 'Track your EAFC career mode seasons, stats, transfers and more.',
    url: '', colour: 'green', tags: ['Gaming', 'Football'], status: 'active',
  },
  F1_TRACKER_PROJECT,
  {
    id: 3, name: 'BBFF Fantasy F1', emoji: '🏆',
    description: 'Bennett Brothers Fantasy F1 - league standings, picks, and race results.',
    url: '', colour: 'amber', tags: ['Fantasy', 'F1'], status: 'active',
  },
]

// Projects used to be saved with one of these codes, rather than a colour's name
const NAMES_BY_OLD_CODE = {
  '#4f6ef7': 'blue',
  '#22c55e': 'green',
  '#ef4444': 'red',
  '#f59e0b': 'amber',
  '#a78bfa': 'purple',
  '#f97316': 'orange',
  '#0ea5e9': 'sky',
  '#ff6b9d': 'pink',
  '#34d974': 'mint',
  '#e11d48': 'crimson',
}

/** The saved projects, or some to start with if there aren't any */
export function getProjectsOrDefaults(projects) {
  return projects.length > 0 ? projects : DEFAULT_PROJECTS
}

/** The name of a project's colour, however it was saved */
export function getProjectColour({ colour, color: oldCode }) {
  return colour || NAMES_BY_OLD_CODE[oldCode] || PROJECT_COLOURS[0]
}

export function getStatusLabel(status) {
  return STATUSES.find(s => s.value === status)?.label || status
}

/** e.g. 'Gaming, F1' to ['Gaming', 'F1'] */
export function splitTags(text) {
  return text.split(',').map(t => t.trim()).filter(Boolean)
}
