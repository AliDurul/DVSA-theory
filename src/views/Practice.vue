<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { topics, topicById } from '../data/topics.js'
import { questions, questionsByTopic, shuffle } from '../data/questions/index.js'
import { progress } from '../composables/useProgress.js'
import QuizRunner from '../components/QuizRunner.vue'

const props = defineProps({ topic: { type: String, default: '' } })
const route = useRoute()

const size = ref(Number(route.query.n) || 15)
const onlyNew = ref(false)
const run = ref(0)
const started = ref(!!props.topic)

const pool = computed(() => {
  let list = props.topic ? questionsByTopic[props.topic] || [] : questions
  if (onlyNew.value) {
    const fresh = list.filter((q) => !progress.answers[q.id])
    if (fresh.length) list = fresh
  }
  return list
})

// Unseen and previously-wrong questions first, then the rest.
const chosen = computed(() => {
  run.value // re-pick on restart
  const weight = (q) => {
    const a = progress.answers[q.id]
    if (!a) return 0
    return a.last ? 2 : 1
  }
  const mixed = shuffle(pool.value).sort((a, b) => weight(a) - weight(b))
  return mixed.slice(0, Math.min(size.value, mixed.length))
})

const title = computed(() => (props.topic ? topicById[props.topic]?.en : 'All topics'))
function restart() {
  run.value++
  started.value = true
}
</script>

<template>
  <div v-if="!started">
    <h1>Practice · Alıştırma</h1>
    <p class="muted">Instant feedback with an explanation after every question. · Her sorudan sonra anında açıklama.</p>
    <div class="panel" style="max-width: 640px">
      <label for="psize"><b>Number of questions · Soru sayısı</b></label>
      <div class="chips" style="margin: 8px 0 14px">
        <button v-for="n in [10, 15, 25, 50]" :key="n" class="chip" :class="{ on: size === n }" @click="size = n">{{ n }}</button>
      </div>
      <label class="row" style="gap: 8px; margin-bottom: 14px"><input id="psize" v-model="onlyNew" type="checkbox" /> Only questions I haven't seen · Sadece görmediklerim</label>
      <button class="btn" @click="restart">Start mixed practice · Karışık başla</button>
    </div>
    <h2 class="section">Or pick a topic · Ya da konu seçin</h2>
    <div class="chips" style="flex-wrap: wrap">
      <router-link v-for="t in topics" :key="t.id" :to="'/practice/' + t.id" class="chip" style="text-decoration: none; color: inherit">J{{ t.n }} {{ t.en }}</router-link>
    </div>
  </div>
  <QuizRunner v-else :key="run + (topic || 'all')" :questions="chosen" :title="title" @restart="restart" />
</template>
