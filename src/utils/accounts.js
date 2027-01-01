const DEFAULT_ICON = '🏦'

export const ACCOUNT_TYPES = [
  { value: 'current', label: 'Current account', icon: DEFAULT_ICON },
  { value: 'savings', label: 'Savings account', icon: '🐷' },
  { value: 'credit', label: 'Credit card', icon: '💳' },
  { value: 'cash', label: 'Cash', icon: DEFAULT_ICON },
]

export function getAccountIcon(type) {
  return ACCOUNT_TYPES.find(t => t.value === type)?.icon || DEFAULT_ICON
}

/** What tells accounts apart. The oldest ones were saved without an ID. */
export function getAccountKey(account) {
  return account.id || account.name
}
