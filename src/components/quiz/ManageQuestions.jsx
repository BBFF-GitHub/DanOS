// Internal Components
import CloseButton from './CloseButton'
import PageHeader from '../PageHeader'
import QuestionForm from './QuestionForm'
import QuestionList from './QuestionList'
import QuestionToolbar from './QuestionToolbar'
import QuestionTopics from './QuestionTopics'

// editor comes from useQuestionEditor
export default function ManageQuestions({ editor, onBack }) {
  function goBack() {
    editor.closeForm()
    onBack()
  }

  return (
    <div>
      <PageHeader
        title="🧠 Manage Questions" subtitle="Add, edit or remove quiz questions" action={<CloseButton onClick={goBack} />}
      />
      <QuestionTopics editor={editor} />
      {editor.form ? <QuestionForm editor={editor} /> : <QuestionToolbar editor={editor} />}
      <QuestionList editor={editor} />
    </div>
  )
}
