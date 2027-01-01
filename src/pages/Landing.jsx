// External Components
import { useState } from 'react'

// Internal Components
import LandingHeader from '../components/landing/LandingHeader'
import LandingSettings from '../components/landing/LandingSettings'
import PickMeUpQuote from '../components/landing/PickMeUpQuote'
import PinnedModules from '../components/landing/PinnedModules'
import ProfilePicture from '../components/landing/ProfilePicture'

export default function Landing({ config, setConfig, onNavigate, theme, onToggleTheme, pickmeups }) {
  const [isCustomising, setIsCustomising] = useState(false)

  function saveSettings(settings) {
    setConfig(settings)
    setIsCustomising(false)
  }

  return (
    <div className="landing">
      <LandingHeader theme={theme} onToggleTheme={onToggleTheme} onCustomise={() => setIsCustomising(true)} />
      <div className="landing-hero">
        <ProfilePicture
          picture={config.profilePic} onChange={profilePic => setConfig(prev => ({ ...prev, profilePic }))}
        />
        <h1 className="landing-greeting">{config.greeting}</h1>
        <p className="landing-subtitle">{config.subtitle}</p>
      </div>
      <PinnedModules pinnedIds={config.pinnedModules || []} onNavigate={onNavigate} />
      {config.showQuote && <PickMeUpQuote pickmeups={pickmeups} />}
      {isCustomising && (
        <LandingSettings config={config} onSave={saveSettings} onClose={() => setIsCustomising(false)} />
      )}
    </div>
  )
}
