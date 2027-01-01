/** What the tag filter is set to when it isn't narrowing anything down */
export const ALL = 'All'
export const TAGS = ['Idea', 'TODO', 'Someday', 'Project', 'Random', 'Fitness', 'Work', 'Personal']

// Each colour is in index.css, under data-note-colour
export const NOTE_COLOURS = ['yellow', 'orange', 'pink', 'purple', 'blue', 'green', 'rose', 'amber']

// Ideas used to be saved with one of these codes, rather than a colour's name
const NAMES_BY_OLD_CODE = {
  '#f9e04b': 'yellow',
  '#ff9f43': 'orange',
  '#ff6b9d': 'pink',
  '#a29bfe': 'purple',
  '#74b9ff': 'blue',
  '#55efc4': 'green',
  '#fd79a8': 'rose',
  '#fdcb6e': 'amber',
}

/** The name of an idea's colour, however it was saved */
export function getNoteColour({ colour, color: oldCode }) {
  return colour || NAMES_BY_OLD_CODE[oldCode] || NOTE_COLOURS[0]
}
