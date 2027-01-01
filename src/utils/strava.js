// Internal Components
import { fetchFromServer } from './helperServer'

// Global Variables
const STRAVA_API = 'http://localhost:5858'

export function stravaFetch(path, options) {
  return fetchFromServer(`${STRAVA_API}${path}`, options)
}

export async function fetchStravaStatus() {
  const { connected, athlete } = await stravaFetch('/status')

  return { connected, name: athlete?.name }
}
