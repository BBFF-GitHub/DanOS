// External Components
import { Pencil, Plus, Trash2 } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { addEntryKeys } from '../../utils/wheelCategories'

function EntryForm({ text, onChange, onSave, onCancel }) {
  return (
    <div className="wheel-entry">
      <input
        className="wheel-entry-input" value={text} onChange={e => onChange(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && onSave()} autoFocus
      />
      <Btn size="sm" onClick={onSave}>✓</Btn>
      <Btn size="sm" variant="ghost" onClick={onCancel}>✕</Btn>
    </div>
  )
}

function Entry({ text, onLink, onRename, onDelete }) {
  return (
    <div className="wheel-entry">
      <span className="wheel-entry-text">{text}</span>
      <button className="wheel-action wheel-entry-link" title="Create redirect rule for this entry" onClick={onLink}>🔗</button>
      <button className="wheel-action" onClick={onRename}><Pencil size={11} /></button>
      <button className="wheel-action" onClick={onDelete}><Trash2 size={11} /></button>
    </div>
  )
}

// Adds, renames and deletes the open category's entries. wheel comes from useWheelCategories.
export default function CategoryEntries({ entries, wheel, onLinkEntry }) {
  const { newEntry, setNewEntry, addEntry, renaming, setRenaming, saveName, deleteEntry } = wheel

  return (
    <div className="wheel-category-entries">
      <div className="wheel-new-entry">
        <input
          className="wheel-new-entry-input" value={newEntry} onChange={e => setNewEntry(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addEntry()} placeholder="New entry..."
        />
        <Btn size="sm" onClick={addEntry}><Plus size={12} /></Btn>
      </div>
      <div className="wheel-entries">
        {addEntryKeys(entries).map(({ text, key }, index) => renaming?.key === key ? (
          <EntryForm
            key={key} text={renaming.text} onChange={newText => setRenaming({ key, text: newText })}
            onSave={() => saveName(index)} onCancel={() => setRenaming(null)}
          />
        ) : (
          <Entry
            key={key} text={text} onLink={() => onLinkEntry(text)} onRename={() => setRenaming({ key, text })}
            onDelete={() => deleteEntry(index)}
          />
        ))}
      </div>
    </div>
  )
}
