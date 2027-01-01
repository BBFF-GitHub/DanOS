// Internal Components
import AnswerInput from './AnswerInput'
import FormField from '../FormField'
import { isPlaceCorrect, PODIUM_NAMES } from '../../utils/challenges'

const PLACES = ['🥇 1st place', '🥈 2nd place', '🥉 3rd place']
const SUGGESTIONS_ID = 'podium-names'

// A box for each step of the podium. names and positions are both in finishing order.
export default function PodiumAnswer({ names, positions, isAnswered, inputRef, onChange }) {
  return (
    <div className="podium">
      <datalist id={SUGGESTIONS_ID}>{PODIUM_NAMES.map(name => <option key={name} value={name} />)}</datalist>
      {PLACES.map((place, index) => {
        const isCorrect = isAnswered ? isPlaceCorrect(names[index], positions[index]) : null

        return (
          <FormField key={place} label={place}>
            <AnswerInput
              inputRef={index === 0 ? inputRef : null} value={names[index]} list={SUGGESTIONS_ID} isCorrect={isCorrect}
              onChange={name => onChange(names.with(index, name))} placeholder="Start typing a name..."
            />
            {isAnswered && (
              <p className="podium-result" data-tone={isCorrect ? 'success' : 'danger'}>
                {isCorrect ? '✓ Correct!' : `✗ Was: ${positions[index]}`}
              </p>
            )}
          </FormField>
        )
      })}
    </div>
  )
}
