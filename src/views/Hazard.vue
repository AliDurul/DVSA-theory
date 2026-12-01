<script setup>
import { ref } from 'vue'
import { progress } from '../composables/useProgress.js'
import QuizRunner from '../components/QuizRunner.vue'

const window5 = [
  { pts: 5, label: 'Earliest — hazard starts to develop' },
  { pts: 4, label: '' },
  { pts: 3, label: '' },
  { pts: 2, label: '' },
  { pts: 1, label: '' },
  { pts: 0, label: 'Too late' }
]

const clues = [
  ['A ball rolls into the road — a child may follow.', 'Yola top yuvarlanıyor — arkasından çocuk gelebilir.'],
  ['A pedestrian at the kerb looks towards you, then steps off.', 'Kaldırımdaki yaya size bakıyor, sonra yola iniyor.'],
  ['A parked car\'s brake or reversing lights come on, or a driver is in the seat.', 'Park etmiş aracın fren/geri lambası yanıyor veya sürücü koltukta.'],
  ['A cyclist looks over their shoulder before moving out.', 'Bisikletli yola açılmadan önce omzunun üzerinden bakıyor.'],
  ['A vehicle approaches a give-way line too fast to stop.', 'Bir araç yol ver çizgisine duramayacak hızla yaklaşıyor.'],
  ['A bus indicates to pull out from a stop.', 'Otobüs duraktan çıkmak için sinyal veriyor.'],
  ['An oncoming vehicle starts to overtake into your path.', 'Karşıdan gelen araç sizin şeridinize girerek sollamaya başlıyor.'],
  ['A horse rider or animals appear on a country lane.', 'Kırsal yolda atlı veya hayvanlar beliriyor.']
]

const scenarios = [
  { id: 'hp01', topic: 'hazard-awareness', q: 'You are driving along a residential street with parked cars on both sides. A football bounces out from between two cars. What is the developing hazard?', o: ['A child may run out after the ball', 'The ball may damage your car', 'The parked cars may move', 'There is no hazard'], a: 0,
    en: 'The ball is a clue. The developing hazard is the child who may chase it — click as soon as you see the ball, slow down and be ready to stop.', tr: 'Top bir ipucudur. Gelişen tehlike onu kovalayabilecek çocuktur — topu görür görmez tıklayın, yavaşlayın ve durmaya hazır olun.' },
  { id: 'hp02', topic: 'hazard-awareness', q: 'On a country road you see a sign for a riding school and then a horse rider ahead. What should you do?', o: ['Slow down, be ready to stop and pass wide and slow if safe', 'Sound your horn to warn the rider', 'Keep your speed — horses move aside', 'Overtake quickly before a bend'], a: 0,
    en: 'Horses can be startled. Slow down well before you reach them and pass at no more than 10 mph, 2 m away.', tr: 'Atlar ürkebilir. Onlara ulaşmadan yavaşlayın ve en fazla 10 mil/saatle, 2 m mesafeyle geçin.' },
  { id: 'hp03', topic: 'hazard-awareness', q: 'You approach a zebra crossing. A woman with a pushchair is walking towards it, looking at the traffic. When does the hazard start to develop?', o: ['When she shows she intends to cross', 'Only when she is in the middle of the crossing', 'When she reaches the other side', 'Never — the crossing is clear'], a: 0,
    en: 'The hazard develops as soon as it becomes clear she will cross. Early action earns the highest score.', tr: 'Tehlike, karşıya geçeceği belli olduğu anda gelişmeye başlar. Erken tepki en yüksek puanı getirir.' },
  { id: 'hp04', topic: 'hazard-awareness', q: 'In the hazard perception test, what happens if you click repeatedly or in a pattern throughout a clip?', o: ['You score zero for that clip', 'You get the maximum score', 'The test pauses', 'Nothing — extra clicks are ignored'], a: 0,
    en: 'Clicking continuously or in a rhythm is detected and scores 0 for that clip. Click when you see a hazard starting, and once or twice more as it develops.', tr: 'Sürekli veya ritimli tıklama tespit edilir ve o klipten 0 puan alırsınız. Tehlikenin başladığını görünce, gelişirken bir-iki kez daha tıklayın.' },
  { id: 'hp05', topic: 'hazard-awareness', q: 'You are driving on a dual carriageway. A car on the slip road is accelerating to join. What is the hazard?', o: ['It may move into your lane — be ready to adjust speed or move over if safe', 'It will stop at the end of the slip road', 'It has priority over you', 'There is no hazard on dual carriageways'], a: 0,
    en: 'Joining traffic may not find a gap. Check your mirrors and adjust your speed or position to help it merge safely.', tr: 'Katılan araç boşluk bulamayabilir. Aynaya bakın, güvenle katılabilmesi için hızınızı veya konumunuzu ayarlayın.' },
  { id: 'hp06', topic: 'hazard-awareness', q: 'A lorry is waiting to turn out of a side road on your left. It begins to move forward. What should you do?', o: ['Slow down and be ready to stop — it may pull out in front of you', 'Sound your horn and keep going', 'Speed up to pass before it emerges', 'Flash your headlights to let it out'], a: 0,
    en: 'A vehicle starting to move at a junction is a developing hazard. Ease off and cover the brake.', tr: 'Kavşakta hareket etmeye başlayan araç gelişen bir tehlikedir. Gazı bırakıp frene hazır olun.' },
  { id: 'hp07', topic: 'hazard-awareness', q: 'You are approaching a bend at night on an unlit road. The glow of headlights appears beyond the hedge. What should you do?', o: ['Dip your headlights and keep well to the left', 'Switch to main beam', 'Move to the centre of the road', 'Speed up through the bend'], a: 0,
    en: 'Light beyond a bend means an oncoming vehicle. Dip your lights to avoid dazzling the driver and keep left.', tr: 'Virajın ardındaki ışık karşıdan gelen aracı gösterir. Sürücüyü kamaştırmamak için kısa fara geçin ve solda kalın.' },
  { id: 'hp08', topic: 'hazard-awareness', q: 'An ice cream van is parked ahead with its chimes playing. What is the most likely hazard?', o: ['Children crossing to or from the van', 'The van driving off quickly', 'Noise distracting you', 'Queues of cars'], a: 0,
    en: 'Children focus on the van, not the traffic. Slow right down and be ready to stop.', tr: 'Çocuklar trafiğe değil dondurma arabasına odaklanır. Çok yavaşlayın ve durmaya hazır olun.' }
]

const practising = ref(false)
const run = ref(0)
</script>

<template>
  <div v-if="!practising">
    <h1>Hazard perception · Tehlike algısı</h1>
    <p class="muted" style="max-width: 66ch">
      The second part of the theory test: 14 video clips (CGI, everyday road scenes). You click when you see a hazard developing. Pass mark 44 out of 75. ·
      Sınavın ikinci bölümü: 14 video klip. Gelişen bir tehlikeyi gördüğünüzde tıklarsınız. Geçme notu 75'te 44.
    </p>

    <section class="section panel">
      <h2>How each hazard is scored · Puanlama</h2>
      <p class="small">A developing hazard is something that would make you change speed or direction. There is a scoring window: the earlier you click inside it, the more points (5 to 1). Before the window: nothing. After: 0.</p>
      <p v-if="progress.lang !== 'en'" class="small muted">Gelişen tehlike, hızınızı veya yönünüzü değiştirmenizi gerektiren durumdur. Bir puanlama penceresi vardır: içinde ne kadar erken tıklarsanız o kadar çok puan (5'ten 1'e). Pencereden önce: puan yok. Sonra: 0.</p>
      <div class="scroll">
        <div style="display: grid; grid-template-columns: repeat(6, minmax(52px, 1fr)); gap: 4px; margin-top: 12px; min-width: 340px">
          <div v-for="w in window5" :key="w.pts" :style="{ background: w.pts ? `color-mix(in srgb, var(--green) ${w.pts * 18}%, var(--panel-2))` : 'var(--red-soft)', color: w.pts >= 3 ? '#fff' : 'var(--ink)', borderRadius: '6px', padding: '14px 6px', textAlign: 'center' }">
            <b class="num" style="font-size: 26px">{{ w.pts }}</b>
            <div class="small">{{ w.pts ? 'points' : 'late' }}</div>
          </div>
        </div>
        <div class="row between small muted" style="min-width: 340px; margin-top: 4px"><span>← hazard begins</span><span>time →</span></div>
      </div>
    </section>

    <section class="section grid cols-2">
      <div class="card">
        <h3>The rules of the clips · Kurallar</h3>
        <ul class="small" style="padding-left: 1.1em">
          <li>14 clips; 13 have one scoreable hazard and 1 has two → 15 hazards × 5 = 75 points.</li>
          <li>You cannot go back, review or change your answer.</li>
          <li>Clicking constantly or in a pattern scores 0 for that clip.</li>
          <li>A flag appears at the bottom each time you click.</li>
          <li>You pass both parts on the same day — if you fail one, you retake both.</li>
          <li v-if="progress.lang !== 'en'" class="muted">14 klip, toplam 15 tehlike, en fazla 75 puan. Geri dönülemez. Sürekli tıklamak 0 puan getirir. İki bölüm aynı gün geçilmeli.</li>
        </ul>
      </div>
      <div class="card">
        <h3>How to click well · Nasıl tıklanır</h3>
        <ul class="small" style="padding-left: 1.1em">
          <li>Scan the whole screen: far ahead, both sides, mirrors.</li>
          <li>Click once when you first notice a potential hazard, then once or twice more as it starts to develop.</li>
          <li>Ask yourself: "Would I slow down, stop or steer if I were driving?" If yes — click.</li>
          <li>Practise with the official DVSA hazard perception clips (see Sources).</li>
          <li v-if="progress.lang !== 'en'" class="muted">Tüm ekranı tarayın. İlk fark ettiğinizde bir kez, geliştikçe bir-iki kez daha tıklayın. "Sürüyor olsam yavaşlar mıydım?" Evetse tıklayın.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2>Clues that a hazard is developing · İpuçları</h2>
      <div class="grid cols-2">
        <div v-for="(c, i) in clues" :key="i" class="card small">
          <b>{{ c[0] }}</b>
          <div v-if="progress.lang !== 'en'" class="muted">{{ c[1] }}</div>
        </div>
      </div>
    </section>

    <section class="section panel">
      <h2>Scenario practice · Senaryo alıştırması</h2>
      <p class="small">{{ scenarios.length }} written scenarios that train you to spot when a hazard starts to develop. · Tehlikenin ne zaman geliştiğini fark etmeyi öğreten yazılı senaryolar.</p>
      <button class="btn" @click="practising = true; run++">Start scenarios · Başla</button>
    </section>
  </div>
  <QuizRunner v-else :key="run" :questions="scenarios" title="Hazard scenarios" @restart="practising = false" />
</template>
