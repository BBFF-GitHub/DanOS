// Internal Components
import { toDateKey } from './dates'

const POUNDS = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' })
const TREND_MONTHS = 6

// How much of an YYYY-MM-DD date is the year and month
const MONTH_KEY_LENGTH = 7

/** e.g. £1,234.50 */
export function formatPounds(amount) {
  return POUNDS.format(amount ?? 0)
}

/** The first day of this month, or of an earlier one, as YYYY-MM-DD */
export function getMonthStart(monthsAgo = 0) {
  const now = new Date()

  return toDateKey(new Date(now.getFullYear(), now.getMonth() - monthsAgo, 1))
}

/** What came in and what went out, both as positive numbers */
export function getTotals(transactions) {
  const totals = { income: 0, spend: 0 }

  for (const { amount } of transactions)
    totals[amount > 0 ? 'income' : 'spend'] += Math.abs(amount)

  return totals
}

/** How much was spent in each category, by its name */
export function getSpendByCategory(transactions) {
  const spend = {}

  for (const { category, amount } of transactions) {
    if (amount < 0) spend[category] = (spend[category] || 0) + Math.abs(amount)
  }

  return spend
}

/** The totals for each of the last few months that have transactions, oldest first */
export function getMonthlyTrend(transactions) {
  const byMonth = {}

  for (const transaction of transactions) {
    const month = transaction.date.slice(0, MONTH_KEY_LENGTH)
    byMonth[month] ||= []
    byMonth[month].push(transaction)
  }

  return Object.keys(byMonth).sort().slice(-TREND_MONTHS).map(month => ({ month, ...getTotals(byMonth[month]) }))
}

/** Each account's starting balance plus all its transactions, by account name */
export function getAccountBalances(accounts, transactions) {
  const balances = Object.fromEntries(accounts.map(a => [a.name, a.startingBalance || 0]))

  for (const { account, amount } of transactions) {
    if (account) balances[account] = (balances[account] || 0) + amount
  }

  return balances
}

export function getTotalBalance(balances) {
  return Object.values(balances).reduce((total, balance) => total + balance, 0)
}
