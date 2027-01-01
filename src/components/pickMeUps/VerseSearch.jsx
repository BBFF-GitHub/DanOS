// External Components
import { Loader, Plus, Search } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { useVerseSearch } from '../../hooks/useVerseSearch'

const POPULAR_VERSES = [
  'John 3:16', 'Philippians 4:13', 'Jeremiah 29:11', 'Romans 8:28', 'Psalm 23:1', 'Isaiah 40:31', 'Proverbs 3:5',
  'Matthew 11:28', 'Psalm 46:1', '2 Timothy 1:7', 'Romans 15:13', 'Psalm 119:105',
]

function PopularVerses({ onSelect }) {
  return (
    <div className="verse-search-popular">
      <p className="verse-search-heading">POPULAR VERSES</p>
      <div className="verse-search-suggestions">
        {POPULAR_VERSES.map(reference => (
          <button key={reference} className="verse-search-suggestion" onClick={() => onSelect(reference)}>{reference}</button>
        ))}
      </div>
    </div>
  )
}

function VerseResult({ verse, onAdd }) {
  return (
    <div className="verse-search-result">
      <p className="verse-search-text">"{verse.text}"</p>
      <p className="verse-search-source"> -  {verse.source}</p>
      <Btn onClick={() => onAdd(verse)} size="sm"><Plus size={13} /> Add to my collection</Btn>
    </div>
  )
}

// Finds a Bible verse by its reference. onAdd gets the verse's text and source.
export default function VerseSearch({ onAdd }) {
  const { query, setQuery, verse, isLoading, error, search, searchFor } = useVerseSearch()

  return (
    <div>
      <div className="verse-search-box">
        <input
          value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && search()}
          placeholder="e.g. John 3:16 or Psalm 23:1-3" autoFocus
        />
        <Btn onClick={search} disabled={isLoading}>
          {isLoading ? <Loader className="verse-search-loader" size={14} /> : <Search size={14} />}
        </Btn>
      </div>
      <PopularVerses onSelect={searchFor} />
      {error && <p className="verse-search-error">{error}</p>}
      {verse && <VerseResult verse={verse} onAdd={onAdd} />}
    </div>
  )
}
