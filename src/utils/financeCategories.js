const OTHER = { name: 'Other', icon: '📦', colour: 'var(--bt-ink-muted)' }

export const CATEGORIES = [
  { name: 'Groceries', icon: '🛒', colour: 'var(--bt-green)' },
  { name: 'Eating out', icon: '🍔', colour: 'var(--bt-orange)' },
  { name: 'Transport', icon: '🚗', colour: 'var(--bt-series-8)' },
  { name: 'Entertainment', icon: '🎮', colour: 'var(--bt-series-7)' },
  { name: 'Subscriptions', icon: '📱', colour: 'var(--bt-series-5)' },
  { name: 'Clothing', icon: '👕', colour: 'var(--bt-series-10)' },
  { name: 'Health', icon: '💊', colour: 'var(--bt-green)' },
  { name: 'Travel', icon: '✈️', colour: 'var(--bt-gold)' },
  { name: 'Bills', icon: '💡', colour: 'var(--bt-orange)' },
  { name: 'Shopping', icon: '🛍️', colour: 'var(--bt-gold)' },
  { name: 'Salary', icon: '💰', colour: 'var(--bt-green)' },
  { name: 'Transfer', icon: '💸', colour: 'var(--bt-ink-muted)' },
  { name: 'Savings', icon: '🐷', colour: 'var(--bt-green)' },
  OTHER,
]

const CATEGORIES_BY_NAME = new Map(CATEGORIES.map(c => [c.name, c]))

// The first rule with a keyword in the transaction's description sets its category
const CATEGORY_RULES = [
  {
    category: 'Groceries',
    keywords: [
      'tesco', 'sainsbury', 'asda', 'morrisons', 'waitrose', 'aldi', 'lidl', 'co-op', 'marks & spencer food', 'm&s food',
    ],
  },
  {
    category: 'Eating out',
    keywords: [
      'mcdonald', 'burger king', 'kfc', 'pizza', 'nando', 'subway', 'domino', 'deliveroo', 'uber eats', 'just eat',
      'greggs', 'costa', 'starbucks', 'cafe', 'restaurant', 'pub', 'bar',
    ],
  },
  {
    category: 'Subscriptions',
    keywords: [
      'netflix', 'spotify', 'amazon prime', 'disney', 'youtube', 'sky', 'now tv', 'apple tv', 'hulu', 'crunchyroll',
      'nintendo', 'xbox', 'playstation', 'ps plus',
    ],
  },
  {
    category: 'Transport',
    keywords: [
      'tfl', 'transport for london', 'national rail', 'trainline', 'uber', 'bolt', 'bus', 'tube', 'petrol', 'bp',
      'shell', 'esso', 'fuel', 'parking', 'toll',
    ],
  },
  {
    category: 'Travel',
    keywords: [
      'flight', 'ryanair', 'easyjet', 'british airways', 'ba.com', 'airbnb', 'hotel', 'booking.com', 'expedia',
      'holiday',
    ],
  },
  {
    category: 'Clothing',
    keywords: ['primark', 'h&m', 'zara', 'asos', 'next', 'topshop', 'river island', 'marks & spencer', 'm&s'],
  },
  {
    category: 'Health',
    keywords: ['nhs', 'pharmacy', 'chemist', 'boots', 'specsavers', 'dentist', 'doctor', 'gym', 'fitness'],
  },
  {
    category: 'Shopping',
    keywords: ['amazon', 'ebay', 'argos', 'currys', 'john lewis', 'ikea', 'b&q', 'screwfix', 'homebase'],
  },
  { category: 'Salary', keywords: ['salary', 'wages', 'payroll', 'hmrc', 'tax credit', 'universal credit', 'bacs'] },
  { category: 'Transfer', keywords: ['transfer', 'savings', 'isa', 'investment'] },
  {
    category: 'Bills',
    keywords: [
      'electric', 'gas', 'water', 'broadband', 'bt', 'virgin media', 'sky broadband', 'council tax', 'insurance',
      'mortgage', 'rent',
    ],
  },
]

/** A category's icon and colour. One that isn't in the list gets the same as Other. */
export function getCategory(name) {
  return CATEGORIES_BY_NAME.get(name) || { ...OTHER, name }
}

export function guessCategory(description) {
  const text = description.toLowerCase()

  return CATEGORY_RULES.find(rule => rule.keywords.some(k => text.includes(k)))?.category || OTHER.name
}
