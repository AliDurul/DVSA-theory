<script setup>
import { computed, ref } from 'vue'
import { signs, signGroups } from '../data/signs.js'
import { signImage } from '../data/signImages.js'
import { questionById, shuffle } from '../data/questions/index.js'
import { recordSign } from '../composables/useProgress.js'
import SignTile from '../components/SignTile.vue'
import SignDetail from '../components/SignDetail.vue'
import { signInfo } from '../data/signInfo.js'
import QuizRunner from '../components/QuizRunner.vue'

const tab = ref('gallery')
const group = ref('all')
const search = ref('')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return signs.filter(
    (s) => (group.value === 'all' || s.group === group.value) && (!q || s.en.toLowerCase().includes(q))
  )
})
const groupsShown = computed(() => signGroups.filter((g) => (group.value === 'all' || g.id === group.value) && filtered.value.some((s) => s.group === g.id)))

// Flashcards
const deck = ref([])
const card = ref(0)
const flipped = ref(false)
function startCards() {
  const pool = group.value === 'all' ? signs : signs.filter((s) => s.group === group.value)
  deck.value = shuffle(pool)
  card.value = 0
  flipped.value = false
  tab.value = 'cards'
}
function mark(knew) {
  recordSign(deck.value[card.value].id, knew)
  flipped.value = false
  card.value = (card.value + 1) % deck.value.length
}

// Quiz
const quizRun = ref(0)
const quizQs = computed(() => {
  quizRun.value
  const pool = group.value === 'all' ? signs : signs.filter((s) => s.group === group.value)
  return shuffle(pool)
    .slice(0, 20)
    .map((s) => questionById['sgx-' + s.id])
})
function startQuiz() {
  quizRun.value++
  tab.value = 'quiz'
}
const groupName = (id) => signGroups.find((g) => g.id === id)

// Detail sheet: Previous/Next follow the order the gallery shows the signs in.
const shownOrder = computed(() => groupsShown.value.flatMap((g) => filtered.value.filter((s) => s.group === g.id)))
const detailIndex = ref(-1)
const openDetail = (s) => (detailIndex.value = shownOrder.value.indexOf(s))
</script>

<template>
  <h1>Road signs</h1>
  <p class="muted" style="max-width: 64ch">
    {{ signs.length }} official signs from the Department for Transport, grouped the way The Highway Code teaches them.
  </p>

  <div class="chips" style="margin: 14px 0">
    <button class="chip" :class="{ on: tab === 'gallery' }" @click="tab = 'gallery'">Gallery</button>
    <button class="chip" :class="{ on: tab === 'cards' }" @click="startCards">Flashcards</button>
    <button class="chip" :class="{ on: tab === 'quiz' }" @click="startQuiz">Quiz (20)</button>
  </div>

  <div v-if="tab !== 'quiz'" class="row" style="margin-bottom: 14px">
    <label for="sgroup" class="small"><b>Group</b></label>
    <select id="sgroup" v-model="group" class="input" style="width: auto; flex: 1; max-width: 360px">
      <option value="all">All groups</option>
      <option v-for="g in signGroups" :key="g.id" :value="g.id">{{ g.en }}</option>
    </select>
    <input v-if="tab === 'gallery'" v-model="search" class="input" style="flex: 1; max-width: 320px" type="search" placeholder="Search signs" aria-label="Search signs" />
  </div>

  <!-- Gallery -->
  <div v-if="tab === 'gallery'">
    <section v-for="g in groupsShown" :key="g.id" style="margin-bottom: 28px">
      <h2>{{ g.en }}</h2>
      <p class="small" style="max-width: 70ch">
        {{ g.ruleEn }}
      </p>
      <div class="signgrid">
        <SignTile v-for="s in filtered.filter((x) => x.group === g.id)" :key="s.id" :sign="s" @open="openDetail(s)" />
      </div>
    </section>
    <p v-if="!filtered.length" class="muted">No signs match.</p>
    <SignDetail v-model:index="detailIndex" :list="shownOrder" />
  </div>

  <!-- Flashcards -->
  <div v-else-if="tab === 'cards' && deck.length">
    <p class="small muted num" style="text-align: center">Card {{ card + 1 }} of {{ deck.length }} · tap the card to reveal</p>
    <button class="flashcard" style="width: 100%" :aria-label="flipped ? deck[card].en : 'Show meaning'" @click="flipped = !flipped">
      <img :src="signImage[deck[card].id]" alt="" />
      <template v-if="flipped">
        <b style="font-size: 20px">{{ deck[card].en }}</b>
        <span class="tag">{{ groupName(deck[card].group)?.en }}</span>
        <span style="font-size: 16px; line-height: 1.5; text-align: left">{{ signInfo[deck[card].id] }}</span>
      </template>
      <span v-else class="muted">What does it mean?</span>
    </button>
    <div class="row" style="justify-content: center; margin-top: 16px">
      <button class="btn ghost" @click="mark(false)">✕ Didn't know</button>
      <button class="btn green" @click="mark(true)">✓ Knew it</button>
    </div>
  </div>

  <!-- Quiz -->
  <QuizRunner v-else-if="tab === 'quiz'" :key="quizRun" :questions="quizQs" title="Sign quiz" @restart="startQuiz" />
</template>
