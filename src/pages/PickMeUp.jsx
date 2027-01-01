// External Components
import { Plus } from 'lucide-react'

// Internal Components
import Btn from '../components/Btn'
import FeaturedPickMeUp from '../components/pickMeUps/FeaturedPickMeUp'
import NoPickMeUps from '../components/pickMeUps/NoPickMeUps'
import PageHeader from '../components/PageHeader'
import PickMeUpForm from '../components/pickMeUps/PickMeUpForm'
import PickMeUpList from '../components/pickMeUps/PickMeUpList'
import { usePickMeUpForm } from '../hooks/usePickMeUpForm'
import { usePickMeUps } from '../hooks/usePickMeUps'

export default function PickMeUp({ pickmeups, setPickmeups }) {
  const data = usePickMeUps(pickmeups, setPickmeups)
  const pickMeUpForm = usePickMeUpForm(data.add)
  const isEmpty = pickmeups.length === 0

  return (
    <div>
      <PageHeader
        title="Pick-me-up" subtitle="Bible verses, encouragement, and messages to lift you"
        action={(
          <div className="pick-me-ups-actions">
            {isEmpty && <Btn variant="secondary" onClick={data.addDefaults}>Load defaults</Btn>}
            <Btn onClick={pickMeUpForm.open}><Plus size={14} /> Add one</Btn>
          </div>
        )}
      />
      {data.featured && <FeaturedPickMeUp pickmeup={data.featured} onAnother={data.featureAnother} />}
      {isEmpty && <NoPickMeUps onAddDefaults={data.addDefaults} />}
      {pickMeUpForm.isOpen && <PickMeUpForm pickMeUpForm={pickMeUpForm} />}
      {!isEmpty && <PickMeUpList data={data} />}
    </div>
  )
}
