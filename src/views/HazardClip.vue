<script setup>
// One hazard perception clip: intro → countdown → watch and click → score → review.
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { clipById, clipIsReady } from '../data/hazardClips.js'
import { useClipSource } from '../composables/useClipSource.js'
import { scoreClip, pointsAt } from '../lib/hazardScore.js'
import { progress, recordHazard } from '../composables/useProgress.js'
import HazardTimeline from '../components/HazardTimeline.vue'

const props = defineProps({ id: { type: String, required: true } })
const clip = computed(() => clipById[props.id])
const usable = computed(() => clip.value && clipIsReady(clip.value))

const src = useClipSource()
const videoEl = ref(null)
const ytEl = ref(null)
const stage = ref('intro') // intro | countdown | playing | result | review
const count = ref(3)
const clicks = ref([])
const result = ref(null)
const now = ref(0)
const dur = ref(0)
let raf = 0

onMounted(async () => {
  if (!usable.value) return
  await nextTick()
  src.mount(clip.value, clip.value.source === 'youtube' ? ytEl.value : videoEl.value)
})

function tick() {
  now.value = src.time()
  raf = requestAnimationFrame(tick)
}

async function start(mode = 'playing') {
  clicks.value = mode === 'playing' ? [] : clicks.value
  stage.value = 'countdown'
  for (count.value = 3; count.value > 0; count.value--) await new Promise((r) => setTimeout(r, 800))
  stage.value = mode
  dur.value = src.duration()
  await src.play()
  cancelAnimationFrame(raf)
  tick()
}

function flag() {
  if (stage.value !== 'playing') return
  clicks.value.push(Math.round(src.time() * 100) / 100)
}
function onKey(e) {
  if (stage.value === 'playing' && (e.code === 'Space' || e.key === 'Enter')) {
    e.preventDefault()
    flag()
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  cancelAnimationFrame(raf)
})

watch(
  () => src.ended.value,
  (done) => {
    if (!done) return
    cancelAnimationFrame(raf)
    dur.value = src.duration() || dur.value
    if (stage.value === 'playing') {
      result.value = scoreClip(clicks.value, clip.value.hazards, dur.value)
      recordHazard(clip.value.id, result.value.total, result.value.max)
    }
    stage.value = 'result'
  }
)

// In review, show which band the playhead is in.
const liveBand = computed(() => {
  if (stage.value !== 'review') return null
  for (const h of clip.value.hazards) {
    const p = pointsAt(now.value, h.start, h.end)
    if (p) return { points: p, label: h.label }
  }
  return null
})
const best = computed(() => progress.hazard[props.id])
const fmt = (t) => `${t.toFixed(1)}s`
</script>

<template>
  <div v-if="!clip">
    <p>Clip not found. <router-link to="/hazard">Back to hazard perception</router-link></p>
  </div>
  <div v-else class="hp-page">
    <p class="small muted"><router-link to="/hazard">Hazard perception</router-link> ›</p>
    <h1>{{ clip.title }}</h1>

    <div v-if="!usable" class="panel">
      <p><b>This clip's timing has not been set yet.</b> The scoring window must be marked before it can be used.</p>
      <router-link class="btn" :to="`/hazard/editor?clip=${clip.id}`">Open the clip editor</router-link>
    </div>

    <template v-else>
      <div class="hp-screen" :class="{ live: stage === 'playing' }">
        <video v-if="clip.source !== 'youtube'" ref="videoEl" muted playsinline preload="auto" :poster="clip.poster" disablepictureinpicture></video>
        <div v-else class="hp-yt"><div ref="ytEl"></div></div>
        <!-- Catches every tap so the video itself can't be paused, seeked or opened -->
        <div class="hp-overlay" @pointerdown.prevent="flag">
          <div v-if="stage === 'countdown'" class="hp-count num">{{ count }}</div>
          <div v-else-if="stage === 'intro'" class="hp-msg">
            <template v-if="src.error.value">{{ src.error.value }}</template>
            <template v-else-if="!src.ready.value">Loading clip…</template>
          </div>
          <div v-if="liveBand" class="hp-live">Hazard developing · {{ liveBand.points }} point zone</div>
        </div>
      </div>
      <div class="hp-flags" aria-live="polite">
        <span v-for="(c, i) in stage === 'playing' ? clicks : []" :key="i">⚑</span>
        <span v-if="stage === 'playing' && !clicks.length" class="small muted">Click or tap the video when you see a hazard developing</span>
      </div>

      <!-- Intro -->
      <div v-if="stage === 'intro'" class="panel">
        <p>
          Click (or press space) as soon as you see a hazard starting to develop — something that would make you slow down, stop or change direction.
          This clip has <b>{{ clip.hazards.length }}</b> scoring hazard{{ clip.hazards.length > 1 ? 's' : '' }}. You can't pause or rewind.
        </p>
        <p v-if="best" class="small muted">Your best: {{ best.best }}/{{ best.max }} · attempts: {{ best.attempts }}</p>
        <button class="btn green" :disabled="!src.ready.value" @click="start('playing')">Start clip</button>
      </div>

      <!-- Review in progress -->
      <div v-if="stage === 'review'" class="panel">
        <HazardTimeline :duration="dur" :hazards="clip.hazards" :clicks="clicks" :now="now" />
        <p class="small muted">Watching again with the scoring window shown. Your flags are on the timeline.</p>
      </div>

      <!-- Result -->
      <div v-if="stage === 'result' && result" class="panel">
        <div class="row between" style="align-items: baseline">
          <h2 style="margin: 0">Score</h2>
          <span class="result-big num" style="font-size: 48px" :class="result.total / result.max >= 44 / 75 ? 'pass' : 'fail'">{{ result.total }}/{{ result.max }}</span>
        </div>
        <p v-if="result.cheat" class="fail"><b>0 points: {{ result.cheat }}.</b> In the real test, clicking too much or in a pattern also scores zero for the clip.</p>
        <HazardTimeline :duration="dur" :hazards="clip.hazards" :clicks="result.clicks" />
        <div class="stack-sm" style="margin-top: 12px">
          <div v-for="(h, i) in result.perHazard" :key="i" class="card">
            <div class="row between">
              <b>{{ h.label }}</b>
              <span class="tag num" :class="h.points >= 4 ? 'green' : h.points >= 2 ? 'amber' : 'red'">{{ h.points }} / 5</span>
            </div>
            <p class="small muted" style="margin: 6px 0">
              Window {{ fmt(h.start) }}–{{ fmt(h.end) }} ·
              <template v-if="h.clickAt !== null">you clicked at {{ fmt(h.clickAt) }}</template>
              <template v-else>no click in the window</template>
            </p>
            <p style="margin: 0">{{ h.explain }}</p>
          </div>
        </div>
        <p class="small muted" style="margin-top: 10px">In the real test you need 44 out of 75 points over 14 clips (about 59%).</p>
        <div class="row" style="margin-top: 12px">
          <button class="btn" @click="start('review')">Watch again with the window shown</button>
          <button class="btn ghost" @click="start('playing')">Try again</button>
          <router-link class="btn ghost" to="/hazard">All clips</router-link>
        </div>
      </div>

      <p v-if="clip.credit" class="small muted" style="margin-top: 14px">Video: {{ clip.credit }}</p>
    </template>
  </div>
</template>
