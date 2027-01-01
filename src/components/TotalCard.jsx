// Internal Components
import Card from './Card'

// One big number, with an emoji above it and what it counts below
export default function TotalCard({ emoji, value, label, tone }) {
  return (
    <Card className="total-card">
      <p className="total-card-emoji">{emoji}</p>
      <p className="total-card-number" data-tone={tone}>{value}</p>
      <p className="total-card-label">{label}</p>
    </Card>
  )
}
