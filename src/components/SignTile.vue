<script setup>
import { signImage } from '../data/signImages.js'

defineProps({ sign: { type: Object, required: true } })
defineEmits(['open'])
</script>

<template>
  <button type="button" class="sign" @click="$emit('open')">
    <span class="img"><img :src="signImage[sign.id]" :alt="sign.en" loading="lazy" /></span>
    <b>{{ sign.en }}</b>
    <span class="hint">Tap for details</span>
  </button>
</template>
