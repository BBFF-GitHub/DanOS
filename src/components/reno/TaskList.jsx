// External Components
import { Plus } from 'lucide-react'

// Internal Components
import TaskForm from './TaskForm'
import TaskRow from './TaskRow'

// A project's tasks, with the form for adding one underneath. A task being edited swaps its row for a form.
export default function TaskList({ project: { id: projectId, tasks }, reno, newTaskForm, editTaskForm }) {
  return (
    <div className="reno-tasks">
      {tasks.length === 0 && <p className="reno-tasks-empty">No tasks yet - add one below.</p>}
      <div className="reno-tasks-list">
        {tasks.map(task => editTaskForm.isOpenFor(projectId, task.id) ? (
          <TaskForm key={task.id} taskForm={editTaskForm} className="reno-task-edit" saveLabel="✓" cancelLabel="✕" />
        ) : (
          <TaskRow
            key={task.id} task={task} onToggle={() => reno.toggleTask(projectId, task.id)}
            onEdit={() => editTaskForm.open(projectId, task)} onDelete={() => reno.deleteTask(projectId, task.id)}
          />
        ))}
      </div>
      {newTaskForm.isOpenFor(projectId) ? (
        <TaskForm
          taskForm={newTaskForm} className="reno-task-new" placeholder="Task description…" saveLabel="Add"
          cancelLabel="Cancel"
        />
      ) : (
        <button className="reno-tasks-add" onClick={() => newTaskForm.open(projectId)}><Plus size={13} /> Add task</button>
      )}
    </div>
  )
}
