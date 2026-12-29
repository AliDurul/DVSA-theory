<script setup>
import { computed, ref } from 'vue'
import { topicById, topics, youtube } from '../data/topics.js'
import { lessons } from '../data/lessons/index.js'
import { signById } from '../data/signs.js'
import { questionsByTopic } from '../data/questions/index.js'
import { progress, markLessonRead } from '../composables/useProgress.js'
import SignTile from '../components/SignTile.vue'
import SignDetail from '../components/SignDetail.vue'

const props = defineProps({ id: { type: String, required: true } })

const topic = computed(() => topicById[props.id])
const lesson = computed(() => lessons[props.id])
const detailIndex = ref(-1)
const related = computed(() => (lesson.value?.signs || []).map((s) => signById[s]).filter(Boolean))
const idx = computed(() => topics.findIndex((t) => t.id === props.id))
const nextT = computed(() => topics[idx.value + 1])
const prevT = computed(() => topics[idx.value - 1])
const seen = computed(() => questionsByTopic[props.id].filter((q) => progress.answers[q.id]).length)
const read = computed(() => progress.lessonsRead.includes(props.id))
</script>

<template>
  <div v-if="topic && lesson" class="prose">
    <p class="row small muted" style="gap: 8px">
      <router-link to="/topics">Topics</router-link> ›
      <span class="route-no num">J{{ topic.n }}</span>
    </p>
    <h1>{{ topic.en }}</h1>
    <p style="font-size: 18px">{{ lesson.intro }}</p>

    <div class="keyfacts">
      <h3>Key facts</h3>
      <ul>
        <li v-for="(k, n) in lesson.keyFacts" :key="n">{{ k }}</li>
      </ul>
    </div>

    <section v-for="(s, n) in lesson.sections" :key="n">
      <h2>{{ s.h }}</h2>
      <p v-if="s.hc" class="small muted" style="margin-top: -6px">Highway Code rules {{ s.hc }}</p>
      <ul>
        <li v-for="(p, m) in s.p" :key="m">{{ p }}</li>
      </ul>
    </section>

    <div class="tip"><b>Test tip:</b> {{ lesson.tip }}</div>

    <section v-if="related.length">
      <h2>Signs for this topic</h2>
      <div class="signgrid">
        <SignTile v-for="(s, i) in related" :key="s.id" :sign="s" @open="detailIndex = i" />
      </div>
      <SignDetail v-model:index="detailIndex" :list="related" />
    </section>

    <section class="section panel">
      <h2>Now test yourself</h2>
      <p class="small">{{ questionsByTopic[id].length }} questions in this topic · {{ seen }} seen.
        <a :href="youtube(topic.video)" target="_blank" rel="noopener">Watch the playlist video for this topic ↗</a>
        <template v-if="topic.video2"> · <a :href="youtube(topic.video2)" target="_blank" rel="noopener">second video ↗</a></template>
      </p>
      <div class="row">
        <router-link class="btn" :to="'/practice/' + id" @click="markLessonRead(id)">Practise this topic</router-link>
        <button v-if="!read" class="btn ghost" @click="markLessonRead(id)">Mark as read</button>
        <span v-else class="tag green">✓ Read</span>
      </div>
    </section>

    <nav class="row between section">
      <router-link v-if="prevT" :to="'/topics/' + prevT.id">← J{{ prevT.n }} {{ prevT.en }}</router-link><span v-else></span>
      <router-link v-if="nextT" :to="'/topics/' + nextT.id">J{{ nextT.n }} {{ nextT.en }} →</router-link>
    </nav>
  </div>
  <p v-else>Topic not found. <router-link to="/topics">All topics</router-link></p>
</template>
