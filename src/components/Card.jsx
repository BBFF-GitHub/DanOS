export default function Card({ children, className = '', onClick, ...props }) {
  const interactiveClass = onClick ? 'bt-card--interactive' : ''

  return (
    <div {...props} className={`bt-card bt-card--compact ${interactiveClass} ${className}`} onClick={onClick}>{children}</div>
  )
}
