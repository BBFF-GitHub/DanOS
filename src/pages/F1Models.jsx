// External Components
import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'

// Internal Components
import Btn from '../components/Btn'
import { filterModels, getTeams, MODEL_KINDS, NO_FILTERS } from '../utils/f1Models'
import ModelFilters from '../components/models/ModelFilters'
import ModelForm from '../components/models/ModelForm'
import ModelStats from '../components/models/ModelStats'
import ModelTable from '../components/models/ModelTable'
import PageHeader from '../components/PageHeader'
import PageTabs from '../components/PageTabs'
import { useItemForm } from '../hooks/useItemForm'
import { useModels } from '../hooks/useModels'

const TABS = [
  { id: 'cars', label: '🏎️ Cars' },
  { id: 'helmets', label: '⛑️ Helmets & Others' },
  { id: 'stats', label: '📊 Stats' },
]

export default function F1ModelsPage({ modelsData, setModelsData }) {
  const collections = {
    cars: useModels('cars', modelsData, setModelsData),
    helmets: useModels('helmets', modelsData, setModelsData),
  }
  const [tab, setTab] = useState('cars')
  const [filters, setFilters] = useState(NO_FILTERS)
  const isStats = tab === 'stats'
  const kindId = isStats ? 'cars' : tab
  const kind = MODEL_KINDS[kindId]
  const { models, setModels, deleteModel } = collections[kindId]
  const modelForm = useItemForm({
    emptyForm: kind.emptyForm, isValid: form => form.driver && form.year, setItems: setModels,
    toItem: form => ({ ...form, year: Number(form.year) }),
  })
  const teams = useMemo(() => getTeams(models), [models])
  const shownModels = useMemo(() => filterModels(models, kind, filters), [models, kind, filters])
  const cars = collections.cars.models
  const helmets = collections.helmets.models

  function openTab(id) {
    setTab(id)
    setFilters(prev => ({ ...NO_FILTERS, packed: prev.packed }))
    modelForm.close()
  }

  return (
    <div>
      <PageHeader
        title="🏎️ F1 Models Collection" subtitle={`${cars.length} cars · ${helmets.length} helmets & others`}
        action={!isStats && <Btn onClick={modelForm.openNew}><Plus size={14} /> Add {kind.name}</Btn>}
      />
      <PageTabs tabs={TABS} selected={tab} onSelect={openTab} />
      {modelForm.isOpen && (
        <ModelForm
          kind={kind} form={modelForm.form} onChange={modelForm.update} onSave={modelForm.save} onCancel={modelForm.close}
          isEditing={modelForm.isEditing}
        />
      )}
      {isStats ? <ModelStats cars={cars} helmets={helmets} /> : (
        <>
          <ModelFilters
            kind={kind} teams={teams} filters={filters} onChange={changes => setFilters(prev => ({ ...prev, ...changes }))}
            shownCount={shownModels.length}
          />
          <ModelTable key={kindId} kind={kind} models={shownModels} onEdit={modelForm.openEdit} onDelete={deleteModel} />
        </>
      )}
    </div>
  )
}
