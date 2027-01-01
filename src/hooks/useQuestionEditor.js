// External Components
import { useMemo, useState } from 'react'

// Internal Components
import {
  editCustomQuestion, EMPTY_QUESTION, getEditsKey, getFormKind, isQuestionValid, listQuestions, QUESTION_FILTERS,
  toCustomQuestion, toEdit, toQuestionForm,
} from '../utils/quizQuestions'
import { QUESTION_TOPICS } from '../utils/quiz'

// The Manage page: which topic is showing, its questions, and the form for adding and editing them.
export function useQuestionEditor(customQuestions, setCustomQuestions) {
  const [topic, setTopic] = useState(QUESTION_TOPICS[0])
  const [filter, setFilter] = useState(QUESTION_FILTERS[0].value)
  const [form, setForm] = useState(null)
  const [editing, setEditing] = useState(null)
  const questions = useMemo(() => listQuestions(topic.id, customQuestions, filter), [topic, customQuestions, filter])
  const editsKey = getEditsKey(topic.id)
  const edits = customQuestions[editsKey] || {}
  const kind = getFormKind(topic.id, editing?.type)
  const isValid = form !== null && isQuestionValid(form, kind)

  const setEdits = change => setCustomQuestions(prev => ({ ...prev, [editsKey]: change(prev[editsKey] || {}) }))
  const setCustom = change => setCustomQuestions(prev => ({ ...prev, [topic.id]: change(prev[topic.id] || []) }))

  function openForm(question) {
    setEditing(question)
    setForm(question ? toQuestionForm(question) : EMPTY_QUESTION)
  }

  function closeForm() {
    setEditing(null)
    setForm(null)
  }

  function changeTopic(newTopic) {
    setTopic(newTopic)
    closeForm()
  }

  function save() {
    if (!isValid) return

    const edit = question => editCustomQuestion(question, form, kind)

    if (!editing) setCustom(prev => [...prev, toCustomQuestion(form, kind)])
    else if (editing.isCustom) setCustom(prev => prev.map((q, i) => i === editing.index ? edit(q) : q))
    else setEdits(prev => ({ ...prev, [editing.index]: toEdit(form, kind) }))

    closeForm()
  }

  function resetEdit(index) {
    setEdits(prev => Object.fromEntries(Object.entries(prev).filter(([key]) => key !== String(index))))
  }

  // Whether a challenge can also come up in Quick Fire and Endless
  function toggleDual({ index, dual }) {
    setEdits(prev => ({ ...prev, [index]: { ...prev[index], dual: !dual } }))
  }

  return {
    topic, changeTopic, filter, setFilter, questions, customQuestions, editCount: Object.keys(edits).length,
    form, kind, isValid, isEditing: editing !== null, isEditingBuiltIn: editing?.isCustom === false, closeForm, save,
    openNew: () => openForm(null), openEdit: openForm, resetEdit, toggleDual,
    update: changes => setForm(prev => ({ ...prev, ...changes })),
    addQuestions: added => setCustom(prev => [...prev, ...added]),
    deleteQuestion: index => setCustom(prev => prev.filter((_, i) => i !== index)),
  }
}
