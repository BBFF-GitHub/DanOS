// External Components
import { Minus, Plus } from 'lucide-react'

// An amount with buttons either side to take one off or add one. onChange gets -1 or 1.
export default function QuantityStepper({ label, tone, canDecrease, canIncrease = true, onChange }) {
  return (
    <div className="stepper">
      <button className="stepper-button" disabled={!canDecrease} onClick={() => onChange(-1)}><Minus /></button>
      <span className="stepper-value" data-tone={tone}>{label}</span>
      <button className="stepper-button" disabled={!canIncrease} onClick={() => onChange(1)}><Plus /></button>
    </div>
  )
}
