// Internal Components
import Btn from '../Btn'
import { PRIORITIES } from '../../utils/reno'

// One line for adding or editing a task. Enter saves it too.
export default function TaskForm({ taskForm, className, placeholder, saveLabel, cancelLabel }) {
  const { form, update, save, close } = taskForm

  return (
    <div className={className}>
      <input
        className="reno-task-form-text" value={form.text} onChange={e => update({ text: e.target.value })}
        onKeyDown={e => e.key === 'Enter' && save()} placeholder={placeholder} autoFocus
      />
      <select
        className="reno-task-form-priority" value={form.priority} onChange={e => update({ priority: e.target.value })}
      >
        {PRIORITIES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </select>
      <Btn size="sm" onClick={save}>{saveLabel}</Btn>
      <Btn size="sm" variant="ghost" onClick={close}>{cancelLabel}</Btn>
    </div>
  )
}
