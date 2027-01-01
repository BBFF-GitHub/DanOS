const VARIANT_CLASSES = {
  primary: 'bt-btn--accent',
  secondary: 'bt-btn--outline',
  ghost: 'bt-btn--ghost',
  danger: 'bt-btn--danger',
  strava: 'bt-btn--strava',
}

export default function Btn({ children, onClick, variant = 'primary', size = 'md', style, disabled = false }) {
  const sizeClass = size === 'sm' ? 'bt-btn--compact' : 'bt-btn--sm'

  return (
    <button className={`bt-btn ${VARIANT_CLASSES[variant]} ${sizeClass}`} onClick={onClick} disabled={disabled} style={style}>
      {children}
    </button>
  )
}
