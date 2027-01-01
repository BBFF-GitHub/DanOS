// External Components
import { ExternalLink } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { getRedirectParts, saveRedirectParams } from '../../utils/wheelRedirects'

// What the wheel landed on, with a button to its page if it has a redirect
export default function LandedResult({ entry, redirect, onNavigate }) {
  function openPage() {
    saveRedirectParams(redirect)
    onNavigate(redirect.page)
  }

  return (
    <div className="wheel-result">
      <p className="wheel-result-heading">You landed on</p>
      <p className="wheel-result-entry">{entry}</p>
      {redirect && (
        <Btn className="wheel-result-button" onClick={openPage}>
          <ExternalLink size={13} /> {getRedirectParts(redirect).join(' - ')}
        </Btn>
      )}
    </div>
  )
}
