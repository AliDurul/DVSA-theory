<script setup>
// Clip editor: mark a YouTube segment and the hazard windows, then copy the clip entry
// into src/data/hazardClips.js. Local files are played from your device only (nothing is uploaded).
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { hazardClips, clipById } from '../data/hazardClips.js'
import { useClipSource } from '../composables/useClipSource.js'

const route = useRoute()
const src = useClipSource()
const videoEl = ref(null)
const ytEl = ref(null)
const now = ref(0)
const copied = ref(false)
let raf = 0

const base = clipById[route.query.clip] || hazardClips[0]
const clip = reactive({
  id: base.id,
  title: base.title,
  source: base.source,
  youtubeId: base.youtubeId || '',
  ytStart: base.ytStart ?? null,
  ytEnd: base.ytEnd ?? null,
  file: base.file || '',
  credit: base.credit || '',
  hazards: (base.hazards || []).map((h) => ({ ...h }))
})
const localUrl = ref('')

async function load() {
  await nextTick()
  const opts = { controls: true, src: localUrl.value || null }
  // The editor plays the whole YouTube video so the segment can be chosen.
  const forPlayer = clip.source === 'youtube' ? { ...clip, ytStart: 0, ytEnd: null } : clip
  src.mount(forPlayer, clip.source === 'youtube' ? ytEl.value : videoEl.value, opts)
}

function pickClip(e) {
  const c = clipById[e.target.value]
  Object.assign(clip, { ...c, youtubeId: c.youtubeId || '', file: c.file || '', credit: c.credit || '', ytStart: c.ytStart ?? null, ytEnd: c.ytEnd ?? null, hazards: (c.hazards || []).map((h) => ({ ...h })) })
  localUrl.value = ''
  load()
}
function pickFile(e) {
  const f = e.target.files[0]
  if (!f) return
  if (localUrl.value) URL.revokeObjectURL(localUrl.value)
  localUrl.value = URL.createObjectURL(f)
  Object.assign(clip, { id: f.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-'), title: 'New clip', source: 'file', file: `clips/${f.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.mp4`, youtubeId: '', ytStart: null, ytEnd: null, hazards: [] })
  load()
}

// Time relative to the clip start (for YouTube: to the segment start).
const rel = (abs) => Math.round((abs - (clip.source === 'youtube' ? clip.ytStart || 0 : 0)) * 10) / 10
function tick() {
  now.value = src.absTime()
  raf = requestAnimationFrame(tick)
}
const markStart = () => clip.hazards.push({ start: rel(now.value), end: null, label: '', explain: '' })
function markEnd() {
  const open = [...clip.hazards].reverse().find((h) => h.end == null)
  if (open) open.end = rel(now.value)
}
function onKey(e) {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
  if (e.key === 's' || e.key === 'S') markStart()
  if (e.key === 'e' || e.key === 'E') markEnd()
}

const output = computed(() => {
  const o = { id: clip.id, title: clip.title, source: clip.source }
  if (clip.source === 'youtube') Object.assign(o, { youtubeId: clip.youtubeId, ytStart: clip.ytStart, ytEnd: clip.ytEnd })
  else o.file = clip.file
  if (clip.credit) o.credit = clip.credit
  o.hazards = clip.hazards.map((h) => ({ start: h.start, end: h.end, label: h.label, explain: h.explain }))
  return JSON.stringify(o, null, 2)
})
async function copy() {
  try {
    await navigator.clipboard.writeText(output.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch (e) {
    copied.value = false
  }
}

onMounted(() => {
  load()
  tick()
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('keydown', onKey)
  if (localUrl.value) URL.revokeObjectURL(localUrl.value)
})
</script>

<template>
  <div class="hp-page">
    <p class="small muted"><router-link to="/hazard">Hazard perception</router-link> ›</p>
    <h1>Clip editor</h1>
    <p class="muted" style="max-width: 70ch">
      Mark when each hazard starts and ends, then copy the result into <code>src/data/hazardClips.js</code>.
      Keys: <b>S</b> = hazard starts, <b>E</b> = hazard ends. A local file is only played on this device.
    </p>

    <div class="row" style="margin-bottom: 12px">
      <label for="ed-clip" class="small"><b>Clip</b></label>
      <select id="ed-clip" class="input" style="width: auto; flex: 1; max-width: 340px" :value="clip.id" @change="pickClip">
        <option v-for="c in hazardClips" :key="c.id" :value="c.id">{{ c.title }}</option>
      </select>
      <label class="btn ghost small" for="ed-file">Open video file…</label>
      <input id="ed-file" type="file" accept="video/*" hidden @change="pickFile" />
    </div>

    <div class="hp-screen">
      <video v-if="clip.source !== 'youtube'" ref="videoEl" controls muted playsinline></video>
      <div v-else :key="clip.youtubeId" class="hp-yt"><div ref="ytEl"></div></div>
    </div>
    <p class="num" style="margin: 8px 0"><b>Video time {{ now.toFixed(1) }}s</b><span v-if="clip.source === 'youtube' && clip.ytStart != null"> · clip time {{ rel(now).toFixed(1) }}s</span></p>
    <p v-if="src.error.value" class="fail">{{ src.error.value }}</p>

    <div class="row" style="margin-bottom: 14px">
      <template v-if="clip.source === 'youtube'">
        <button class="btn small ghost" @click="clip.ytStart = Math.round(now * 10) / 10">Clip starts here</button>
        <button class="btn small ghost" @click="clip.ytEnd = Math.round(now * 10) / 10">Clip ends here</button>
      </template>
      <button class="btn small" @click="markStart">Hazard starts (S)</button>
      <button class="btn small" @click="markEnd">Hazard ends (E)</button>
    </div>

    <div class="grid cols-2">
      <div class="panel">
        <label class="small" for="ed-title"><b>Title</b></label>
        <input id="ed-title" v-model="clip.title" class="input" style="margin-bottom: 8px" />
        <label class="small" for="ed-id"><b>Id</b></label>
        <input id="ed-id" v-model="clip.id" class="input" style="margin-bottom: 8px" />
        <template v-if="clip.source === 'youtube'">
          <p class="small num">Segment: {{ clip.ytStart ?? '—' }}s → {{ clip.ytEnd ?? '—' }}s</p>
        </template>
        <div v-for="(h, i) in clip.hazards" :key="i" class="card" style="margin-top: 10px">
          <div class="row between">
            <b>Hazard {{ i + 1 }}</b>
            <button class="btn small ghost" @click="clip.hazards.splice(i, 1)">Remove</button>
          </div>
          <div class="row" style="margin: 8px 0; flex-wrap: nowrap">
            <input v-model.number="h.start" class="input" type="number" step="0.1" aria-label="Start (s)" />
            <input v-model.number="h.end" class="input" type="number" step="0.1" aria-label="End (s)" />
          </div>
          <input v-model="h.label" class="input" placeholder="What is the hazard? e.g. Car pulls out from the left" style="margin-bottom: 8px" />
          <textarea v-model="h.explain" class="input" rows="2" placeholder="Explanation shown after the clip"></textarea>
        </div>
      </div>
      <div class="panel">
        <div class="row between"><b>Clip entry</b><button class="btn small" @click="copy">{{ copied ? 'Copied ✓' : 'Copy' }}</button></div>
        <pre class="small" style="white-space: pre-wrap; overflow-wrap: anywhere; margin: 10px 0 0">{{ output }}</pre>
      </div>
    </div>
  </div>
</template>
