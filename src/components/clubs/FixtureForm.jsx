// Internal Components
import ClubForm, { ClubFormField } from './ClubForm'

export default function FixtureForm({ fixtureForm }) {
  const { isEditing } = fixtureForm

  return (
    <ClubForm
      title={isEditing ? 'Edit fixture' : 'Add fixture'} saveLabel={isEditing ? 'Save' : 'Add'} itemForm={fixtureForm}
    >
      <ClubFormField name="home" label="Home" itemForm={fixtureForm} />
      <ClubFormField name="away" label="Away" itemForm={fixtureForm} />
      <ClubFormField name="date" label="Date & time" itemForm={fixtureForm} type="datetime-local" />
      <ClubFormField name="league" label="League" itemForm={fixtureForm} />
      <ClubFormField name="venue" label="Ground" itemForm={fixtureForm} />
      <ClubFormField name="ticketUrl" label="Ticket URL" itemForm={fixtureForm} placeholder="https://…" />
      <ClubFormField name="notes" label="Notes" itemForm={fixtureForm} className="club-form-wide" />
    </ClubForm>
  )
}
