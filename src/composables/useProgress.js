// Study progress kept in this browser (localStorage). Every access is guarded:
// storage can be blocked (private mode, previews), and the app must still work.
import { reactive, watch } from 'vue'

const KEY = 'theory-route-v1'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    /* storage unavailable */
  }
  return null
}

const saved = load() || {}

export const progress = reactive({
  // questionId -> { seen, correct, last: true|false }
  answers: saved.answers || {},
  // question ids answered wrong and not yet fixed
  mistakes: saved.mistakes || [],
  // question ids the learner flagged
  flagged: saved.flagged || [],
  // { date, size, score, pass, seconds }
  exams: saved.exams || [],
  // lesson ids read
  lessonsRead: saved.lessonsRead || [],
  // sign id -> { seen, correct }
  signs: saved.signs || {},
  // clip id -> { best, max, attempts, last }
  hazard: saved.hazard || {}
})

watch(
  progress,
  (v) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(v))
    } catch (e) {
      /* ignore */
    }
  },
  { deep: true }
)

export function recordAnswer(id, isCorrect) {
  const a = progress.answers[id] || { seen: 0, correct: 0, last: null }
  a.seen++
  if (isCorrect) a.correct++
  a.last = isCorrect
  progress.answers[id] = a
  const i = progress.mistakes.indexOf(id)
  if (!isCorrect && i === -1) progress.mistakes.push(id)
  if (isCorrect && i !== -1) progress.mistakes.splice(i, 1)
}

export function toggleFlag(id) {
  const i = progress.flagged.indexOf(id)
  if (i === -1) progress.flagged.push(id)
  else progress.flagged.splice(i, 1)
}

export function recordSign(id, isCorrect) {
  const s = progress.signs[id] || { seen: 0, correct: 0 }
  s.seen++
  if (isCorrect) s.correct++
  progress.signs[id] = s
}

export function recordHazard(id, score, max) {
  const h = progress.hazard[id] || { best: 0, max, attempts: 0, last: 0 }
  h.attempts++
  h.last = score
  h.max = max
  h.best = Math.max(h.best, score)
  progress.hazard[id] = h
}

export function markLessonRead(id) {
  if (!progress.lessonsRead.includes(id)) progress.lessonsRead.push(id)
}

export function resetProgress() {
  progress.answers = {}
  progress.mistakes = []
  progress.flagged = []
  progress.exams = []
  progress.lessonsRead = []
  progress.signs = {}
  progress.hazard = {}
}

// Per-topic stats from the latest answer to each question.
export function topicStats(questions) {
  let answered = 0
  let right = 0
  for (const q of questions) {
    const a = progress.answers[q.id]
    if (a) {
      answered++
      if (a.last) right++
    }
  }
  return {
    total: questions.length,
    answered,
    right,
    pct: answered ? Math.round((right / answered) * 100) : 0,
    coverage: questions.length ? answered / questions.length : 0
  }
}
