// A game's day, with its month below
export default function ClubDate({ date, showYear = false }) {
  const day = new Date(date)
  const month = day.toLocaleString('default', { month: 'short' })

  return (
    <div className="club-date">
      <p className="club-date-day">{day.getDate()}</p>
      <p className="club-date-month">{month}{showYear && ` '${String(day.getFullYear()).slice(2)}`}</p>
    </div>
  )
}
