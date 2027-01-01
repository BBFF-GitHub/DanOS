// Internal Components
import { DEFAULT_QUALIFICATIONS, getNextStatus } from '../utils/qualifications'

// The saved qualifications, and the ways to change them.
export function useQualifications(coachingData, setCoachingData) {
  function setQualifications(update) {
    setCoachingData(prev => ({ ...prev, quals: update(prev.quals || DEFAULT_QUALIFICATIONS) }))
  }

  return {
    qualifications: coachingData.quals || DEFAULT_QUALIFICATIONS,
    setQualifications,
    deleteQualification: id => setQualifications(prev => prev.filter(q => q.id !== id)),
    moveToNextStatus: id => setQualifications(prev => (
      prev.map(q => q.id === id ? { ...q, status: getNextStatus(q.status) } : q)
    )),
  }
}
