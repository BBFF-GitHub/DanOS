// Internal Components
import { DEFAULT_TILE_SETTINGS, FONTS } from '../../utils/dashboardTiles'

const STAT_OPTIONS = { events: 'Events', ideas: 'Ideas', shopping: 'Shopping', pickmeups: 'Pickmeups' }

// Goes back to the tile's usual number if it's cleared
function NumberSetting({ id, name, label, min = 1, max, settings, onChange }) {
  return (
    <label className="tile-settings-field">
      {label}:
      <input
        className="tile-settings-number" type="number" min={min} max={max} value={settings[name]}
        onChange={e => onChange({ [name]: Number(e.target.value) || DEFAULT_TILE_SETTINGS[id][name] })}
      />
    </label>
  )
}

function CheckboxSetting({ label, checked, onChange }) {
  return (
    <label className="tile-settings-option">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />{label}
    </label>
  )
}

function ToggleSetting({ name, label, settings, onChange }) {
  return (<CheckboxSetting label={label} checked={!!settings[name]} onChange={checked => onChange({ [name]: checked })} />)
}

function BirthdaysSettings(props) {
  return (
    <>
      <NumberSetting {...props} name="maxItems" label="Max items" max={20} />
      <NumberSetting {...props} name="daysAhead" label="Days ahead" min={7} max={365} />
    </>
  )
}

function FinanceSettings(props) {
  return (
    <div className="tile-settings-options">
      <ToggleSetting {...props} name="showIncome" label="In" />
      <ToggleSetting {...props} name="showSpend" label="Out" />
      <ToggleSetting {...props} name="showNet" label="Net" />
    </div>
  )
}

function FitnessSettings({ settings, onChange }) {
  return (
    <label className="tile-settings-field">
      Period:
      <select className="tile-settings-select" value={settings.period} onChange={e => onChange({ period: e.target.value })}>
        <option value="week">This week</option>
        <option value="month">This month</option>
      </select>
    </label>
  )
}

function StatsSettings({ settings, onChange }) {
  const shown = new Set(settings.show)

  return (
    <div className="tile-settings-options">
      {Object.entries(STAT_OPTIONS).map(([key, label]) => (
        <CheckboxSetting
          key={key} label={label} checked={shown.has(key)}
          onChange={checked => onChange({ show: checked ? [...shown, key] : [...shown].filter(k => k !== key) })}
        />
      ))}
    </div>
  )
}

// The 92 Club tile has none of its own
const SETTINGS = {
  pickmeup: props => <ToggleSetting {...props} name="showSource" label="Show source" />,
  stats: StatsSettings,
  upcoming: props => <NumberSetting {...props} name="maxItems" label="Max items" max={20} />,
  birthdays: BirthdaysSettings,
  ideas: props => <NumberSetting {...props} name="maxItems" label="Max items" max={15} />,
  shopping: props => <NumberSetting {...props} name="maxItems" label="Max items" max={20} />,
  fitness: FitnessSettings,
  finance: FinanceSettings,
}

// A tile's font size and its own settings. onChange gets all of its settings, with the change made.
export default function TileSettings({ id, settings, fontKey, onChange, onChangeFont }) {
  const OwnSettings = SETTINGS[id]

  return (
    <div className="tile-settings">
      <label className="tile-settings-field">
        Font size:
        <select className="tile-settings-select" value={fontKey} onChange={e => onChangeFont(e.target.value)}>
          {FONTS.map(f => <option key={f.key} value={f.key}>{f.label} ({f.size})</option>)}
        </select>
      </label>
      {OwnSettings && <OwnSettings id={id} settings={settings} onChange={changes => onChange({ ...settings, ...changes })} />}
    </div>
  )
}
