<script setup>
// Practice session: one question at a time, instant feedback, summary at the end.
import { computed, ref } from 'vue'
import QuestionCard from './QuestionCard.vue'
import { present, isCorrect } from '../data/questions/index.js'
import { recordAnswer } from '../composables/useProgress.js'

const props = defineProps({
  questions: { type: Array, required: true }, // raw questions, already chosen/ordered
  title: { type: String, default: 'Practice' }
})
const emit = defineEmits(['done', 'restart'])

const items = ref(props.questions.map(present))
const i = ref(0)
const picked = ref([])
const revealed = ref(false)
const results = ref([]) // { q, picked, ok }
const finished = ref(false)

const current = computed(() => items.value[i.value])
const score = computed(() => results.value.filter((r) => r.ok).length)

function submit(p) {
  if (revealed.value) return
  const ok = isCorrect(current.value, p)
  recordAnswer(current.value.id, ok)
  results.value.push({ q: current.value, picked: p, ok })
  revealed.value = true
}

function next() {
  if (i.value + 1 >= items.value.length) {
    finished.value = true
    emit('done', { score: score.value, total: items.value.length })
    return
  }
  i.value++
  picked.value = []
  revealed.value = false
  window.scrollTo({ top: 0 })
}

function retryWrong() {
  const wrong = results.value.filter((r) => !r.ok).map((r) => r.q)
  items.value = wrong.map((q) => present({ ...q }))
  results.value = []
  i.value = 0
  picked.value = []
  revealed.value = false
  finished.value = false
}
</script>

<template>
  <section v-if="!finished && current">
    <div class="sticky-head row between">
      <b>{{ title }}</b>
      <span class="num muted">{{ i + 1 }} / {{ items.length }} · <span class="pass">{{ score }} ✓</span></span>
    </div>
    <div class="bar" style="margin-bottom: 18px"><span :style="{ width: ((i + (revealed ? 1 : 0)) / items.length) * 100 + '%' }"></span></div>

    <QuestionCard :key="current.id + i" v-model:picked="picked" :q="current" mode="practice" :revealed="revealed" @submit="submit" />

    <div class="row" style="margin-top: 16px">
      <button v-if="!revealed && current.multi" class="btn" :disabled="picked.length !== current.correct.length" @click="submit(picked)">Check · Kontrol et</button>
      <button v-if="revealed" class="btn" @click="next">{{ i + 1 >= items.length ? 'See results · Sonuç' : 'Next · Sonraki' }} →</button>
    </div>
  </section>

  <section v-else-if="finished" class="qcard">
    <p class="muted">{{ title }}</p>
    <div class="result-big num" :class="score / items.length >= 0.86 ? 'pass' : 'fail'">{{ score }}/{{ items.length }}</div>
    <p style="margin-top: 8px">
      {{ Math.round((score / items.length) * 100) }}% ·
      <span v-if="score / items.length >= 0.86">Test standard reached (86% = 43/50). Sınav seviyesindesiniz.</span>
      <span v-else>The real test needs 86% (43/50). Gerçek sınav için %86 gerekir — yanlışları tekrar edin.</span>
    </p>
    <div class="row" style="margin: 16px 0 24px">
      <button v-if="score < items.length" class="btn" @click="retryWrong">Retry wrong ones · Yanlışları tekrar çöz</button>
      <button class="btn ghost" @click="emit('restart')">New set · Yeni set</button>
      <router-link class="btn ghost" to="/topics">All topics · Konular</router-link>
    </div>
    <details>
      <summary><b>Review answers · Cevapları incele</b></summary>
      <div class="stack-sm" style="margin-top: 14px">
        <div v-for="(r, n) in results" :key="n" class="card">
          <QuestionCard :q="r.q" :picked="r.picked" mode="review" :number="String(n + 1)" />
        </div>
      </div>
    </details>
  </section>
</template>
