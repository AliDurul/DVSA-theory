// Lessons 1–7. Each text item is [English, Turkish].
// Based on The Highway Code (rule numbers in `hc`) and DVSA theory test topics.
export default {
  alertness: {
    intro: ['Alertness means concentrating, observing and anticipating. Most collisions happen because a driver did not see or did not expect a hazard.', 'Dikkat; odaklanmak, gözlemlemek ve önceden tahmin etmek demektir. Çoğu kaza, sürücünün tehlikeyi görmemesi veya beklememesi yüzünden olur.'],
    sections: [
      { h: ['Observation: mirrors and blind spots', 'Gözlem: aynalar ve kör noktalar'], hc: '159–161',
        p: [
          ['Use the Mirrors – Signal – Manoeuvre (MSM) routine before moving off, changing lanes, turning, slowing or stopping.', 'Hareket etmeden, şerit değiştirmeden, dönmeden, yavaşlamadan veya durmadan önce Ayna – Sinyal – Manevra (MSM) sırasını uygulayın.'],
          ['Mirrors do not show everything. Before moving off or changing lanes, look over your shoulder into the blind spot.', 'Aynalar her şeyi göstermez. Hareket etmeden veya şerit değiştirmeden önce omzunuzun üzerinden kör noktaya bakın.'],
          ['Windscreen pillars can hide a cyclist, motorcyclist or pedestrian at junctions and roundabouts — move your head to look around them.', 'Ön cam direkleri kavşakta bisikletli, motosikletli veya yayayı gizleyebilir — başınızı oynatarak etrafından bakın.'],
          ['At junctions with a poor view, creep forward slowly ("peep and creep") until you can see properly.', 'Görüşü kısıtlı kavşaklarda iyice görene kadar yavaşça ilerleyin ("bak ve süzül").']
        ] },
      { h: ['Distractions', 'Dikkat dağıtıcılar'], hc: '148–150',
        p: [
          ['It is illegal to hold a phone or sat-nav while driving — even when stopped in traffic. Penalty: 6 points and £200. New drivers lose their licence at 6 points.', 'Sürerken — trafikte dururken bile — telefon veya navigasyonu elde tutmak yasaktır. Ceza: 6 puan ve 200 £. Yeni sürücü 6 puanda ehliyetini kaybeder.'],
          ['Hands-free is legal but still distracting. If a call comes in, let it go to voicemail and stop somewhere safe to call back.', 'Eller serbest kullanım yasal ama yine de dikkat dağıtır. Çağrıyı sesli mesaja bırakın, güvenli bir yerde durup geri arayın.'],
          ['Set your sat-nav, radio and climate before you set off. Eating, drinking, loud music and passengers can all distract you.', 'Navigasyonu, radyoyu ve klimayı yola çıkmadan ayarlayın. Yemek, içmek, yüksek müzik ve yolcular dikkatinizi dağıtabilir.']
        ] },
      { h: ['Tiredness', 'Yorgunluk'], hc: '91',
        p: [
          ['Plan a break of at least 15 minutes every 2 hours. The riskiest times are early morning, mid-afternoon and late at night.', 'Her 2 saatte en az 15 dakikalık mola planlayın. En riskli saatler sabah erken, öğleden sonra ve gece geç saatlerdir.'],
          ['If you feel sleepy, stop somewhere safe. On a motorway, leave at the next exit or services — never stop on the hard shoulder to rest.', 'Uykunuz gelirse güvenli bir yerde durun. Otoyolda bir sonraki çıkış veya tesisten ayrılın — dinlenmek için asla emniyet şeridinde durmayın.'],
          ['Fresh air helps only for a short time. Two caffeine drinks and a 15-minute nap are recommended.', 'Temiz hava kısa süre işe yarar. İki kafeinli içecek ve 15 dakikalık kestirme önerilir.']
        ] },
      { h: ['Anticipation', 'Önceden tahmin'],
        p: [
          ['Scan far ahead, to the sides and behind. Look for clues: brake lights, a ball in the road, a bus at a stop, feet under parked cars.', 'Uzağa, yanlara ve arkaya bakın. İpuçlarını arayın: fren lambaları, yoldaki top, duraktaki otobüs, park etmiş araçların altındaki ayaklar.'],
          ['Slow down for hump bridges, bends and hill crests — you cannot see what is beyond them.', 'Kambur köprü, viraj ve tepe üstlerinde yavaşlayın — arkasını göremezsiniz.'],
          ['Before slowing down, check your mirrors so you know how the traffic behind will be affected.', 'Yavaşlamadan önce aynaya bakın ki arkadaki trafiğin nasıl etkileneceğini bilin.']
        ] },
      { h: ['Lights and the horn', 'Farlar ve korna'], hc: '110–112',
        p: [
          ['Flashing your headlights only means "I am here". Never use it as an instruction, and never assume it is one.', 'Selektör sadece "buradayım" demektir. Asla talimat olarak kullanmayın ve öyle algılamayın.'],
          ['When dazzled at night, slow down or stop. Do not retaliate with main beam.', 'Gece gözünüz kamaşırsa yavaşlayın veya durun. Uzun farla karşılık vermeyin.']
        ] }
    ],
    keyFacts: [
      ['MSM: Mirrors – Signal – Manoeuvre', 'MSM: Ayna – Sinyal – Manevra'],
      ['Hand-held phone: 6 points + £200', 'Elde telefon: 6 puan + 200 £'],
      ['Break: 15 minutes every 2 hours', 'Mola: her 2 saatte 15 dakika'],
      ['Overtaking a cyclist: at least 1.5 m at up to 30 mph', 'Bisikletliyi sollama: 30 mil/saate kadar en az 1,5 m']
    ],
    tip: ['In the test, the safest answer is usually the one where you look again, slow down or wait.', 'Sınavda en güvenli cevap genellikle tekrar bakmak, yavaşlamak veya beklemek olandır.'],
    signs: []
  },

  attitude: {
    intro: ['Attitude is about patience, courtesy and responsibility. A good attitude reduces risk for you and for everyone around you.', 'Tutum; sabır, nezaket ve sorumlulukla ilgilidir. İyi bir tutum hem sizin hem de etrafınızdakilerin riskini azaltır.'],
    sections: [
      { h: ['The hierarchy of road users', 'Yol kullanıcıları hiyerarşisi'], hc: 'H1–H3',
        p: [
          ['Since 2022 The Highway Code says those who can cause the greatest harm have the greatest responsibility. Drivers must look out for pedestrians, cyclists and horse riders.', '2022\'den beri Highway Code, en çok zarar verebilecek olanların en büyük sorumluluğu taşıdığını söyler. Sürücüler yaya, bisikletli ve atlılara dikkat etmelidir.'],
          ['At a junction, give way to pedestrians crossing or waiting to cross the road you are turning into.', 'Kavşakta, döneceğiniz yolda karşıya geçen veya geçmeyi bekleyen yayalara yol verin.'],
          ['Do not cut across cyclists, horse riders or horse-drawn vehicles going straight ahead when you turn.', 'Dönerken düz giden bisikletli, atlı veya at arabasının önünü kesmeyin.']
        ] },
      { h: ['Following distance and tailgating', 'Takip mesafesi ve yakın takip'], hc: '126',
        p: [
          ['Keep at least a two-second gap on fast roads. Tailgating is dangerous and intimidating.', 'Hızlı yollarda en az iki saniyelik mesafe bırakın. Yakın takip tehlikeli ve korkutucudur.'],
          ['If someone tailgates you, do not brake-test them. Gradually increase the gap in front so you can slow down more gently if needed.', 'Biri sizi yakından takip ederse fren yaparak onu test etmeyin. Öndeki mesafeyi yavaşça artırın ki gerekirse daha yumuşak yavaşlayabilin.']
        ] },
      { h: ['Courtesy and patience', 'Nezaket ve sabır'], hc: '147, 168–169',
        p: [
          ['When being overtaken, keep a steady course and do not speed up. Ease off if needed to let the vehicle pull in.', 'Sollanırken düz gidin ve hızlanmayın. Gerekirse yavaşlayıp aracın önünüze geçmesine izin verin.'],
          ['If you are driving slowly and a queue builds up, pull in where it is safe and let traffic pass.', 'Yavaş gidiyorsanız ve kuyruk oluştuysa güvenli bir yerde kenara çekip trafiğe yol verin.'],
          ['Be patient with learners, new drivers, older drivers and anyone who makes a mistake. Avoid eye contact with aggressive drivers.', 'Öğrencilere, yeni sürücülere, yaşlılara ve hata yapan herkese karşı sabırlı olun. Agresif sürücülerle göz teması kurmayın.'],
          ['Do not wave pedestrians or other drivers out — you may be leading them into danger.', 'Yayalara veya diğer sürücülere geçmeleri için el sallamayın — onları tehlikeye yönlendirebilirsiniz.']
        ] },
      { h: ['Emergency and special vehicles', 'Acil ve özel araçlar'], hc: '219',
        p: [
          ['Blue lights: police, fire, ambulance, and others such as coastguard. Green flashing: a doctor on call. Amber: slow-moving vehicle.', 'Mavi ışık: polis, itfaiye, ambulans ve sahil güvenlik gibi. Yeşil yanıp sönen: acil çağrıdaki doktor. Turuncu: yavaş araç.'],
          ['Let emergency vehicles pass when it is safe and legal. Do not go through red lights, mount the pavement dangerously or brake harshly.', 'Acil araçlara güvenli ve yasal olduğunda yol verin. Kırmızıda geçmeyin, kaldırıma tehlikeli şekilde çıkmayın, sert fren yapmayın.'],
          ['Give way to buses pulling out from stops when safe. Trams cannot steer — never stop on tram lines.', 'Duraktan çıkan otobüslere güvenliyse yol verin. Tramvaylar direksiyon kıramaz — tramvay rayında asla durmayın.']
        ] },
      { h: ['Horses and the horn', 'Atlar ve korna'], hc: '112, 215',
        p: [
          ['Pass horses at no more than 10 mph and leave at least 2 metres. Never sound your horn or rev near them.', 'Atların yanından en fazla 10 mil/saatle ve en az 2 metre mesafeyle geçin. Yakınlarında korna çalmayın, motoru kükretmeyin.'],
          ['Use the horn only to warn of your presence. Not when stationary, and not in a built-up area between 11.30 pm and 7 am.', 'Kornayı sadece varlığınızı bildirmek için kullanın. Dururken ve yerleşim yerinde 23.30–07.00 arasında kullanmayın.']
        ] },
      { h: ['Advanced stop lines', 'İleri durma çizgileri'], hc: '178',
        p: [
          ['Some traffic lights have a second stop line with a box for cyclists. Stop at the first line. If the lights change after you crossed the first line, stop at the second.', 'Bazı ışıklarda bisikletliler için kutu ve ikinci durma çizgisi vardır. İlk çizgide durun. Işık siz ilk çizgiyi geçtikten sonra değişirse ikincide durun.']
        ] }
    ],
    keyFacts: [
      ['Pass horses: under 10 mph, 2 m away', 'Atı geçmek: 10 mil/saat altında, 2 m mesafe'],
      ['Horn ban: 11.30 pm – 7 am in built-up areas', 'Korna yasağı: yerleşim yerinde 23.30 – 07.00'],
      ['Green flashing light = doctor', 'Yeşil yanıp sönen ışık = doktor'],
      ['Being overtaken: never speed up', 'Sollanırken: asla hızlanma']
    ],
    tip: ['Answers that show anger, hurry or "teaching someone a lesson" are always wrong.', 'Öfke, acele veya "ders verme" içeren cevaplar her zaman yanlıştır.'],
    signs: []
  },

  'safety-vehicle': {
    intro: ['Your vehicle must be roadworthy. You are responsible for its condition, its emissions and the safety of your passengers.', 'Aracınız yola uygun olmalıdır. Aracın durumundan, emisyonundan ve yolcuların güvenliğinden siz sorumlusunuz.'],
    sections: [
      { h: ['Tyres', 'Lastikler'],
        p: [
          ['Legal minimum tread for cars: 1.6 mm across the central three-quarters of the tread, around the whole circumference.', 'Arabalar için yasal asgari diş derinliği: diş genişliğinin ortadaki dörtte üçünde, tüm çevre boyunca 1,6 mm.'],
          ['Check pressures when tyres are cold. Under-inflation increases fuel use, makes steering heavy and wears tyre edges.', 'Basıncı lastikler soğukken ölçün. Düşük basınç yakıt tüketimini artırır, direksiyonu ağırlaştırır ve kenarları aşındırır.'],
          ['Look for cuts, bulges and uneven wear. Uneven wear can mean faulty brakes, suspension or wheel alignment.', 'Kesik, şişlik ve düzensiz aşınma arayın. Düzensiz aşınma fren, süspansiyon veya rot ayarı arızası olabilir.']
        ] },
      { h: ['Checks and warning signs', 'Kontroller ve uyarı belirtileri'],
        p: [
          ['Regularly check: engine oil, coolant, brake fluid, screenwash, lights, tyres. Remember "POWDER": Petrol, Oil, Water, Damage, Electrics, Rubber.', 'Düzenli kontrol edin: motor yağı, antifriz, fren hidroliği, cam suyu, lambalar, lastikler. "POWDER" kuralı: Yakıt, Yağ, Su, Hasar, Elektrik, Lastik.'],
          ['Steering wheel vibrates → wheels out of balance. Car pulls when braking → brake fault. Car keeps bouncing → worn shock absorbers.', 'Direksiyon titriyor → balans bozuk. Frenlerken araç çekiyor → fren arızası. Araç zıplamaya devam ediyor → amortisör aşınmış.'],
          ['A red warning light (oil pressure, brakes) means stop safely as soon as possible.', 'Kırmızı uyarı ışığı (yağ basıncı, fren) en kısa sürede güvenle durmanız gerektiğini gösterir.']
        ] },
      { h: ['Seat belts, head restraints and children', 'Emniyet kemeri, koltuk başlığı ve çocuklar'], hc: '99–102',
        p: [
          ['The driver is responsible for passengers under 14 wearing a seat belt or using the correct child restraint.', '14 yaş altı yolcuların emniyet kemeri veya uygun çocuk koltuğu kullanmasından sürücü sorumludur.'],
          ['Children must use a child seat until they are 12 years old or 135 cm tall, whichever comes first.', 'Çocuklar 12 yaşına veya 135 cm boyuna (hangisi önce gelirse) kadar çocuk koltuğu kullanmalıdır.'],
          ['Never put a rear-facing baby seat in front of an active airbag.', 'Arkaya bakan bebek koltuğunu asla aktif hava yastığının önüne koymayın.'],
          ['Adjust the head restraint so its top is level with the top of your ears or eyes, close to your head — this prevents whiplash.', 'Koltuk başlığının üstünü kulak veya göz hizasına, başınıza yakın ayarlayın — bu boyun incinmesini önler.']
        ] },
      { h: ['The environment and fuel economy', 'Çevre ve yakıt ekonomisi'], hc: '123',
        p: [
          ['Drive smoothly, plan ahead, change up early, keep tyres correctly inflated and remove empty roof racks.', 'Yumuşak sürün, önceden planlayın, erken vites büyütün, lastik basıncını doğru tutun, boş tavan bagajını çıkarın.'],
          ['Switch off the engine if stationary for a while. Do not rev unnecessarily. Avoid very short journeys.', 'Uzun süre beklerken motoru kapatın. Gereksiz gaz vermeyin. Çok kısa yolculuklardan kaçının.'],
          ['A catalytic converter reduces harmful exhaust gases. Take old oil and batteries to a local authority site.', 'Katalitik konvertör zararlı egzoz gazlarını azaltır. Eski yağ ve aküleri belediye geri dönüşüm noktasına götürün.']
        ] },
      { h: ['Lights, parking and security', 'Lambalar, park ve güvenlik'], hc: '116, 239, 249',
        p: [
          ['Hazard warning lights: when stopped and causing an obstruction, or briefly on a motorway/dual carriageway to warn of a hazard ahead. Never as an excuse for illegal parking.', 'Dörtlüler: durup engel oluşturduğunuzda veya otoyol/bölünmüş yolda ilerideki tehlikeyi kısa süre bildirmek için. Asla kurala aykırı park bahanesi olarak değil.'],
          ['At night on roads with a limit over 30 mph, park with sidelights on. Never park facing against the traffic at night.', 'Gece, sınırı 30 milin üzerindeki yollarda park lambaları açık park edin. Gece asla trafiğe ters yönde park etmeyin.'],
          ['Lock the car, take the keys, and hide valuables. An immobiliser and visible security reduce theft.', 'Aracı kilitleyin, anahtarı alın, değerli eşyaları gizleyin. İmmobilizer ve görünür güvenlik önlemleri hırsızlığı azaltır.']
        ] }
    ],
    keyFacts: [
      ['Tyre tread: 1.6 mm minimum', 'Lastik diş derinliği: en az 1,6 mm'],
      ['Child seat until 12 years or 135 cm', 'Çocuk koltuğu: 12 yaş veya 135 cm\'ye kadar'],
      ['Driver responsible for under-14s', '14 yaş altından sürücü sorumlu'],
      ['Check tyre pressure when cold', 'Lastik basıncını soğukken ölç']
    ],
    tip: ['If a question describes a symptom (vibration, pulling, bouncing), match it to the part: balance, brakes, shock absorbers.', 'Soru bir belirti anlatıyorsa (titreşim, çekme, zıplama) parçayla eşleştirin: balans, fren, amortisör.'],
    signs: []
  },

  'safety-margins': {
    intro: ['Safety margins are the space and time you leave so you can stop or react. They must grow with speed and with bad weather.', 'Güvenlik payı, durabilmek veya tepki verebilmek için bıraktığınız mesafe ve zamandır. Hız ve kötü hava ile birlikte artmalıdır.'],
    sections: [
      { h: ['Stopping distances', 'Durma mesafeleri'], hc: '126',
        p: [
          ['Overall stopping distance = thinking distance + braking distance. The table on the Exam guide page shows every speed.', 'Toplam durma mesafesi = düşünme mesafesi + fren mesafesi. Sınav rehberi sayfasındaki tablo tüm hızları gösterir.'],
          ['Thinking distance in metres is about 3 × (speed ÷ 10): 30 mph → 9 m, 70 mph → 21 m.', 'Düşünme mesafesi metre olarak yaklaşık 3 × (hız ÷ 10): 30 mil → 9 m, 70 mil → 21 m.'],
          ['Typical totals: 20 mph 12 m · 30 mph 23 m · 40 mph 36 m · 50 mph 53 m · 60 mph 73 m · 70 mph 96 m.', 'Tipik toplamlar: 20 mil 12 m · 30 mil 23 m · 40 mil 36 m · 50 mil 53 m · 60 mil 73 m · 70 mil 96 m.']
        ] },
      { h: ['The two-second rule', 'İki saniye kuralı'], hc: '126, 227, 230',
        p: [
          ['On fast roads leave at least a two-second gap. In the wet, at least four seconds (double). On ice, braking distances can be up to ten times longer.', 'Hızlı yollarda en az iki saniye bırakın. Islakta en az dört saniye (iki katı). Buzda fren mesafesi on kata kadar uzayabilir.'],
          ['In tunnels and in queues of traffic the same principle applies: leave space to stop.', 'Tünellerde ve kuyrukta aynı ilke geçerlidir: durabilecek kadar mesafe bırakın.']
        ] },
      { h: ['Rain, ice, snow and fog', 'Yağmur, buz, kar ve sis'], hc: '226–237',
        p: [
          ['Aquaplaning: the steering suddenly feels light. Ease off the accelerator; do not brake or steer sharply.', 'Aquaplaning (su kayması): direksiyon aniden hafifler. Gazı bırakın; sert fren veya direksiyon yapmayın.'],
          ['On ice the steering feels light and tyres are quiet. In snow, move off in the highest gear possible and be gentle with all controls.', 'Buzda direksiyon hafifler ve lastikler sessizleşir. Karda mümkün olan en yüksek viteste kalkın, tüm kumandaları yumuşak kullanın.'],
          ['Fog: dipped headlights; use fog lights when visibility is below 100 m and switch them off when it improves.', 'Sis: kısa farlar; görüş 100 m\'nin altındaysa sis farları, düzelince kapatın.'],
          ['After a flood or ford, drive slowly and test your brakes.', 'Su baskını veya su geçidinden sonra yavaş gidin ve frenleri deneyin.']
        ] },
      { h: ['Skids, ABS and hills', 'Kayma, ABS ve yokuşlar'], hc: '119–122',
        p: [
          ['Skids are mainly caused by the driver: too fast, harsh braking, harsh steering or harsh acceleration.', 'Kaymaya çoğunlukla sürücü neden olur: aşırı hız, ani fren, ani direksiyon veya ani gaz.'],
          ['If the rear skids to the right, steer right (into the skid). Ease off the accelerator.', 'Arka sağa kayıyorsa direksiyonu sağa çevirin (kayma yönüne). Gazı bırakın.'],
          ['ABS stops the wheels locking so you can steer while braking. It does not always shorten stopping distance, especially on gravel or snow.', 'ABS tekerleklerin kilitlenmesini önler, frenlerken direksiyon kullanabilirsiniz. Özellikle çakıl veya karda durma mesafesini her zaman kısaltmaz.'],
          ['Do not coast (neutral or clutch down). On long downhill slopes use a lower gear for engine braking.', 'Boşta seyir yapmayın (boş vites veya debriyaja basılı). Uzun inişlerde motor freni için düşük vites kullanın.']
        ] },
      { h: ['Wind and other road users', 'Rüzgâr ve diğer yol kullanıcıları'], hc: '232–233',
        p: [
          ['Strong winds affect cyclists, motorcyclists, high-sided vehicles and caravans most. Give them extra room.', 'Şiddetli rüzgâr en çok bisikletli, motosikletli, yüksek gövdeli araç ve karavanları etkiler. Fazladan alan bırakın.'],
          ['Expect gusts at gaps between buildings, on bridges and when passing large vehicles.', 'Binalar arası boşluklarda, köprülerde ve büyük araçları geçerken ani rüzgâr bekleyin.']
        ] }
    ],
    keyFacts: [
      ['2 seconds dry · 4 seconds wet · up to 10× on ice', 'Kuru 2 saniye · ıslak 4 saniye · buzda 10 kata kadar'],
      ['30 mph = 23 m · 50 mph = 53 m · 70 mph = 96 m', '30 mil = 23 m · 50 mil = 53 m · 70 mil = 96 m'],
      ['Fog lights only below 100 m visibility', 'Sis farı sadece görüş 100 m altındayken'],
      ['Light steering in rain = aquaplaning', 'Yağmurda hafif direksiyon = su kayması']
    ],
    tip: ['Learn the stopping distance table by heart — several questions use it directly.', 'Durma mesafesi tablosunu ezberleyin — birçok soru doğrudan onu kullanır.'],
    signs: ['slippery', 'ice', 'ford', 'side-winds', 'steep-down']
  },

  'hazard-awareness': {
    intro: ['A hazard is anything that might make you change speed or direction. Spotting hazards early — and understanding what affects your own ability — is the key to safe driving.', 'Tehlike, hızınızı veya yönünüzü değiştirmenize neden olabilecek her şeydir. Tehlikeleri erken fark etmek — ve kendi yeteneğinizi neyin etkilediğini bilmek — güvenli sürüşün anahtarıdır.'],
    sections: [
      { h: ['Fitness to drive: alcohol, drugs and medicine', 'Sürüşe uygunluk: alkol, uyuşturucu ve ilaç'], hc: '90–96',
        p: [
          ['Alcohol slows reactions, reduces coordination, affects judgement of speed and distance, and gives false confidence.', 'Alkol tepkileri yavaşlatır, koordinasyonu azaltır, hız ve mesafe muhakemesini bozar, sahte özgüven verir.'],
          ['Legal limits in England, Wales and NI: 80 mg per 100 ml of blood, 35 µg per 100 ml of breath. Scotland: 50 mg and 22 µg. The only safe amount is none.', 'İngiltere, Galler ve K. İrlanda yasal sınırı: kanda 80 mg/100 ml, nefeste 35 µg/100 ml. İskoçya: 50 mg ve 22 µg. Tek güvenli miktar sıfırdır.'],
          ['Alcohol can still be in your body the next morning.', 'Alkol ertesi sabah da vücudunuzda olabilir.'],
          ['It is illegal to drive with certain drugs in your blood or while impaired. Check medicine labels and ask your doctor or pharmacist.', 'Kanda belirli uyuşturucularla veya etkilenmiş hâlde sürmek yasaktır. İlaç etiketlerini okuyun, doktora veya eczacıya sorun.']
        ] },
      { h: ['Eyesight and emotions', 'Görme ve duygular'], hc: '92',
        p: [
          ['You must be able to read a car number plate from 20 metres in good daylight (with glasses if needed).', 'İyi gün ışığında 20 metreden araç plakası okuyabilmelisiniz (gerekirse gözlükle).'],
          ['Anger, stress and tiredness reduce concentration. Calm down before you drive.', 'Öfke, stres ve yorgunluk dikkati azaltır. Sürmeden önce sakinleşin.']
        ] },
      { h: ['Reading the road', 'Yolu okumak'],
        p: [
          ['Static hazards: bends, junctions, parked cars, hump bridges, road narrowing. Developing hazards: a pedestrian stepping out, a car pulling out, a cyclist moving out.', 'Sabit tehlikeler: viraj, kavşak, park etmiş araç, kambur köprü, daralan yol. Gelişen tehlikeler: yola çıkan yaya, çıkan araç, açılan bisikletli.'],
          ['Ice cream vans, school buses and buses at stops mean people may cross unexpectedly.', 'Dondurma arabası, okul otobüsü ve duraktaki otobüs insanların beklenmedik şekilde karşıya geçebileceği anlamına gelir.'],
          ['Long vehicles may move right before turning left. Cyclists looking over their shoulder may move out or turn right.', 'Uzun araçlar sola dönmeden önce sağa açılabilir. Omzunun üzerinden bakan bisikletli açılabilir veya sağa dönebilir.'],
          ['Hazard warning lines (long lines, short gaps) mean a hazard ahead — do not cross unless you can see the road is clear.', 'Tehlike uyarı çizgileri (uzun çizgi, kısa boşluk) ilerideki tehlikeyi gösterir — yolun açık olduğunu görmeden geçmeyin.']
        ] },
      { h: ['Vulnerable people and places', 'Korunmasız insanlar ve yerler'], hc: '205–210',
        p: [
          ['Older people may be slow and may not see or hear you. Children are unpredictable.', 'Yaşlılar yavaş olabilir, sizi görmeyebilir veya duymayabilir. Çocukların ne yapacağı belli olmaz.'],
          ['You must stop when a school crossing patrol shows a STOP sign.', 'Okul geçidi görevlisi DUR levhası gösterdiğinde durmalısınız.'],
          ['Traffic calming (humps, chicanes, 20 mph zones) means vulnerable road users are likely. Keep speed low throughout.', 'Trafik sakinleştirme (tümsek, şikan, 20 mil bölgesi) korunmasız yol kullanıcılarının olduğunu gösterir. Baştan sona yavaş gidin.']
        ] }
    ],
    keyFacts: [
      ['Number plate from 20 m', 'Plakayı 20 m\'den okumak'],
      ['Breath limit 35 µg (Scotland 22 µg)', 'Nefes sınırı 35 µg (İskoçya 22 µg)'],
      ['Flashing amber beacon = slow vehicle', 'Turuncu döner ışık = yavaş araç'],
      ['Tired? Stop and rest — nothing else works', 'Yorgun musun? Dur ve dinlen — başka çare yok']
    ],
    tip: ['For "what should you do" questions, look for the answer that slows down early and keeps options open.', '"Ne yapmalısınız" sorularında erken yavaşlayan ve seçenekleri açık tutan cevabı arayın.'],
    signs: ['children', 'school-patrol', 'humps', 'other-danger', 'queues']
  },

  vulnerable: {
    intro: ['Vulnerable road users are pedestrians, cyclists, motorcyclists, horse riders, children, older and disabled people, and new drivers. They have little or no protection in a collision.', 'Korunmasız yol kullanıcıları; yayalar, bisikletliler, motosikletliler, atlılar, çocuklar, yaşlı ve engelliler ile yeni sürücülerdir. Çarpışmada korumaları çok azdır veya hiç yoktur.'],
    sections: [
      { h: ['Pedestrians', 'Yayalar'], hc: 'H2, 152, 204–210',
        p: [
          ['On country roads without pavements, pedestrians walk on the right facing traffic — on your side. Take care on left-hand bends.', 'Kaldırımsız kırsal yollarda yayalar trafiği görecek şekilde sağdan yürür — sizin tarafınızda. Sola virajlarda dikkat edin.'],
          ['Give way to pedestrians crossing or waiting to cross a road you are turning into, and to people on a zebra crossing.', 'Döneceğiniz yolda geçen veya bekleyen yayalara ve zebra geçitteki insanlara yol verin.'],
          ['A white stick means blind or partially sighted; a white stick with two red bands means deafblind. Guide dogs and hearing dogs also signal a disability.', 'Beyaz baston görme engelli; iki kırmızı bantlı beyaz baston hem görme hem işitme engelli demektir. Rehber köpekler de engel olduğunu gösterir.'],
          ['When parked, open your door with the far hand (the "Dutch Reach") so you look back for cyclists.', 'Park ettiğinizde kapıyı uzak elinizle açın ("Dutch Reach") ki bisikletliler için arkaya bakmış olun.']
        ] },
      { h: ['Crossings', 'Yaya geçitleri'], hc: '191–199',
        p: [
          ['Zebra: give way once someone is on the crossing. Pelican: flashing amber = give way to people still crossing. Puffin: sensors, no flashing amber.', 'Zebra: biri geçide adım atınca yol verin. Pelican: yanıp sönen turuncu = hâlâ geçenlere yol verin. Puffin: sensörlü, yanıp sönen turuncu yok.'],
          ['Toucan: pedestrians and cyclists ("two can" cross). Equestrian (Pegasus): horse riders, with higher push buttons.', 'Toucan: yaya ve bisikletli ("two can"). Pegasus: atlılar için, butonlar daha yüksekte.'],
          ['Never park or overtake the leading vehicle on the zigzag lines. Do not overtake a vehicle stopped at a crossing.', 'Zigzag çizgilerde asla park etmeyin veya öndeki aracı sollamayın. Geçitte durmuş aracı sollamayın.']
        ] },
      { h: ['Cyclists and motorcyclists', 'Bisikletliler ve motosikletliler'], hc: '140, 163, 183, 187, 211–213',
        p: [
          ['Give at least 1.5 m when overtaking a cyclist at up to 30 mph, more at higher speeds. Cyclists may ride in the centre of the lane for safety.', '30 mil/saate kadar bisikletliyi sollarken en az 1,5 m, daha hızlıyken daha fazla bırakın. Bisikletliler güvenlik için şeridin ortasında gidebilir.'],
          ['Solid white cycle lane line: you must not drive or park in it during its hours. Broken line: do not enter unless unavoidable.', 'Düz beyaz bisiklet şeridi çizgisi: çalışma saatlerinde giremez, park edemezsiniz. Kesik çizgi: zorunlu olmadıkça girmeyin.'],
          ['Cyclists may stay in the left lane on a roundabout even when going right. Give them room.', 'Bisikletliler döner kavşakta sağa gitseler de sol şeritte kalabilir. Alan bırakın.'],
          ['Before turning left, check your left mirror and blind spot for cyclists. When turning right, look carefully for motorcyclists — they are easy to miss.', 'Sola dönmeden önce sol aynaya ve kör noktaya bakın. Sağa dönerken motosikletlileri dikkatle arayın — kolay gözden kaçarlar.'],
          ['Potholes, drain covers and wind can make cyclists and motorcyclists swerve suddenly.', 'Çukurlar, rögar kapakları ve rüzgâr bisikletli ve motosikletlilerin aniden yön değiştirmesine yol açabilir.']
        ] },
      { h: ['Horses and animals', 'Atlar ve hayvanlar'], hc: '214–215',
        p: [
          ['Pass horses slowly (max 10 mph) and wide (2 m). Do not sound the horn or rev. Wait behind if there is no room.', 'Atların yanından yavaş (en fazla 10 mil/saat) ve geniş (2 m) geçin. Korna çalmayın, gaz vermeyin. Yer yoksa arkada bekleyin.'],
          ['Animals on unfenced roads (sheep, ponies, cattle) are unpredictable. Go slowly and be ready to stop.', 'Çitsiz yollardaki hayvanlar (koyun, midilli, sığır) öngörülemez. Yavaş gidin, durmaya hazır olun.']
        ] },
      { h: ['Disabled and new drivers', 'Engelli ve yeni sürücüler'], hc: '220',
        p: [
          ['Powered wheelchairs and mobility scooters (Class 3) can use the road at up to 8 mph; on dual carriageways they may show a flashing amber light.', 'Elektrikli tekerlekli sandalye ve scooterlar (Sınıf 3) yolda en fazla 8 mil/saat gidebilir; bölünmüş yolda turuncu yanıp sönen ışık kullanabilir.'],
          ['New drivers are most at risk. Green P plates (optional) mean newly qualified — be patient. Pass Plus adds experience.', 'Yeni sürücüler en riskli gruptur. Yeşil P plakası (isteğe bağlı) yeni ehliyetli demektir — sabırlı olun. Pass Plus deneyim kazandırır.']
        ] }
    ],
    keyFacts: [
      ['Cyclist: 1.5 m at up to 30 mph', 'Bisikletli: 30 mil/saate kadar 1,5 m'],
      ['Horse: max 10 mph, 2 m', 'At: en fazla 10 mil/saat, 2 m'],
      ['Mobility scooter on road: max 8 mph', 'Yolda engelli scooterı: en fazla 8 mil/saat'],
      ['Red and white stick = deafblind', 'Kırmızı bantlı beyaz baston = hem görme hem işitme engelli']
    ],
    tip: ['Most answers here are about giving more time and space — choose the most patient option.', 'Buradaki cevapların çoğu daha fazla zaman ve alan tanımakla ilgilidir — en sabırlı seçeneği seçin.'],
    signs: ['peds-in-road', 'frail-peds', 'horses', 'cycles-only', 'shared-path', 'cycle-route-ahead', 'children']
  },

  'other-vehicles': {
    intro: ['Lorries, buses, trams, tractors, motorcycles and emergency vehicles all behave differently. Understanding their limits helps you predict what they will do.', 'Kamyon, otobüs, tramvay, traktör, motosiklet ve acil araçlar farklı davranır. Sınırlarını bilmek ne yapacaklarını tahmin etmenize yardım eder.'],
    sections: [
      { h: ['Large vehicles', 'Büyük araçlar'], hc: '164, 221–222',
        p: [
          ['If you cannot see a lorry\'s mirrors, the driver cannot see you. Keep well back so you can also see the road ahead.', 'Kamyonun aynalarını göremiyorsanız sürücü de sizi göremez. Yolun ilerisini de görebilmek için geride kalın.'],
          ['Long vehicles may swing out to the right before turning left, or use both lanes at a roundabout. Do not try to pass on the inside.', 'Uzun araçlar sola dönmeden önce sağa açılabilir veya döner kavşakta iki şeridi kullanabilir. İçeriden geçmeye çalışmayın.'],
          ['Overtaking them takes longer and needs a long clear road. In wind, expect a gust as you pass the front.', 'Onları sollamak daha uzun sürer ve uzun açık yol gerekir. Rüzgârda önüne geçerken ani rüzgâr bekleyin.'],
          ['Large vehicles throw up spray in the wet — drop back.', 'Islakta büyük araçlar su sıçratır — geride kalın.']
        ] },
      { h: ['Buses and trams', 'Otobüsler ve tramvaylar'], hc: '223–224, 300–307',
        p: [
          ['Give way to buses pulling out from stops when safe. Watch for people crossing in front of stopped buses.', 'Duraktan çıkan otobüslere güvenliyse yol verin. Duran otobüsün önünden geçen insanlara dikkat edin.'],
          ['Trams are quiet, fast and cannot steer. Do not stop on tram lines, and do not enter tram-only lanes.', 'Tramvaylar sessiz, hızlıdır ve direksiyon kıramaz. Raylar üzerinde durmayın, tramvaya özel şeritlere girmeyin.'],
          ['Tram rails are slippery, especially when wet, and can trap narrow wheels — give two-wheelers extra room.', 'Tramvay rayları özellikle ıslakken kaygandır ve ince tekerlekleri sıkıştırabilir — iki tekerleklilere fazladan alan bırakın.']
        ] },
      { h: ['Slow and special vehicles', 'Yavaş ve özel araçlar'], hc: '219–220, 225',
        p: [
          ['Flashing amber beacons: slow vehicles — gritters, recovery trucks, road maintenance, mobility scooters on dual carriageways.', 'Turuncu döner ışık: yavaş araçlar — tuzlama, çekici, yol bakım, bölünmüş yolda engelli scooterı.'],
          ['Keep well back from gritters. Be patient behind tractors; only overtake when it is clearly safe.', 'Tuzlama aracından uzak durun. Traktörün arkasında sabırlı olun; sadece kesin güvenliyse sollayın.'],
          ['Emergency vehicles: help them pass without breaking the law.', 'Acil araçlar: yasayı çiğnemeden geçmelerine yardım edin.']
        ] },
      { h: ['Motorcycles and bicycles', 'Motosikletler ve bisikletler'],
        p: [
          ['They are hard to see, especially at junctions, and are badly affected by wind and poor surfaces. Look twice and leave space.', 'Özellikle kavşakta zor görülürler; rüzgâr ve bozuk yoldan çok etkilenirler. İki kez bakın, alan bırakın.']
        ] }
    ],
    keyFacts: [
      ['Can\'t see their mirrors = they can\'t see you', 'Aynalarını göremiyorsan seni göremez'],
      ['Long vehicle signalling left may move right first', 'Sola sinyal veren uzun araç önce sağa açılabilir'],
      ['Amber beacon = slow vehicle', 'Turuncu ışık = yavaş araç'],
      ['Never stop on tram lines', 'Tramvay rayında asla durma']
    ],
    tip: ['If a question shows a large vehicle doing something odd, the answer is almost always "hold back and give it room".', 'Soruda büyük bir araç garip bir şey yapıyorsa cevap neredeyse her zaman "geride dur ve alan bırak"tır.'],
    signs: ['trams-only', 'trams-crossing', 'no-goods', 'agri', 'bus-stop']
  }
}
