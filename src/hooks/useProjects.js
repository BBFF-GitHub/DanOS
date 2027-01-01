// External Components
import { useMemo } from 'react'

// Internal Components
import { getProjectColour, getProjectsOrDefaults, PROJECT_COLOURS, splitTags, STATUSES } from '../utils/projects'
import { useItemForm } from './useItemForm'

const EMPTY_FORM = {
  name: '', emoji: '🚀', description: '', url: '', colour: PROJECT_COLOURS[0], tags: '', status: STATUSES[0].value,
}

// The projects to show, with the form for adding and editing them.
export function useProjects(savedProjects, setProjects) {
  const projects = useMemo(() => (
    getProjectsOrDefaults(savedProjects).map(p => ({ ...p, tags: p.tags || [], colour: getProjectColour(p) }))
  ), [savedProjects])
  const { openEdit, ...projectForm } = useItemForm({
    emptyForm: EMPTY_FORM, isValid: form => form.name.trim(), setItems: changeProjects,
    toItem: form => ({ ...form, tags: splitTags(form.tags) }),
  })

  // The projects to start with aren't saved until one of them changes
  function changeProjects(change) {
    setProjects(prev => change(getProjectsOrDefaults(prev)))
  }

  return {
    projects, projectForm,
    editProject: project => openEdit({ ...project, tags: project.tags.join(', ') }),
    deleteProject: id => changeProjects(prev => prev.filter(p => p.id !== id)),
  }
}
