export default function FormField({ label, className, children }) {
  return (<div className={className}><label className="form-field-label">{label}</label>{children}</div>)
}
