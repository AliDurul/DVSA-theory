<script setup>
import { computed, ref } from 'vue'
import { signs, signGroups } from '../data/signs.js'
import { signImage } from '../data/signImages.js'
import { questionById, shuffle } from '../data/questions/index.js'
import { progress, recordSign } from '../composables/useProgress.js'
import SignTile from '../components/SignTile.vue'
import QuizRunner from '../components/QuizRunner.vue'

const tab = ref('gallery')
const group = ref('all')
const search = ref('')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return signs.filter(
    (s) => (group.value === 'all' || s.group === group.value) && (!q || s.en.toLowerCase().includes(q) || s.tr.toLowerCase().includes(q))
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
</script>

<template>
  <h1>Road signs · Trafik işaretleri</h1>
  <p class="muted" style="max-width: 64ch">
    {{ signs.length }} official signs from the Department for Transport, grouped the way The Highway Code teaches them. ·
    Ulaştırma Bakanlığı'nın resmi işaretleri, Highway Code'daki gruplarla.
  </p>

  <div class="chips" style="margin: 14px 0">
    <button class="chip" :class="{ on: tab === 'gallery' }" @click="tab = 'gallery'">Gallery · Galeri</button>
    <button class="chip" :class="{ on: tab === 'cards' }" @click="startCards">Flashcards · Kartlar</button>
    <button class="chip" :class="{ on: tab === 'quiz' }" @click="startQuiz">Quiz · Test (20)</button>
  </div>

  <div v-if="tab !== 'quiz'" class="row" style="margin-bottom: 14px">
    <label for="sgroup" class="small"><b>Group</b></label>
    <select id="sgroup" v-model="group" class="input" style="width: auto; flex: 1; max-width: 360px">
      <option value="all">All groups · Tümü</option>
      <option v-for="g in signGroups" :key="g.id" :value="g.id">{{ g.en }} · {{ g.tr }}</option>
    </select>
    <input v-if="tab === 'gallery'" v-model="search" class="input" style="flex: 1; max-width: 320px" type="search" placeholder="Search · Ara" aria-label="Search signs" />
  </div>

  <!-- Gallery -->
  <div v-if="tab === 'gallery'">
    <section v-for="g in groupsShown" :key="g.id" style="margin-bottom: 28px">
      <h2>{{ g.en }} <span class="muted" style="font-weight: 600; font-size: 0.7em">· {{ g.tr }}</span></h2>
      <p class="small" style="max-width: 70ch">
        <span v-if="progress.lang !== 'tr'" style="display: block">{{ g.ruleEn }}</span>
        <span v-if="progress.lang !== 'en'" class="muted" style="display: block">{{ g.ruleTr }}</span>
      </p>
      <div class="signgrid">
        <SignTile v-for="s in filtered.filter((x) => x.group === g.id)" :key="s.id" :sign="s" />
      </div>
    </section>
    <p v-if="!filtered.length" class="muted">No signs match. · Eşleşen işaret yok.</p>
  </div>

  <!-- Flashcards -->
  <div v-else-if="tab === 'cards' && deck.length">
    <p class="small muted num" style="text-align: center">Card {{ card + 1 }} of {{ deck.length }} · tap the card to reveal · karta dokunun</p>
    <button class="flashcard" style="width: 100%" :aria-label="flipped ? deck[card].en : 'Show meaning'" @click="flipped = !flipped">
      <img :src="signImage[deck[card].id]" alt="" />
      <template v-if="flipped">
        <b style="font-size: 20px">{{ deck[card].en }}</b>
        <span class="muted">{{ deck[card].tr }}</span>
        <span class="tag">{{ groupName(deck[card].group)?.en }}</span>
      </template>
      <span v-else class="muted">What does it mean? · Anlamı ne?</span>
    </button>
    <div class="row" style="justify-content: center; margin-top: 16px">
      <button class="btn ghost" @click="mark(false)">✕ Didn't know · Bilmedim</button>
      <button class="btn green" @click="mark(true)">✓ Knew it · Bildim</button>
    </div>
  </div>

  <!-- Quiz -->
  <QuizRunner v-else-if="tab === 'quiz'" :key="quizRun" :questions="quizQs" title="Sign quiz · İşaret testi" @restart="startQuiz" />
</template>
