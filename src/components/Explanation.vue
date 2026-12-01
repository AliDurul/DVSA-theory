<script setup>
defineProps({
  q: { type: Object, required: true },
  good: { type: Boolean, default: false },
  answered: { type: Boolean, default: true }
})
</script>

<template>
  <div class="explain" :class="{ bad: !good }" aria-live="polite">
    <p>
      <b v-if="good" class="pass">Correct</b>
      <b v-else-if="answered" class="fail">Not quite</b>
      <b v-else class="fail">Not answered</b>
      <span v-if="q.hc" class="tag" style="margin-left: 8px">Highway Code {{ /^\d/.test(q.hc) ? 'rule ' + q.hc : q.hc }}</span>
    </p>
    <p>{{ q.en }}</p>
  </div>
</template>
