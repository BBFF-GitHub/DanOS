// External Components
import { Plus, Trash2 } from 'lucide-react'
import { useMemo } from 'react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import CategoryOptions from './CategoryOptions'
import EmptyList from '../EmptyList'
import { formatPounds, getMonthStart, getSpendByCategory } from '../../utils/money'
import FormField from '../FormField'
import { getCategory } from '../../utils/financeCategories'

// The percentages of a budget that count as close to the limit, and over it
const NEARLY_SPENT = 80
const ALL_SPENT = 100

function getPercentTone(percent) {
  if (percent > ALL_SPENT) return 'danger'

  return percent > NEARLY_SPENT ? 'warning' : 'success'
}

function BudgetForm({ budgetForm }) {
  const { form, update, save, close } = budgetForm

  return (
    <Card className="finance-form">
      <div className="finance-form-fields">
        <FormField label="Category" className="finance-form-category">
          <select value={form.category} onChange={e => update({ category: e.target.value })}>
            <option value="">Select…</option>
            <CategoryOptions />
          </select>
        </FormField>
        <FormField label="Monthly target (£)">
          <input
            type="number" className="finance-form-amount" value={form.monthlyTarget}
            onChange={e => update({ monthlyTarget: e.target.value })}
          />
        </FormField>
        <Btn onClick={save}>Save</Btn>
        <Btn variant="ghost" onClick={close}>Cancel</Btn>
      </div>
    </Card>
  )
}

function Budget({ budget: { category, monthlyTarget }, spent, onDelete }) {
  const { icon, colour } = getCategory(category)
  const percent = Math.round((spent / monthlyTarget) * 100)
  const isOver = spent > monthlyTarget

  return (
    <Card className={isOver ? 'budget is-over' : 'budget'} style={{ '--category-colour': colour }}>
      <div className="budget-header">
        <div className="budget-heading">
          <span className="budget-icon">{icon}</span>
          <div>
            <p className="budget-category">{category}</p>
            <p className="budget-target">Target: {formatPounds(monthlyTarget)}</p>
          </div>
        </div>
        <button className="budget-delete" onClick={() => onDelete(category)}><Trash2 size={14} /></button>
      </div>
      <div className="budget-progress">
        <span className="budget-spent">Spent: <strong>{formatPounds(spent)}</strong></span>
        <span className="budget-percent" data-tone={getPercentTone(percent)}>{percent}%</span>
      </div>
      <div className="bt-meter">
        <div className="bt-meter__fill" style={{ width: `${Math.min(percent, ALL_SPENT)}%` }} />
      </div>
      {isOver && <p className="budget-over" data-tone="danger">Over by {formatPounds(spent - monthlyTarget)}</p>}
    </Card>
  )
}

export default function BudgetList({ finance: { budgets, transactions, budgetForm, deleteBudget } }) {
  const monthStart = getMonthStart()
  const spendByCategory = useMemo(
    () => getSpendByCategory(transactions.filter(t => t.date >= monthStart)), [transactions, monthStart],
  )

  return (
    <div>
      <div className="finance-intro">
        <p className="finance-intro-text">Monthly spending targets vs actual spend this month.</p>
        <Btn onClick={budgetForm.openNew}><Plus size={14} /> Add budget</Btn>
      </div>
      {budgetForm.isOpen && <BudgetForm budgetForm={budgetForm} />}
      {budgets.length === 0 ? <EmptyList emoji="🎯" message="No budgets set yet. Add one to start tracking!" /> : (
        <div className="budgets">
          {budgets.map(b => (
            <Budget key={b.category} budget={b} spent={spendByCategory[b.category] || 0} onDelete={deleteBudget} />
          ))}
        </div>
      )}
    </div>
  )
}
