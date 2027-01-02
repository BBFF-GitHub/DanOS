// Internal Components
import { toDateKey } from '../utils/dates'
import { useLocalStorage } from './useLocalStorage'

const MAX_SAVED_SESSIONS = 100

const NO_STATS = { taskLog: [], totalFocusMins: 0, sessionsCompleted: 0 }

/** ringStyle is one of RING_STYLES, and ringDuration is in seconds */
const EMPTY_DATA = { ...NO_STATS, customPresets: [], ringStyle: 'chime', ringDuration: 3 }

// The Focus Timer's saved settings, presets and stats. The timer itself isn't saved, so it starts again on a refresh.
export function useFocusData() {
  const [saved, setSaved] = useLocalStorage('danos-focus-timer', EMPTY_DATA)
  const data = { ...EMPTY_DATA, ...saved }

  // getChanges is given the latest data
  function update(getChanges) {
    setSaved(prev => {
      const latest = { ...EMPTY_DATA, ...prev }

      return { ...latest, ...getChanges(latest) }
    })
  }

  // Every session counts towards the stats, but only ones with a task are listed
  function addSession(preset, task) {
    const now = new Date()
    const session = { id: now.getTime(), task, mins: preset.work, date: toDateKey(now), preset: preset.label }

    update(({ taskLog, totalFocusMins, sessionsCompleted }) => ({
      totalFocusMins: totalFocusMins + preset.work,
      sessionsCompleted: sessionsCompleted + 1,
      taskLog: task ? [session, ...taskLog].slice(0, MAX_SAVED_SESSIONS) : taskLog,
    }))
  }

  function addPreset(preset) {
    const newPreset = { ...preset, id: `custom_${Date.now()}` }

    update(({ customPresets }) => ({ customPresets: [...customPresets, newPreset] }))
  }

  function resetStats() {
    if (window.confirm('Reset all focus stats?')) update(() => NO_STATS)
  }

  return {
    data, addSession, addPreset, resetStats,
    changeRing: changes => update(() => changes),
    deletePreset: id => update(({ customPresets }) => ({ customPresets: customPresets.filter(p => p.id !== id) })),
  }
}
