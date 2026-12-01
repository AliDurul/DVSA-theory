<script setup>
import { progress } from '../composables/useProgress.js'

defineProps({
  q: { type: Object, required: true },
  good: { type: Boolean, default: false },
  answered: { type: Boolean, default: true }
})
</script>

<template>
  <div class="explain" :class="{ bad: !good }" aria-live="polite">
    <p>
      <b v-if="good" class="pass">Correct · Doğru</b>
      <b v-else-if="answered" class="fail">Not quite · Yanlış</b>
      <b v-else class="fail">Not answered · Cevaplanmadı</b>
      <span v-if="q.hc" class="tag" style="margin-left: 8px">Highway Code {{ /^\d/.test(q.hc) ? 'rule ' + q.hc : q.hc }}</span>
    </p>
    <p v-if="progress.lang !== 'en'" class="tr">{{ q.tr }}</p>
    <p v-if="progress.lang !== 'tr'" class="en">{{ q.en }}</p>
  </div>
</template>
