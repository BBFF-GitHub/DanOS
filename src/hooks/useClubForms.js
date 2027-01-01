// Internal Components
import { EFL_LEAGUES } from '../utils/clubs'
import { useItemForm } from './useItemForm'

const EMPTY_CLUB = { name: '', ground: '', league: EFL_LEAGUES[0] }
const EMPTY_FIXTURE = { home: '', away: '', date: '', venue: '', league: 'Championship', ticketUrl: '', notes: '' }
const DEFAULT_COUNTRY = 'England'

const EMPTY_GAME = {
  home: '', away: '', homeScore: '', awayScore: '', date: '', ground: '', competition: '', country: DEFAULT_COUNTRY,
  notes: '',
}

const hasTeamAndDate = form => form.home && form.date

// The page's forms. They're kept together so that switching tabs doesn't lose what's been typed.
export function useClubForms({ setClubs, setFixtures, setGames }) {
  const gameForm = useItemForm({ emptyForm: EMPTY_GAME, isValid: hasTeamAndDate, setItems: setGames })

  return {
    gameForm: { ...gameForm, openEdit: game => gameForm.openEdit({ ...game, country: game.country || DEFAULT_COUNTRY }) },
    fixtureForm: useItemForm({ emptyForm: EMPTY_FIXTURE, isValid: hasTeamAndDate, setItems: setFixtures }),
    newClubForm: useItemForm({ emptyForm: EMPTY_CLUB, isValid: form => form.name.trim(), setItems: setClubs }),
    clubForm: useItemForm({ emptyForm: EMPTY_CLUB, setItems: setClubs }),
  }
}
