// External Components
import { useCallback, useEffect, useState } from 'react'

// Internal Components
import { isServerRunning, parseExport } from '../utils/myGrounds'

const OFFLINE_MESSAGE = 'Could not reach the My Grounds server. Start DanOS with run.cmd'

function getImportedMessage(gameCount, groundCount) {
  const grounds = groundCount > 0 ? `, ${groundCount} new grounds marked visited` : ''

  return `✅ Imported ${gameCount} new games${grounds}.`
}

/** Takes an export from the myGrounds app from text to games. serverState is 'checking', 'running' or 'offline', and
 * preview has each game with the club whose ground it was at, if it's one of the clubs. */
export function useGroundsImport({ visited, games, findClub, importGames }) {
  const [serverState, setServerState] = useState('checking')
  const [text, setText] = useState('')
  const [isParsing, setIsParsing] = useState(false)
  const [message, setMessage] = useState(null)
  const [preview, setPreview] = useState([])

  const checkServer = useCallback(async () => {
    setServerState('checking')
    setServerState(await isServerRunning() ? 'running' : 'offline')
  }, [])

  useEffect(() => { checkServer() }, [checkServer])

  function cancel() {
    setPreview([])
    setMessage(null)
  }

  async function parse() {
    setIsParsing(true)
    setMessage(null)

    try {
      const parsed = await parseExport(text)

      setPreview(parsed.map(game => ({ game, club: findClub(game.ground) })))
      setMessage({ tone: 'info', text: `Parsed ${parsed.length} entries. Review below then confirm.` })
    } catch (error) {
      // Errors the server sent have a status
      setMessage({ tone: 'error', text: error.status ? error.message : OFFLINE_MESSAGE })
    }

    setIsParsing(false)
  }

  function confirm() {
    const savedIds = new Set(games.map(g => g.id))
    const added = preview.filter(({ game }) => !savedIds.has(game.id))
    const clubIds = [...new Set(added.filter(({ club }) => club).map(({ club }) => club.id))]
    const newClubIds = clubIds.filter(id => !visited[id])

    importGames(added.map(({ game }) => game), newClubIds)
    setMessage({ tone: 'success', text: getImportedMessage(added.length, newClubIds.length) })
    setPreview([])
    setText('')
  }

  return {
    serverState, checkServer, text, setText, isParsing, message, preview, parse, confirm, cancel,
    clear: () => {
      setText('')
      cancel()
    },
  }
}
