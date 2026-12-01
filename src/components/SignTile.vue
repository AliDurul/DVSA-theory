<script setup>
import { signImage } from '../data/signImages.js'

defineProps({ sign: { type: Object, required: true } })
</script>

<template>
  <div class="sign">
    <div class="img"><img :src="signImage[sign.id]" :alt="sign.en" loading="lazy" /></div>
    <b>{{ sign.en }}</b>
  </div>
</template>
