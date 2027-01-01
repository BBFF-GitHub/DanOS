// External Components
import { ChevronLeft, Trash2 } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { formatEntryDate } from '../../utils/journal'
import JournalSection from './JournalSection'
import PageHeader from '../PageHeader'
import SectionAnswer from './SectionAnswer'

export default function EntryReader({ template, journal: { openEntry, edit, deleteEntry, close } }) {
  return (
    <div>
      <PageHeader
        title={`${template.emoji} ${template.label}`} subtitle={formatEntryDate(openEntry)}
        action={(
          <div className="journal-actions">
            <Btn variant="ghost" size="sm" onClick={close}><ChevronLeft size={13} /> Back</Btn>
            <Btn variant="ghost" size="sm" onClick={edit}>✏️ Edit</Btn>
            <Btn className="journal-delete" variant="ghost" size="sm" onClick={deleteEntry}><Trash2 size={13} /></Btn>
          </div>
        )}
      />
      <div className="journal-sections">
        {template.sections.map(section => (
          <JournalSection key={section.key} section={section}>
            <SectionAnswer section={section} answer={openEntry.data[section.key]} />
          </JournalSection>
        ))}
      </div>
    </div>
  )
}
