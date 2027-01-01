// A number with what it counts underneath. tone is its colour: success, accent, warning or danger.
export default function TileFigure({ value, label, tone }) {
  return (
    <div>
      <p className="tile-number" data-tone={tone}>{value}</p>
      <p className="tile-caption">{label}</p>
    </div>
  )
}
