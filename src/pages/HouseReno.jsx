// External Components
import { Plus } from 'lucide-react'
import { useMemo } from 'react'

// Internal Components
import { addUpCounts, countTasks } from '../utils/reno'
import Btn from '../components/Btn'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/reno/ProjectCard'
import ProjectForm from '../components/reno/ProjectForm'
import RenoTotals from '../components/reno/RenoTotals'
import TaskList from '../components/reno/TaskList'
import { useItemForm } from '../hooks/useItemForm'
import { useRenoProjects } from '../hooks/useRenoProjects'
import { useTaskForm } from '../hooks/useTaskForm'

const EMPTY_PROJECT = { name: '', room: 'General', emoji: '🏠' }

export default function HouseRenoPage({ renoData, setRenoData }) {
  const reno = useRenoProjects(renoData, setRenoData)
  const projectForm = useItemForm({
    emptyForm: EMPTY_PROJECT, isValid: form => form.name.trim(), setItems: reno.setProjects,
    toItem: form => ({ ...form, open: true, tasks: [] }),
  })
  const newTaskForm = useTaskForm((task, projectId) => reno.addTask(projectId, task))
  const editTaskForm = useTaskForm((task, projectId, taskId) => reno.updateTask(projectId, taskId, task))
  const taskCounts = useMemo(() => countTasks(reno.projects), [reno.projects])
  const { total, done } = addUpCounts(taskCounts)

  return (
    <div>
      <PageHeader
        title="House Reno" subtitle="Projects, tasks, and the ever-growing to-do list"
        action={<Btn onClick={projectForm.openNew}><Plus size={14} /> New project</Btn>}
      />
      <RenoTotals projectCount={reno.projects.length} total={total} done={done} />
      {projectForm.isOpen && <ProjectForm projectForm={projectForm} />}
      <div className="reno-projects">
        {reno.projects.map(p => (
          <ProjectCard
            key={p.id} project={p} counts={taskCounts.get(p.id)} onToggle={() => reno.toggleProject(p.id)}
            onDelete={() => reno.deleteProject(p.id)}
          >
            <TaskList project={p} reno={reno} newTaskForm={newTaskForm} editTaskForm={editTaskForm} />
          </ProjectCard>
        ))}
      </div>
    </div>
  )
}
