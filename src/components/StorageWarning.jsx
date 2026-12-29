// External Components
import { useEffect, useState } from 'react'

// Internal Components
import { STORAGE_ERROR_EVENT } from '../hooks/useLocalStorage'


// Says so when the browser refuses to save, usually because DanOS has filled its storage.
export default function StorageWarning() {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const show = () => setFailed(true)

    window.addEventListener(STORAGE_ERROR_EVENT, show)

    return () => window.removeEventListener(STORAGE_ERROR_EVENT, show)
  }, [])

  if (!failed) return null

  return (
    <div className="storage-warning" role="alert">
      This browser's storage for DanOS is full, so your latest changes will be lost when you close or refresh the page.
    </div>
  )
}
