// External Components
import { Plus } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import GamePicker from './GamePicker'
import GameSummary from './GameSummary'
import TrophyForm from './TrophyForm'
import TrophyList from './TrophyList'

function GameTrophies({ data: { selected, trophyForm, toggleTrophy, deleteTrophy } }) {
  return (
    <div>
      <GameSummary game={selected} />
      {trophyForm.isOpen && <TrophyForm trophyForm={trophyForm} />}
      <div className="trophies-actions">
        <Btn size="sm" onClick={trophyForm.openNew}><Plus size={12} /> Add trophy</Btn>
      </div>
      <TrophyList game={selected} onToggle={toggleTrophy} onEdit={trophyForm.openEdit} onDelete={deleteTrophy} />
    </div>
  )
}

// One game's trophies, with the list of games beside them. data comes from usePlayStation.
export default function TrophiesTab({ data }) {
  const { games, selected, select } = data

  return (
    <div className="trophies">
      <GamePicker games={games} selected={selected} onSelect={select} />
      <div>
        {selected ? <GameTrophies data={data} /> : (
          <Card className="trophies-empty"><p className="trophies-empty-message">Select a game to view trophies</p></Card>
        )}
      </div>
    </div>
  )
}
