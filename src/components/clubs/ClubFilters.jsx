// Internal Components
import { ALL_LEAGUES, EFL_LEAGUES, getLeagueColour, getOtherLeagues, VISIT_FILTERS } from '../../utils/clubs'

function LeagueFilter({ league, isSelected, onSelect }) {
  return (
    <button
      className="club-filter club-filter-league" style={{ '--league-colour': getLeagueColour(league) }}
      aria-pressed={isSelected} onClick={onSelect}
    >
      {league}
    </button>
  )
}

export default function ClubFilters({ clubs, filters, onChange }) {
  return (
    <div className="club-filters">
      <input
        className="club-filters-search" value={filters.search} onChange={e => onChange({ search: e.target.value })}
        placeholder="Search club or ground…"
      />
      <button
        className="club-filter" aria-pressed={filters.league === ALL_LEAGUES} onClick={() => onChange({ league: ALL_LEAGUES })}
      >
        {ALL_LEAGUES}
      </button>
      {[...EFL_LEAGUES, ...getOtherLeagues(clubs)].map(league => (
        <LeagueFilter key={league} league={league} isSelected={filters.league === league} onSelect={() => onChange({ league })} />
      ))}
      <div className="club-filters-visits">
        {VISIT_FILTERS.map(({ value, label }) => (
          <button
            key={value} className="club-filter" aria-pressed={filters.visit === value} onClick={() => onChange({ visit: value })}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
