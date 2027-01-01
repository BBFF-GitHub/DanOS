// External Components
import { useState } from 'react'

// Internal Components
import Card from '../components/Card'
import CategoryFilter from '../components/wheel/CategoryFilter'
import CategoryPanel from '../components/wheel/CategoryPanel'
import { formatTime } from '../utils/dates'
import PageHeader from '../components/PageHeader'
import RedirectPanel from '../components/wheel/RedirectPanel'
import SpinHistory from '../components/wheel/SpinHistory'
import SpinWheel from '../components/wheel/SpinWheel'
import { useWheelCategories } from '../hooks/useWheelCategories'
import { useWheelRedirects } from '../hooks/useWheelRedirects'

const MAX_SPINS_SHOWN = 10

export default function WheelPage({ wheelData, setWheelData, onNavigate }) {
  const categories = useWheelCategories(wheelData.categories, setWheelData)
  const redirects = useWheelRedirects(wheelData.entryRules, setWheelData)
  const [spins, setSpins] = useState([])

  function addSpin(entry) {
    const spin = { id: Date.now(), entry, category: categories.shownName, time: formatTime(new Date()) }

    setSpins(prev => [spin, ...prev].slice(0, MAX_SPINS_SHOWN))
  }

  return (
    <div>
      <PageHeader title="Wheel of Decide" subtitle="Can't decide what to do? Let the wheel choose." />
      <CategoryFilter wheel={categories} />
      <div className="wheel-layout">
        <Card className="wheel-card">
          <SpinWheel
            entries={categories.shownEntries} getRedirect={redirects.getRedirect} onLand={addSpin} onNavigate={onNavigate}
          />
        </Card>
        <div className="wheel-panels">
          {spins.length > 0 && <SpinHistory spins={spins} onClear={() => setSpins([])} />}
          <RedirectPanel entries={categories.allEntries} wheel={redirects} />
          <CategoryPanel wheel={categories} onLinkEntry={redirects.openFor} />
        </div>
      </div>
    </div>
  )
}
