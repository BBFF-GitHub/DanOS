// Links to the separate BBFF F1 Tracker app, which replaced the F1 Sim page.
// Override the addresses in .env.local with VITE_F1_APP_URL and VITE_F1_API_URL if they change.
export const F1_APP_URL = import.meta.env.VITE_F1_APP_URL || 'http://localhost:4200'
export const F1_API_URL = import.meta.env.VITE_F1_API_URL || 'http://localhost:5080'

// The browser storage key the old F1 Sim page saved to
const OLD_F1_STORAGE_KEY = 'danos-f1sim'

// How long to keep the download link alive before freeing it
const DOWNLOAD_CLEANUP_MS = 1000

// Opens BBFF F1 Tracker in a new tab, at a season if a year is given (the Wheel of Decide passes one)
export function openF1Tracker(year) {
  const url = year ? `${F1_APP_URL}/?year=${encodeURIComponent(year)}` : F1_APP_URL

  window.open(url, '_blank', 'noopener')
}

// Gets the latest season's headline numbers for the dashboard tile. Throws if the API is not running.
export async function fetchF1Summary(signal) {
  const res = await fetch(`${F1_API_URL}/api/summary`, { signal })
  if (res.status === 404) return null

  if (!res.ok) throw new Error(`BBFF F1 Tracker API returned ${res.status}`)

  return res.json()
}

// True when the old F1 Sim page left seasons in this browser, so there is something to export
export function hasOldF1Data() {
  try {
    return (JSON.parse(localStorage.getItem(OLD_F1_STORAGE_KEY) || '{}').seasons || []).length > 0
  } catch {
    return false
  }
}

// Downloads the old F1 Sim data as a file for BBFF F1 Tracker's "Import DanOS export" button. The browser copy is left
// as it is, so nothing is lost if the import needs another go.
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
