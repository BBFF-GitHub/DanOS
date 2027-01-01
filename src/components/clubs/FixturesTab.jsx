// External Components
import { ExternalLink, Plus } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import EmptyList from '../EmptyList'
import FixtureCard from './FixtureCard'
import FixtureForm from './FixtureForm'
import { splitFixtures } from '../../utils/footballGames'

const FIXTURE_SITES = [
  { name: 'BBC', url: 'https://www.bbc.co.uk/sport/football/scores-fixtures' },
  { name: 'Sky', url: 'https://www.skysports.com/football/fixtures' },
]

function FixtureGroup({ title, fixtures, isPast, onEdit, onDelete }) {
  if (fixtures.length === 0) return null

  return (
    <>
      <p className="club-fixtures-heading">{title} ({fixtures.length})</p>
      {fixtures.map(f => (
        <FixtureCard key={f.id} fixture={f} isPast={isPast} onEdit={() => onEdit(f)} onDelete={() => onDelete(f.id)} />
      ))}
    </>
  )
}

// Games you'd like to go to
export default function FixturesTab({ data: { fixtures, setFixtures }, fixtureForm }) {
  const { upcoming, past } = splitFixtures(fixtures)
  const actions = {
    onEdit: fixtureForm.openEdit,
    onDelete: id => setFixtures(prev => prev.filter(f => f.id !== id)),
  }

  return (
    <div>
      <div className="club-fixtures-header">
        <p className="club-hint">Track games you want to attend. Check BBC or Sky for fixtures, then add them here.</p>
        <div className="club-fixtures-actions">
          {FIXTURE_SITES.map(({ name, url }) => (
            <a key={name} className="club-fixtures-site" href={url} target="_blank" rel="noreferrer">
              <ExternalLink size={12} /> {name}
            </a>
          ))}
          <Btn onClick={fixtureForm.openNew}><Plus size={14} /> Add fixture</Btn>
        </div>
      </div>
      {fixtureForm.isOpen && <FixtureForm fixtureForm={fixtureForm} />}
      {upcoming.length + past.length === 0 ? <EmptyList emoji="📋" message="No fixtures tracked yet." /> : (
        <div className="club-fixtures">
          <FixtureGroup title="Upcoming" fixtures={upcoming} {...actions} />
          <FixtureGroup title="Past" fixtures={past} isPast {...actions} />
        </div>
      )}
    </div>
  )
}
