export default function StatsTile({ events, ideas, shoppingLists, pickmeups, settings, onNavigate }) {
  const today = new Date().toDateString()
  const todaysEvents = events.filter(e => new Date(e.date).toDateString() === today)
  const neededItems = shoppingLists.flatMap(l => l.items).filter(i => !i.checked)
  const shown = new Set(settings.show)
  const stats = [
    {
      key: 'events', label: 'Today', value: todaysEvents.length, detail: todaysEvents[0]?.title || 'Nothing on',
      page: 'calendar',
    },
    { key: 'ideas', label: 'Ideas', value: ideas.length, detail: 'on the wall', page: 'ideas' },
    { key: 'shopping', label: 'Shopping', value: neededItems.length, detail: 'items needed', page: 'shopping' },
    { key: 'pickmeups', label: 'Uplifts', value: pickmeups.length, detail: 'saved', page: 'pickmeup' },
  ]

  return (
    <div className="tile-stats">
      {stats.filter(s => shown.has(s.key)).map(s => (
        <button key={s.key} className="tile-stat" onClick={() => onNavigate(s.page)}>
          <p className="tile-stat-label">{s.label}</p>
          <p className="tile-number">{s.value}</p>
          <p className="tile-stat-detail">{s.detail}</p>
        </button>
      ))}
    </div>
  )
}
