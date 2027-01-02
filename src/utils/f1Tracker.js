/** Links to the separate BBFF F1 Tracker app, which replaced the F1 Sim page.
 * Override the address in .env.local with VITE_F1_APP_URL if it changes. */ 
export const F1_APP_URL = import.meta.env.VITE_F1_APP_URL || 'http://localhost:4200'

// The browser storage key the old F1 Sim page saved to
const OLD_F1_STORAGE_KEY = 'danos-f1sim'
const F1_PROJECT_ADDED_KEY = 'danos-f1-project-added'

// How long to keep the download link alive before freeing it
const DOWNLOAD_CLEANUP_MS = 1000
const PROJECTS_STORAGE_KEY = "danos-projects"

// Opens BBFF F1 Tracker in a new tab, at a season if a year is given (the Wheel of Decide passes one)
export function openF1Tracker(year) {
  const url = year ? `${F1_APP_URL}/?year=${encodeURIComponent(year)}` : F1_APP_URL

  window.open(url, '_blank', 'noopener')
}

export const F1_TRACKER_PROJECT = {
  id: 2,
  name: 'BBFF F1 Tracker',
  emoji: '🏎️',
  description: 'Your F1 career through every season, with race results and standings. Start it with its own run.cmd first.',
  url: F1_APP_URL,
  colour: 'red',
  tags: ['Gaming', 'F1'],
  status: 'active',
}

/** Adds the tracker to a saved My Projects list, once, so deleting it later sticks.
 * It takes over the old "F1 Career Mode Tracker" placeholder if that never got a link. */ 
export function addF1TrackerProject() {
  if (localStorage.getItem(F1_PROJECT_ADDED_KEY)) return

  try {
    const projects = JSON.parse(localStorage.getItem(PROJECTS_STORAGE_KEY) || '[]')
    const placeholder = projects.find(p => p.name === 'F1 Career Mode Tracker' && !p.url)

    if (placeholder) Object.assign(placeholder, F1_TRACKER_PROJECT, { id: placeholder.id })
    else if (projects.length > 0) projects.push({ ...F1_TRACKER_PROJECT, id: Date.now() })

    // An empty list shows the default projects, which already include it
    if (projects.length > 0) localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects))

    localStorage.setItem(F1_PROJECT_ADDED_KEY, 'true')
  } catch (error) {
    console.error('Could not add BBFF F1 Tracker to My Projects:', error)
  }
}

// True when the old F1 Sim page left seasons in this browser, so there is something to export
export function hasOldF1Data() {
  try {
    return (JSON.parse(localStorage.getItem(OLD_F1_STORAGE_KEY) || '{}').seasons || []).length > 0
  } catch {
    return false
  }
}

/** Downloads the old F1 Sim data as a file for BBFF F1 Tracker's "Import DanOS export" button. The browser copy is left
 * as it is, so nothing is lost if the import needs another go. */ 
export function exportOldF1Data() {
  const stored = localStorage.getItem(OLD_F1_STORAGE_KEY)
  const date = new Date().toISOString().slice(0, 10)
  const link = document.createElement('a')

  if (!stored || !hasOldF1Data()) {
    alert('No F1 Sim seasons are saved in this browser. Use "Import starter data" in BBFF F1 Tracker instead.')

    return
  }

  link.href = URL.createObjectURL(new Blob([stored], { type: 'application/json' }))
  link.download = `danos-f1-export-${date}.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), DOWNLOAD_CLEANUP_MS)
}
