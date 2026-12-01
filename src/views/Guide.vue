<script setup>

const stopping = [
  { mph: 20, think: 6, brake: 6 },
  { mph: 30, think: 9, brake: 14 },
  { mph: 40, think: 12, brake: 24 },
  { mph: 50, think: 15, brake: 38 },
  { mph: 60, think: 18, brake: 55 },
  { mph: 70, think: 21, brake: 75 }
]
const maxStop = 96
const carLengths = { 20: 3, 30: 6, 40: 9, 50: 13, 60: 18, 70: 24 }

const limits = [
  { type: 'Cars & motorcycles', v: [30, 60, 70, 70] },
  { type: 'Cars towing caravans or trailers', v: [30, 50, 60, 60] },
  { type: 'Buses, coaches, minibuses (≤12 m)', v: [30, 50, 60, 70] },
  { type: 'Goods vehicles ≤7.5 t', v: [30, 50, 60, 70] },
  { type: 'Goods vehicles >7.5 t (England & Wales)', v: [30, 50, 60, 60] }
]

const numbers = [
  ['1.6 mm', 'minimum tyre tread'],
  ['2 s / 4 s', 'gap: dry / wet'],
  ['10×', 'stopping distance on ice'],
  ['100 m', 'use fog lights below this visibility'],
  ['20 m', 'read a number plate (eyesight)'],
  ['10 m', 'no parking this close to a junction'],
  ['45 m', 'warning triangle behind a breakdown'],
  ['4.5 m', 'maximum tow-rope length'],
  ['1.5 m / 2 m', 'room for a cyclist / a horse'],
  ['10 mph', 'max speed passing a horse'],
  ['8 mph', 'mobility scooter on the road'],
  ['11.30 pm–7 am', 'no horn in built-up areas'],
  ['7 days', 'produce documents to police'],
  ['24 hours', 'report an injury collision'],
  ['3 years', 'first MOT; supervisor\'s full licence'],
  ['21', 'minimum age of a supervisor'],
  ['6 points / 2 years', 'new driver loses licence'],
  ['35 µg', 'breath alcohol limit (Scotland 22)'],
  ['12 yrs / 135 cm', 'child seat until'],
  ['100–120 /min', 'CPR compression rate']
]
</script>

<template>
  <h1>Exam guide &amp; tables</h1>

  <section class="grid cols-2" style="margin-top: 8px">
    <div class="panel">
      <h2>Part 1: multiple choice</h2>
      <div class="stats" style="margin: 10px 0; grid-template-columns: repeat(3, minmax(0, 1fr))">
        <div class="stat"><b class="num">50</b><span>questions</span></div>
        <div class="stat"><b class="num">57</b><span>minutes</span></div>
        <div class="stat"><b class="num">43</b><span>to pass</span></div>
      </div>
      <p class="small">Some questions are based on a short video case study. You can flag questions and return to them. A practice session of a few questions is offered first.</p>
    </div>
    <div class="panel">
      <h2>Part 2: hazard perception</h2>
      <div class="stats" style="margin: 10px 0; grid-template-columns: repeat(3, minmax(0, 1fr))">
        <div class="stat"><b class="num">14</b><span>clips</span></div>
        <div class="stat"><b class="num">75</b><span>max points</span></div>
        <div class="stat"><b class="num">44</b><span>to pass</span></div>
      </div>
      <p class="small">You must pass both parts in the same sitting. Your result is given at the test centre.</p>
      <router-link to="/hazard" class="small">How hazard perception is scored →</router-link>
    </div>
  </section>

  <section class="section">
    <h2>On the day</h2>
    <div style="max-width: 760px">
      <ul class="card small" style="padding-left: 2em; margin: 0">
        <li>Book on GOV.UK ("Book your theory test"). The car test fee is £23 — check GOV.UK for the current price.</li>
        <li>Take your UK photocard driving licence (provisional). Without it you cannot sit the test and lose the fee.</li>
        <li>The test is in English (or Welsh). You can ask for an English voiceover, extra time or other support when booking if you have a reading difficulty or disability.</li>
        <li>Your pass certificate lasts 2 years — pass the practical test within that time.</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <h2>Stopping distances</h2>
    <p class="small muted">Typical, for a car in good conditions. Thinking distance (light) + braking distance (dark). Double them in the wet; up to ten times on ice.</p>
    <div class="stack-sm" style="max-width: 860px">
      <div v-for="s in stopping" :key="s.mph" style="display: grid; grid-template-columns: 4.5em minmax(0, 1fr) 6.5em; gap: 10px; align-items: center">
        <b class="num nowrap">{{ s.mph }} mph</b>
        <div style="display: flex; height: 26px; border-radius: 4px; overflow: hidden" :style="{ width: ((s.think + s.brake) / maxStop) * 100 + '%' }">
          <span :style="{ flex: s.think, background: 'color-mix(in srgb, var(--blue) 40%, var(--panel-2))' }" :title="'Thinking ' + s.think + ' m'"></span>
          <span :style="{ flex: s.brake, background: 'var(--blue)' }" :title="'Braking ' + s.brake + ' m'"></span>
        </div>
        <span class="num nowrap small"><b>{{ s.think + s.brake }} m</b> · {{ carLengths[s.mph] }} cars</span>
      </div>
    </div>
    <div class="scroll" style="margin-top: 14px">
      <table style="max-width: 640px">
        <thead><tr><th>Speed</th><th>Thinking</th><th>Braking</th><th>Total</th><th>Feet</th></tr></thead>
        <tbody>
          <tr v-for="s in stopping" :key="s.mph">
            <td class="num nowrap">{{ s.mph }} mph</td>
            <td class="num">{{ s.think }} m</td>
            <td class="num">{{ s.brake }} m</td>
            <td class="num"><b>{{ s.think + s.brake }} m</b></td>
            <td class="num">{{ Math.round((s.think + s.brake) * 3.28) }} ft</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="section">
    <h2>National speed limits (mph)</h2>
    <div class="scroll">
      <table>
        <thead>
          <tr><th>Vehicle</th><th>Built-up</th><th>Single carriageway</th><th>Dual carriageway</th><th>Motorway</th></tr>
        </thead>
        <tbody>
          <tr v-for="l in limits" :key="l.type">
            <td>{{ l.type }}</td>
            <td v-for="(v, i) in l.v" :key="i" class="num"><b>{{ v }}</b></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="small muted">Built-up area = street lights, normally 30 mph unless signs say otherwise. Speed limits are a maximum, not a target.</p>
  </section>

  <section class="section">
    <h2>Numbers to remember</h2>
    <div class="grid cols-3">
      <div v-for="n in numbers" :key="n[0] + n[1]" class="card" style="padding: 12px 14px">
        <b class="num" style="font-size: 20px; color: var(--blue)">{{ n[0] }}</b>
        <div class="small">{{ n[1] }}</div>
      </div>
    </div>
  </section>

  <section class="section">
    <h2>Study plan</h2>
    <ol class="small" style="max-width: 70ch; padding-left: 1.2em">
      <li>Read one or two lessons a day and do each topic test until you score 86%+ (the junction turns green).</li>
      <li>Learn the signs in the Signs section — use flashcards, then the sign quiz.</li>
      <li>Fix your mistakes list every day.</li>
      <li>Take a full mock test every few days. When you pass three in a row with 45+, book the test.</li>
      <li>Practise hazard perception with the official DVSA clips.</li>
    </ol>
  </section>
</template>
