<script setup>
import { computed } from 'vue'
import { topics } from '../data/topics.js'
import { questionsByTopic } from '../data/questions/index.js'
import { progress, topicStats } from '../composables/useProgress.js'

const rows = computed(() => topics.map((t) => ({ ...t, ...topicStats(questionsByTopic[t.id]), read: progress.lessonsRead.includes(t.id) })))
</script>

<template>
  <h1>Topics</h1>
  <p class="muted" style="max-width: 62ch">
    The DVSA groups theory questions into 14 topics. Read each lesson, then practise its questions.
  </p>

  <div class="grid cols-2 section" style="margin-top: 18px">
    <div v-for="t in rows" :key="t.id" class="card">
      <div class="row" style="gap: 12px; align-items: flex-start; flex-wrap: nowrap">
        <span class="route-no num">J{{ t.n }}</span>
        <div style="flex: 1">
          <h3 style="margin-bottom: 2px">{{ t.en }}</h3>
          <p class="small muted num" style="margin: 0">{{ t.total }} questions · <template v-if="t.answered === t.total">all seen ✓</template><template v-else>{{ t.answered }} seen</template></p>
        </div>
        <span v-if="t.answered" class="tag num" :class="t.pct >= 86 ? 'green' : t.pct >= 60 ? 'amber' : 'red'">{{ t.pct }}%</span>
      </div>
      <div class="bar" style="margin: 12px 0" :aria-label="Math.round(t.coverage * 100) + '% of questions answered'"><span :style="{ width: t.coverage * 100 + '%' }"></span></div>
      <div class="row">
        <router-link class="btn small" :to="'/topics/' + t.id">{{ t.read ? '✓ ' : '' }}Lesson</router-link>
        <router-link class="btn small ghost" :to="'/practice/' + t.id">Practise</router-link>
        <router-link class="btn small ghost num" :to="'/practice/' + t.id + '?n=all'">All {{ t.total }}</router-link>
      </div>
    </div>
  </div>
</template>
