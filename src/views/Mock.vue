<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { buildMock, isCorrect } from '../data/questions/index.js'
import { topics } from '../data/topics.js'
import { progress, recordAnswer } from '../composables/useProgress.js'
import QuestionCard from '../components/QuestionCard.vue'

const presets = [
  { size: 50, minutes: 57, pass: 43, en: 'Full test', tr: 'Tam sınav' },
  { size: 30, minutes: 34, pass: 26, en: 'Short test (like the playlist videos)', tr: 'Kısa test (videolardaki gibi)' }
]

const stage = ref('setup') // setup | exam | result
const preset = ref(presets[0])
const items = ref([])
const answers = ref([])
const cur = ref(0)
const left = ref(0)
const showNav = ref(false)
const elapsed = ref(0)
let timer = null

function start(p) {
  preset.value = p
  items.value = buildMock(p.size)
  answers.value = items.value.map(() => [])
  cur.value = 0
  left.value = p.minutes * 60
  elapsed.value = 0
  stage.value = 'exam'
  clearInterval(timer)
  timer = setInterval(() => {
    left.value--
    elapsed.value++
    if (left.value <= 0) finish()
  }, 1000)
  window.scrollTo({ top: 0 })
}

const mmss = computed(() => {
  const s = Math.max(0, left.value)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
})
const answeredCount = computed(() => answers.value.filter((a, i) => a.length === items.value[i].correct.length).length)
const flaggedIn = computed(() => items.value.map((q, i) => (progress.flagged.includes(q.id) ? i : -1)).filter((i) => i >= 0))

const results = computed(() => items.value.map((q, i) => ({ q, picked: answers.value[i], ok: isCorrect(q, answers.value[i]) })))
const score = computed(() => results.value.filter((r) => r.ok).length)
const passed = computed(() => score.value >= preset.value.pass)
const byTopic = computed(() =>
  topics
    .map((t) => {
      const rs = results.value.filter((r) => r.q.topic === t.id)
      return { ...t, total: rs.length, right: rs.filter((r) => r.ok).length }
    })
    .filter((t) => t.total)
    .sort((a, b) => a.right / a.total - b.right / b.total)
)
const reviewFilter = ref('wrong')
const reviewList = computed(() => results.value.map((r, i) => ({ ...r, n: i + 1 })).filter((r) => (reviewFilter.value === 'wrong' ? !r.ok : true)))

function go(i) {
  cur.value = i
  showNav.value = false
  window.scrollTo({ top: 0 })
}

function finish() {
  clearInterval(timer)
  if (stage.value !== 'exam') return
  results.value.forEach((r) => recordAnswer(r.q.id, r.ok))
  progress.exams.push({
    date: new Date().toISOString().slice(0, 10),
    size: preset.value.size,
    score: score.value,
    pass: passed.value,
    seconds: elapsed.value
  })
  stage.value = 'result'
  window.scrollTo({ top: 0 })
}

const confirmEnd = ref(false)
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <!-- Setup -->
  <div v-if="stage === 'setup'">
    <h1>Mock test · Deneme sınavı</h1>
    <p class="muted" style="max-width: 64ch">
      Like the real DVSA test: questions from every topic, no feedback until the end, flag questions and go back. You need 43 out of 50 to pass. ·
      Gerçek sınav gibi: tüm konulardan sorular, sonuna kadar geri bildirim yok, soruları işaretleyip geri dönebilirsiniz. Geçmek için 50'de 43 gerekir.
    </p>
    <div class="grid cols-2" style="margin-top: 18px">
      <div v-for="p in presets" :key="p.size" class="panel">
        <h2 class="num">{{ p.size }} questions</h2>
        <p class="small">{{ p.en }} · {{ p.tr }}</p>
        <p class="num"><b>{{ p.minutes }} min</b> · pass mark <b>{{ p.pass }}/{{ p.size }}</b></p>
        <button class="btn" :class="{ green: p.size === 50 }" @click="start(p)">Start · Başla</button>
      </div>
    </div>
    <section v-if="progress.exams.length" class="section">
      <h2>Your results · Sonuçlarınız</h2>
      <div class="scroll">
        <table>
          <thead><tr><th>Date</th><th>Questions</th><th>Score</th><th>Result</th><th>Time</th></tr></thead>
          <tbody>
            <tr v-for="(e, i) in [...progress.exams].reverse().slice(0, 10)" :key="i">
              <td class="nowrap">{{ e.date }}</td>
              <td class="num">{{ e.size }}</td>
              <td class="num"><b>{{ e.score }}</b></td>
              <td><span class="tag" :class="e.pass ? 'green' : 'red'">{{ e.pass ? 'Pass' : 'Fail' }}</span></td>
              <td class="num nowrap">{{ Math.round(e.seconds / 60) }} min</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>

  <!-- Exam -->
  <div v-else-if="stage === 'exam'">
    <div class="sticky-head">
      <div class="row between">
        <span class="num"><b>Question {{ cur + 1 }}</b> of {{ items.length }}</span>
        <span class="timer" :class="{ low: left < 300 }" aria-live="off">⏱ {{ mmss }}</span>
      </div>
      <div class="row between small muted" style="margin-top: 4px">
        <span class="num">{{ answeredCount }} answered · {{ flaggedIn.length }} flagged</span>
        <button class="btn small ghost" @click="showNav = !showNav">{{ showNav ? 'Hide' : 'All questions' }}</button>
      </div>
      <div v-if="showNav" class="navgrid" style="margin-top: 10px">
        <button
          v-for="(q, i) in items"
          :key="i"
          class="num"
          :class="{ done: answers[i].length === q.correct.length, cur: i === cur, flagged: progress.flagged.includes(q.id) }"
          @click="go(i)"
        >{{ i + 1 }}</button>
      </div>
    </div>

    <QuestionCard :key="cur" v-model:picked="answers[cur]" :q="items[cur]" mode="exam" />

    <div class="row between" style="margin-top: 18px; max-width: 760px">
      <button class="btn ghost" :disabled="cur === 0" @click="go(cur - 1)">← Previous</button>
      <button v-if="cur < items.length - 1" class="btn" @click="go(cur + 1)">Next →</button>
      <button v-else class="btn green" @click="confirmEnd = true">Review &amp; finish</button>
    </div>
    <p style="margin-top: 18px">
      <button class="btn small ghost" @click="confirmEnd = true">End test · Bitir</button>
    </p>
    <div v-if="confirmEnd" class="panel" style="max-width: 760px" role="alertdialog" aria-label="Finish test">
      <p>
        <b>Finish the test?</b> You have answered {{ answeredCount }} of {{ items.length }}.
        <span v-if="flaggedIn.length"> {{ flaggedIn.length }} flagged.</span>
        · Sınavı bitirmek istiyor musunuz?
      </p>
      <div class="row">
        <button class="btn green" @click="finish">Yes, finish · Bitir</button>
        <button class="btn ghost" @click="confirmEnd = false">Keep going · Devam</button>
        <button v-if="flaggedIn.length" class="btn ghost" @click="go(flaggedIn[0]); confirmEnd = false">Go to flagged</button>
      </div>
    </div>
  </div>

  <!-- Result -->
  <div v-else>
    <p class="muted">{{ preset.en }} · {{ preset.size }} questions</p>
    <div class="result-big num" :class="passed ? 'pass' : 'fail'">{{ score }}/{{ items.length }}</div>
    <h2 :class="passed ? 'pass' : 'fail'" style="margin-top: 8px">{{ passed ? 'Pass — well done! · Geçtiniz!' : 'Not a pass yet · Henüz geçmedi' }}</h2>
    <p class="muted">Pass mark {{ preset.pass }}. Time used {{ Math.round(elapsed / 60) }} of {{ preset.minutes }} minutes.</p>

    <section class="section">
      <h2>By topic · Konu bazında</h2>
      <div class="stack-sm" style="max-width: 760px">
        <div v-for="t in byTopic" :key="t.id" class="row" style="flex-wrap: nowrap">
          <router-link :to="'/topics/' + t.id" style="flex: 0 0 46%; min-width: 0">J{{ t.n }} {{ t.en }}</router-link>
          <div class="bar" style="flex: 1"><span :style="{ width: (t.right / t.total) * 100 + '%', background: t.right === t.total ? 'var(--green)' : t.right / t.total >= 0.5 ? 'var(--amber)' : 'var(--red)' }"></span></div>
          <span class="num nowrap" style="width: 3.2em; text-align: right">{{ t.right }}/{{ t.total }}</span>
        </div>
      </div>
    </section>

    <div class="row section">
      <button class="btn" @click="start(preset)">New mock test · Yeni deneme</button>
      <router-link class="btn ghost" to="/review">Practise mistakes · Hatalarım</router-link>
    </div>

    <section class="section">
      <div class="row between">
        <h2 style="margin: 0">Review · İnceleme</h2>
        <div class="chips">
          <button class="chip" :class="{ on: reviewFilter === 'wrong' }" @click="reviewFilter = 'wrong'">Wrong ({{ items.length - score }})</button>
          <button class="chip" :class="{ on: reviewFilter === 'all' }" @click="reviewFilter = 'all'">All</button>
        </div>
      </div>
      <div class="stack-sm" style="margin-top: 14px">
        <div v-for="r in reviewList" :key="r.n" class="card">
          <QuestionCard :q="r.q" :picked="r.picked" mode="review" :number="String(r.n)" />
        </div>
        <p v-if="!reviewList.length" class="pass"><b>No mistakes — perfect score!</b></p>
      </div>
    </section>
  </div>
</template>
