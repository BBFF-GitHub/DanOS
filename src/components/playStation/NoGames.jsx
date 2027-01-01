// External Components
import { Plus, Wifi } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'

const HINTS = {
  connected: 'Click "Sync PSN" to import all your games automatically.',
  notConnected: 'Connect your PSN account to sync automatically, or add games manually.',
}

export default function NoGames({ isConnected, onConnect, onAddGame }) {
  return (
    <Card className="games-empty">
      <p className="games-empty-emoji">🎮</p>
      <p className="games-empty-message">No games yet.</p>
      <p className="games-empty-hint">{isConnected ? HINTS.connected : HINTS.notConnected}</p>
      <div className="games-empty-buttons">
        {!isConnected && <Btn variant="secondary" onClick={onConnect}><Wifi size={13} /> Connect PSN</Btn>}
        <Btn onClick={onAddGame}><Plus size={14} /> Add manually</Btn>
      </div>
    </Card>
  )
}
