// External Components
import { useState } from 'react'

const EMPTY_TASK = { text: '', priority: 'medium', notes: '' }

/**
 * A form for adding or editing a task, open in one place on the page at a time. A new task's form opens for its project,
 * and an existing one's for its project and task. onSave gets the finished form, then those ids.
 */
export function useTaskForm(onSave) {
  const [form, setForm] = useState(EMPTY_TASK)
  const [openFor, setOpenFor] = useState(null)

  function open(projectId, task) {
    setForm(task ? { text: task.text, priority: task.priority, notes: task.notes || '' } : EMPTY_TASK)
    setOpenFor({ projectId, taskId: task?.id })
  }

  function close() {
    setOpenFor(null)
  }

  function save() {
    if (!form.text.trim()) return

    onSave(form, openFor.projectId, openFor.taskId)
    close()
  }

  return {
    form, open, close, save,
    isOpenFor: (projectId, taskId) => openFor?.projectId === projectId && openFor.taskId === taskId,
    update: changes => setForm(prev => ({ ...prev, ...changes })),
  }
}
