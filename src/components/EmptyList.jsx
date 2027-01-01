// Internal Components
import Card from './Card'

export default function EmptyList({ emoji, message, hint }) {
  return (
    <Card className="empty-list">
      {emoji && <p className="empty-list-emoji">{emoji}</p>}
      <p className="empty-list-message">{message}</p>
      {hint && <p className="empty-list-hint">{hint}</p>}
    </Card>
  )
}
