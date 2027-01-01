// External Components
import { useState } from 'react'
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import FormField from '../FormField'
import { MODULES } from '../../utils/modules'

function ModuleOption({ module, isPinned, onToggle }) {
  return (
    <label className={isPinned ? 'landing-settings-module is-pinned' : 'landing-settings-module'}>
      <input className="landing-settings-checkbox" type="checkbox" checked={isPinned} onChange={onToggle} />
      <span className="landing-settings-emoji">{module.emoji}</span>
      <span className="landing-settings-label">{module.label}</span>
    </label>
  )
}

// Changes are only kept once they're saved
export default function LandingSettings({ config, onSave, onClose }) {
  const [form, setForm] = useState(config)
  const pinnedIds = form.pinnedModules || []

  function update(changes) {
    setForm(prev => ({ ...prev, ...changes }))
  }

  function togglePinned(id) {
    update({ pinnedModules: pinnedIds.includes(id) ? pinnedIds.filter(p => p !== id) : [...pinnedIds, id] })
  }

  return (
    <div className="bt-modal">
      <div className="bt-modal__panel landing-settings">
        <div className="landing-settings-header">
          <h2 className="landing-settings-title">Customise landing page</h2>
          <button className="landing-settings-close" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="landing-settings-fields">
          <FormField label="OS Name (shown in sidebar)">
            <input value={form.osName || 'DanOS'} onChange={e => update({ osName: e.target.value })} placeholder="DanOS" />
          </FormField>
          <FormField label="Greeting">
            <input value={form.greeting} onChange={e => update({ greeting: e.target.value })} />
          </FormField>
          <FormField label="Subtitle">
            <input value={form.subtitle} onChange={e => update({ subtitle: e.target.value })} />
          </FormField>
          <FormField label="Pinned modules" className="landing-settings-pinned">
            <div className="landing-settings-modules">
              {MODULES.map(module => (
                <ModuleOption
                  key={module.id} module={module} isPinned={pinnedIds.includes(module.id)}
                  onToggle={() => togglePinned(module.id)}
                />
              ))}
            </div>
          </FormField>
          <label className="landing-settings-quote">
            <input
              className="landing-settings-checkbox" type="checkbox" checked={form.showQuote}
              onChange={e => update({ showQuote: e.target.checked })}
            />
            <span className="landing-settings-label">Show pick-me-up quote</span>
          </label>
        </div>
        <div className="landing-settings-buttons">
          <Btn onClick={() => onSave(form)}>Save changes</Btn>
          <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        </div>
      </div>
    </div>
  )
}
