// Each priority's colour is in index.css, under data-priority
export const PRIORITIES = [
  { value: 'urgent', label: '🔴 Urgent' },
  { value: 'high', label: '🟠 High' },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'low', label: '🟢 Low' },
]

export const ROOMS = [
  'General', 'Living Room', 'Kitchen', 'Bathroom', 'Bedroom', 'Garden', 'Garage', 'Hallway', 'Exterior', 'Other',
]

/** What the page starts with, until something is changed */
export const STARTING_PROJECTS = [
  {
    id: 1, name: 'Painting & Decorating', room: 'General', emoji: '🎨', open: true,
    tasks: [
      { id: 101, text: 'Choose paint colours for living room', done: false, priority: 'medium', notes: '' },
      { id: 102, text: 'Sand and prep walls', done: false, priority: 'medium', notes: '' },
      { id: 103, text: 'Buy brushes and rollers', done: false, priority: 'low', notes: '' },
    ],
  },
  {
    id: 2, name: 'Garden', room: 'Garden', emoji: '🌿', open: false,
    tasks: [
      { id: 201, text: 'Mow lawn', done: false, priority: 'medium', notes: '' },
      { id: 202, text: 'Tidy borders and beds', done: false, priority: 'low', notes: '' },
      { id: 203, text: 'Sort out the shed', done: false, priority: 'low', notes: '' },
    ],
  },
]

/** How many tasks each project has, and how many are done, by the project's id */
export function countTasks(projects) {
  return new Map(projects.map(({ id, tasks }) => [id, { total: tasks.length, done: tasks.filter(t => t.done).length }]))
}

/** Adds up the counts from countTasks */
export function addUpCounts(taskCounts) {
  const totals = { total: 0, done: 0 }

  for (const { total, done } of taskCounts.values()) {
    totals.total += total
    totals.done += done
  }

  return totals
}
