// External Components
import { Camera } from 'lucide-react'
import { useRef } from 'react'

const DEFAULT_PICTURE = '/dan.jpeg'

export default function ProfilePicture({ picture, onChange }) {
  const fileInput = useRef()

  function readFile(e) {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => onChange(reader.result)
    reader.readAsDataURL(file)
  }

  return (
    <div className="landing-picture">
      <img
        className="landing-picture-image" src={picture || DEFAULT_PICTURE} alt="Dan"
        onError={e => { e.target.src = DEFAULT_PICTURE }}
      />
      <button className="landing-picture-change" onClick={() => fileInput.current.click()} title="Change photo">
        <Camera size={12} />
      </button>
      <input ref={fileInput} type="file" accept="image/*" onChange={readFile} hidden />
    </div>
  )
}
