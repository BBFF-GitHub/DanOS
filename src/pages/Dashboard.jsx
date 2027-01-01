// External Components
import { Plus, Settings } from 'lucide-react'
import { useState } from 'react'

// Internal Components
import AddTilePanel from '../components/dashboard/AddTilePanel'
import Btn from '../components/Btn'
import Connections from '../components/Connections'
import PageHeader from '../components/PageHeader'
import TileGrid from '../components/dashboard/TileGrid'
import { TILES } from '../utils/dashboardTiles'
import { useDashboardConfig } from '../hooks/useDashboardConfig'

const AFTERNOON_HOUR = 12
const EVENING_HOUR = 18

function getGreeting(hour) {
  if (hour < AFTERNOON_HOUR) return 'Good morning'
  if (hour < EVENING_HOUR) return 'Good afternoon'

  return 'Good evening'
}

// Everything else it's given is data for the tiles
export default function Dashboard({ accounts, dashConfig, setDashConfig, onNavigate, ...data }) {
  const config = useDashboardConfig(dashConfig, setDashConfig)
  const [isEditing, setIsEditing] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [openSettingsId, setOpenSettingsId] = useState(null)
  const now = new Date()
  const shownIds = new Set(config.layout.map(t => t.i))
  const hiddenTiles = TILES.filter(t => !shownIds.has(t.id))
  const canAdd = isEditing && hiddenTiles.length > 0

  function toggleEditing() {
    setIsEditing(prev => !prev)
    setIsAdding(false)
    setOpenSettingsId(null)
  }

  function addTile(id) {
    config.addTile(id)
    setIsAdding(false)
  }

  function removeTile(id) {
    config.removeTile(id)
    setOpenSettingsId(null)
  }

  return (
    <div>
      <PageHeader
        title={`${getGreeting(now.getHours())}, Dan 👋`}
        subtitle={now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        action={(
          <div className="dashboard-actions">
            {canAdd && <Btn variant="secondary" size="sm" onClick={() => setIsAdding(prev => !prev)}><Plus size={13} /> Add tile</Btn>}
            <Btn variant={isEditing ? 'primary' : 'secondary'} size="sm" onClick={toggleEditing}>
              <Settings size={13} /> {isEditing ? 'Done' : 'Customise'}
            </Btn>
          </div>
        )}
      />
      <Connections accounts={accounts} onNavigate={onNavigate} />
      {canAdd && isAdding && <AddTilePanel tiles={hiddenTiles} onAdd={addTile} />}
      {isEditing && (
        <div className="dashboard-hint">
          🖱️ <strong>Drag</strong> tiles to rearrange · <strong>Drag the bottom-right corner</strong> to resize · Click <strong>⚙️</strong> to
          configure content
        </div>
      )}
      <TileGrid
        config={config} data={data} isEditing={isEditing} openSettingsId={openSettingsId} onRemove={removeTile}
        onToggleSettings={id => setOpenSettingsId(prev => prev === id ? null : id)} onNavigate={onNavigate}
      />
      {isEditing && config.layout.length === 0 && (
        <div className="dashboard-empty">
          <p className="dashboard-empty-emoji">🧩</p>
          <p className="dashboard-empty-message">No tiles yet.</p>
          <Btn onClick={() => setIsAdding(true)}><Plus size={14} /> Add your first tile</Btn>
        </div>
      )}
    </div>
  )
}
