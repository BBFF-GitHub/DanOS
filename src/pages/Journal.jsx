// External Components
import { useState } from 'react'

// Internal Components
import { ALL, getTemplate } from '../utils/journal'
import Card from '../components/Card'
import EntryEditor from '../components/journal/EntryEditor'
import EntryReader from '../components/journal/EntryReader'
import PageHeader from '../components/PageHeader'
import PastEntries from '../components/journal/PastEntries'
import TemplatePicker from '../components/journal/TemplatePicker'
import { useJournal } from '../hooks/useJournal'

function NoEntries() {
  return (
    <Card className="journal-empty">
      <p className="journal-empty-emoji">📓</p>
      <p className="journal-empty-message">Your journal is empty</p>
      <p className="journal-empty-hint">Pick a template above to write your first entry.</p>
    </Card>
  )
}

export default function Journal() {
  const journal = useJournal()
  const { entries, openEntry, isEditing, write, read } = journal
  const [selectedTemplate, setSelectedTemplate] = useState(ALL)
  const template = getTemplate(openEntry?.templateId)

  if (template && isEditing) return <EntryEditor template={template} journal={journal} />
  if (template) return <EntryReader template={template} journal={journal} />

  return (
    <div>
      <PageHeader title="📓 Journal" subtitle={`${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}`} />
      <TemplatePicker onPick={write} />
      {entries.length === 0 ? <NoEntries /> : (
        <PastEntries
          entries={entries} selectedTemplate={selectedTemplate} onSelectTemplate={setSelectedTemplate} onOpen={read}
        />
      )}
    </div>
  )
}
