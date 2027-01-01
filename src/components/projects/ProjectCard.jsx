// External Components
import { ExternalLink, Pencil, Trash2 } from 'lucide-react'

// Internal Components
import Card from '../Card'
import { getStatusLabel } from '../../utils/projects'

function ProjectLink({ url }) {
  if (!url) return <p className="project-no-link">No URL set - click edit to add a link</p>

  return (
    <a className="project-link" href={url} target="_blank" rel="noreferrer"><ExternalLink size={13} /> Open app</a>
  )
}

export default function ProjectCard({ project, onEdit, onDelete }) {
  const { name, emoji, description, url, colour, tags, status } = project

  return (
    <Card className="project" data-project-colour={colour}>
      <div className="project-header">
        <div className="project-heading">
          <div className="project-emoji">{emoji}</div>
          <div>
            <p className="project-name">{name}</p>
            <span className="project-status">{getStatusLabel(status)}</span>
          </div>
        </div>
        <div className="project-actions">
          <button className="project-action" onClick={onEdit}><Pencil size={13} /></button>
          <button className="project-action" onClick={onDelete}><Trash2 size={13} /></button>
        </div>
      </div>
      {description && <p className="project-description">{description}</p>}
      {tags.length > 0 && (
        <div className="project-tags">{tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}</div>
      )}
      <ProjectLink url={url} />
    </Card>
  )
}
