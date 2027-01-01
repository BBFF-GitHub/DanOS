// Internal Components
import Btn from '../Btn'
import Card from '../Card'

export default function NoPickMeUps({ onAddDefaults }) {
  return (
    <Card className="pick-me-ups-empty">
      <p className="pick-me-ups-empty-emoji">🙏</p>
      <p className="pick-me-ups-empty-message">Nothing saved yet.</p>
      <p className="pick-me-ups-empty-hint">Load some defaults or search the Bible to get started.</p>
      <Btn onClick={onAddDefaults}>Load defaults</Btn>
    </Card>
  )
}
