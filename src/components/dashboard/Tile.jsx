// External Components
import { Settings, X } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { getFontSize, TILES_BY_ID } from '../../utils/dashboardTiles'
import TileSettings from './TileSettings'

// One tile's frame: its title, what's inside it, and its settings when they're open.
export default function Tile({
  id, children, config, isEditing, isSettingsOpen, onToggleSettings, onRemove, onNavigate,
}) {
  const { label, page } = TILES_BY_ID.get(id)
  const fontKey = config.getFontKey(id)

  // So that clicking in a tile doesn't start dragging it
  const stopDrag = e => e.stopPropagation()

  return (
    <Card className="tile" data-tile={id} style={{ '--tile-font-size': getFontSize(fontKey) }}>
      <div className="tile-header">
        {isEditing && <span className="tile-grip">⠿</span>}
        <button className="tile-title" onClick={() => onNavigate(page)} title={`Go to ${label}`}>{label}</button>
        {isEditing && (
          <div className="tile-actions">
            <button className="tile-action" onClick={onToggleSettings} title="Configure"><Settings size={13} /></button>
            <button className="tile-action" onClick={onRemove} title="Remove"><X size={13} /></button>
          </div>
        )}
      </div>
      <div className="tile-body" onMouseDown={stopDrag}>{children}</div>
      {isEditing && isSettingsOpen && (
        <TileSettings
          id={id} settings={config.getSettings(id)} fontKey={fontKey}
          onChange={settings => config.setSettings(id, settings)} onChangeFont={key => config.setFontKey(id, key)}
        />
      )}
    </Card>
  )
}
