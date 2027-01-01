function Total({ value, label, tone }) {
  return (
    <div className="reno-total">
      <p className="reno-total-number" data-tone={tone}>{value}</p>
      <p className="reno-total-label">{label}</p>
    </div>
  )
}

export default function RenoTotals({ projectCount, total, done }) {
  return (
    <div className="reno-totals">
      <Total value={total} label="Total tasks" tone="accent" />
      <Total value={done} label="Done" tone="success" />
      <Total value={total - done} label="Remaining" tone="warning" />
      <Total value={projectCount} label="Projects" tone="muted" />
    </div>
  )
}
