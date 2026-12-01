<script setup>
import { progress } from '../composables/useProgress.js'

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
  { type: 'Cars & motorcycles', tr: 'Otomobil ve motosiklet', v: [30, 60, 70, 70] },
  { type: 'Cars towing caravans or trailers', tr: 'Karavan/römork çeken otomobil', v: [30, 50, 60, 60] },
  { type: 'Buses, coaches, minibuses (≤12 m)', tr: 'Otobüs, minibüs (≤12 m)', v: [30, 50, 60, 70] },
  { type: 'Goods vehicles ≤7.5 t', tr: 'Yük aracı ≤7,5 t', v: [30, 50, 60, 70] },
  { type: 'Goods vehicles >7.5 t (England & Wales)', tr: 'Yük aracı >7,5 t (İngiltere ve Galler)', v: [30, 50, 60, 60] }
]

const numbers = [
  ['1.6 mm', 'minimum tyre tread', 'asgari lastik diş derinliği'],
  ['2 s / 4 s', 'gap: dry / wet', 'takip mesafesi: kuru / ıslak'],
  ['10×', 'stopping distance on ice', 'buzda durma mesafesi'],
  ['100 m', 'use fog lights below this visibility', 'bu görüşün altında sis farı'],
  ['20 m', 'read a number plate (eyesight)', 'plaka okuma mesafesi'],
  ['10 m', 'no parking this close to a junction', 'kavşağa bu mesafede park yok'],
  ['45 m', 'warning triangle behind a breakdown', 'üçgen reflektör mesafesi'],
  ['4.5 m', 'maximum tow-rope length', 'azami çekme halatı'],
  ['1.5 m / 2 m', 'room for a cyclist / a horse', 'bisikletli / at için mesafe'],
  ['10 mph', 'max speed passing a horse', 'atı geçerken azami hız'],
  ['8 mph', 'mobility scooter on the road', 'yolda engelli scooterı'],
  ['11.30 pm–7 am', 'no horn in built-up areas', 'yerleşim yerinde korna yasağı'],
  ['7 days', 'produce documents to police', 'belgeleri polise ibraz'],
  ['24 hours', 'report an injury collision', 'yaralanmalı kazayı bildir'],
  ['3 years', 'first MOT; supervisor\'s full licence', 'ilk MOT; gözetmenin ehliyet süresi'],
  ['21', 'minimum age of a supervisor', 'gözetmenin asgari yaşı'],
  ['6 points / 2 years', 'new driver loses licence', 'yeni sürücü ehliyet kaybı'],
  ['35 µg', 'breath alcohol limit (Scotland 22)', 'nefes alkol sınırı (İskoçya 22)'],
  ['12 yrs / 135 cm', 'child seat until', 'çocuk koltuğu sınırı'],
  ['100–120 /min', 'CPR compression rate', 'CPR basma hızı']
]
</script>

<template>
  <h1>Exam guide &amp; tables · Sınav rehberi</h1>

  <section class="grid cols-2" style="margin-top: 8px">
    <div class="panel">
      <h2>Part 1: multiple choice</h2>
      <div class="stats" style="margin: 10px 0; grid-template-columns: repeat(3, minmax(0, 1fr))">
        <div class="stat"><b class="num">50</b><span>questions</span></div>
        <div class="stat"><b class="num">57</b><span>minutes</span></div>
        <div class="stat"><b class="num">43</b><span>to pass</span></div>
      </div>
      <p class="small">Some questions are based on a short video case study. You can flag questions and return to them. A practice session of a few questions is offered first.</p>
      <p v-if="progress.lang !== 'en'" class="small muted">Bazı sorular kısa bir video vaka çalışmasına dayanır. Soruları işaretleyip geri dönebilirsiniz. Başta kısa bir deneme bölümü vardır.</p>
    </div>
    <div class="panel">
      <h2>Part 2: hazard perception</h2>
      <div class="stats" style="margin: 10px 0; grid-template-columns: repeat(3, minmax(0, 1fr))">
        <div class="stat"><b class="num">14</b><span>clips</span></div>
        <div class="stat"><b class="num">75</b><span>max points</span></div>
        <div class="stat"><b class="num">44</b><span>to pass</span></div>
      </div>
      <p class="small">You must pass both parts in the same sitting. Your result is given at the test centre. · İki bölümü aynı oturumda geçmelisiniz; sonuç sınav merkezinde verilir.</p>
      <router-link to="/hazard" class="small">How hazard perception is scored →</router-link>
    </div>
  </section>

  <section class="section">
    <h2>On the day · Sınav günü</h2>
    <div class="grid cols-2">
      <ul class="card small" style="padding-left: 2em; margin: 0">
        <li>Book on GOV.UK ("Book your theory test"). The car test fee is £23 — check GOV.UK for the current price.</li>
        <li>Take your UK photocard driving licence (provisional). Without it you cannot sit the test and lose the fee.</li>
        <li>The test is in English (or Welsh). You can ask for an English voiceover, extra time or other support when booking if you have a reading difficulty or disability.</li>
        <li>Your pass certificate lasts 2 years — pass the practical test within that time.</li>
      </ul>
      <ul class="card small muted" style="padding-left: 2em; margin: 0" v-if="progress.lang !== 'en'">
        <li>GOV.UK üzerinden "Book your theory test" ile randevu alın. Araba sınav ücreti 23 £ — güncel fiyatı GOV.UK'den kontrol edin.</li>
        <li>Fotoğraflı İngiltere geçici ehliyetinizi götürün. Yoksa sınava giremez, ücreti kaybedersiniz.</li>
        <li>Sınav İngilizce (veya Galce). Okuma güçlüğü veya engel durumunda randevuda İngilizce seslendirme ve ek süre isteyebilirsiniz. Türkçe dil seçeneği yoktur.</li>
        <li>Teori belgesi 2 yıl geçerlidir — pratik sınavı bu sürede geçmelisiniz.</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <h2>Stopping distances · Durma mesafeleri</h2>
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
    <h2>National speed limits (mph) · Hız sınırları</h2>
    <div class="scroll">
      <table>
        <thead>
          <tr><th>Vehicle</th><th>Built-up</th><th>Single carriageway</th><th>Dual carriageway</th><th>Motorway</th></tr>
        </thead>
        <tbody>
          <tr v-for="l in limits" :key="l.type">
            <td>{{ l.type }}<div v-if="progress.lang !== 'en'" class="small muted">{{ l.tr }}</div></td>
            <td v-for="(v, i) in l.v" :key="i" class="num"><b>{{ v }}</b></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="small muted">Built-up area = street lights, normally 30 mph unless signs say otherwise. Speed limits are a maximum, not a target.</p>
  </section>

  <section class="section">
    <h2>Numbers to remember · Akılda tutulacak sayılar</h2>
    <div class="grid cols-3">
      <div v-for="n in numbers" :key="n[0] + n[1]" class="card" style="padding: 12px 14px">
        <b class="num" style="font-size: 20px; color: var(--blue)">{{ n[0] }}</b>
        <div class="small">{{ n[1] }}</div>
        <div v-if="progress.lang !== 'en'" class="small muted">{{ n[2] }}</div>
      </div>
    </div>
  </section>

  <section class="section">
    <h2>Study plan · Çalışma planı</h2>
    <ol class="small" style="max-width: 70ch; padding-left: 1.2em">
      <li>Read one or two lessons a day and do each topic test until you score 86%+ (the junction turns green). · Günde 1–2 konu okuyun, her konu testinde %86+ alana kadar çalışın.</li>
      <li>Learn the signs in the Signs section — use flashcards, then the sign quiz. · İşaretleri kartlarla öğrenin, sonra testi çözün.</li>
      <li>Fix your mistakes list every day. · Hatalar listesini her gün temizleyin.</li>
      <li>Take a full mock test every few days. When you pass three in a row with 45+, book the test. · Birkaç günde bir tam deneme çözün; üst üste üç kez 45+ alınca sınava girin.</li>
      <li>Practise hazard perception with the official DVSA clips. · Tehlike algısını resmi DVSA klipleriyle çalışın.</li>
    </ol>
  </section>
</template>
