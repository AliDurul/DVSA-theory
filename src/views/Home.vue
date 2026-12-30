<script setup>
import { computed } from 'vue'
import { topics } from '../data/topics.js'
import { questions, questionsByTopic } from '../data/questions/index.js'
import { signs } from '../data/signs.js'
import { progress, topicStats } from '../composables/useProgress.js'
import { install, canOffer, openInstall } from '../composables/useInstall.js'

const stats = computed(() =>
  topics.map((t) => {
    const s = topicStats(questionsByTopic[t.id])
    let state = ''
    if (s.answered) state = s.pct >= 86 && s.coverage >= 0.5 ? 'good' : s.pct >= 60 ? 'part' : 'weak'
    return { ...t, ...s, state }
  })
)

const answered = computed(() => Object.keys(progress.answers).length)
const lastExam = computed(() => progress.exams[progress.exams.length - 1])
const bestExam = computed(() => progress.exams.reduce((b, e) => (!b || e.score / e.size > b.score / b.size ? e : b), null))
const signsKnown = computed(() => signs.filter((s) => progress.signs[s.id]?.correct > 0 || progress.answers['sgx-' + s.id]?.last).length)

// Suggest the topic most worth studying next: weakest started topic, else first untouched.
const nextTopic = computed(() => {
  const started = stats.value.filter((s) => s.answered)
  const weak = started.filter((s) => s.state !== 'good').sort((a, b) => a.pct - b.pct)[0]
  return weak || stats.value.find((s) => !s.answered) || stats.value[0]
})

</script>

<template>
  <section class="route" aria-labelledby="home-title">
    <h1 id="home-title">Your route to 43/50</h1>
    <p class="lead">
      UK car theory test: 14 topics, {{ questions.length }} practice questions, {{ signs.length }} official road signs. Each topic is a junction: it turns green as you master it.
    </p>
    <div class="route-line">
      <div class="junctions">
        <router-link v-for="t in stats" :key="t.id" :to="'/topics/' + t.id" class="junction" :class="t.state" :title="t.en + (t.answered ? ' — ' + t.pct + '%' : '')">
          <span class="j num">J{{ t.n }}</span>
          <small>{{ t.en }}</small>
        </router-link>
      </div>
    </div>
    <div class="legend">
      <span><i style="background: #0f3a70"></i>Not started</span>
      <span><i style="background: #c8102e"></i>Under 60%</span>
      <span><i style="background: #ffd200"></i>60–85%</span>
      <span><i style="background: #00703c"></i>86%+ test ready</span>
    </div>
  </section>

  <section class="section grid cols-2">
    <div class="panel">
      <h2>Next stop</h2>
      <p>
        <span class="route-no">J{{ nextTopic.n }}</span>
        <b style="margin-left: 8px">{{ nextTopic.en }}</b>
      </p>
      <p class="muted small" v-if="nextTopic.answered">Current score {{ nextTopic.pct }}% on {{ nextTopic.answered }} of {{ nextTopic.total }} questions.</p>
      <p class="muted small" v-else>Read the lesson first, then do the topic test.</p>
      <div class="row">
        <router-link class="btn" :to="'/topics/' + nextTopic.id">Read lesson</router-link>
        <router-link class="btn ghost" :to="'/practice/' + nextTopic.id">Practise</router-link>
      </div>
    </div>
    <div class="panel">
      <h2>Mock test</h2>
      <p class="small">50 questions · 57 minutes · pass mark 43. Questions from all 14 topics, like the real test.</p>
      <p v-if="lastExam" class="small">
        Last: <b class="num" :class="lastExam.pass ? 'pass' : 'fail'">{{ lastExam.score }}/{{ lastExam.size }}</b>
        <span v-if="bestExam"> · Best: <b class="num">{{ bestExam.score }}/{{ bestExam.size }}</b></span>
      </p>
      <div class="row">
        <router-link class="btn green" to="/mock">Start mock test</router-link>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="stats">
      <div class="stat"><b class="num">{{ answered }}</b><span>questions answered</span></div>
      <div class="stat"><b class="num">{{ progress.mistakes.length }}</b><span>mistakes to fix</span></div>
      <div class="stat"><b class="num">{{ signsKnown }}/{{ signs.length }}</b><span>signs recognised</span></div>
      <div class="stat"><b class="num">{{ progress.exams.length }}</b><span>mock tests taken</span></div>
    </div>
  </section>

  <section v-if="canOffer()" class="section">
    <div class="card row between" style="gap: 12px">
      <div style="flex: 1 1 260px">
        <h3 style="margin-bottom: 2px">Install the app</h3>
        <p class="small muted" style="margin: 0">Add Theory Route to your Home Screen. It opens full screen and works offline.</p>
      </div>
      <button class="btn small" @click="openInstall">{{ install.canPrompt ? 'Install' : 'How to install' }}</button>
    </div>
  </section>

  <section class="section grid cols-3">
    <router-link to="/signs" class="card" style="text-decoration: none; color: inherit">
      <h3>Road signs</h3>
      <p class="small muted">All {{ signs.length }} signs by group, flashcards and a sign quiz.</p>
    </router-link>
    <router-link to="/review" class="card" style="text-decoration: none; color: inherit">
      <h3>Mistakes &amp; flagged</h3>
      <p class="small muted">Redo the questions you got wrong until they are right.</p>
    </router-link>
    <router-link to="/hazard" class="card" style="text-decoration: none; color: inherit">
      <h3>Hazard perception</h3>
      <p class="small muted">How the clips are scored and what to click on.</p>
    </router-link>
  </section>
</template>
