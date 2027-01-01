/** The short names that older saved questions have, with what they're called now */
const FULL_NAMES = new Map([
  ['q', 'question'], ['a', 'answer'], ['h', 'hint'], ['f', 'fact'], ['cc', 'countryCode'], ['abbr', 'shortName'],
  ['bg', 'colour'], ['pos', 'position'],
])

/** A copy of a question, or anything holding questions, with full names all the way through */
export function withFullNames(value) {
  if (Array.isArray(value)) return value.map(withFullNames)
  if (value === null || typeof value !== 'object') return value

  const renamed = Object.entries(value).map(([name, item]) => [FULL_NAMES.get(name) ?? name, withFullNames(item)])

  return Object.fromEntries(renamed)
}
