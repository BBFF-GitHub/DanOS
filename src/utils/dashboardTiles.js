// Every tile there is: the page its title opens, and its settings until they're changed
export const TILES = [
  { id: 'pickmeup', label: '❤️ Pick-me-up', page: 'pickmeup', settings: { showSource: true } },
  { id: 'stats', label: '📊 Stats', page: 'dashboard', settings: { show: ['events', 'ideas', 'shopping', 'pickmeups'] } },
  { id: 'upcoming', label: '📅 Upcoming', page: 'calendar', settings: { maxItems: 7 } },
  { id: 'birthdays', label: '🎂 Birthdays', page: 'calendar', settings: { maxItems: 5, daysAhead: 90 } },
  { id: 'ideas', label: '💡 Ideas', page: 'ideas', settings: { maxItems: 5 } },
  { id: 'shopping', label: '🛒 Shopping', page: 'shopping', settings: { maxItems: 8 } },
  { id: '92club', label: '⚽ 92 Club', page: '92club', settings: { showRecent: true } },
  { id: 'fitness', label: '💪 Fitness', page: 'fitness', settings: { period: 'week' } },
  { id: 'finance', label: '💷 Finance', page: 'finance', settings: { showSpend: true, showIncome: true, showNet: true } },
]

export const TILES_BY_ID = new Map(TILES.map(t => [t.id, t]))

export const DEFAULT_TILE_SETTINGS = Object.fromEntries(TILES.map(t => [t.id, t.settings]))

export const FONTS = [
  { key: 'xs', size: '11px', label: 'XS' },
  { key: 'sm', size: '13px', label: 'S' },
  { key: 'md', size: '15px', label: 'M' },
  { key: 'lg', size: '18px', label: 'L' },
  { key: 'xl', size: '22px', label: 'XL' },
]

const FONT_SIZES = new Map(FONTS.map(f => [f.key, f.size]))
export const DEFAULT_FONT = 'sm'
export const DEFAULT_FONT_KEYS = Object.fromEntries(TILES.map(t => [t.id, DEFAULT_FONT]))

// Where each tile goes, in react-grid-layout's own names: i is the tile's ID, and x, y, w and h count columns and rows
export const DEFAULT_LAYOUT = [
  { i: 'pickmeup', x: 0, y: 0, w: 4, h: 2 },
  { i: 'birthdays', x: 0, y: 2, w: 1, h: 5 },
  { i: 'upcoming', x: 1, y: 2, w: 1, h: 5 },
  { i: 'fitness', x: 2, y: 2, w: 1, h: 2 },
  { i: 'ideas', x: 3, y: 2, w: 1, h: 2 },
  { i: 'finance', x: 2, y: 4, w: 1, h: 3 },
  { i: 'shopping', x: 3, y: 4, w: 1, h: 2 },
  { i: '92club', x: 3, y: 6, w: 1, h: 4 },
]

const NEW_TILE_SIZE = { w: 1, h: 3 }

// Any shorter and the map is too small to make out
const MIN_CLUB_TILE_HEIGHT = 4

export function getFontSize(fontKey) {
  return FONT_SIZES.get(fontKey) || FONT_SIZES.get(DEFAULT_FONT)
}

/** Drops saved tiles that no longer exist, and makes room for the map in layouts saved before it needed it */
export function tidyLayout(layout) {
  return layout
    .filter(t => TILES_BY_ID.has(t.i))
    .map(t => t.i === '92club' ? { ...t, h: Math.max(t.h, MIN_CLUB_TILE_HEIGHT), minH: MIN_CLUB_TILE_HEIGHT } : t)
}

/** Where to put a tile that's just been added: below all the others */
export function getNewTilePosition(layout) {
  return { x: 0, y: Math.max(0, ...layout.map(t => t.y + t.h)), ...NEW_TILE_SIZE }
}
