import { fetchFromServer } from './helperServer'

const PSN_API = 'http://localhost:5757'

// The status psn_server.py answers with when PSN doesn't accept your sign-in
export const SIGNED_OUT = 401

const TROPHY_TYPES = ['bronze', 'silver', 'gold', 'platinum']

export function psnFetch(path, options) {
  return fetchFromServer(`${PSN_API}${path}`, { ...options, headers: { 'Content-Type': 'application/json' } })
}

export async function fetchPsnStatus() {
  const { connected, online_id: name } = await psnFetch('/status')

  return { connected, name }
}

/** Whether PSN's trophy totals for a game differ from the trophies saved for it, so they need fetching again. */
export function hasTrophyChanges(psnGame, savedTrophies) {
  if (!savedTrophies) return true

  return TROPHY_TYPES.some(type => {
    const saved = savedTrophies.filter(t => t.type === type)
    const savedEarned = saved.filter(t => t.earned)

    return saved.length !== psnGame.defined[type] || savedEarned.length !== psnGame.earned[type]
  })
}

/** Turns a game from psn_server.py into a DanOS one. Leave trophies out if they couldn't be fetched. */
export function toDanosGame(psnGame, psnTrophies) {
  const trophies = psnTrophies?.map(t => ({
    id: t.id,
    name: t.name || 'Unknown trophy',
    description: t.description || '',
    type: t.type || 'bronze',
    earned: !!t.earned,
    hidden: !!t.hidden,
    iconUrl: t.icon_url || null,
    earnedAt: t.earned_at || null,
  }))

  return {
    id: psnGame.np_communication_id,
    npCommunicationId: psnGame.np_communication_id,
    title: psnGame.title,
    platform: ['PS5', 'PS4', 'PS3'].find(p => psnGame.platform?.includes(p)) || 'PS4',
    coverUrl: psnGame.icon_url || '',
    genre: '',
    notes: '',
    psnSynced: true,
    lastSynced: new Date().toISOString(),
    trophies,
    platinum: !!trophies?.some(t => t.type === 'platinum' && t.earned),
    progress: psnGame.progress || 0,
  }
}
