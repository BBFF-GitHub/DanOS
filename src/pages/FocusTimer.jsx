// External Components
import { useState } from 'react'

// Internal Components
import Btn from '../components/Btn'
import { EMPTY_PRESET } from '../utils/focusTimer'
import FocusStats from '../components/focus/FocusStats'
import PageHeader from '../components/PageHeader'
import PresetSettings from '../components/focus/PresetSettings'
import RingSettings from '../components/focus/RingSettings'
import SessionLog from '../components/focus/SessionLog'
import TimerPanel from '../components/focus/TimerPanel'
import { useFocusData } from '../hooks/useFocusData'

export default function FocusTimer() {
  const { data, addSession, changeRing, addPreset, deletePreset, resetStats } = useFocusData()
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [presetForm, setPresetForm] = useState(EMPTY_PRESET)

  return (
    <div>
      <PageHeader
        title="⏱ Focus Timer"
        subtitle={`${data.totalFocusMins.toLocaleString()} mins focused · ${data.sessionsCompleted} sessions`}
        action={
          <Btn variant="ghost" size="sm" onClick={() => setIsSettingsOpen(prev => !prev)}>
            ⚙️ {isSettingsOpen ? 'Hide' : 'Settings'}
          </Btn>
        }
      />
      <div className="focus-layout">
        <TimerPanel data={data} onSession={addSession} />
        <div className="focus-sidebar">
          {isSettingsOpen && (
            <>
              <RingSettings data={data} onChange={changeRing} />
              <PresetSettings
                presets={data.customPresets} form={presetForm} onChange={setPresetForm} onAdd={addPreset}
                onDelete={deletePreset}
              />
            </>
          )}
          <FocusStats data={data} onReset={resetStats} />
          <SessionLog sessions={data.taskLog} />
        </div>
      </div>
    </div>
  )
}
