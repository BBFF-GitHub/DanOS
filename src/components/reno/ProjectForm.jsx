// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { ROOMS } from '../../utils/reno'

export default function ProjectForm({ projectForm: { form, update, save, close } }) {
  return (
    <Card className="reno-form">
      <h3 className="reno-form-title">New project</h3>
      <div className="reno-form-fields">
        <input className="reno-form-emoji" value={form.emoji} onChange={e => update({ emoji: e.target.value })} />
        <input
          className="reno-form-name" value={form.name} onChange={e => update({ name: e.target.value })}
          placeholder="Project name" autoFocus
        />
        <select className="reno-form-room" value={form.room} onChange={e => update({ room: e.target.value })}>
          {ROOMS.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div className="reno-form-buttons">
        <Btn onClick={save}>Create project</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </Card>
  )
}
