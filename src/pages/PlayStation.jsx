// External Components
import { useState } from 'react'

// Internal Components
import Card from '../components/Card'
import LibraryTab from '../components/playStation/LibraryTab'
import PageHeader from '../components/PageHeader'
import PageTabs from '../components/PageTabs'
import PsnActions from '../components/playStation/PsnActions'
import PsnOffline from '../components/playStation/PsnOffline'
import PsnSignIn from '../components/playStation/PsnSignIn'
import StatsTab from '../components/playStation/StatsTab'
import SyncProgress from '../components/SyncProgress'
import TrophiesTab from '../components/playStation/TrophiesTab'
import { usePlayStation } from '../hooks/usePlayStation'

const TABS = [
  { id: 'library', label: '🎮 Library' },
  { id: 'trophies', label: '🏆 Trophy view' },
  { id: 'stats', label: '📊 Stats' },
]

// psn comes from usePsnSync
export default function PlayStationPage({ psData, setPsData, psn }) {
  const data = usePlayStation(psData, setPsData)
  const [tab, setTab] = useState(TABS[0].id)
  const [isSigningIn, setIsSigningIn] = useState(false)
  const openSignIn = () => setIsSigningIn(true)

  function closeSignIn() {
    setIsSigningIn(false)
    psn.check()
  }

  function changeTab(id) {
    setTab(id)
    if (id !== 'trophies') data.select(null)
  }

  function openGame(id) {
    data.select(id)
    setTab('trophies')
  }

  return (
    <div>
      <PageHeader
        title="🎮 PlayStation Trophies" subtitle="Trophy tracker  -  manual entry or sync from PSN"
        action={<PsnActions psn={psn} onConnect={openSignIn} onAddGame={data.gameForm.openNew} />}
      />
      {psn.job.message && <Card className="psn-sync"><SyncProgress job={psn.job} onDismiss={psn.dismiss} /></Card>}
      {psn.state === 'offline' && <PsnOffline onRetry={psn.check} />}
      {isSigningIn && <PsnSignIn onClose={closeSignIn} onConnected={psn.check} />}
      <PageTabs tabs={TABS} selected={tab} onSelect={changeTab} />
      {tab === 'library' && (
        <LibraryTab data={data} isConnected={psn.state === 'connected'} onConnect={openSignIn} onOpenGame={openGame} />
      )}
      {tab === 'trophies' && <TrophiesTab data={data} />}
      {tab === 'stats' && <StatsTab data={data} />}
    </div>
  )
}
