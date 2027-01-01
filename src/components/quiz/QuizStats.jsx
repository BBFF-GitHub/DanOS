// Internal Components
import Btn from '../Btn'
import Card from '../Card'
import CloseButton from './CloseButton'
import { describeAttempt, getAttemptTotals, getTopicStats } from '../../utils/quiz'
import { formatFullDate } from '../../utils/dates'
import PageHeader from '../PageHeader'
import TotalCard from '../TotalCard'

const MAX_RECENT = 20
const GOOD_PERCENT = 70
const FAIR_PERCENT = 40

function getTone(percent) {
  if (percent >= GOOD_PERCENT) return 'success'

  return percent >= FAIR_PERCENT ? 'warning' : 'danger'
}

function TopicStats({ topic: { id, emoji, label, attempts, best, percent } }) {
  return (
    <div className="quiz-topic-stats" data-topic={id}>
      <span className="quiz-topic-stats-emoji">{emoji}</span>
      <div className="quiz-topic-stats-text">
        <div className="quiz-topic-stats-line">
          <span className="quiz-topic-stats-label">{label}</span>
          <span className="quiz-topic-stats-detail">{attempts} attempts · best {best}%</span>
        </div>
        <div className="bt-meter"><div className="bt-meter__fill" style={{ width: `${percent}%` }} /></div>
      </div>
      <span className="quiz-topic-stats-percent">{percent}%</span>
    </div>
  )
}

function RecentAttempt({ attempt }) {
  const { emoji, title, result } = describeAttempt(attempt)

  return (
    <div className="quiz-attempt">
      <span className="quiz-attempt-emoji">{emoji}</span>
      <div className="quiz-attempt-text">
        <p className="quiz-attempt-title">{title}</p>
        <p className="quiz-attempt-date">{formatFullDate(new Date(attempt.date))}</p>
      </div>
      <div className="quiz-attempt-score">
        <p className="quiz-attempt-result" data-tone={getTone(attempt.pct)}>{result}</p>
        <p className="quiz-attempt-percent">{attempt.pct}%</p>
      </div>
    </div>
  )
}

// attempts are the saved games, newest first
export default function QuizStats({ attempts, onClear, onBack }) {
  const totals = getAttemptTotals(attempts)
  const topicStats = getTopicStats(attempts)

  function clear() {
    if (window.confirm('Clear all quiz stats?')) onClear()
  }

  return (
    <div>
      <PageHeader
        title="📊 Quiz Stats" subtitle={`${attempts.length} attempts tracked`} action={<CloseButton onClick={onBack} />}
      />
      <div className="total-cards">
        <TotalCard emoji="🎯" label="Attempts" value={totals.attempts} tone="accent" />
        <TotalCard emoji="✅" label="Avg score" value={`${totals.averagePercent}%`} tone="success" />
        <TotalCard emoji="🔥" label="Best streak" value={totals.bestStreak} tone="gold" />
        <TotalCard emoji="🏆" label="Perfect scores" value={totals.perfectScores} tone="warning" />
      </div>
      <div className="quiz-stats-columns">
        <Card>
          <h3 className="quiz-stats-heading">By topic</h3>
          {topicStats.map(t => <TopicStats key={t.id} topic={t} />)}
          {topicStats.length === 0 && <p className="quiz-stats-empty">No attempts yet.</p>}
        </Card>
        <Card>
          <h3 className="quiz-stats-heading">Recent attempts</h3>
          <div className="quiz-attempts">
            {attempts.slice(0, MAX_RECENT).map(a => <RecentAttempt key={a.date} attempt={a} />)}
          </div>
        </Card>
      </div>
      <div className="quiz-stats-clear"><Btn variant="ghost" size="sm" onClick={clear}>Clear stats</Btn></div>
    </div>
  )
}
