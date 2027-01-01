// External Components
import { CheckCircle2, Pencil, Plus, Settings, Trash2 } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import { ClubFormField } from './ClubForm'
import { getLeagueColour } from '../../utils/clubs'

const CLUB_FIELDS = ['name', 'ground', 'league']

function NewClubForm({ newClubForm }) {
  return (
    <Card className="club-new">
      <h3 className="club-new-title">Add club</h3>
      <div className="club-new-fields">
        <ClubFormField name="name" label="Club name" itemForm={newClubForm} placeholder="Club name" autoFocus />
        <ClubFormField name="ground" label="Ground" itemForm={newClubForm} placeholder="Ground name" />
        <ClubFormField
          name="league" label="League / division" itemForm={newClubForm} placeholder="e.g. National League, Bundesliga…"
        />
      </div>
      <div className="club-new-buttons">
        <Btn size="sm" onClick={newClubForm.save}>Add</Btn>
        <Btn size="sm" variant="ghost" onClick={newClubForm.close}>Cancel</Btn>
      </div>
    </Card>
  )
}

function ClubEditor({ clubForm: { form, update, save, close } }) {
  return (
    <div className="club-editor">
      {CLUB_FIELDS.map(name => (
        <input key={name} value={form[name]} onChange={e => update({ [name]: e.target.value })} />
      ))}
      <div className="club-editor-buttons">
        <Btn size="sm" onClick={save}>✓</Btn>
        <Btn size="sm" variant="ghost" onClick={close}>✕</Btn>
      </div>
    </div>
  )
}

function ClubRow({ club: { name, ground, league }, isVisited, onEdit, onDelete }) {
  return (
    <div className="club-row" style={{ '--league-colour': getLeagueColour(league) }}>
      <div className="club-row-text">
        <span className="club-row-name">{name}</span>
        <span className="club-row-ground">{ground}</span>
      </div>
      <span className="club-row-league">{league}</span>
      {isVisited && <CheckCircle2 className="club-row-tick" size={13} />}
      <button className="club-action" onClick={onEdit}><Pencil size={13} /></button>
      <button className="club-action" onClick={onDelete}><Trash2 size={13} /></button>
    </div>
  )
}

// The clubs themselves, to keep up with promotions or add any others
export default function TeamListTab({ data: { clubs, visited, deleteClub, resetClubs }, newClubForm, clubForm }) {
  return (
    <div>
      <div className="club-list-header">
        <p className="club-hint">
          Edit club names, grounds, and leagues. Add non-EFL clubs, international grounds, non-league teams - anything you want to
          track.
        </p>
        <Btn variant="secondary" size="sm" onClick={resetClubs}><Settings size={13} /> Reset to default 92</Btn>
        <Btn onClick={newClubForm.openNew}><Plus size={14} /> Add club</Btn>
      </div>
      {newClubForm.isOpen && <NewClubForm newClubForm={newClubForm} />}
      <div className="club-list">
        {clubs.map(club => (
          <div key={club.id}>
            {clubForm.editingId === club.id ? <ClubEditor clubForm={clubForm} /> : (
              <ClubRow
                club={club} isVisited={visited[club.id]} onEdit={() => clubForm.openEdit(club)}
                onDelete={() => deleteClub(club.id)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
