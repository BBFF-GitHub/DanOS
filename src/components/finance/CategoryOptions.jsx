// Internal Components
import { CATEGORIES } from '../../utils/financeCategories'

// The choices for a category <select>
export default function CategoryOptions() {
  return CATEGORIES.map(({ name, icon }) => <option key={name} value={name}>{icon} {name}</option>)
}
