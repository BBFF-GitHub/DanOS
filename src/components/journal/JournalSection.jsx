// One of an entry's questions, with its answer or the field for it below
export default function JournalSection({ section: { type, label }, children }) {
  return (
    <div className="journal-section" data-type={type}>
      {label && <p className="journal-section-label">{label}</p>}
      {children}
    </div>
  )
}
