<script setup>
// Timeline of a clip: each hazard window drawn as five bands (5 → 1 points),
// the learner's clicks as flags, and an optional live position marker.
import { bands } from '../lib/hazardScore.js'

const props = defineProps({
  duration: { type: Number, required: true },
  hazards: { type: Array, default: () => [] },
  clicks: { type: Array, default: () => [] },
  now: { type: Number, default: null }
})
const pct = (t) => `${Math.max(0, Math.min(100, (t / (props.duration || 1)) * 100))}%`
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
</script>

<template>
  <div class="hp-timeline" role="img" :aria-label="`Timeline: ${hazards.length} hazard window(s), ${clicks.length} click(s)`">
    <div class="hp-track">
      <template v-for="(h, i) in hazards" :key="i">
        <span
          v-for="b in bands(h.start, h.end)"
          :key="b.points"
          class="hp-band"
          :style="{ left: pct(b.from), width: `calc(${pct(b.to)} - ${pct(b.from)})`, opacity: 0.35 + b.points * 0.13 }"
          :title="`${b.points} points`"
        ></span>
      </template>
      <span v-for="(c, i) in clicks" :key="'c' + i" class="hp-click" :style="{ left: pct(c) }" :title="`Click at ${c.toFixed(1)}s`">⚑</span>
      <span v-if="now !== null" class="hp-now" :style="{ left: pct(now) }"></span>
    </div>
    <div class="row between small muted num"><span>0:00</span><span>{{ fmt(duration) }}</span></div>
  </div>
</template>
