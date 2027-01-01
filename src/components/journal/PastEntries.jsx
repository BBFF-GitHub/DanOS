// External Components
import { ChevronRight } from 'lucide-react'
import { useMemo } from 'react'

// Internal Components
import {
  ALL, filterEntries, formatEntryDate, getEntryEmoji, getPreview, getTemplate, TEMPLATES,
} from '../../utils/journal'

function EntryFilter({ isSelected, onSelect, children }) {
  return <button className="journal-filter" aria-pressed={isSelected} onClick={onSelect}>{children}</button>
}

function EntryRow({ entry, onOpen }) {
  const preview = getPreview(entry)

  return (
    <button className="journal-entry" onClick={onOpen}>
      <span className="journal-entry-emoji">{getEntryEmoji(entry)}</span>
      <div className="journal-entry-text">
        <div className="journal-entry-heading">
          <p className="journal-entry-date">{formatEntryDate(entry)}</p>
          <span className="journal-entry-template">{getTemplate(entry.templateId)?.label}</span>
        </div>
        {preview && <p className="journal-entry-preview">{preview}</p>}
      </div>
      <ChevronRight className="journal-entry-arrow" size={16} />
    </button>
  )
}

export default function PastEntries({ entries, selectedTemplate, onSelectTemplate, onOpen }) {
  const shown = useMemo(() => filterEntries(entries, selectedTemplate), [entries, selectedTemplate])

  return (
    <div>
      <div className="journal-entries-header">
        <p className="journal-heading">Past entries:</p>
        <div className="journal-filters">
          <EntryFilter isSelected={selectedTemplate === ALL} onSelect={() => onSelectTemplate(ALL)}>All</EntryFilter>
          {TEMPLATES.map(({ id, emoji, label }) => (
            <EntryFilter key={id} isSelected={selectedTemplate === id} onSelect={() => onSelectTemplate(id)}>
              {emoji} {label}
            </EntryFilter>
          ))}
        </div>
      </div>
      <div className="journal-entries">
        {shown.map(entry => <EntryRow key={entry.id} entry={entry} onOpen={() => onOpen(entry)} />)}
      </div>
    </div>
  )
}
