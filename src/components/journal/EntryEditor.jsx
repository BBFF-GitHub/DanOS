// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { formatEntryDate } from '../../utils/journal'
import JournalSection from './JournalSection'
import PageHeader from '../PageHeader'
import SectionField from './SectionField'

export default function EntryEditor({ template, journal: { openEntry, setAnswer, save, close } }) {
  return (
    <div>
      <PageHeader
        title={`${template.emoji} ${template.label}`} subtitle={formatEntryDate(openEntry)}
        action={(
          <div className="journal-actions">
            <Btn variant="ghost" size="sm" onClick={close}><X size={13} /> Discard</Btn>
            <Btn onClick={save}>Save entry</Btn>
          </div>
        )}
      />
      <div className="journal-sections">
        {template.sections.map(section => (
          <JournalSection key={section.key} section={section}>
            <SectionField
              section={section} answer={openEntry.data[section.key]} onChange={answer => setAnswer(section.key, answer)}
            />
          </JournalSection>
        ))}
        <div className="journal-buttons">
          <Btn className="journal-save" onClick={save}>Save entry</Btn>
          <Btn variant="ghost" onClick={close}>Discard</Btn>
        </div>
      </div>
    </div>
  )
}
