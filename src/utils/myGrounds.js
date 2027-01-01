// Internal Components
import { fetchFromServer } from './helperServer'

// See mygrounds_server.py
const SERVER_URL = 'http://localhost:5959'

export async function isServerRunning() {
  try {
    await fetchFromServer(`${SERVER_URL}/health`)

    return true
  } catch {
    return false
  }
}

/** Turns an export from the myGrounds app into games */
export async function parseExport(csv) {
  const { games } = await fetchFromServer(`${SERVER_URL}/import-csv`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ csv }),
  })

  return games
}
