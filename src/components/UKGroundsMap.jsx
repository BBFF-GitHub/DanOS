// Internal Components
import { LEAGUE_COLOURS } from '../utils/clubs'
import { MAP_HEIGHT, MAP_WIDTH, UK_BOUNDS, UK_MAP_PATHS } from './ukMapData.js'

const GROUND_COORDS = {
  1: [51.555,-0.108], 2: [52.509,-1.885], 3: [50.735,-1.838],
  4: [51.491,-0.289], 5: [50.862,-0.083], 6: [51.482,-0.191],
  7: [51.398,-0.085], 8: [53.438,-2.966], 9: [51.475,-0.221],
  10: [52.055, 1.145], 11: [52.620,-1.142], 12: [53.431,-2.961],
  13: [53.483,-2.200], 14: [53.463,-2.291], 15: [54.975,-1.622],
  16: [52.940,-1.133], 17: [50.906,-1.391], 18: [51.604,-0.066],
  19: [51.538,-0.016], 20: [52.590,-2.130], 21: [53.730,-2.489],
  22: [51.440,-2.620], 23: [53.789,-2.230], 24: [51.473,-3.203],
  25: [52.448,-1.499], 26: [52.915,-1.447], 27: [53.746,-0.368],
  28: [53.777,-1.572], 29: [51.883,-0.432], 30: [54.578,-1.217],
  31: [51.486,-0.051], 32: [52.622, 1.309], 33: [51.716,-1.209],
  34: [50.388,-4.122], 35: [50.796,-1.064], 36: [53.777,-2.681],
  37: [51.523,-0.232], 38: [53.370,-1.471], 39: [53.000,-2.175],
  40: [54.914,-1.388], 41: [51.643,-3.935], 42: [51.650,-0.402],
  43: [52.509,-2.064], 44: [53.411,-1.500], 45: [52.477,-1.869],
  46: [53.552,-1.479], 47: [53.804,-3.048], 48: [53.581,-2.536],
  49: [51.463,-2.576], 50: [52.823,-1.636], 51: [52.205, 0.118],
  52: [51.487, 0.036], 53: [50.726,-3.529], 54: [53.655,-1.768],
  55: [53.228,-0.540], 56: [52.013,-0.734], 57: [52.240,-0.939],
  58: [52.569,-0.237], 59: [51.455,-0.972], 60: [53.430,-1.363],
  61: [52.707,-2.750], 62: [51.902,-0.207], 63: [53.550,-2.665],
  64: [53.047,-2.992], 65: [53.406,-2.157], 66: [51.630,-0.799],
  67: [51.560,-0.013], 68: [51.107,-0.189], 69: [51.413,-0.196],
  70: [53.757,-2.361], 71: [53.800,-1.760], 72: [51.370, 0.013],
  73: [54.896,-2.940], 74: [51.899,-2.063], 75: [53.235,-1.424],
  76: [51.892, 0.898], 77: [53.089,-2.441], 78: [53.520,-1.122],
  79: [53.918,-2.891], 80: [51.384, 0.547], 81: [53.567,-0.073],
  82: [53.998,-1.528], 83: [54.065,-2.864], 84: [51.588,-2.996],
  85: [52.948,-1.149], 86: [53.044,-2.182], 87: [53.511,-2.281],
  88: [51.564,-1.782], 89: [53.374,-3.010], 90: [52.565,-1.984],
  91: [50.735,-1.838], 92: [51.588,-2.996]
}

function project(lat, lng) {
  const x = ((lng - UK_BOUNDS.lngMin) / (UK_BOUNDS.lngMax - UK_BOUNDS.lngMin)) * MAP_WIDTH
  const y = MAP_HEIGHT - ((lat - UK_BOUNDS.latMin) / (UK_BOUNDS.latMax - UK_BOUNDS.latMin)) * MAP_HEIGHT

  return [x, y]
}

// A club's dot, which is bigger and in its league's colour once visited. Clubs with no known place don't get one.
function Ground({ club: { id, name, league }, isVisited }) {
  const coords = GROUND_COORDS[id]
  if (!coords) return null

  const [x, y] = project(...coords)
  const style = isVisited
    ? { r: 7, fill: LEAGUE_COLOURS[league] || 'var(--bt-series-5)' }
    : { r: 3, fill: 'var(--bt-ink-muted)', opacity: 0.6 }

  return <circle cx={x} cy={y} {...style}><title>{isVisited ? `${name} ✓` : name}</title></circle>
}

// The country with a dot per ground. Scales to fit whatever box className gives it.
export default function UKGroundsMap({ clubs92, visited, className }) {
  const isVisited = club => Boolean(visited?.[club.id])

  // Visited grounds are drawn last, so they show on top
  const sortedClubs = [...clubs92].sort((a, b) => isVisited(a) - isVisited(b))

  return (
    <svg className={className} viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} role="img" aria-label="Map of grounds visited">
      {UK_MAP_PATHS.map(d => (
        <path key={d} d={d} fill="var(--bt-divider)" stroke="var(--bt-ink-muted)" strokeWidth="0.6" strokeLinejoin="round" />
      ))}
      {sortedClubs.map(club => <Ground key={club.id} club={club} isVisited={isVisited(club)} />)}
    </svg>
  )
}
