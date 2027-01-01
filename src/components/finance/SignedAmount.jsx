// Internal Components
import { formatPounds } from '../../utils/money'

// Money in is green with a plus sign, and money out is red
export default function SignedAmount({ amount }) {
  const isIncome = amount > 0

  return (
    <span className="finance-amount" data-tone={isIncome ? 'success' : 'danger'}>{isIncome && '+'}{formatPounds(amount)}</span>
  )
}
