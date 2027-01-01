// Internal Components
import { toDateKey } from '../utils/dates'
import { useItemForm } from './useItemForm'

const NONE = []
const EMPTY_FORM = {
  type: 'run', date: '', duration: '', distance: '', distanceUnit: 'km', calories: '', notes: '', effort: 3,
}

// The saved activities, with the form for logging and editing them.
export function useActivities(fitnessData, setFitnessData) {
  function setActivities(update) {
    setFitnessData(prev => ({ ...prev, activities: update(prev.activities || NONE) }))
  }

  const activityForm = useItemForm({
    emptyForm: EMPTY_FORM, setItems: setActivities,
    toItem: form => ({
      ...form, duration: parseInt(form.duration) || null, distance: parseFloat(form.distance) || null,
      calories: parseInt(form.calories) || null,
    }),
  })

  function openNew() {
    activityForm.openNew()
    activityForm.update({ date: toDateKey(new Date()) })
  }

  return {
    activities: fitnessData.activities || NONE,
    activityForm: { ...activityForm, openNew },
    deleteActivity: id => setActivities(prev => prev.filter(a => a.id !== id)),
  }
}
