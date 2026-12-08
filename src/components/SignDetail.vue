<script setup>
// Explanation sheet for one sign. A native <dialog>, so it sits above the page without moving it.
// Phones: bottom sheet. Wider screens: centred card. Previous/Next step through `list`.
import { computed, nextTick, ref, watch } from 'vue'
import { signImage } from '../data/signImages.js'
import { signInfo } from '../data/signInfo.js'
import { signGroups } from '../data/signs.js'

const props = defineProps({
  list: { type: Array, default: () => [] },
  index: { type: Number, default: -1 } // -1 = closed
})
const emit = defineEmits(['update:index'])

const dlg = ref(null)
const sign = computed(() => props.list[props.index] || null)
const group = computed(() => sign.value && signGroups.find((g) => g.id === sign.value.group))

watch(
  () => props.index,
  async (i) => {
    await nextTick()
    const d = dlg.value
    if (!d) return
    if (i >= 0 && !d.open) d.showModal()
    if (i < 0 && d.open) d.close()
  }
)

const close = () => emit('update:index', -1)
const go = (step) => emit('update:index', (props.index + step + props.list.length) % props.list.length)

// A click on the dialog element itself (not its content) is a click on the backdrop.
function onClick(e) {
  if (e.target === dlg.value) close()
}
function onKey(e) {
  if (e.key === 'ArrowRight') go(1)
  if (e.key === 'ArrowLeft') go(-1)
}
</script>

<template>
  <dialog ref="dlg" class="sheet" aria-labelledby="sign-detail-title" @close="index >= 0 && close()" @click="onClick" @keydown="onKey">
    <div v-if="sign" class="sheet-body">
      <div class="row between" style="flex-wrap: nowrap">
        <span class="tag">{{ group?.en }}</span>
        <button class="sheet-x" aria-label="Close" @click="close">✕</button>
      </div>
      <div class="sheet-img"><img :src="signImage[sign.id]" :alt="sign.en" /></div>
      <h2 id="sign-detail-title">{{ sign.en }}</h2>
      <p class="sheet-text">{{ signInfo[sign.id] }}</p>
      <p v-if="group" class="small muted">{{ group.ruleEn }}</p>
      <div v-if="list.length > 1" class="row between sheet-nav">
        <button class="btn ghost small" @click="go(-1)">← Previous</button>
        <span class="small muted num">{{ index + 1 }} / {{ list.length }}</span>
        <button class="btn small" @click="go(1)">Next →</button>
      </div>
    </div>
  </dialog>
</template>
