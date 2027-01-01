export default function ShoppingTile({ shoppingLists, settings }) {
  const needed = shoppingLists.flatMap(l => l.items).filter(i => !i.checked).slice(0, settings.maxItems)
  if (needed.length === 0) return <p className="tile-empty">All stocked up!</p>

  return (
    <div className="tile-list">
      {needed.map(item => (
        <div key={item.id} className="tile-row">
          <span className="tile-row-dot" />
          <p className="tile-row-text">{item.name}</p>
          {item.qty > 1 && <span className="tile-row-quantity">×{item.qty}</span>}
        </div>
      ))}
    </div>
  )
}
