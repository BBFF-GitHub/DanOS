// External Components
import { useMemo } from 'react'

// Internal Components
import { getAccountBalances } from '../utils/money'
import { getAccountKey } from '../utils/accounts'
import { getNewTransactions, normaliseDate } from '../utils/bankStatement'
import { useItemForm } from './useItemForm'

const NONE = []
const EMPTY_ACCOUNT = { name: '', type: 'current', institution: '', startingBalance: '' }
const EMPTY_BUDGET = { category: '', monthlyTarget: '' }

// Early imports saved some dates without their zeros, e.g. 2025-3-1
function fixDates(transactions) {
  return transactions.map(t => ({ ...t, date: normaliseDate(t.date) }))
}

// A new budget takes the place of the last one for its category
function keepOnePerCategory(budgets) {
  return [...new Map(budgets.map(b => [b.category, b])).values()]
}

// The saved accounts, transactions and budgets, with the forms and functions that change them.
export function useFinance(financeData, setFinanceData) {
  const { accounts = NONE, transactions: savedTransactions = NONE, budgets = NONE } = financeData
  const transactions = useMemo(() => fixDates(savedTransactions), [savedTransactions])
  const balances = useMemo(() => getAccountBalances(accounts, transactions), [accounts, transactions])

  function setList(name, update) {
    setFinanceData(prev => ({ ...prev, [name]: update(prev[name] || NONE) }))
  }

  const setAccounts = update => setList('accounts', update)
  const setBudgets = update => setList('budgets', prev => keepOnePerCategory(update(prev)))
  const setTransactions = update => setList('transactions', prev => update(fixDates(prev)))

  const accountForm = useItemForm({
    emptyForm: EMPTY_ACCOUNT, isValid: form => form.name.trim(), setItems: setAccounts,
    toItem: form => ({ ...form, startingBalance: parseFloat(form.startingBalance) || 0 }),
  })
  const budgetForm = useItemForm({
    emptyForm: EMPTY_BUDGET, isValid: form => form.category && form.monthlyTarget, setItems: setBudgets,
    toItem: form => ({ ...form, monthlyTarget: parseFloat(form.monthlyTarget) }),
  })

  return {
    accounts, transactions, budgets, balances, accountForm, budgetForm,
    addTransactions: imported => setTransactions(prev => (
      [...prev, ...getNewTransactions(imported, prev)].sort((a, b) => b.date.localeCompare(a.date))
    )),
    setCategory: (id, category) => setTransactions(prev => prev.map(t => t.id === id ? { ...t, category } : t)),
    deleteTransaction: id => setTransactions(prev => prev.filter(t => t.id !== id)),
    deleteBudget: category => setBudgets(prev => prev.filter(b => b.category !== category)),
    setStartingBalance: (key, startingBalance) => setAccounts(prev => (
      prev.map(a => getAccountKey(a) === key ? { ...a, startingBalance } : a)
    )),
    deleteAccount: key => setAccounts(prev => prev.filter(a => getAccountKey(a) !== key)),
  }
}
