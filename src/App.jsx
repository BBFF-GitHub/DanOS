import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Landing from './pages/Landing'
import FocusTimer from './pages/FocusTimer'
import Journal from './pages/Journal'
import HabitTracker from './pages/HabitTracker'
import Dashboard from './pages/Dashboard'
import CalendarPage from './pages/Calendar'
import IdeasWall from './pages/Ideas'
import ShoppingPage from './pages/Shopping'
import PickMeUp from './pages/PickMeUp'
import WheelPage from './pages/Wheel'
import NinetyTwoClub from './pages/NinetyTwoClub'
import CoachingPage from './pages/Coaching'
import MyProjectsPage from './pages/MyProjects'
import HouseRenoPage from './pages/HouseReno'
import FinancePage from './pages/Finance'
import PlayStationPage from './pages/PlayStation'
import FitnessPage from './pages/Fitness'
import WorkoutGuidePage from './pages/WorkoutGuide'
import QuizPage from './pages/Quiz'
import F1ModelsPage from './pages/F1Models'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { usePsnSync } from './hooks/usePsnSync'
import { useStravaSync } from './hooks/useStravaSync'
import StorageWarning from './components/StorageWarning'
import SyncToasts from './components/SyncToasts'
import { addF1TrackerProject, openF1Tracker } from './utils/f1Tracker'

// Before the projects are read below
addF1TrackerProject()

export default function App() {
  const { theme, toggle } = useTheme()
  const [page, setPage] = useState('landing')

  // The Wheel of Decide can land on an F1 season, which opens in the separate BBFF F1 Tracker app. It leaves the year in
  // sessionStorage.
  function navigate(target) {
    if (target !== 'f1sim') {
      setPage(target)

      return
    }

    const year = sessionStorage.getItem('f1Year')

    sessionStorage.removeItem('f1Year')
    openF1Tracker(year)
  }

  const [events, setEvents] = useLocalStorage('danos-events', [])
  const [ideas, setIdeas] = useLocalStorage('danos-ideas', [])
  const [shoppingLists, setShoppingLists] = useLocalStorage('danos-shopping', [])
  const [pickmeups, setPickmeups] = useLocalStorage('danos-pickmeups', [])
  const [wheelData, setWheelData] = useLocalStorage('danos-wheel', {})
  const [clubData, setClubData] = useLocalStorage('danos-92club', {})
  const [coachingData, setCoachingData] = useLocalStorage('danos-coaching', {})
  const [projects, setProjects] = useLocalStorage('danos-projects', [])
  const [renoData, setRenoData] = useLocalStorage('danos-reno', {})
  const [psData, setPsData] = useLocalStorage('danos-ps', {})
  const [financeData, setFinanceData] = useLocalStorage('danos-finance', {})
  const [dashConfig, setDashConfig] = useLocalStorage('danos-dashboard-config', {})
  const [pantryItems, setPantryItems] = useLocalStorage('danos-pantry', [])
  const [modelsData, setModelsData] = useLocalStorage('danos-f1models', {})
  const [fitnessData, setFitnessData] = useLocalStorage('danos-fitness', {})
  const psn = usePsnSync(setPsData)
  const strava = useStravaSync(fitnessData.activities || [], setFitnessData)
  const accounts = [{ label: 'Strava', page: 'fitness', ...strava }, { label: 'PlayStation', page: 'playstation', ...psn }]
  const [landingConfig, setLandingConfig] = useLocalStorage('danos-landing-config', {
    osName: 'DanOS',
    greeting: 'Welcome back, Dan',
    subtitle: 'What are we doing today?',
    pinnedModules: ['dashboard','calendar','ideas','shopping','pickmeup','wheel','92club','coaching','projects','reno','fitness','workout','focus','journal','habits','quiz','finance','playstation','models'],
    showQuote: true,
  })

  if (page === 'landing') {
    return (
      <>
      <Landing
        config={landingConfig} setConfig={setLandingConfig}
        onNavigate={navigate} theme={theme} onToggleTheme={toggle}
        pickmeups={pickmeups} events={events}
        shoppingLists={shoppingLists} ideas={ideas}
      />
      <StorageWarning />
      <SyncToasts accounts={accounts} currentPage={page} onNavigate={navigate} />
      </>
    )
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar active={page} onNavigate={navigate} theme={theme} onToggleTheme={toggle} profilePic={landingConfig.profilePic} osName={landingConfig.osName||'DanOS'} />
      <main className="main-content">
        {page === 'dashboard'  && <Dashboard events={events} ideas={ideas} shoppingLists={shoppingLists} pickmeups={pickmeups} clubData={clubData} fitnessData={fitnessData} financeData={financeData} accounts={accounts} dashConfig={dashConfig} setDashConfig={setDashConfig} onNavigate={navigate} />}
        {page === 'calendar'   && <CalendarPage events={events} setEvents={setEvents} />}
        {page === 'ideas'      && <IdeasWall ideas={ideas} setIdeas={setIdeas} />}
        {page === 'shopping'   && <ShoppingPage shoppingLists={shoppingLists} setShoppingLists={setShoppingLists} pantryItems={pantryItems} setPantryItems={setPantryItems} />}
        {page === 'pickmeup'   && <PickMeUp pickmeups={pickmeups} setPickmeups={setPickmeups} />}
        {page === 'wheel'      && <WheelPage wheelData={wheelData} setWheelData={setWheelData} onNavigate={navigate} />}
        {page === '92club'     && <NinetyTwoClub clubData={clubData} setClubData={setClubData} />}
        {page === 'coaching'   && <CoachingPage coachingData={coachingData} setCoachingData={setCoachingData} />}
        {page === 'projects'   && <MyProjectsPage projects={projects} setProjects={setProjects} />}
        {page === 'reno'       && <HouseRenoPage renoData={renoData} setRenoData={setRenoData} />}
        {page === 'finance'    && <FinancePage financeData={financeData} setFinanceData={setFinanceData} />}
        {page === 'playstation'&& <PlayStationPage psData={psData} setPsData={setPsData} psn={psn} />}
        {page === 'fitness'    && <FitnessPage fitnessData={fitnessData} setFitnessData={setFitnessData} strava={strava} />}
        {page === 'workout'    && <WorkoutGuidePage />}
        {page === 'quiz'       && <QuizPage />}
        {page === 'focus'      && <FocusTimer />}
        {page === 'journal'    && <Journal />}
        {page === 'habits'     && <HabitTracker />}
        {page === 'models'     && <F1ModelsPage modelsData={modelsData} setModelsData={setModelsData} />}
      </main>
      <StorageWarning />
      <SyncToasts accounts={accounts} currentPage={page} onNavigate={navigate} />
    </div>
  )
}
