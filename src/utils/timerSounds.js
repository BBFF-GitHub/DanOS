export const RING_STYLES = [
  { value: 'chime', label: '🎵 Chime' },
  { value: 'bell', label: '🔔 Bell' },
  { value: 'pulse', label: '📳 Pulse' },
  { value: 'silent', label: '🔇 Silent' },
]

/**
 * How each ring sounds. Notes are in hertz and times in seconds: each note lasts noteLength and starts noteGap after the
 * one before. They all repeat every repeatEvery, with no new repeats in the last endGap.
 */
const RINGS = {
  chime: {
    notes: [523, 659, 784, 1047], wave: 'sine', volume: 0.15, noteLength: 0.4, noteGap: 0.13, repeatEvery: 0.7, endGap: 0.5,
  },
  bell: { notes: [440], wave: 'triangle', volume: 0.25, noteLength: 0.8, noteGap: 0, repeatEvery: 1.2, endGap: 0.8 },
  pulse: { notes: [880], wave: 'square', volume: 0.1, noteLength: 0.08, noteGap: 0, repeatEvery: 0.25, endGap: 0.1 },
}

/** What notes fade to, as they can't fade all the way to 0 */
const FADED_VOLUME = 0.001

let audio = null

/** Browsers limit how many of these there can be, so one is kept for every ring */
function getAudio() {
  audio ??= new (window.AudioContext || window.webkitAudioContext)()

  return audio
}

function playNote(note, start, { wave, volume, noteLength }) {
  const context = getAudio()
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const end = start + noteLength

  oscillator.type = wave
  oscillator.frequency.value = note
  gain.gain.setValueAtTime(volume, start)
  gain.gain.exponentialRampToValueAtTime(FADED_VOLUME, end)
  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(start)
  oscillator.stop(end)
}

/** Plays a ring for a number of seconds. Silent, or a style that isn't known, plays nothing. */
export function playRing(style, duration) {
  const ring = RINGS[style]
  if (!ring) return

  try {
    const start = getAudio().currentTime
    const lastRepeat = start + duration - ring.endGap

    for (let time = start; time < lastRepeat; time += ring.repeatEvery)
      ring.notes.forEach((note, index) => playNote(note, time + index * ring.noteGap, ring))
  } catch {
    // The timer still works in a browser that won't play sounds
  }
}
