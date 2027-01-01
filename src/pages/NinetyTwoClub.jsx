// External Components
import { useState } from 'react'

// Internal Components
import ClubSummary from '../components/clubs/ClubSummary'
import FixturesTab from '../components/clubs/FixturesTab'
import GamesTab from '../components/clubs/GamesTab'
import ImportTab from '../components/clubs/ImportTab'
import PageHeader from '../components/PageHeader'
import PageTabs from '../components/PageTabs'
import ProgressTab from '../components/clubs/ProgressTab'
import TeamListTab from '../components/clubs/TeamListTab'
import { useClubData } from '../hooks/useClubData'
import { useClubFilters } from '../hooks/useClubFilters'
import { useClubForms } from '../hooks/useClubForms'

const TABS = [
  { id: 'progress', label: 'Progress' },
  { id: 'games', label: 'Games log' },
  { id: 'fixtures', label: 'Fixtures' },
  { id: 'import', label: 'Import from myGrounds' },
  { id: 'teamlist', label: 'Team list' },
]

export default function NinetyTwoClub({ clubData, setClubData }) {
  const data = useClubData(clubData, setClubData)
  const clubFilters = useClubFilters(data.clubs, data.visited)
  const { gameForm, fixtureForm, newClubForm, clubForm } = useClubForms(data)
  const [tab, setTab] = useState(TABS[0].id)

  return (
    <div>
      <PageHeader
        title="⚽ 92 Club"
        subtitle={`${data.visitedCount} of ${data.clubs.length} grounds visited · ${data.percentVisited}% complete`}
        action={<PageTabs tabs={TABS} selected={tab} onSelect={setTab} />}
      />
      <ClubSummary data={data} />
      {tab === 'progress' && <ProgressTab data={data} clubFilters={clubFilters} />}
      {tab === 'games' && <GamesTab data={data} gameForm={gameForm} />}
      {tab === 'fixtures' && <FixturesTab data={data} fixtureForm={fixtureForm} />}
      {tab === 'import' && <ImportTab data={data} />}
      {tab === 'teamlist' && <TeamListTab data={data} newClubForm={newClubForm} clubForm={clubForm} />}
    </div>
  )
}
