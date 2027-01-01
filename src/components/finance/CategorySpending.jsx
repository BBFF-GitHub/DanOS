// External Components
import { useMemo } from 'react'

// Internal Components
import Card from '../Card'
import { CATEGORIES } from '../../utils/financeCategories'
import { formatPounds, getSpendByCategory, getTotals } from '../../utils/money'

const MAX_CATEGORIES = 8

function getTopCategories(transactions) {
  const spendByCategory = getSpendByCategory(transactions)

  return CATEGORIES
    .map(category => ({ ...category, spent: spendByCategory[category.name] || 0 }))
    .filter(c => c.spent > 0)
    .sort((a, b) => b.spent - a.spent)
    .slice(0, MAX_CATEGORIES)
}

function CategoryRow({ category: { name, icon, colour, spent }, share }) {
  return (
    <div className="category-spending-row">
      <span className="category-spending-icon">{icon}</span>
      <div className="category-spending-text">
        <div className="category-spending-line"><span>{name}</span><strong>{formatPounds(spent)}</strong></div>
        <div className="bt-meter category-spending-bar">
          <div className="bt-meter__fill" style={{ width: `${share * 100}%`, '--bt-meter-colour': colour }} />
        </div>
      </div>
    </div>
  )
}

// Where this month's money went, with a bar for each category's share of it
export default function CategorySpending({ transactions }) {
  const categories = useMemo(() => getTopCategories(transactions), [transactions])
  const { spend } = useMemo(() => getTotals(transactions), [transactions])

  return (
    <Card>
      <h3 className="finance-heading">This month by category</h3>
      {categories.length === 0 ? <p className="finance-note">No spending data this month.</p> : (
        <div className="category-spending">
          {categories.map(c => <CategoryRow key={c.name} category={c} share={c.spent / spend} />)}
        </div>
      )}
    </Card>
  )
}
