// Internal Components
import ActivityCard from './ActivityCard'
import EmptyList from '../EmptyList'
import Pagination from '../Pagination'

export default function ActivityLog({ activityFilters, onEdit, onDelete }) {
  const { matches, shown, page, pageCount, setPage } = activityFilters

  if (matches.length === 0)
    return <EmptyList emoji="🏃" message="No activities logged yet." hint={'Hit "Log activity" to start tracking!'} />

  return (
    <div>
      <div className="activity-log">
        {shown.map(a => <ActivityCard key={a.id} activity={a} onEdit={onEdit} onDelete={onDelete} />)}
      </div>
      <Pagination page={page} pageCount={pageCount} onChange={setPage} note={`${matches.length} activities`} />
    </div>
  )
}
