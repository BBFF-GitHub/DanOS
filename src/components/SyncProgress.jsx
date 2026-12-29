// External Components
import { X } from 'lucide-react'


// A sync's message, with a bar once it knows how much there is to do.
export default function SyncProgress({ job, onDismiss }) {
  if (!job.message) return null

  return (
    <div className="sync-progress" role="status" data-result={job.result}>
      <div className="sync-progress-line">
        {job.running && <span className="bt-spinner" />}
        <span className="sync-progress-message">{job.message}</span>
        {job.total > 0 && <span>{job.done}/{job.total}</span>}
        {job.result === 'error' && (<button className="sync-progress-dismiss" onClick={onDismiss} aria-label="Dismiss"><X size={13} /></button>)}
      </div>
      {job.total > 0 && (<div className="bt-meter"><div className="bt-meter__fill" style={{ width: `${job.done / job.total * 100}%` }} /></div>)}
    </div>
  )
}
