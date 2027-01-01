// External Components
import { Pencil, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { getMakeColour } from '../../utils/f1Models'

function ModelRow({ model, fields, onEdit, onDelete }) {
  return (
    <tr>
      {fields.map(({ name }) => <td key={name} data-field={name}>{model[name]}</td>)}
      <td><span className="model-make" style={{ '--make-colour': getMakeColour(model.make) }}>{model.make}</span></td>
      <td data-field="size">{model.size}</td>
      <td>
        {model.packed
          ? <span className="model-status" data-tone="muted">📦 Packed</span>
          : <span className="model-status" data-tone="success">🏠 Displayed</span>}
      </td>
      <td className="model-actions">
        <button className="model-action" onClick={() => onEdit(model)}><Pencil size={12} /></button>
        <button className="model-action" onClick={() => onDelete(model.id)}><Trash2 size={12} /></button>
      </td>
    </tr>
  )
}

export default function ModelTable({ kind, models, onEdit, onDelete }) {
  return (
    <Card className="model-table">
      <div className="model-table-scroll">
        <table className="bt-table bt-table--compact bt-table--striped bt-table--hover">
          <thead>
            <tr>
              {kind.fields.map(f => <th key={f.name}>{f.heading}</th>)}
              <th>Make</th><th>Scale</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {models.map(m => <ModelRow key={m.id} model={m} fields={kind.fields} onEdit={onEdit} onDelete={onDelete} />)}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
