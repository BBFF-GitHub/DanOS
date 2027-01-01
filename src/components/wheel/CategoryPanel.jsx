// External Components
import { Plus, Trash2 } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import CategoryEntries from './CategoryEntries'
import CategoryForm from './CategoryForm'

function Category({ category: { name, emoji, colour, entries }, isOpen, onToggle, onDelete, children }) {
  function deleteCategory(e) {
    e.stopPropagation()
    onDelete()
  }

  return (
    <div>
      <div className={`wheel-category ${isOpen ? 'is-open' : ''}`} style={{ '--wheel-colour': colour }} onClick={onToggle}>
        <span className="wheel-category-emoji">{emoji}</span>
        <span className="wheel-category-name">{name}</span>
        <span className="wheel-category-count">{entries.length}</span>
        <button className="wheel-action" onClick={deleteCategory}><Trash2 size={12} /></button>
      </div>
      {isOpen && children}
    </div>
  )
}

// Adds and deletes categories, and opens them to change their entries. wheel comes from useWheelCategories.
export default function CategoryPanel({ wheel, onLinkEntry }) {
  const { categories, categoryForm, openId, toggleOpen, deleteCategory } = wheel

  return (
    <Card>
      <div className="wheel-categories-header">
        <h3 className="wheel-panel-title">Categories</h3>
        <Btn size="sm" onClick={categoryForm.openNew}><Plus size={12} /> Add</Btn>
      </div>
      {categoryForm.isOpen && <CategoryForm categoryForm={categoryForm} />}
      <div className="wheel-categories">
        {categories.map(category => (
          <Category
            key={category.id} category={category} isOpen={openId === category.id} onToggle={() => toggleOpen(category.id)}
            onDelete={() => deleteCategory(category.id)}
          >
            <CategoryEntries entries={category.entries} wheel={wheel} onLinkEntry={onLinkEntry} />
          </Category>
        ))}
      </div>
    </Card>
  )
}
