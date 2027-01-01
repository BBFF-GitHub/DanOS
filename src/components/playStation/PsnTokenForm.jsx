// External Components
import { AlertCircle, RefreshCw } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import FormField from '../FormField'
import { SIGNED_OUT } from '../../utils/psn'

const TOKEN_LENGTH = 64

function TokenLength({ length }) {
  const isRight = length === TOKEN_LENGTH

  return (
    <p className="psn-token-length" data-tone={isRight ? 'success' : 'warning'}>
      {length} characters {isRight ? '✓  -  looks right!' : `(should be ${TOKEN_LENGTH})`}
    </p>
  )
}

function ConnectionError({ error: { message, status } }) {
  return (
    <div className="psn-token-error">
      <AlertCircle className="psn-alert-icon" size={14} />
      <div>
        <strong>Connection failed:</strong> {message}
        {status === SIGNED_OUT && (
          <>
            <br />
            <span className="psn-token-error-hint">
              Your token may have expired. Go back and get a fresh one from PlayStation.com.
            </span>
          </>
        )}
      </div>
    </div>
  )
}

// Takes the token and connects with it. signIn comes from usePsnSignIn.
export default function PsnTokenForm({ signIn: { setStep, token, setToken, error, isConnecting, connect } }) {
  return (
    <div>
      <p className="psn-token-intro">Paste your NPSSO token below. It should be {TOKEN_LENGTH} characters long.</p>
      <FormField label="NPSSO token" className="psn-token">
        <input
          className="psn-token-input" value={token} onChange={e => setToken(e.target.value)}
          placeholder={`Paste your ${TOKEN_LENGTH}-character NPSSO token here`} autoFocus
        />
        {token && <TokenLength length={token.trim().length} />}
      </FormField>
      {error && <ConnectionError error={error} />}
      <div className="psn-token-buttons">
        <Btn variant="secondary" onClick={() => setStep('guide')}>← Back</Btn>
        <Btn onClick={connect} disabled={isConnecting}>
          {isConnecting ? <><RefreshCw className="psn-loader" size={13} /> Connecting…</> : 'Connect PSN'}
        </Btn>
      </div>
    </div>
  )
}
