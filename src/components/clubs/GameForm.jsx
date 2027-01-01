// Internal Components
import ClubForm, { ClubFormField } from './ClubForm'

export default function GameForm({ gameForm }) {
  const { isEditing } = gameForm

  return (
    <ClubForm
      title={isEditing ? 'Edit game' : 'Log a game'} saveLabel={isEditing ? 'Save changes' : 'Log game'} itemForm={gameForm}
    >
      <ClubFormField name="home" label="Home team" itemForm={gameForm} placeholder="e.g. Barnsley" />
      <ClubFormField name="away" label="Away team" itemForm={gameForm} placeholder="e.g. Bristol Rovers" />
      <div className="club-form-scores">
        <ClubFormField
          name="homeScore" label="Home score" itemForm={gameForm} className="club-form-score" type="number" min="0"
          placeholder="0"
        />
        <span className="club-form-dash">-</span>
        <ClubFormField
          name="awayScore" label="Away score" itemForm={gameForm} className="club-form-score" type="number" min="0"
          placeholder="0"
        />
      </div>
      <ClubFormField name="date" label="Date" itemForm={gameForm} type="date" />
      <ClubFormField name="ground" label="Ground / stadium" itemForm={gameForm} placeholder="Ground name" />
      <ClubFormField
        name="competition" label="Competition" itemForm={gameForm} placeholder="e.g. Championship, Champions League…"
      />
      <ClubFormField name="country" label="Country" itemForm={gameForm} placeholder="e.g. England, Spain, Germany…" />
      <ClubFormField
        name="notes" label="Notes" itemForm={gameForm} className="club-form-wide"
        placeholder="Who you went with, any memorable moments…"
      />
    </ClubForm>
  )
}
