// Chooses how long each phase is. Two presets with the same name both show as chosen.
export default function PresetButtons({ presets, selected, onSelect }) {
  return (
    <div className="focus-presets">
      {presets.map(preset => (
        <button
          key={preset.id} className="focus-preset" aria-pressed={preset.id === selected.id || preset.label === selected.label}
          onClick={() => onSelect(preset)}
        >
          {preset.label}
        </button>
      ))}
    </div>
  )
}
