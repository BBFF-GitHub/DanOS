// Internal Components
import IMPORT from '../f1ModelsData.json'

// What a filter is set to when it isn't narrowing anything down
export const ALL = 'All'
export const NO_FILTERS = { search: '', make: ALL, size: ALL, team: ALL, packed: null }

const YEARS_PER_DECADE = 10
const MAX_TEAMS_SHOWN = 10

const OTHER_COLOUR = 'var(--bt-ink-muted)'
const MAKE_COLOURS = {
  Minichamps: 'var(--bt-series-5)',
  Panini: 'var(--bt-gold)',
  'Hot Wheels': 'var(--bt-orange-text)',
  Spark: 'var(--bt-green-text)',
  Lego: 'var(--bt-series-7)',
  Burago: 'var(--bt-series-9)',
  Greenlight: 'var(--bt-series-8)',
  Revell: 'var(--bt-series-10)',
  Solido: 'var(--bt-green-text)',
}

const YEAR_FIELD = { name: 'year', label: 'Year', heading: 'Year', type: 'number', min: 1950, max: 2030, placeholder: '2024' }
const DRIVER_FIELD = { name: 'driver', label: 'Driver', heading: 'Driver', placeholder: 'Max Verstappen' }
const TEAM_FIELD = { name: 'team', label: 'Team', heading: 'Team', placeholder: 'Red Bull' }

/**
 * The two kinds of model, by the name each is saved under. fields are the typed-in ones, in the order the form and the
 * table show them. Every kind also has a make, a scale (size) and whether it's packed away.
 */
export const MODEL_KINDS = {
  cars: {
    name: 'car',
    makes: [
      'Burago', 'Greenlight', 'Hot Wheels', 'Lego', 'Minichamps', 'Panini', 'Quartzo', 'Revell', 'Solido', 'Spark', 'Other',
    ],
    sizes: ['1:12', '1:18', '1:24', '1:43', 'Other'],
    fields: [
      YEAR_FIELD,
      { name: 'carNum', label: 'Car #', heading: '#', placeholder: '#1' },
      DRIVER_FIELD,
      TEAM_FIELD,
      { name: 'carName', label: 'Car name', heading: 'Car', placeholder: 'RB20' },
    ],
    emptyForm: { year: '', carNum: '', driver: '', team: '', carName: '', make: '', size: '1:43', packed: false },
    searchFields: ['driver', 'team', 'carName', 'carNum', 'year', 'make'],
    searchHint: 'Search driver, team, car…',
    deletePrompt: 'Delete this model?',
    hasTeamFilter: true,
  },
  helmets: {
    name: 'item',
    makes: ['Funkopop', 'Minichamps', 'Minimax', 'Spark', 'Other'],
    sizes: ['1:2', '1:5', '1:8', 'Other'],
    fields: [
      YEAR_FIELD,
      DRIVER_FIELD,
      TEAM_FIELD,
      { name: 'raceName', label: 'Race / description', heading: 'Race / Description', placeholder: 'Japan 2024' },
    ],
    emptyForm: { year: '', driver: '', team: '', raceName: '', make: '', size: '1:8', packed: false },
    searchFields: ['driver', 'team', 'raceName', 'year', 'make'],
    searchHint: 'Search driver, team…',
    deletePrompt: 'Delete this item?',
    hasTeamFilter: false,
  },
}

function addIds(models) {
  return models.map((m, index) => ({ ...m, id: index + 1 }))
}

// The collection as it was first typed up, shown until something is saved
export const STARTING_MODELS = { cars: addIds(IMPORT.cars), helmets: addIds(IMPORT.helmets) }

export function getMakeColour(make) {
  return MAKE_COLOURS[make] || OTHER_COLOUR
}

export function getTeams(models) {
  return [...new Set(models.map(m => m.team).filter(Boolean))].sort()
}

/** The models that match every filter, newest first, then by driver */
export function filterModels(models, kind, { search, make, size, team, packed }) {
  const searchTerm = search.toLowerCase()
  const matchesSearch = model => kind.searchFields.map(f => model[f]).join(' ').toLowerCase().includes(searchTerm)

  return models
    .filter(m => (
      (make === ALL || m.make === make) && (size === ALL || m.size === size) && (team === ALL || m.team === team)
      && (packed === null || !!m.packed === packed) && matchesSearch(m)
    ))
    .sort((a, b) => b.year - a.year || a.driver?.localeCompare(b.driver))
}

// #region Stats
/** How many models share each value, as [value, count] pairs, most first */
function countBy(models, getValue) {
  const counts = {}

  for (const model of models) {
    const value = getValue(model)
    counts[value] = (counts[value] || 0) + 1
  }

  return Object.entries(counts).sort((a, b) => b[1] - a[1])
}

export function getModelStats(cars) {
  const packedCount = cars.filter(c => c.packed).length

  return {
    packedCount,
    displayedCount: cars.length - packedCount,
    byMake: countBy(cars, c => c.make),
    byTeam: countBy(cars, c => c.team).slice(0, MAX_TEAMS_SHOWN),
    bySize: countBy(cars, c => c.size),
    byDecade: countBy(cars, c => Math.floor(c.year / YEARS_PER_DECADE) * YEARS_PER_DECADE).sort((a, b) => a[0] - b[0]),
  }
}
// #endregion
