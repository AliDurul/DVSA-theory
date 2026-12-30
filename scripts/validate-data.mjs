// Checks the study data for mistakes. Run: npm run validate
import { existsSync } from 'node:fs'
import { topics } from '../src/data/topics.js'
import { signs, signGroups } from '../src/data/signs.js'
import { lessons } from '../src/data/lessons/index.js'
import { signInfo } from '../src/data/signInfo.js'
import { hazardClips } from '../src/data/hazardClips.js'

// questions/index.js uses only plain imports, so it can be loaded directly in Node.
const { questions, questionsByTopic } = await import('../src/data/questions/index.js')

const errors = []
const err = (m) => errors.push(m)
const signIds = new Set(signs.map((s) => s.id))
const imgPath = (id) => new URL(`../src/assets/signs/${id}.jpg`, import.meta.url)

// Signs
const seenSign = new Set()
for (const s of signs) {
  if (seenSign.has(s.id)) err(`duplicate sign id ${s.id}`)
  seenSign.add(s.id)
  if (!signGroups.some((g) => g.id === s.group)) err(`sign ${s.id}: unknown group ${s.group}`)
  if (!s.en) err(`sign ${s.id}: missing text`)
  if (!signInfo[s.id] || signInfo[s.id].length < 60) err(`sign ${s.id}: missing or too short explanation in signInfo.js`)
  if (!existsSync(imgPath(s.id))) err(`sign ${s.id}: image missing (run scripts/prepare-signs.py)`)
}

for (const id of Object.keys(signInfo)) if (!signIds.has(id)) err(`signInfo.js: unknown sign ${id}`)

// Questions
const seen = new Set()
for (const q of questions) {
  if (seen.has(q.id)) err(`duplicate question id ${q.id}`)
  seen.add(q.id)
  if (!q.q || !q.en) err(`${q.id}: missing question or explanation`)
  if (!Array.isArray(q.o) || q.o.length !== 4) err(`${q.id}: needs exactly 4 options`)
  if (new Set(q.o).size !== q.o.length) err(`${q.id}: duplicate options`)
  const answers = Array.isArray(q.a) ? q.a : [q.a]
  for (const a of answers) if (!(a >= 0 && a < q.o.length)) err(`${q.id}: answer index ${a} out of range`)
  if (Array.isArray(q.a) !== /Mark TWO/i.test(q.q)) err(`${q.id}: "Mark TWO answers" text and answer type disagree`)
  if (q.img && !signIds.has(q.img)) err(`${q.id}: unknown sign ${q.img}`)
}

// Lessons
for (const t of topics) {
  const l = lessons[t.id]
  if (!l) {
    err(`lesson missing for ${t.id}`)
    continue
  }
  if (!l.sections?.length) err(`lesson ${t.id}: no sections`)
  for (const s of l.sections || []) for (const p of s.p) if (typeof p !== 'string' || !p) err(`lesson ${t.id}: bad paragraph in "${s.h}"`)
  for (const id of l.signs || []) if (!signIds.has(id)) err(`lesson ${t.id}: unknown sign ${id}`)
  const n = questionsByTopic[t.id].length
  if (n < 15) err(`topic ${t.id}: only ${n} questions`)
}

// Hazard perception clips
const clipIds = new Set()
for (const c of hazardClips) {
  if (clipIds.has(c.id)) err(`duplicate clip id ${c.id}`)
  clipIds.add(c.id)
  if (c.source === 'youtube') {
    if (!/^[\w-]{11}$/.test(c.youtubeId || '')) err(`clip ${c.id}: bad youtubeId`)
    if ((c.ytStart == null) !== (c.ytEnd == null)) err(`clip ${c.id}: set both ytStart and ytEnd`)
    if (c.ytStart != null && !(c.ytEnd > c.ytStart)) err(`clip ${c.id}: ytEnd must be after ytStart`)
  } else if (!existsSync(new URL(`../public/${c.file}`, import.meta.url))) err(`clip ${c.id}: file public/${c.file} missing`)
  const len = c.source === 'youtube' && c.ytEnd != null ? c.ytEnd - c.ytStart : Infinity
  for (const h of c.hazards || []) {
    if (!(h.start >= 0 && h.end > h.start)) err(`clip ${c.id}: hazard window ${h.start}-${h.end} is invalid`)
    if (h.end > len) err(`clip ${c.id}: hazard window ends after the clip`)
    if (!h.label || !h.explain) err(`clip ${c.id}: hazard needs a label and an explanation`)
  }
}

const counts = topics.map((t) => `${t.id}: ${questionsByTopic[t.id].length}`).join(', ')
console.log(`${questions.length} questions (${counts})`)
console.log(`${signs.length} signs in ${signGroups.length} groups, ${Object.keys(lessons).length} lessons, ${hazardClips.length} hazard clips`)
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ` + errors.join('\n- '))
  process.exit(1)
}
console.log('All data checks passed.')
