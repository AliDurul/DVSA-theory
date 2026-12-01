<script setup>
import { computed, ref } from 'vue'
import { questionById, shuffle } from '../data/questions/index.js'
import { topicById } from '../data/topics.js'
import { progress, resetProgress } from '../composables/useProgress.js'
import QuizRunner from '../components/QuizRunner.vue'

const which = ref('') // '' | 'mistakes' | 'flagged'
const run = ref(0)
const askReset = ref(false)

const mistakes = computed(() => progress.mistakes.map((id) => questionById[id]).filter(Boolean))
const flagged = computed(() => progress.flagged.map((id) => questionById[id]).filter(Boolean))
const list = computed(() => {
  run.value
  return shuffle(which.value === 'flagged' ? flagged.value : mistakes.value).slice(0, 25)
})
function start(w) {
  which.value = w
  run.value++
}
const byTopic = computed(() => {
  const m = {}
  for (const q of mistakes.value) m[q.topic] = (m[q.topic] || 0) + 1
  return Object.entries(m).sort((a, b) => b[1] - a[1])
})
</script>

<template>
  <div v-if="!which">
    <h1>Mistakes &amp; flagged · Hatalarım</h1>
    <p class="muted" style="max-width: 62ch">
      Every question you get wrong is saved here. Answer it correctly and it leaves the list. ·
      Yanlış yaptığınız her soru burada saklanır. Doğru cevaplayınca listeden çıkar.
    </p>
    <div class="grid cols-2" style="margin-top: 16px">
      <div class="panel">
        <h2 class="num">{{ mistakes.length }} to fix</h2>
        <p class="small muted">Questions answered wrong · Yanlış cevaplananlar</p>
        <button class="btn" :disabled="!mistakes.length" @click="start('mistakes')">Practise mistakes · Çöz</button>
      </div>
      <div class="panel">
        <h2 class="num">{{ flagged.length }} flagged</h2>
        <p class="small muted">Questions you marked with ⚐ · İşaretledikleriniz</p>
        <button class="btn" :disabled="!flagged.length" @click="start('flagged')">Practise flagged · Çöz</button>
      </div>
    </div>
    <section v-if="byTopic.length" class="section">
      <h2>Where the mistakes are · Hatalar nerede</h2>
      <div class="stack-sm">
        <div v-for="[t, n] in byTopic" :key="t" class="row between card" style="padding: 10px 14px">
          <router-link :to="'/topics/' + t">J{{ topicById[t].n }} {{ topicById[t].en }}</router-link>
          <span class="tag red num">{{ n }}</span>
        </div>
      </div>
    </section>
    <p v-if="!mistakes.length && !flagged.length" class="section muted">Nothing here yet — start with a topic or a mock test. · Henüz bir şey yok.</p>

    <section class="section">
      <h2>Reset · Sıfırla</h2>
      <p class="small muted">Progress is saved only in this browser on this device. · İlerleme sadece bu cihazdaki tarayıcıda saklanır.</p>
      <button v-if="!askReset" class="btn ghost small" @click="askReset = true">Reset all progress</button>
      <div v-else class="row">
        <span class="small">Delete all answers, mistakes and mock results?</span>
        <button class="btn small" style="background: var(--red); border-color: var(--red)" @click="resetProgress(); askReset = false">Yes, reset</button>
        <button class="btn small ghost" @click="askReset = false">Cancel</button>
      </div>
    </section>
  </div>
  <QuizRunner v-else :key="run" :questions="list" :title="which === 'flagged' ? 'Flagged questions' : 'Mistakes'" @restart="which = ''" />
</template>
