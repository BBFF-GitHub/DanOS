// External Components
import { useState } from 'react'

// Internal Components
import { DEFAULT_PRESETS } from '../../utils/focusTimer'
import { playRing } from '../../utils/timerSounds'
import PresetButtons from './PresetButtons'
import RoundDots from './RoundDots'
import TaskPicker from './TaskPicker'
import TimerControls from './TimerControls'
import TimerDial from './TimerDial'
import { useFocusTimer } from '../../hooks/useFocusTimer'

// The timer, which keeps its own countdown so that the rest of the page isn't redrawn every second
export default function TimerPanel({ data: { customPresets, ringStyle, ringDuration }, onSession }) {
  const [task, setTask] = useState('')
  const timer = useFocusTimer(finishPhase)

  function finishPhase(preset, phase) {
    playRing(ringStyle, ringDuration)
    if (phase === 'work') onSession(preset, task)
  }

  return (
    <div className="focus-timer" data-phase={timer.phase}>
      <PresetButtons
        presets={[...DEFAULT_PRESETS, ...customPresets]} selected={timer.preset} onSelect={timer.choosePreset}
      />
      <TaskPicker task={task} onChange={setTask} />
      <TimerDial timer={timer} />
      <TimerControls timer={timer} />
      <RoundDots timer={timer} />
    </div>
  )
}
