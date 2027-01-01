// External Components
import { Plus } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import FormField from '../FormField'
import { PANTRY_CATEGORIES } from '../../utils/shopping'

// Adds to the pantry. itemForm comes from useItemForm.
export default function PantryForm({ itemForm: { form, update, save } }) {
  return (
    <Card className="pantry-form">
      <p className="pantry-form-title">Add pantry item</p>
      <div className="pantry-form-fields">
        <FormField label="Item name" className="pantry-form-name">
          <input
            value={form.name} onChange={e => update({ name: e.target.value })} onKeyDown={e => e.key === 'Enter' && save()}
            placeholder="e.g. Chopped tomatoes" autoFocus
          />
        </FormField>
        <FormField label="Category" className="pantry-form-category">
          <select value={form.category} onChange={e => update({ category: e.target.value })}>
            <option value="">Select…</option>
            {PANTRY_CATEGORIES.map(category => <option key={category} value={category}>{category}</option>)}
          </select>
        </FormField>
        <FormField label="In stock" className="pantry-form-amount">
          <input type="number" min="0" value={form.qty} onChange={e => update({ qty: e.target.value })} placeholder="0" />
        </FormField>
        <FormField label="Unit" className="pantry-form-unit">
          <input value={form.unit} onChange={e => update({ unit: e.target.value })} placeholder="tins" />
        </FormField>
        <FormField label="Min qty" className="pantry-form-amount">
          <input type="number" min="1" value={form.minQty} onChange={e => update({ minQty: e.target.value })} placeholder="1" />
        </FormField>
        <Btn onClick={save}><Plus size={14} /> Add</Btn>
      </div>
      <p className="pantry-form-hint">
        Min qty = the minimum you want to keep in stock. DanOS will flag items below this.
      </p>
    </Card>
  )
}
