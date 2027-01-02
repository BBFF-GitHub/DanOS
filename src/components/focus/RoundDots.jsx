// This round is only filled in while focusing, and stays clear during its break
function getState(number, { round, phase }) {
  if (number < round) return 'done'
  if (number > round) return 'upcoming'

  return phase === 'work' ? 'done' : 'break'
}

// A dot for each round before the long break
export default function RoundDots({ timer }) {
  const numbers = Array.from({ length: timer.preset.rounds }, (_, index) => index + 1)

  return (
    <div className="focus-rounds">
      {numbers.map(number => <div key={number} className="focus-round" data-state={getState(number, timer)} />)}
    </div>
  )
}
