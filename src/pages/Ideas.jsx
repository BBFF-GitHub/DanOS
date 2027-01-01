// External Components
import { Plus } from 'lucide-react'
import { useState } from 'react'

// Internal Components
import { ALL } from '../utils/ideas'
import Btn from '../components/Btn'
import IdeaForm from '../components/ideas/IdeaForm'
import IdeaNote from '../components/ideas/IdeaNote'
import PageHeader from '../components/PageHeader'
import TagFilters from '../components/ideas/TagFilters'
import { useIdeas } from '../hooks/useIdeas'

function NoIdeas() {
  return (
    <div className="ideas-empty">
      <p className="ideas-empty-emoji">💡</p>
      <p className="ideas-empty-message">No ideas here yet.</p>
      <p className="ideas-empty-hint">Hit "New idea" to start pinning your thoughts!</p>
    </div>
  )
}

export default function IdeasWall({ ideas: savedIdeas, setIdeas }) {
  const { ideas, ideaForm, deleteIdea } = useIdeas(savedIdeas, setIdeas)
  const [selectedTag, setSelectedTag] = useState(ALL)
  const shown = ideas.filter(i => selectedTag === ALL || i.tag === selectedTag)

  return (
    <div>
      <PageHeader
        title="Ideas wall" subtitle={`${ideas.length} ${ideas.length === 1 ? 'idea' : 'ideas'} pinned`}
        action={<Btn onClick={ideaForm.openNew}><Plus size={14} /> New idea</Btn>}
      />
      <TagFilters selected={selectedTag} onSelect={setSelectedTag} />
      {ideaForm.isOpen && <IdeaForm ideaForm={ideaForm} />}
      {shown.length === 0 ? <NoIdeas /> : (
        <div className="ideas">
          {shown.map(i => <IdeaNote key={i.id} idea={i} onEdit={ideaForm.openEdit} onDelete={deleteIdea} />)}
        </div>
      )}
    </div>
  )
}
