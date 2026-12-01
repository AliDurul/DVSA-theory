import { topics } from '../topics.js'
import { signs } from '../signs.js'
import alertness from './alertness.js'
import attitude from './attitude.js'
import safetyVehicle from './safety-vehicle.js'
import safetyMargins from './safety-margins.js'
import hazardAwareness from './hazard-awareness.js'
import vulnerable from './vulnerable.js'
import otherVehicles from './other-vehicles.js'
import vehicleHandling from './vehicle-handling.js'
import motorway from './motorway.js'
import rulesRoad from './rules-road.js'
import signsQ from './signs.js'
import documents from './documents.js'
import incidents from './incidents.js'
import loading from './loading.js'

const byFile = {
  alertness,
  attitude,
  'safety-vehicle': safetyVehicle,
  'safety-margins': safetyMargins,
  'hazard-awareness': hazardAwareness,
  vulnerable,
  'other-vehicles': otherVehicles,
  'vehicle-handling': vehicleHandling,
  motorway,
  'rules-road': rulesRoad,
  signs: signsQ,
  documents,
  incidents,
  loading
}

// Deterministic pseudo-random pick so generated sign questions are stable between visits.
function seeded(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

// "What does this sign mean?" questions generated from the sign list.
// Wrong options come from signs in the same group, so they look plausible.
function signQuestions() {
  return signs.map((s, i) => {
    const rnd = seeded(i * 7919 + 13)
    const pool = signs.filter((x) => x.id !== s.id && x.group === s.group)
    const others = [...pool].sort(() => rnd() - 0.5).slice(0, 3)
    while (others.length < 3) {
      const extra = signs[Math.floor(rnd() * signs.length)]
      if (extra.id !== s.id && !others.includes(extra)) others.push(extra)
    }
    return {
      id: 'sgx-' + s.id,
      q: 'What does this sign mean?',
      o: [s.en, ...others.map((x) => x.en)],
      a: 0,
      img: s.id,
      en: s.en + '.',
      tr: s.tr + '.',
      generated: true
    }
  })
}

const generated = signQuestions()

export const questions = topics.flatMap((t) => {
  const list = byFile[t.id].map((q) => ({ ...q, topic: t.id }))
  return t.id === 'signs' ? [...list, ...generated.map((q) => ({ ...q, topic: 'signs' }))] : list
})

export const questionById = Object.fromEntries(questions.map((q) => [q.id, q]))

export const questionsByTopic = Object.fromEntries(topics.map((t) => [t.id, questions.filter((q) => q.topic === t.id)]))

// Works on a presented question (uses .correct positions) or a raw one (uses .a).
export function isCorrect(q, picked) {
  const want = q.correct ? [...q.correct].sort() : Array.isArray(q.a) ? [...q.a].sort() : [q.a]
  const got = [...picked].sort()
  return want.length === got.length && want.every((v, i) => v === got[i])
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Prepare a question for display: shuffle its options and remap the answer.
export function present(q) {
  const order = shuffle(q.o.map((_, i) => i))
  const correct = Array.isArray(q.a) ? q.a : [q.a]
  return {
    ...q,
    options: order.map((i) => q.o[i]),
    correct: order.map((i, pos) => (correct.includes(i) ? pos : -1)).filter((p) => p >= 0),
    multi: Array.isArray(q.a)
  }
}

// Build a mock test spread across all 14 topics, like the real test.
export function buildMock(size = 50) {
  const perTopic = topics.map((t) => shuffle(questionsByTopic[t.id]))
  const picked = []
  let round = 0
  while (picked.length < size) {
    let added = false
    for (const list of perTopic) {
      if (picked.length >= size) break
      if (list[round]) {
        picked.push(list[round])
        added = true
      }
    }
    if (!added) break
    round++
  }
  return shuffle(picked).map(present)
}
