<script setup>
// One multiple-choice question.
// mode 'practice': answer is checked straight away and explained.
// mode 'exam': answers are only recorded (checked at the end).
// mode 'review': shows the learner's answer against the right one.
import { computed } from 'vue'
import { progress, toggleFlag } from '../composables/useProgress.js'
import { signImage } from '../data/signImages.js'
import { signById } from '../data/signs.js'
import { topicById } from '../data/topics.js'
import Explanation from './Explanation.vue'

const props = defineProps({
  q: { type: Object, required: true }, // presented question (has options/correct/multi)
  picked: { type: Array, default: () => [] },
  mode: { type: String, default: 'practice' },
  revealed: { type: Boolean, default: false },
  number: { type: String, default: '' }
})
const emit = defineEmits(['update:picked', 'submit'])

const need = computed(() => (props.q.multi ? props.q.correct.length : 1))
const letters = ['A', 'B', 'C', 'D']
const flagged = computed(() => progress.flagged.includes(props.q.id))
const sign = computed(() => (props.q.img ? signById[props.q.img] : null))
const locked = computed(() => props.revealed || props.mode === 'review')

function choose(i) {
  if (locked.value) return
  let next
  if (props.q.multi) {
    next = props.picked.includes(i) ? props.picked.filter((x) => x !== i) : [...props.picked, i].slice(-need.value)
  } else {
    next = [i]
  }
  emit('update:picked', next)
  if (props.mode === 'practice' && next.length === need.value) emit('submit', next)
}

function cls(i) {
  const picked = props.picked.includes(i)
  if (locked.value) {
    if (props.q.correct.includes(i)) return 'right'
    if (picked) return 'wrong'
    return ''
  }
  return picked ? 'picked' : ''
}

const gotIt = computed(() => {
  const want = [...props.q.correct].sort().join()
  return [...props.picked].sort().join() === want
})
</script>

<template>
  <article class="qcard">
    <div class="row between">
      <span class="small muted">
        <span v-if="number" class="num">{{ number }} · </span>{{ topicById[q.topic]?.en }}
      </span>
      <button class="flag" :class="{ on: flagged }" :aria-pressed="flagged" @click="toggleFlag(q.id)">
        {{ flagged ? '⚑ Flagged' : '⚐ Flag' }}
      </button>
    </div>
    <p class="qtext">{{ q.q }}</p>
    <p v-if="q.multi" class="small" style="margin-top: -6px"><b>Mark {{ need === 2 ? 'TWO' : need }} answers</b> · {{ need }} cevap seçin</p>
    <div v-if="sign" class="qimg">
      <img :src="signImage[sign.id]" :alt="mode === 'review' || revealed ? sign.en : 'Road sign'" />
    </div>
    <div class="opts" role="group" :aria-label="q.multi ? 'Choose two answers' : 'Choose one answer'">
      <button
        v-for="(o, i) in q.options"
        :key="i"
        class="opt"
        :class="cls(i)"
        :data-k="letters[i]"
        :disabled="locked"
        :aria-pressed="picked.includes(i)"
        @click="choose(i)"
      >
        {{ o }}
      </button>
    </div>
    <Explanation v-if="locked" :q="q" :good="gotIt" :answered="picked.length > 0" />
  </article>
</template>
