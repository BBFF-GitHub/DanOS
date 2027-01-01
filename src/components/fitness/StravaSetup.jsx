// Internal Components
import Btn from '../Btn'
import FormField from '../FormField'

export default function StravaSetup({ credentials, onChange, onSave, isSaving }) {
  const { clientId, clientSecret } = credentials

  return (
    <div className="strava-setup">
      <p className="strava-setup-heading">Connect your Strava account</p>
      <ol className="strava-setup-steps">
        <li>
          Go to <a href="https://www.strava.com/settings/api" target="_blank" rel="noreferrer">strava.com/settings/api</a> and
          create an app
        </li>
        <li>Set <strong>Authorization Callback Domain</strong> to: <code>localhost</code></li>
        <li>Copy your Client ID and Client Secret below</li>
        <li>Click Save, then Connect Strava</li>
      </ol>
      <div className="strava-setup-fields">
        <FormField label="Client ID">
          <input
            className="strava-setup-id" value={clientId} onChange={e => onChange({ clientId: e.target.value })}
            placeholder="12345"
          />
        </FormField>
        <FormField label="Client Secret">
          <input
            type="password" className="strava-setup-secret" value={clientSecret}
            onChange={e => onChange({ clientSecret: e.target.value })} placeholder="abc123..."
          />
        </FormField>
        <Btn size="sm" onClick={onSave} disabled={isSaving || !clientId || !clientSecret}>
          {isSaving ? 'Saving...' : 'Save credentials'}
        </Btn>
      </div>
    </div>
  )
}
