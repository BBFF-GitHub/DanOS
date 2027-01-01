// External Components
import { Copy, MessageCircle, X } from 'lucide-react'

// Internal Components
import Btn from '../Btn'
import { getShareText } from '../../utils/shopping'

const WHATSAPP_URL = 'https://wa.me/'

// Sends a shopping list to someone as text
export default function ShareDialog({ list, onClose }) {
  const text = getShareText(list)

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text)
      alert('Copied to clipboard!')
      onClose()
    } catch {
      alert('Could not copy  -  try the WhatsApp option instead')
    }
  }

  function openWhatsApp() {
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, '_blank')
    onClose()
  }

  return (
    <div className="bt-modal">
      <div className="bt-modal__panel share-dialog">
        <div className="share-dialog-header">
          <h2 className="share-dialog-title">Share "{list.name}"</h2>
          <button className="share-dialog-close" onClick={onClose}><X size={18} /></button>
        </div>
        <pre className="share-dialog-text">{text}</pre>
        <div className="share-dialog-buttons">
          <Btn onClick={copyText}><Copy size={14} /> Copy to clipboard</Btn>
          <Btn className="share-dialog-whatsapp" onClick={openWhatsApp}><MessageCircle size={14} /> Send via WhatsApp</Btn>
        </div>
        <p className="share-dialog-hint">
          WhatsApp opens a new message  -  paste into any chat, or use "Copy" and paste into any app (Notes, Messages, etc.)
        </p>
      </div>
    </div>
  )
}
