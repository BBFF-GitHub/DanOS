// External Components
import { AlertCircle, ExternalLink } from 'lucide-react'

// Internal Components
import Btn from '../Btn'

const TOKEN_URL = 'https://ca.account.sony.com/api/v1/ssocookie'

const STEPS = [
  { text: 'Open a browser and go to PlayStation.com', hint: 'Any browser works  -  Chrome, Edge, Firefox' },
  { text: 'Sign in to your PlayStation account', hint: 'Use your normal PSN email and password' },
  { text: 'Open a new tab and go to this URL:', hint: TOKEN_URL, link: TOKEN_URL },
  {
    text: 'You\'ll see a page with JSON text containing "npsso"',
    hint: 'It looks like: {"npsso":"abcd1234..."}  -  copy the long string value (64 characters)',
  },
  { text: 'Paste the token into DanOS on the next screen', hint: 'Then click Connect' },
]

function GuideStep({ number, step: { text, hint, link } }) {
  return (
    <div className="psn-guide-step">
      <div className="psn-guide-number">{number}</div>
      <div>
        <p className="psn-guide-text">{text}</p>
        {link && (
          <a className="psn-guide-link" href={link} target="_blank" rel="noreferrer">{link}<ExternalLink size={11} /></a>
        )}
        <p className="psn-guide-hint">{hint}</p>
      </div>
    </div>
  )
}

// How to get the token that PSN needs
export default function PsnGuide({ onReady }) {
  return (
    <div>
      <div className="psn-guide-about">
        <strong className="psn-guide-question">What is an NPSSO token?</strong><br />
        It's a session cookie from PlayStation.com that proves you're logged in. It's used only locally by the PSN server
        running on your PC  -  it's never sent anywhere else.
      </div>
      <h3 className="psn-guide-heading">Step-by-step instructions:</h3>
      <div className="psn-guide-steps">
        {STEPS.map((step, index) => <GuideStep key={step.text} number={index + 1} step={step} />)}
      </div>
      <div className="psn-guide-warning">
        <AlertCircle className="psn-alert-icon" size={14} />
        <span>The PSN server needs to be running too. <code>run.cmd</code> starts it along with DanOS.</span>
      </div>
      <Btn onClick={onReady}>I'm ready  -  enter my token →</Btn>
    </div>
  )
}
