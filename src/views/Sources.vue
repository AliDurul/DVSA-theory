<script setup>
import { topics, youtube } from '../data/topics.js'

const sources = [
  { name: 'The Highway Code', url: 'https://www.gov.uk/guidance/the-highway-code', note: 'Rules, road markings, signals, Annex 7 (first aid). Rule numbers shown in explanations refer to it.' },
  { name: 'Know Your Traffic Signs (DfT)', url: 'https://www.gov.uk/government/publications/know-your-traffic-signs', note: 'Meaning of every sign group.' },
  { name: 'Traffic sign images (DfT)', url: 'https://www.gov.uk/guidance/traffic-sign-images', note: 'Source of all sign images in this app.' },
  { name: 'Theory test: cars (GOV.UK)', url: 'https://www.gov.uk/theory-test', note: 'Test format, pass marks, booking and what to bring.' },
  { name: 'Revision and practice (GOV.UK)', url: 'https://www.gov.uk/theory-test/revision-and-practice', note: 'Official DVSA practice test and hazard perception clips.' },
  { name: 'Speed limits (GOV.UK)', url: 'https://www.gov.uk/speed-limits', note: 'National speed limit table.' },
  { name: 'Specified matters for the theory test (legislation.gov.uk)', url: 'https://www.legislation.gov.uk/uksi/1999/2864/schedule/7', note: 'Legal list of what the test covers.' },
  { name: 'The Official DVSA Guide to Driving – the essential skills', url: 'https://www.safedrivingforlife.info/', note: 'Recommended book for deeper study (paid).' }
]
</script>

<template>
  <div class="prose">
    <h1>Sources · Kaynaklar</h1>
    <p>All lessons, questions and explanations in this app were written for it, based on the official sources below. The questions are <b>not</b> copies of the DVSA revision question bank, which is licensed material; they test the same knowledge in original words.</p>
    <p class="muted">Bu uygulamadaki tüm dersler, sorular ve açıklamalar aşağıdaki resmi kaynaklara dayanılarak özgün olarak yazılmıştır. Sorular lisanslı DVSA soru bankasının kopyası değildir; aynı bilgiyi kendi ifadeleriyle ölçer.</p>

    <h2>Official sources</h2>
    <ul>
      <li v-for="s in sources" :key="s.url">
        <a :href="s.url" target="_blank" rel="noopener">{{ s.name }}</a> — <span class="small">{{ s.note }}</span>
      </li>
    </ul>

    <h2>The YouTube playlist · Video listesi</h2>
    <p class="small">"Theory Test" playlist by DRIVING THEORY UK: one ~30-question video per DVSA topic. Every concept those videos cover (from their chapter titles) is covered by this app's lessons and questions. Watch them alongside each topic:</p>
    <ul>
      <li v-for="t in topics" :key="t.id">
        J{{ t.n }} {{ t.en }} — <a :href="youtube(t.video)" target="_blank" rel="noopener">video ↗</a>
        <template v-if="t.video2"> · <a :href="youtube(t.video2)" target="_blank" rel="noopener">video 2 ↗</a></template>
      </li>
    </ul>

    <h2>Licences · Lisanslar</h2>
    <p class="small">Road sign images and Highway Code information: Crown copyright, reproduced under the <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener">Open Government Licence v3.0</a>. This app is a study aid and is not affiliated with the DVSA, DVLA or DfT. Always check GOV.UK for the latest rules and fees.</p>
  </div>
</template>
