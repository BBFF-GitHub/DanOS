// Internal Components
import { useLocalStorage } from './useLocalStorage'

const DEFAULT_LANDING_CONFIG = {
  osName: 'DanOS',
  greeting: 'Welcome back, Dan',
  subtitle: 'What are we doing today?',
  pinnedModules: ['dashboard','calendar','ideas','shopping','pickmeup','wheel','92club','coaching','projects','reno','fitness','workout','focus','journal','habits','quiz','finance','playstation','models'],
  showQuote: true,
}

/** Everything App shares between pages, saved in this browser. Focus Timer, Journal and others save their own. */
export function useSavedData() {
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
  const [landingConfig, setLandingConfig] = useLocalStorage('danos-landing-config', DEFAULT_LANDING_CONFIG)

  return {
    events, setEvents, ideas, setIdeas, shoppingLists, setShoppingLists, pickmeups, setPickmeups,
    wheelData, setWheelData, clubData, setClubData, coachingData, setCoachingData, projects, setProjects,
    renoData, setRenoData, psData, setPsData, financeData, setFinanceData, dashConfig, setDashConfig,
    pantryItems, setPantryItems, modelsData, setModelsData, fitnessData, setFitnessData,
    landingConfig, setLandingConfig,
  }
}
