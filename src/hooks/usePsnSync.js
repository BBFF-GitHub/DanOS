// Internal Components
import { fetchPsnStatus, hasTrophyChanges, psnFetch, SIGNED_OUT, toDanosGame } from '../utils/psn'
import { useConnection } from './useConnection'
import { useSyncJob } from './useSyncJob'

// Adds a synced game, or updates it in place. Your own edits to it, and games added by hand, are kept.
function mergeGame(games, synced) {
  const existing = games.find(g => g.npCommunicationId === synced.npCommunicationId)

  if (!existing) return [...games, { ...synced, trophies: synced.trophies || [] }]

  const { trophies, platinum, progress, lastSynced } = synced
  const updates = trophies ? { trophies, platinum, progress, lastSynced } : { progress }

  return games.map(g => g === existing ? { ...g, ...updates } : g)
}

// The PSN connection and sync. Used by App, so a sync carries on whichever page is open.
export function usePsnSync(savedGames, setPsData) {
  const connection = useConnection(fetchPsnStatus)
  const { job, run, dismiss } = useSyncJob()

  async function fetchGames(report) {
    report({ message: 'Fetching games list…' })

    const { games } = await psnFetch('/games')
    const savedTrophies = new Map(savedGames.map(g => [g.npCommunicationId, g.trophies]))
    // PSN only gives trophies for one game at a time, so ask just for the games that have changed
    const changed = games.filter(g => hasTrophyChanges(g, savedTrophies.get(g.np_communication_id)))
    let failed = 0

    if (changed.length === 0) return 'Already up to date, no trophy changes.'

    for (const [index, psnGame] of changed.entries()) {
      const { platform } = toDanosGame(psnGame)
      let trophies = null

      report({ message: `Fetching trophies: ${psnGame.title}`, done: index, total: changed.length })

      try {
        trophies = (await psnFetch(`/trophies?np_communication_id=${psnGame.np_communication_id}&platform=${platform}`)).trophies
      } catch (error) {
        // One game failing shouldn't stop the rest, but nothing else will work once signed out or without the server
        if (error.status === SIGNED_OUT || !error.status) throw error

        failed++
      }

      // Saved one at a time, so closing DanOS part way through keeps the games done so far
      setPsData(prev => ({ ...prev, games: mergeGame(prev.games || [], toDanosGame(psnGame, trophies)) }))
    }

    return failed > 0
      ? `Updated ${changed.length - failed} of ${changed.length} changed games. Sync again to retry the rest.`
      : `Updated trophies for ${changed.length} of ${games.length} games.`
  }

  async function sync() {
    await run(fetchGames)
    connection.check()
  }

  return { ...connection, job, sync, dismiss }
}
