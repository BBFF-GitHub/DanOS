export default function IdeasTile({ ideas, settings, onNavigate }) {
  // IDs are the time each idea was added
  const newest = [...ideas].sort((a, b) => b.id - a.id).slice(0, settings.maxItems)
  if (newest.length === 0) return <p className="tile-empty">No ideas yet.</p>

  return (
    <div className="tile-list">
      {newest.map(idea => (
        <button key={idea.id} className="tile-row" onClick={() => onNavigate('ideas')}>
          <span className="tile-row-bulb">💡</span>
          <p className="tile-row-text">{idea.title}</p>
        </button>
      ))}
    </div>
  )
}
