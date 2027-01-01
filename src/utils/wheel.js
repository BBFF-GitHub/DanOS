// Internal Components
import { addEntryKeys } from './wheelCategories'

const FULL_TURN = 360
const HALF_TURN = FULL_TURN / 2

// In the wheel's own units, which are pixels at full size
export const WHEEL_SIZE = 560
export const WHEEL_CENTRE = WHEEL_SIZE / 2
export const WHEEL_RADIUS = WHEEL_CENTRE - 10

// How far out from the centre each label is, as a share of the radius
const LABEL_POSITION = 0.65

// The more entries there are, the smaller their labels. Each size is for that many entries or more.
const LABEL_SIZES = [
  { entries: 17, size: 10 },
  { entries: 11, size: 12 },
  { entries: 7, size: 13 },
  { entries: 0, size: 15 },
]
const LABEL_LENGTHS = [
  { entries: 15, length: 11 },
  { entries: 10, length: 14 },
  { entries: 0, length: 18 },
]

// The slices take these in turn. All of them are readable behind the page's background colour.
const SLICE_COLOURS = [
  'var(--bt-series-9)', 'var(--bt-gold)', 'var(--bt-green-text)', 'var(--bt-series-14)', 'var(--bt-series-8)',
  'var(--bt-series-5)', 'var(--bt-series-7)', 'var(--bt-orange-text)', 'var(--bt-series-15)', 'var(--bt-series-10)',
  'var(--bt-series-11)', 'var(--bt-series-13)', 'var(--bt-series-16)', 'var(--bt-series-12)',
]

const MIN_SPINS = 5
const EXTRA_SPINS = 5
const MIN_FINAL_TURN = 30
const MIN_SPIN_MS = 4000
const EXTRA_SPIN_MS = 1500

// Where an angle, clockwise from the top, is on a circle
function getPoint(radius, angle) {
  const radians = (angle - FULL_TURN / 4) * Math.PI / HALF_TURN

  return { x: WHEEL_CENTRE + radius * Math.cos(radians), y: WHEEL_CENTRE + radius * Math.sin(radians) }
}

function getSlicePath(startAngle, endAngle) {
  const start = getPoint(WHEEL_RADIUS, startAngle)
  const end = getPoint(WHEEL_RADIUS, endAngle)
  const isLarge = endAngle - startAngle > HALF_TURN ? 1 : 0
  const arc = `A${WHEEL_RADIUS},${WHEEL_RADIUS},0,${isLarge},1,${end.x},${end.y}`

  return `M${WHEEL_CENTRE},${WHEEL_CENTRE} L${start.x},${start.y} ${arc} Z`
}

// The last slice is next to the first, so it skips to a colour from halfway through the list if they'd be the same
function getSliceColour(index, count) {
  const position = index % SLICE_COLOURS.length
  const matchesFirst = position === 0 && index > 0 && index === count - 1

  return SLICE_COLOURS[matchesFirst ? SLICE_COLOURS.length / 2 : position]
}

/** What's needed to draw each entry's slice, going clockwise from the top */
export function getSlices(entries) {
  const sliceAngle = FULL_TURN / entries.length
  const { size } = LABEL_SIZES.find(s => entries.length >= s.entries)
  const { length } = LABEL_LENGTHS.find(l => entries.length >= l.entries)

  return addEntryKeys(entries).map(({ text, key }, index) => {
    const startAngle = index * sliceAngle
    const middleAngle = startAngle + sliceAngle / 2

    return {
      key,
      path: getSlicePath(startAngle, startAngle + sliceAngle),
      colour: getSliceColour(index, entries.length),
      label: text.length > length ? `${text.slice(0, length - 1)}…` : text,
      labelSize: size,
      labelPoint: getPoint(WHEEL_RADIUS * LABEL_POSITION, middleAngle),
      labelAngle: middleAngle - FULL_TURN / 4,
    }
  })
}

/** Picks a winner, and works out how far to turn the wheel from its current rotation to land on the middle of it */
export function planSpin(rotation, entryCount) {
  const sliceAngle = FULL_TURN / entryCount
  const winner = Math.floor(Math.random() * entryCount)
  const winnerAngle = winner * sliceAngle + sliceAngle / 2
  const turnToWinner = (FULL_TURN - winnerAngle - rotation % FULL_TURN + FULL_TURN) % FULL_TURN
  // Always turns at least a bit after the full spins
  const finalTurn = turnToWinner < MIN_FINAL_TURN ? turnToWinner + FULL_TURN : turnToWinner
  const spins = MIN_SPINS + Math.floor(Math.random() * EXTRA_SPINS)

  return { winner, turn: spins * FULL_TURN + finalTurn, duration: MIN_SPIN_MS + Math.random() * EXTRA_SPIN_MS }
}

/** How much of its turn the wheel has done, from 0 to 1. It starts fast, then slows down. */
export function easeSpin(progress) {
  return 1 - (1 - progress) ** 3
}
