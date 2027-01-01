// Internal Components
import Card from '../Card'
import Redirect from './Redirect'
import RedirectForm from './RedirectForm'

// The pages that landing on an entry can open. wheel comes from useWheelRedirects.
export default function RedirectPanel({ entries, wheel }) {
  const { redirects, isOpen, toggleOpen } = wheel

  return (
    <Card>
      <div className="wheel-redirects-header">
        <div>
          <h3 className="wheel-panel-title">Page redirects</h3>
          {!isOpen && (
            <p className="wheel-redirects-count">{redirects.length} redirect{redirects.length === 1 ? '' : 's'} configured</p>
          )}
        </div>
        <button className="wheel-redirects-toggle" onClick={toggleOpen}>{isOpen ? '▲ Collapse' : '▼ Expand'}</button>
      </div>
      {isOpen && (
        <div className="wheel-redirects">
          <RedirectForm entries={entries} wheel={wheel} />
          {redirects.length === 0 && <p className="wheel-redirects-empty">No redirects configured yet.</p>}
          {redirects.map(redirect => <Redirect key={redirect.entry} redirect={redirect} wheel={wheel} />)}
        </div>
      )}
    </Card>
  )
}
