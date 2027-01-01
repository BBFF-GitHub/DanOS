// Internal Components
import Btn from './Btn'

// Steps through a long list, a page at a time. Shows nothing when it all fits on one page.
export default function Pagination({ page, pageCount, onChange, note }) {
  if (pageCount <= 1) return null

  return (
    <div className="pagination">
      <Btn variant="secondary" size="sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>← Prev</Btn>
      <span className="pagination-current">Page {page} of {pageCount}{note && ` · ${note}`}</span>
      <Btn variant="secondary" size="sm" disabled={page >= pageCount} onClick={() => onChange(page + 1)}>Next →</Btn>
    </div>
  )
}
