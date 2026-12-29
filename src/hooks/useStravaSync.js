// Internal Components
import { fetchStravaStatus, stravaFetch } from '../utils/strava'
import { useConnection } from './useConnection'
import { useSyncJob } from './useSyncJob'

const PAGE_SIZE = 200

// The Strava connection and sync. Used by App, so a sync carries on whichever page is open.
export function useStravaSync(activities, setFitnessData) {
  const connection = useConnection(fetchStravaStatus)
  const { job, run, dismiss } = useSyncJob()

  async function fetchActivities(report) {
    // Only ask for activities since the latest one already here
    const latestDate = activities.filter(a => a.source === 'strava').map(a => a.date).sort().pop()
    const after = latestDate ? `&after=${Math.floor(new Date(latestDate).getTime() / 1000)}` : ''
    const existingIds = new Set(activities.map(a => a.stravaId).filter(Boolean))
    const fetched = []
    let page = 1
    let batch

    report({ message: 'Fetching activities…' })

    do {
      batch = (await stravaFetch(`/activities?per_page=${PAGE_SIZE}${after}&page=${page}`)).activities || []
      fetched.push(...batch)
      page++
      report({ message: `Fetching activities: ${fetched.length} so far…` })
    } while (batch.length === PAGE_SIZE)

    const added = fetched.filter(a => !existingIds.has(a.stravaId))

    if (added.length === 0) return 'Already up to date, no new activities.'

    setFitnessData(prev => ({
      ...prev,
      activities: [...(prev.activities || []), ...added].sort((a, b) => b.date.localeCompare(a.date)),
    }))

    return `Synced ${added.length} new ${added.length === 1 ? 'activity' : 'activities'}.`
  }

  async function sync() {
    await run(fetchActivities)
    connection.check()
  }

  return { ...connection, job, sync, dismiss }
}
