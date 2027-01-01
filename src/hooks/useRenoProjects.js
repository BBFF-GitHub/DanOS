// Internal Components
import { STARTING_PROJECTS } from '../utils/reno'

// Makes a new list with one item changed
function changeItem(items, id, change) {
  return items.map(item => item.id === id ? { ...item, ...change(item) } : item)
}

// The saved projects and their tasks, and the functions that change them.
export function useRenoProjects(renoData, setRenoData) {
  function setProjects(update) {
    setRenoData(prev => ({ ...prev, projects: update(prev.projects || STARTING_PROJECTS) }))
  }

  function setTasks(projectId, update) {
    setProjects(prev => changeItem(prev, projectId, project => ({ tasks: update(project.tasks) })))
  }

  return {
    projects: renoData.projects || STARTING_PROJECTS,
    setProjects,
    toggleProject: id => setProjects(prev => changeItem(prev, id, project => ({ open: !project.open }))),
    deleteProject: id => setProjects(prev => prev.filter(p => p.id !== id)),
    addTask: (projectId, task) => setTasks(projectId, prev => [...prev, { id: Date.now(), ...task, done: false }]),
    updateTask: (projectId, taskId, changes) => setTasks(projectId, prev => changeItem(prev, taskId, () => changes)),
    toggleTask: (projectId, taskId) => setTasks(projectId, prev => changeItem(prev, taskId, t => ({ done: !t.done }))),
    deleteTask: (projectId, taskId) => setTasks(projectId, prev => prev.filter(t => t.id !== taskId)),
  }
}
