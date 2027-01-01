// Internal Components
import EmptyList from '../components/EmptyList'
import ExerciseCard from '../components/workout/ExerciseCard'
import ExerciseFilters from '../components/workout/ExerciseFilters'
import MuscleGroups from '../components/workout/MuscleGroups'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import { useExerciseFilters } from '../hooks/useExerciseFilters'

export default function WorkoutGuidePage() {
  const { filters, update, shown, matchCount, page, pageCount, setPage } = useExerciseFilters()

  return (
    <div>
      <PageHeader title="🏋️ Workout Guide" subtitle="Browse exercises by muscle group · YouTube tutorials" />
      <MuscleGroups selected={filters.group} onSelect={group => update({ group })} />
      <ExerciseFilters filters={filters} onChange={update} matchCount={matchCount} />
      {matchCount === 0 && <EmptyList emoji="🔍" message="No exercises match your filters." />}
      <div className="exercises">
        {shown.map(exercise => <ExerciseCard key={exercise.id} exercise={exercise} />)}
      </div>
      <Pagination page={page} pageCount={pageCount} onChange={setPage} note={`${matchCount} exercises`} />
    </div>
  )
}
