<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { topics, topicById } from '../data/topics.js'
import { questions, questionsByTopic, shuffle } from '../data/questions/index.js'
import { progress, topicStats } from '../composables/useProgress.js'
import QuizRunner from '../components/QuizRunner.vue'

const props = defineProps({ topic: { type: String, default: '' } })
const route = useRoute()

const topicQs = computed(() => (props.topic ? questionsByTopic[props.topic] || [] : []))
const stats = computed(() => topicStats(topicQs.value))
const unseen = computed(() => topicQs.value.filter((q) => !progress.answers[q.id]).length)

// Size: a number, or 'all' for the whole pool. ?n=15 or ?n=all starts straight away.
const fromUrl = route.query.n === 'all' ? 'all' : Number(route.query.n) || null
const defaultSize = props.topic && topicQs.value.length <= 15 ? 'all' : 15
const size = ref(fromUrl ?? defaultSize)
const onlyNew = ref(false)
const run = ref(0)
const started = ref(!!fromUrl)

// Chips for a topic: 10/15/25 when smaller than the topic, plus "All".
const topicSizes = computed(() => [10, 15, 25].filter((n) => n < topicQs.value.length))

const pool = computed(() => {
  let list = props.topic ? topicQs.value : questions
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
  const n = size.value === 'all' ? mixed.length : Math.min(size.value, mixed.length)
  return mixed.slice(0, n)
})

const title = computed(() => (props.topic ? topicById[props.topic]?.en : 'All topics'))
function restart() {
  run.value++
  started.value = true
}
</script>

<template>
  <!-- Topic start screen -->
  <div v-if="!started && topic && topicById[topic]">
    <p class="row small muted" style="gap: 8px">
      <router-link to="/topics">Topics</router-link> ›
      <span class="route-no num">J{{ topicById[topic].n }}</span>
    </p>
    <h1>{{ topicById[topic].en }}</h1>
    <p class="num" style="font-size: 18px">
      <b>{{ stats.answered }} of {{ stats.total }}</b> questions seen<template v-if="stats.answered"> · {{ stats.pct }}% right</template>
    </p>
    <div class="bar" style="max-width: 640px; margin-bottom: 18px"><span :style="{ width: stats.coverage * 100 + '%' }"></span></div>
    <div class="panel" style="max-width: 640px">
      <b>Number of questions</b>
      <div class="chips" style="margin: 8px 0 14px; flex-wrap: wrap">
        <button v-for="n in topicSizes" :key="n" class="chip num" :class="{ on: size === n }" @click="size = n">{{ n }}</button>
        <button class="chip num" :class="{ on: size === 'all' }" @click="size = 'all'">All {{ stats.total }}</button>
      </div>
      <label class="row" style="gap: 8px; margin-bottom: 14px" :class="{ muted: !unseen }">
        <input v-model="onlyNew" type="checkbox" :disabled="!unseen" />
        <span v-if="unseen">Only questions I haven't seen ({{ unseen }} left)</span>
        <span v-else>You've seen every question in this topic ✓</span>
      </label>
      <p class="small muted">Questions you haven't seen come first, then the ones you got wrong last time.</p>
      <button class="btn" @click="restart">Start</button>
    </div>
  </div>

  <!-- Mixed practice chooser -->
  <div v-else-if="!started">
    <h1>Practice</h1>
    <p class="muted">Instant feedback with an explanation after every question.</p>
    <div class="panel" style="max-width: 640px">
      <b>Number of questions</b>
      <div class="chips" style="margin: 8px 0 14px">
        <button v-for="n in [10, 15, 25, 50]" :key="n" class="chip" :class="{ on: size === n }" @click="size = n">{{ n }}</button>
      </div>
      <label class="row" style="gap: 8px; margin-bottom: 14px"><input v-model="onlyNew" type="checkbox" /> Only questions I haven't seen</label>
      <button class="btn" @click="restart">Start mixed practice</button>
    </div>
    <h2 class="section">Or pick a topic</h2>
    <div class="chips" style="flex-wrap: wrap">
      <router-link v-for="t in topics" :key="t.id" :to="'/practice/' + t.id" class="chip" style="text-decoration: none; color: inherit">J{{ t.n }} {{ t.en }}</router-link>
    </div>
  </div>
  <QuizRunner v-else :key="run + (topic || 'all')" :questions="chosen" :title="title" @restart="restart" />
</template>
