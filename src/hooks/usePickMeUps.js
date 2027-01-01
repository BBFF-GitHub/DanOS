// External Components
import { useState } from 'react'

// Internal Components
import { createDefaultPickMeUps, filterPickMeUps, getRandomPickMeUp, PICK_ME_UP_FILTERS } from '../utils/pickMeUps'

// The saved pick-me-ups, which one is featured at the top of the page, and the ways to change them.
export function usePickMeUps(pickmeups, setPickmeups) {
  const [featuredId, setFeaturedId] = useState(() => getRandomPickMeUp(pickmeups)?.id)
  const [filter, setFilter] = useState(PICK_ME_UP_FILTERS[0].value)
  const shown = filterPickMeUps(pickmeups, filter)

  return {
    featured: pickmeups.find(p => p.id === featuredId), filter, setFilter, shown,
    feature: setFeaturedId,
    featureAnother: () => setFeaturedId(getRandomPickMeUp(shown.length > 0 ? shown : pickmeups).id),
    add: fields => {
      const pickmeup = { id: Date.now(), ...fields, favourite: false }

      setPickmeups(prev => [...prev, pickmeup])
      setFeaturedId(pickmeup.id)
    },
    addDefaults: () => {
      const defaults = createDefaultPickMeUps()

      setPickmeups(prev => [...prev, ...defaults])
      setFeaturedId(defaults[0].id)
    },
    remove: id => {
      const remaining = pickmeups.filter(p => p.id !== id)

      setPickmeups(remaining)
      if (id === featuredId) setFeaturedId(remaining[0]?.id)
    },
    toggleFavourite: id => setPickmeups(prev => prev.map(p => p.id === id ? { ...p, favourite: !p.favourite } : p)),
  }
}
