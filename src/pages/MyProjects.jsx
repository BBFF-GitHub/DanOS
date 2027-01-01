// External Components
import { Plus } from 'lucide-react'

// Internal Components
import Btn from '../components/Btn'
import { exportOldF1Data, hasOldF1Data } from '../utils/f1Tracker'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectForm from '../components/projects/ProjectForm'
import { useProjects } from '../hooks/useProjects'

export default function MyProjectsPage({ projects: savedProjects, setProjects }) {
  const { projects, projectForm, editProject, deleteProject } = useProjects(savedProjects, setProjects)

  return (
    <div>
      <PageHeader
        title="My Projects" subtitle="Links and quick access to all your apps and projects"
        action={(
          <div className="projects-actions">
            {hasOldF1Data() && <Btn variant="secondary" onClick={exportOldF1Data}>⬇ Export F1 Sim data</Btn>}
            <Btn onClick={projectForm.openNew}><Plus size={14} /> Add project</Btn>
          </div>
        )}
      />
      {projectForm.isOpen && <ProjectForm projectForm={projectForm} />}
      <div className="projects">
        {projects.map(p => (
          <ProjectCard key={p.id} project={p} onEdit={() => editProject(p)} onDelete={() => deleteProject(p.id)} />
        ))}
      </div>
    </div>
  )
}
