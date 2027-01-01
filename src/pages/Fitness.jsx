// External Components
import { Plus } from 'lucide-react'
import { useState } from 'react'

// Internal Components
import ActivityFilters from '../components/fitness/ActivityFilters'
import ActivityForm from '../components/fitness/ActivityForm'
import ActivityLog from '../components/fitness/ActivityLog'
import ActivityStats from '../components/fitness/ActivityStats'
import Btn from '../components/Btn'
import PageHeader from '../components/PageHeader'
import PageTabs from '../components/PageTabs'
import StravaSync from '../components/fitness/StravaSync'
import { useActivities } from '../hooks/useActivities'
import { useActivityFilters } from '../hooks/useActivityFilters'

const TABS = [
  { id: 'log', label: 'Activity log' },
  { id: 'stats', label: 'Stats' },
]

export default function FitnessPage({ fitnessData, setFitnessData, strava }) {
  const [tab, setTab] = useState('log')
  const { activities, activityForm, deleteActivity } = useActivities(fitnessData, setFitnessData)
  const activityFilters = useActivityFilters(activities)

  return (
    <div className="fitness">
      <PageHeader
        title="💪 Fitness" subtitle="Activity log, stats, and Strava sync"
        action={<Btn onClick={activityForm.openNew}><Plus size={14} /> Log activity</Btn>}
      />
      <StravaSync strava={strava} />
      <PageTabs tabs={TABS} selected={tab} onSelect={setTab} />
      {activityForm.isOpen && <ActivityForm activityForm={activityForm} />}
      <ActivityFilters activities={activities} activityFilters={activityFilters} />
      {tab === 'log' && (
        <ActivityLog activityFilters={activityFilters} onEdit={activityForm.openEdit} onDelete={deleteActivity} />
      )}
      {tab === 'stats' && <ActivityStats activities={activities} matches={activityFilters.matches} />}
    </div>
  )
}
