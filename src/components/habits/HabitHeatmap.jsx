// External Components
import { useMemo } from 'react'

// Internal Components
import { getDayState, getHeatmapWeeks, parseDateKey } from '../../utils/habits'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** A month is named above its first full week, which starts by the 7th */
const LAST_START_OF_MONTH = 7

/** Each of these is in index.css, as data-level */
const KEY_LEVELS = ['none', 'some', 'most', 'all']

function getMonthLabel(firstDay) {
  const date = parseDateKey(firstDay)

  return date.getDate() <= LAST_START_OF_MONTH ? MONTHS[date.getMonth()] : ''
}

// Every day of the last three months or so, with a column for each week
export default function HabitHeatmap({ habit, today }) {
  const weeks = useMemo(() => getHeatmapWeeks(today), [today])

  return (
    <div className="habit-heatmap" data-habit-colour={habit.colour}>
      <div className="habit-heatmap-months">
        {weeks.map(([firstDay]) => <div key={firstDay} className="habit-heatmap-month">{getMonthLabel(firstDay)}</div>)}
      </div>
      <div className="habit-heatmap-weeks">
        {weeks.map(week => (
          <div key={week[0]} className="habit-heatmap-week">
            {week.map(day => (
              <div key={day} className="habit-heatmap-day" data-state={getDayState(habit, day, today)} title={day} />
            ))}
          </div>
        ))}
      </div>
      <div className="habit-heatmap-key">
        <span className="habit-heatmap-label">Less</span>
        {KEY_LEVELS.map(level => <div key={level} className="habit-heatmap-level" data-level={level} />)}
        <span className="habit-heatmap-label">More</span>
      </div>
    </div>
  )
}
