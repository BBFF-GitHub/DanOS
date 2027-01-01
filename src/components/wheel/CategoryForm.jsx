// Internal Components
import Btn from '../Btn'
import EmojiPicker from './EmojiPicker'
import { getColourCode } from '../../utils/wheelCategories'

function ColourField({ colour, onChange }) {
  const code = getColourCode(colour)

  return (
    <div className="wheel-category-colour">
      <label className="wheel-category-colour-label">Colour</label>
      <input
        type="color" className="wheel-category-colour-input" value={code} onChange={e => onChange(e.target.value)}
      />
      <span className="wheel-category-colour-code">{code}</span>
      <div className="wheel-category-colour-preview" style={{ '--wheel-colour': colour }} />
    </div>
  )
}

// Adds a category. categoryForm comes from useItemForm.
export default function CategoryForm({ categoryForm: { form, update, save, close } }) {
  return (
    <div className="wheel-category-form">
      <div className="wheel-category-form-name">
        <EmojiPicker value={form.emoji} onChange={emoji => update({ emoji })} />
        <input
          value={form.name} onChange={e => update({ name: e.target.value })} onKeyDown={e => e.key === 'Enter' && save()}
          placeholder="Category name" autoFocus
        />
      </div>
      <ColourField colour={form.colour} onChange={colour => update({ colour })} />
      <div className="wheel-category-form-buttons">
        <Btn size="sm" onClick={save}>Save</Btn>
        <Btn size="sm" variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </div>
  )
}
