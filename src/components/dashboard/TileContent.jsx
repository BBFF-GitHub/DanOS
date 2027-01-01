// Internal Components
import ClubTile from './ClubTile'
import FinanceTile from './FinanceTile'
import FitnessTile from './FitnessTile'
import IdeasTile from './IdeasTile'
import PickMeUpTile from './PickMeUpTile'
import ShoppingTile from './ShoppingTile'
import StatsTile from './StatsTile'
import UpcomingTile from './UpcomingTile'

function BirthdaysTile(props) {
  return (<UpcomingTile {...props} onlyBirthdays />)
}

const CONTENT = {
  pickmeup: PickMeUpTile,
  stats: StatsTile,
  upcoming: UpcomingTile,
  birthdays: BirthdaysTile,
  ideas: IdeasTile,
  shopping: ShoppingTile,
  '92club': ClubTile,
  fitness: FitnessTile,
  finance: FinanceTile,
}

// What's inside a tile. Each one takes what it needs from the dashboard's data.
export default function TileContent({ id, data, settings, onNavigate }) {
  const Content = CONTENT[id]

  return (<Content {...data} settings={settings} onNavigate={onNavigate} />)
}
