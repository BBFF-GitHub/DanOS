// Internal Components
import { getRedirectPage, MUSCLE_GROUPS } from '../../utils/wheelRedirects'

// Where on its page a redirect opens, for the pages that have a choice
export default function RedirectDetails({ page, params, onChange }) {
  const { hasYear, hasGroup } = getRedirectPage(page) || {}

  if (hasYear) {
    return (
      <input
        type="number" value={params?.year || ''} placeholder="Season year e.g. 2026"
        onChange={e => onChange({ year: parseInt(e.target.value, 10) || undefined })}
      />
    )
  }

  if (hasGroup) {
    return (
      <select value={params?.group || ''} onChange={e => onChange({ group: e.target.value || undefined })}>
        <option value=""> -  Any muscle group  - </option>
        {MUSCLE_GROUPS.map(group => <option key={group} value={group}>{group}</option>)}
      </select>
    )
  }

  return null
}
