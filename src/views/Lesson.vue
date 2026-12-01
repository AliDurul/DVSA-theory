<script setup>
import { computed } from 'vue'
import { topicById, topics, youtube } from '../data/topics.js'
import { lessons } from '../data/lessons/index.js'
import { signById } from '../data/signs.js'
import { questionsByTopic } from '../data/questions/index.js'
import { progress, markLessonRead } from '../composables/useProgress.js'
import SignTile from '../components/SignTile.vue'

const props = defineProps({ id: { type: String, required: true } })

const topic = computed(() => topicById[props.id])
const lesson = computed(() => lessons[props.id])
const related = computed(() => (lesson.value?.signs || []).map((s) => signById[s]).filter(Boolean))
const idx = computed(() => topics.findIndex((t) => t.id === props.id))
const nextT = computed(() => topics[idx.value + 1])
const prevT = computed(() => topics[idx.value - 1])
const showEn = computed(() => progress.lang !== 'tr')
const showTr = computed(() => progress.lang !== 'en')
const read = computed(() => progress.lessonsRead.includes(props.id))
</script>

<template>
  <div v-if="topic && lesson" class="prose">
    <p class="row small muted" style="gap: 8px">
      <router-link to="/topics">Topics</router-link> ›
      <span class="route-no num">J{{ topic.n }}</span>
    </p>
    <h1>{{ topic.en }}</h1>
    <p class="muted" style="font-size: 18px; margin-top: -6px">{{ topic.tr }}</p>

    <p v-if="showEn">{{ lesson.intro[0] }}</p>
    <p v-if="showTr" class="tr-block">{{ lesson.intro[1] }}</p>

    <div class="keyfacts">
      <h3>Key facts · Akılda tutulacaklar</h3>
      <ul>
        <li v-for="(k, n) in lesson.keyFacts" :key="n">
          <span v-if="showEn">{{ k[0] }}</span><span v-if="showEn && showTr && k[0] !== k[1]"> — </span><span v-if="showTr && k[0] !== k[1]" style="opacity: 0.85">{{ k[1] }}</span>
        </li>
      </ul>
    </div>

    <section v-for="(s, n) in lesson.sections" :key="n">
      <h2>{{ showEn ? s.h[0] : s.h[1] }}<span v-if="showEn && showTr" class="muted" style="font-weight: 600; font-size: 0.7em"> · {{ s.h[1] }}</span></h2>
      <p v-if="s.hc" class="small muted" style="margin-top: -6px">Highway Code rules {{ s.hc }}</p>
      <ul>
        <li v-for="(p, m) in s.p" :key="m">
          <span v-if="showEn">{{ p[0] }}</span>
          <span v-if="showTr" :class="{ 'muted': showEn }" :style="showEn ? 'display:block;margin-top:2px' : ''">{{ p[1] }}</span>
        </li>
      </ul>
    </section>

    <div class="tip">
      <b>Test tip · Sınav ipucu: </b>
      <span v-if="showEn" style="display: block">{{ lesson.tip[0] }}</span>
      <span v-if="showTr" style="display: block">{{ lesson.tip[1] }}</span>
    </div>

    <section v-if="related.length">
      <h2>Signs for this topic · İlgili işaretler</h2>
      <div class="signgrid">
        <SignTile v-for="s in related" :key="s.id" :sign="s" />
      </div>
    </section>

    <section class="section panel">
      <h2>Now test yourself · Şimdi kendinizi deneyin</h2>
      <p class="small">{{ questionsByTopic[id].length }} questions in this topic.
        <a :href="youtube(topic.video)" target="_blank" rel="noopener">Watch the playlist video for this topic ↗</a>
        <template v-if="topic.video2"> · <a :href="youtube(topic.video2)" target="_blank" rel="noopener">second video ↗</a></template>
      </p>
      <div class="row">
        <router-link class="btn" :to="'/practice/' + id" @click="markLessonRead(id)">Practise this topic · Teste başla</router-link>
        <button v-if="!read" class="btn ghost" @click="markLessonRead(id)">Mark as read · Okundu</button>
        <span v-else class="tag green">✓ Read · Okundu</span>
      </div>
    </section>

    <nav class="row between section">
      <router-link v-if="prevT" :to="'/topics/' + prevT.id">← J{{ prevT.n }} {{ prevT.en }}</router-link><span v-else></span>
      <router-link v-if="nextT" :to="'/topics/' + nextT.id">J{{ nextT.n }} {{ nextT.en }} →</router-link>
    </nav>
  </div>
  <p v-else>Topic not found. <router-link to="/topics">All topics</router-link></p>
</template>
