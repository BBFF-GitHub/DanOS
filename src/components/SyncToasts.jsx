import React from 'react'
import SyncProgress from './SyncProgress'

/** Sync progress in the corner of every page that doesn't already show it. */
export default function SyncToasts({ accounts, currentPage, onNavigate }) {
  const shown = accounts.filter(({ job, page }) => job.message && currentPage !== page && currentPage !== 'dashboard')

  if (shown.length === 0) return null

  return (
    <div className="sync-toasts">
      {shown.map(({ label, page, job, dismiss }) => (
        <div key={page} className="bt-card sync-toasts__item">
          <button className="sync-toasts__link" onClick={() => onNavigate(page)}>{label} sync →</button>
          <SyncProgress job={job} onDismiss={dismiss} />
        </div>
      ))}
    </div>
  )
}
