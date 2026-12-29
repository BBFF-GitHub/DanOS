// Internal Components
import { addF1TrackerProject } from './utils/f1Tracker'
import Landing from './pages/Landing'
import PageContent from './components/PageContent'
import Sidebar from './components/Sidebar'
import StorageWarning from './components/StorageWarning'
import SyncToasts from './components/SyncToasts'
import { usePageNavigation } from './hooks/usePageNavigation'
import { usePsnSync } from './hooks/usePsnSync'
import { useSavedData } from './hooks/useSavedData'
import { useStravaSync } from './hooks/useStravaSync'
import { useTheme } from './hooks/useTheme'

// Before useSavedData reads the projects
addF1TrackerProject()

export default function App() {
  const { theme, toggle } = useTheme()
  const { page, navigate } = usePageNavigation()
  const data = useSavedData()
  const psn = usePsnSync(data.psData.games || [], data.setPsData)
  const strava = useStravaSync(data.fitnessData.activities || [], data.setFitnessData)
  const accounts = [
    { label: 'Strava', page: 'fitness', ...strava },
    { label: 'PlayStation', page: 'playstation', ...psn },
  ]
  const { landingConfig } = data

  return (
    <>
      {page === 'landing' ? (
        <Landing
          config={landingConfig} setConfig={data.setLandingConfig} onNavigate={navigate} theme={theme} onToggleTheme={toggle}
          pickmeups={data.pickmeups} events={data.events} shoppingLists={data.shoppingLists} ideas={data.ideas}
        />
      ) : (
        <div className="app-shell">
          <Sidebar
            active={page} onNavigate={navigate} theme={theme} onToggleTheme={toggle}
            profilePic={landingConfig.profilePic} osName={landingConfig.osName || 'DanOS'}
          />
          <main className="main-content">
            <PageContent page={page} data={data} accounts={accounts} navigate={navigate} psn={psn} strava={strava} />
          </main>
        </div>
      )}
      <StorageWarning />
      <SyncToasts accounts={accounts} currentPage={page} onNavigate={navigate} />
    </>
  )
}
