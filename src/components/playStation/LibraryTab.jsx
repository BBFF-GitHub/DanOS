// Internal Components
import GameCard from './GameCard'
import GameFilters from './GameFilters'
import GameForm from './GameForm'
import NoGames from './NoGames'

// Every game, to open, add, edit or delete. data comes from usePlayStation.
export default function LibraryTab({ data, isConnected, onConnect, onOpenGame }) {
  const { filters, setFilter, shown, gameForm, deleteGame } = data

  return (
    <div>
      {gameForm.isOpen && <GameForm gameForm={gameForm} />}
      <GameFilters filters={filters} onChange={setFilter} />
      {shown.length === 0 ? <NoGames isConnected={isConnected} onConnect={onConnect} onAddGame={gameForm.openNew} /> : (
        <div className="games">
          {shown.map(game => (
            <GameCard
              key={game.id} game={game} onOpen={() => onOpenGame(game.id)} onEdit={() => gameForm.openEdit(game)}
              onDelete={() => deleteGame(game.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
