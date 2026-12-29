// Internal Components
import CalendarPage from '../pages/Calendar'
import CoachingPage from '../pages/Coaching'
import Dashboard from '../pages/Dashboard'
import F1ModelsPage from '../pages/F1Models'
import FinancePage from '../pages/Finance'
import FitnessPage from '../pages/Fitness'
import FocusTimer from '../pages/FocusTimer'
import HabitTracker from '../pages/HabitTracker'
import HouseRenoPage from '../pages/HouseReno'
import IdeasWall from '../pages/Ideas'
import Journal from '../pages/Journal'
import MyProjectsPage from '../pages/MyProjects'
import NinetyTwoClub from '../pages/NinetyTwoClub'
import PickMeUp from '../pages/PickMeUp'
import PlayStationPage from '../pages/PlayStation'
import QuizPage from '../pages/Quiz'
import ShoppingPage from '../pages/Shopping'
import WheelPage from '../pages/Wheel'
import WorkoutGuidePage from '../pages/WorkoutGuide'

// What to show for each page name. These are plain functions, not components, so each is called with the props below
const PAGES = {
  dashboard: ({ accounts, data, navigate }) => (
    <Dashboard events={data.events} ideas={data.ideas} shoppingLists={data.shoppingLists} pickmeups={data.pickmeups}
      clubData={data.clubData} fitnessData={data.fitnessData} financeData={data.financeData} accounts={accounts}
      dashConfig={data.dashConfig} setDashConfig={data.setDashConfig} onNavigate={navigate} />
  ),
  calendar: ({ data }) => <CalendarPage events={data.events} setEvents={data.setEvents} />,
  ideas: ({ data }) => <IdeasWall ideas={data.ideas} setIdeas={data.setIdeas} />,
  shopping: ({ data }) => (
    <ShoppingPage shoppingLists={data.shoppingLists} setShoppingLists={data.setShoppingLists} pantryItems={data.pantryItems}
      setPantryItems={data.setPantryItems} />
  ),
  pickmeup: ({ data }) => <PickMeUp pickmeups={data.pickmeups} setPickmeups={data.setPickmeups} />,
  wheel: ({ data, navigate }) => (
    <WheelPage wheelData={data.wheelData} setWheelData={data.setWheelData} onNavigate={navigate} />
  ),
  '92club': ({ data }) => <NinetyTwoClub clubData={data.clubData} setClubData={data.setClubData} />,
  coaching: ({ data }) => <CoachingPage coachingData={data.coachingData} setCoachingData={data.setCoachingData} />,
  projects: ({ data }) => <MyProjectsPage projects={data.projects} setProjects={data.setProjects} />,
  reno: ({ data }) => <HouseRenoPage renoData={data.renoData} setRenoData={data.setRenoData} />,
  finance: ({ data }) => <FinancePage financeData={data.financeData} setFinanceData={data.setFinanceData} />,
  playstation: ({ data, psn }) => <PlayStationPage psData={data.psData} setPsData={data.setPsData} psn={psn} />,
  fitness: ({ data, strava }) => (
    <FitnessPage fitnessData={data.fitnessData} setFitnessData={data.setFitnessData} strava={strava} />
  ),
  workout: () => <WorkoutGuidePage />,
  quiz: () => <QuizPage />,
  focus: () => <FocusTimer />,
  journal: () => <Journal />,
  habits: () => <HabitTracker />,
  models: ({ data }) => <F1ModelsPage modelsData={data.modelsData} setModelsData={data.setModelsData} />,
}

/** The page chosen in the sidebar. data is everything from useSavedData. */
export default function PageContent({ page, ...pageProps }) {
  return PAGES[page]?.(pageProps) ?? null
}
