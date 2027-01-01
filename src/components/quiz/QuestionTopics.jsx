// Internal Components
import { CHALLENGE_TOPICS, QUESTION_TOPICS } from '../../utils/quiz'
import { getQuestionBank } from '../../utils/quizQuestions'

function TopicButtons({ heading, topics, selected, onSelect, getCount }) {
  return (
    <div className="question-topics">
      <span className="question-topics-heading">{heading}</span>
      {topics.map(t => (
        <button
          key={t.id} className="question-topic" data-topic={t.id} aria-pressed={t.id === selected.id} onClick={() => onSelect(t)}
        >
          {t.emoji} {t.label} <span className="question-topic-count">({getCount(t.id)})</span>
        </button>
      ))}
    </div>
  )
}

// Chooses whose questions to show. editor comes from useQuestionEditor.
export default function QuestionTopics({ editor: { topic, changeTopic, customQuestions } }) {
  const getBankCount = id => getQuestionBank(id).length

  return (
    <>
      <TopicButtons
        heading="Standard:" topics={QUESTION_TOPICS} selected={topic} onSelect={changeTopic}
        getCount={id => `${getBankCount(id)}+${(customQuestions[id] || []).length}`}
      />
      <TopicButtons
        heading="Challenge:" topics={CHALLENGE_TOPICS} selected={topic} onSelect={changeTopic} getCount={getBankCount}
      />
    </>
  )
}
