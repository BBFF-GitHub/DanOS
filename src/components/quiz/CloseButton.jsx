// External Components
import { X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'

// Leaves the current screen, from its page header
export default function CloseButton({ label = 'Back', onClick }) {
  return (<Btn variant="ghost" size="sm" onClick={onClick}><X size={13} /> {label}</Btn>)
}
