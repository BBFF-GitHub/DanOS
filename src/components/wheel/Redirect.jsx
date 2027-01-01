// External Components
import { Trash2 } from 'lucide-react'

// Internal Components
import { getRedirectParts, REDIRECT_PAGES } from '../../utils/wheelRedirects'
import RedirectDetails from './RedirectDetails'

// One entry's redirect, which opens up for editing. wheel comes from useWheelRedirects.
export default function Redirect({ redirect, wheel: { editingEntry, toggleEditing, saveRedirect, deleteRedirect } }) {
  const { entry, page, params } = redirect
  const isEditing = editingEntry === entry

  return (
    <div className="wheel-redirect">
      <div className="wheel-redirect-header">
        <div className="wheel-redirect-text">
          <p className="wheel-redirect-entry">{entry}</p>
          <p className="wheel-redirect-page">→ {getRedirectParts(redirect).join(' · ')}</p>
        </div>
        <button className="wheel-action wheel-redirect-edit" onClick={() => toggleEditing(entry)}>{isEditing ? '▲' : '✏️'}</button>
        <button className="wheel-action wheel-redirect-delete" onClick={() => deleteRedirect(entry)}><Trash2 size={13} /></button>
      </div>
      {isEditing && (
        <div className="wheel-redirect-editor">
          <select value={page} onChange={e => saveRedirect(entry, e.target.value, {})}>
            {REDIRECT_PAGES.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
          <RedirectDetails page={page} params={params} onChange={changed => saveRedirect(entry, page, changed)} />
        </div>
      )}
    </div>
  )
}
