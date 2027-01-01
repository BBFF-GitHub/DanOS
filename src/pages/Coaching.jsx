// External Components
import { Plus } from 'lucide-react'
import { useState } from 'react'

// Internal Components
import Btn from '../components/Btn'
import { countByStatus } from '../utils/qualifications'
import EmptyList from '../components/EmptyList'
import PageHeader from '../components/PageHeader'
import QualificationCard from '../components/coaching/QualificationCard'
import QualificationForm from '../components/coaching/QualificationForm'
import StatusCounts from '../components/coaching/StatusCounts'
import StatusFilters from '../components/coaching/StatusFilters'
import { useItemForm } from '../hooks/useItemForm'
import { useQualifications } from '../hooks/useQualifications'

const EMPTY_FORM = {
  title: '', category: 'Coaching', status: 'interested', provider: '', url: '', notes: '', targetDate: '', progress: 0,
}

export default function CoachingPage({ coachingData, setCoachingData }) {
  const { qualifications, setQualifications, deleteQualification, moveToNextStatus } = useQualifications(
    coachingData, setCoachingData)
  const [selectedStatus, setSelectedStatus] = useState(null)
  const qualificationForm = useItemForm({
    emptyForm: EMPTY_FORM, isValid: form => form.title.trim(), setItems: setQualifications,
  })
  const counts = countByStatus(qualifications)
  const shown = qualifications.filter(q => !selectedStatus || q.status === selectedStatus)

  return (
    <div className="coaching">
      <PageHeader
        title="Coaching & Qualifications" subtitle="Track your learning journey  -  courses, badges, and self-improvement"
        action={<Btn onClick={qualificationForm.openNew}><Plus size={14} /> Add qualification</Btn>}
      />
      <StatusCounts counts={counts} />
      {qualificationForm.isOpen && (
        <QualificationForm
          form={qualificationForm.form} onChange={qualificationForm.update} onSave={qualificationForm.save}
          onCancel={qualificationForm.close} isEditing={qualificationForm.isEditing}
        />
      )}
      <StatusFilters counts={counts} selected={selectedStatus} onSelect={setSelectedStatus} />
      {shown.length === 0 ? (
        <EmptyList emoji="🎓" message="No qualifications here yet. Add your first one!" />
      ) : (
        <div className="coaching-list">
          {shown.map(q => (
            <QualificationCard
              key={q.id} qualification={q} onEdit={qualificationForm.openEdit} onDelete={deleteQualification}
              onNextStatus={moveToNextStatus}
            />
          ))}
        </div>
      )}
    </div>
  )
}
