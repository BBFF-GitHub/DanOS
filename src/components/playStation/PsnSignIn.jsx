// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import PsnGuide from './PsnGuide'
import PsnTokenForm from './PsnTokenForm'
import { usePsnSignIn } from '../../hooks/usePsnSignIn'

function SignedIn({ onClose }) {
  return (
    <div className="psn-done">
      <p className="psn-done-emoji">✅</p>
      <p className="psn-done-heading">Connected!</p>
      <p className="psn-done-message">Your PSN account is now linked. Click Sync to import your games and trophies.</p>
      <Btn onClick={onClose}>Done</Btn>
    </div>
  )
}

// The dialog for connecting a PSN account
export default function PsnSignIn({ onClose, onConnected }) {
  const signIn = usePsnSignIn(onConnected)
  const { step, setStep } = signIn

  return (
    <div className="bt-modal">
      <div className="bt-modal__panel psn-dialog">
        <div className="psn-dialog-header">
          <h2 className="psn-dialog-title">Connect PlayStation Network</h2>
          <button className="psn-dialog-close" onClick={onClose}><X size={18} /></button>
        </div>
        {step === 'guide' && <PsnGuide onReady={() => setStep('token')} />}
        {step === 'token' && <PsnTokenForm signIn={signIn} />}
        {step === 'done' && <SignedIn onClose={onClose} />}
      </div>
    </div>
  )
}
