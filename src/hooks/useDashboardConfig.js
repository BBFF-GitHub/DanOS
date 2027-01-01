// External Components
import { useMemo } from 'react'

// Internal Components
import {
  DEFAULT_FONT, DEFAULT_FONT_KEYS, DEFAULT_LAYOUT, DEFAULT_TILE_SETTINGS, getNewTilePosition, tidyLayout,
} from '../utils/dashboardTiles'

// Which tiles the dashboard shows, where, and each one's settings, with the ways to change them.
export function useDashboardConfig(config, setConfig) {
  const savedLayout = config?.layoutItems || DEFAULT_LAYOUT
  const layout = useMemo(() => tidyLayout(savedLayout), [savedLayout])

  function changeLayout(change) {
    setConfig(prev => ({ ...prev, layoutItems: change(prev?.layoutItems || DEFAULT_LAYOUT) }))
  }

  return {
    layout,
    getSettings: id => ({ ...DEFAULT_TILE_SETTINGS[id], ...(config?.tileConfigs || DEFAULT_TILE_SETTINGS)[id] }),
    getFontKey: id => (config?.fontKeys || DEFAULT_FONT_KEYS)[id] || DEFAULT_FONT,
    saveLayout: newLayout => changeLayout(() => newLayout),
    addTile: id => changeLayout(prev => [...prev, { i: id, ...getNewTilePosition(layout) }]),
    removeTile: id => changeLayout(prev => prev.filter(t => t.i !== id)),
    setSettings: (id, settings) => setConfig(prev => (
      { ...prev, tileConfigs: { ...(prev?.tileConfigs || DEFAULT_TILE_SETTINGS), [id]: settings } }
    )),
    setFontKey: (id, key) => setConfig(prev => (
      { ...prev, fontKeys: { ...(prev?.fontKeys || DEFAULT_FONT_KEYS), [id]: key } }
    )),
  }
}
