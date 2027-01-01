// External Components
import GridLayout from 'react-grid-layout/legacy'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'

// Internal Components
import Tile from './Tile'
import TileContent from './TileContent'
import { useContainerWidth } from '../../hooks/useContainerWidth'

const COLUMNS = 4
const ROW_HEIGHT = 80
const MARGIN = [14, 14]
const NO_PADDING = [0, 0]
const RESIZE_HANDLES = ['se']

// The tiles in their saved places. They can be dragged and resized while editing.
export default function TileGrid({ config, data, isEditing, openSettingsId, onToggleSettings, onRemove, onNavigate }) {
  const [gridRef, gridWidth] = useContainerWidth()

  return (
    <div ref={gridRef} className={isEditing ? 'is-editing' : ''}>
      <GridLayout
        layout={config.layout} cols={COLUMNS} rowHeight={ROW_HEIGHT} width={gridWidth} margin={MARGIN}
        containerPadding={NO_PADDING} isDraggable={isEditing} isResizable={isEditing} resizeHandles={RESIZE_HANDLES}
        draggableHandle=".tile-header" onLayoutChange={config.saveLayout}
      >
        {config.layout.map(({ i: id }) => (
          <div key={id}>
            <Tile
              id={id} config={config} isEditing={isEditing} isSettingsOpen={openSettingsId === id}
              onToggleSettings={() => onToggleSettings(id)} onRemove={() => onRemove(id)} onNavigate={onNavigate}
            >
              <TileContent id={id} data={data} settings={config.getSettings(id)} onNavigate={onNavigate} />
            </Tile>
          </div>
        ))}
      </GridLayout>
    </div>
  )
}
