// External Components
import { Plus } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { REDIRECT_PAGES } from '../../utils/wheelRedirects'
import RedirectDetails from './RedirectDetails'

// Adds a redirect. wheel comes from useWheelRedirects.
export default function RedirectForm({ entries, wheel: { form, updateForm, addRedirect, getRedirect } }) {
  const { entry, page, params } = form
  const available = [...new Set(entries)].filter(text => !getRedirect(text))

  return (
    <div className="wheel-redirect-form">
      <p className="wheel-redirect-form-title">Add redirect</p>
      <select value={entry} onChange={e => updateForm({ entry: e.target.value })}>
        <option value=""> -  Choose a wheel entry  - </option>
        {available.map(text => <option key={text} value={text}>{text}</option>)}
      </select>
      <select value={page} onChange={e => updateForm({ page: e.target.value, params: {} })}>
        <option value=""> - No redirect - </option>
        {REDIRECT_PAGES.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </select>
      <RedirectDetails page={page} params={params} onChange={changed => updateForm({ params: changed })} />
      <Btn size="sm" onClick={addRedirect} disabled={!entry || !page}><Plus size={12} /> Add redirect</Btn>
    </div>
  )
}
