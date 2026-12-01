// Lessons 8–14. Each text item is [English, Turkish].
export default {
  'vehicle-handling': {
    intro: ['Vehicle handling is about controlling your car in different road and weather conditions: speed, gears, brakes and lights.', 'Araç hâkimiyeti; farklı yol ve hava koşullarında aracı kontrol etmektir: hız, vites, fren ve farlar.'],
    sections: [
      { h: ['Gears, slopes and engine braking', 'Vitesler, eğimler ve motor freni'], hc: '122',
        p: [
          ['Going downhill, choose a lower gear so the engine helps slow the car and the brakes do not overheat ("brake fade").', 'Yokuş aşağı düşük vites seçin; motor aracı yavaşlatmaya yardım eder ve frenler aşırı ısınmaz ("fren zayıflaması").'],
          ['Going uphill, the car slows quickly when you ease off and the brakes work more effectively.', 'Yokuş yukarı gazı bırakınca araç çabuk yavaşlar ve frenler daha etkili çalışır.'],
          ['Never coast in neutral or with the clutch down — you lose engine braking and steering control.', 'Asla boş viteste veya debriyaja basılı seyretmeyin — motor frenini ve direksiyon kontrolünü kaybedersiniz.']
        ] },
      { h: ['Bad weather', 'Kötü hava'], hc: '226–237',
        p: [
          ['Fog: dipped headlights, fog lights below 100 m visibility; never main beam. Slow down and keep a bigger gap.', 'Sis: kısa far, görüş 100 m altında sis farı; asla uzun far. Yavaşlayın, mesafeyi açın.'],
          ['Snow and ice: highest gear possible, gentle controls, up to 10× stopping distance. Snow chains only for deep snow.', 'Kar ve buz: mümkün olan en yüksek vites, yumuşak kumanda, 10 kata kadar durma mesafesi. Zincir sadece derin kar için.'],
          ['Heavy rain: slow down, double the gap, use dipped headlights; spray from large vehicles hides you.', 'Şiddetli yağmur: yavaşlayın, mesafeyi ikiye katlayın, kısa far kullanın; büyük araçların sıçrattığı su sizi gizler.'],
          ['Fords and floods: drive slowly in a low gear with high engine revs (slipping the clutch), then test the brakes.', 'Su geçidi ve sel: düşük viteste yüksek devirle yavaş geçin, sonra frenleri deneyin.']
        ] },
      { h: ['Night driving and lights', 'Gece sürüşü ve farlar'], hc: '113–115',
        p: [
          ['Use main beam on unlit roads, but dip for oncoming traffic, when following another vehicle, and as soon as an overtaking vehicle passes you.', 'Işıksız yolda uzun far kullanın; karşıdan gelen, öndeki araç ve sizi sollayan araç geçer geçmez kısa fara geçin.'],
          ['It is harder to judge speed and distance at night. Bends and dips can hide oncoming vehicles.', 'Gece hız ve mesafe kestirmek zordur. Viraj ve çukurlar karşıdan gelen aracı gizleyebilir.']
        ] },
      { h: ['Road surfaces and traffic calming', 'Yol yüzeyi ve trafik sakinleştirme'], hc: '153–154',
        p: [
          ['Country roads: bends, mud, animals, horses, walkers and slow tractors. Drive so you can stop within the distance you can see to be clear.', 'Kırsal yollar: viraj, çamur, hayvan, atlı, yaya ve yavaş traktör. Açık gördüğünüz mesafe içinde durabileceğiniz hızda sürün.'],
          ['Road humps, chicanes and narrowings are there to slow you down — keep speed low between them too.', 'Tümsekler, şikanlar ve daralmalar sizi yavaşlatmak içindir — aralarında da yavaş gidin.']
        ] },
      { h: ['Wind and tunnels', 'Rüzgâr ve tüneller'],
        p: [
          ['Side winds are strongest on open roads, bridges and gaps between buildings. Hold the wheel firmly and allow room for others.', 'Yan rüzgâr en çok açık yollar, köprüler ve binalar arası boşluklarda güçlüdür. Direksiyonu sıkı tutun, başkalarına alan bırakın.'],
          ['In tunnels: dipped headlights, no sunglasses, keep your distance, and do not overtake unless clearly permitted.', 'Tünelde: kısa far, güneş gözlüğü yok, mesafe bırakın, açıkça izin yoksa sollamayın.']
        ] }
    ],
    keyFacts: [
      ['Downhill: lower gear', 'Yokuş aşağı: düşük vites'],
      ['Fog: dipped lights, never main beam', 'Sis: kısa far, asla uzun far'],
      ['Snow: highest gear possible', 'Kar: mümkün olan en yüksek vites'],
      ['After water: test brakes', 'Sudan sonra: frenleri dene']
    ],
    tip: ['"Coasting" is always the wrong answer.', '"Boşta seyir (coasting)" her zaman yanlış cevaptır.'],
    signs: ['steep-down', 'steep-up', 'humps', 'traffic-calming', 'try-brakes']
  },

  motorway: {
    intro: ['Motorways are the safest roads per mile, but speeds are high and mistakes are serious. Special rules apply.', 'Otoyollar mil başına en güvenli yollardır ama hız yüksektir ve hatalar ağır sonuçlanır. Özel kurallar geçerlidir.'],
    sections: [
      { h: ['Who can use a motorway', 'Otoyolu kimler kullanabilir'], hc: '253',
        p: [
          ['Not allowed: pedestrians, cyclists, horse riders, motorcycles under 50 cc, slow vehicles, agricultural vehicles, powered wheelchairs and most learners.', 'Giremez: yaya, bisikletli, atlı, 50 cc altı motosiklet, yavaş araçlar, tarım araçları, elektrikli tekerlekli sandalye ve çoğu öğrenci.'],
          ['Learner car drivers may drive on motorways in England, Scotland and Wales only with an approved driving instructor in a dual-controlled car.', 'Öğrenci sürücüler İngiltere, İskoçya ve Galler\'de otoyola sadece onaylı eğitmenle ve çift kumandalı araçla çıkabilir.']
        ] },
      { h: ['Joining, lanes and leaving', 'Katılma, şeritler ve çıkış'], hc: '259–268, 272',
        p: [
          ['Joining: use the slip road to match the speed of traffic and give priority to traffic already on the motorway.', 'Katılma: bağlantı yolunda trafiğin hızına ulaşın ve otoyoldaki trafiğe öncelik verin.'],
          ['Keep in the left lane unless overtaking. Overtake on the right; only pass on the left in slow queues where your lane is moving faster.', 'Sollama dışında sol şeritte kalın. Sağdan sollayın; soldan sadece yavaş kuyrukta şeridiniz daha hızlı akıyorsa geçin.'],
          ['On motorways with three or more lanes, vehicles towing and goods vehicles over 7.5 t must not use the right-hand lane.', 'Üç veya daha fazla şeritli otoyolda römork çekenler ve 7,5 tonu aşan yük araçları en sağ şeridi kullanamaz.'],
          ['Leaving: countdown markers show 300, 200 and 100 yards to the exit. Get into the left lane early. If you miss your exit, carry on to the next.', 'Çıkış: geri sayım işaretleri çıkışa 300, 200 ve 100 yard\'ı gösterir. Sol şeride erken geçin. Çıkışı kaçırırsanız bir sonrakine devam edin.']
        ] },
      { h: ['Reflective studs', 'Reflektörler (yol çivileri)'], hc: '132',
        p: [
          ['Red: left edge (hard shoulder). White: lane lines. Amber: by the central reservation. Green: slip roads and lay-bys. Green/yellow: temporary roadworks lanes.', 'Kırmızı: sol kenar (emniyet şeridi). Beyaz: şerit çizgileri. Turuncu: orta refüj tarafı. Yeşil: bağlantı yolları ve cepler. Yeşil/sarı: geçici yol çalışması şeritleri.']
        ] },
      { h: ['Signals and smart motorways', 'Sinyaller ve akıllı otoyollar'], hc: '255–261, 269',
        p: [
          ['A speed limit in a red ring on a gantry is mandatory and camera-enforced. Flashing amber lamps warn of a hazard ahead.', 'Portal üzerindeki kırmızı halkalı hız sınırı zorunludur ve kamerayla denetlenir. Yanıp sönen turuncu lambalar ilerideki tehlikeyi bildirir.'],
          ['A red X or flashing red lamps above your lane: you must not continue in that lane.', 'Şeridinizin üstünde kırmızı X veya yanıp sönen kırmızı lamba: o şeritte devam edemezsiniz.'],
          ['On some smart motorways the hard shoulder is a running lane — only use it when a speed limit is shown above it.', 'Bazı akıllı otoyollarda emniyet şeridi seyir şerididir — sadece üstünde hız sınırı gösterildiğinde kullanın.'],
          ['National Highways Traffic Officers can stop and direct traffic. You must follow their instructions.', 'Trafik görevlileri trafiği durdurabilir ve yönlendirebilir. Talimatlarına uymalısınız.']
        ] },
      { h: ['Breakdowns and stopping', 'Arıza ve durma'], hc: '270–278',
        p: [
          ['Only stop on the hard shoulder in an emergency. Never stop to rest, use a phone or read a map. Never reverse or walk on the carriageway.', 'Emniyet şeridinde sadece acil durumda durun. Dinlenmek, telefon veya harita için asla durmayın. Asla geri gitmeyin veya yolda yürümeyin.'],
          ['If you break down: leave at the next exit if possible; otherwise use the hard shoulder or an emergency area (orange surface), hazard lights on, get out on the left, wait behind the barrier.', 'Arıza yaparsanız: mümkünse sonraki çıkıştan ayrılın; değilse emniyet şeridi veya acil cebi (turuncu zemin) kullanın, dörtlüleri yakın, soldan inin, bariyerin arkasında bekleyin.'],
          ['Marker posts every 100 m point to the nearest emergency phone. Do not use a warning triangle on a motorway.', 'Her 100 m\'deki işaret direkleri en yakın acil telefonu gösterir. Otoyolda üçgen reflektör kullanmayın.'],
          ['Rejoining: build up speed on the hard shoulder and merge into a safe gap.', 'Yeniden katılma: emniyet şeridinde hızlanın ve güvenli bir boşluğa katılın.']
        ] },
      { h: ['Before a motorway journey', 'Otoyol yolculuğundan önce'], hc: '254',
        p: [
          ['Check fuel, oil, water, tyres and lights. Plan breaks — tiredness on long, monotonous motorways is a major risk.', 'Yakıt, yağ, su, lastik ve lambaları kontrol edin. Mola planlayın — uzun, tekdüze otoyolda yorgunluk büyük risktir.']
        ] }
    ],
    keyFacts: [
      ['Studs: red–left, white–lanes, amber–centre, green–slip roads', 'Reflektör: kırmızı–sol, beyaz–şerit, turuncu–orta, yeşil–bağlantı'],
      ['Car limit 70 mph · towing 60 mph', 'Araba 70 mil/saat · römorklu 60 mil/saat'],
      ['Red X = lane closed', 'Kırmızı X = şerit kapalı'],
      ['No warning triangle on motorways', 'Otoyolda üçgen reflektör yok']
    ],
    tip: ['Remember the stud colours with "Red Left, Amber Right (central)".', 'Reflektör renklerini "Kırmızı solda, turuncu ortada" diye hatırlayın.'],
    signs: ['motorway-start', 'motorway-end', 'signal-red-x', 'signal-speed', 'countdown-motorway', 'emergency-phone', 'keep-apart', 'no-hard-shoulder']
  },

  'rules-road': {
    intro: ['Rules of the road cover speed limits, lines and markings, junctions, crossings, parking, lighting and overtaking.', 'Yol kuralları; hız sınırları, çizgi ve işaretler, kavşaklar, geçitler, park, aydınlatma ve sollamayı kapsar.'],
    sections: [
      { h: ['Speed limits', 'Hız sınırları'], hc: '124',
        p: [
          ['Cars: 30 mph built-up (street lights), 60 mph single carriageway, 70 mph dual carriageway and motorway.', 'Araba: yerleşim yeri (sokak lambalı) 30, tek şeritli yol 60, bölünmüş yol ve otoyol 70 mil/saat.'],
          ['Cars towing caravans or trailers: 30 / 50 / 60 / 60. Limits are maximums, not targets.', 'Karavan/römork çeken araba: 30 / 50 / 60 / 60. Sınırlar hedef değil, azamidir.'],
          ['Temporary limits at roadworks are mandatory. Never exceed the limit, even to overtake.', 'Yol çalışmasındaki geçici sınırlar zorunludur. Sollamak için bile sınırı aşmayın.']
        ] },
      { h: ['Lines and markings', 'Çizgiler ve işaretler'], hc: '127–132, 238–240',
        p: [
          ['Double white lines with a solid line on your side: do not cross, except to pass a stationary vehicle, or a cyclist, horse or road maintenance vehicle going 10 mph or less, or to turn.', 'Sizin tarafınızda düz çizgili çift beyaz çizgi: geçmeyin; duran aracı veya 10 mil/saat ya da daha yavaş giden bisikletli, atlı, yol bakım aracını geçmek ya da dönmek hariç.'],
          ['Single yellow: no waiting at the times on the plate. Double yellow: no waiting at any time. Red routes: no stopping. Clearway: no stopping on the carriageway at all.', 'Tek sarı: levhadaki saatlerde beklemek yasak. Çift sarı: hiçbir zaman beklenmez. Kırmızı yol: durmak yasak. Clearway: ana yolda hiç durulmaz.'],
          ['Yellow box junction: do not enter unless your exit is clear (you may wait in it to turn right if only oncoming traffic blocks you).', 'Sarı kutu kavşak: çıkışınız açık değilse girmeyin (sadece karşıdan gelen trafik nedeniyle sağa dönmek için içinde bekleyebilirsiniz).']
        ] },
      { h: ['Junctions and roundabouts', 'Kavşaklar ve döner kavşaklar'], hc: '170–190',
        p: [
          ['At roundabouts give way to traffic from your right. Mini-roundabouts: same rule; avoid driving over the centre.', 'Döner kavşakta sağdan gelene yol verin. Mini döner kavşak: aynı kural; ortadan geçmemeye çalışın.'],
          ['Unmarked crossroads: nobody has priority. One-way streets: use the right lane to turn right.', 'İşaretsiz dört yol: kimsenin önceliği yok. Tek yönlü yol: sağa dönmek için sağ şerit.'],
          ['Dual carriageways: the right lane is for overtaking or turning right. If the central gap is too small, wait until both carriageways are clear.', 'Bölünmüş yol: sağ şerit sollama veya sağa dönüş içindir. Orta boşluk küçükse iki yön de açılana kadar bekleyin.']
        ] },
      { h: ['Crossings and level crossings', 'Yaya ve hemzemin geçitler'], hc: '191–199, 291–299',
        p: [
          ['Pelican flashing amber: give way to pedestrians on the crossing, go if clear.', 'Pelican yanıp sönen turuncu: geçitteki yayalara yol verin, boşsa geçin.'],
          ['Level crossing: steady amber then flashing red = stop. If the lights keep flashing after a train, another train is coming. Never zigzag round barriers.', 'Hemzemin geçit: sabit turuncu ardından yanıp sönen kırmızı = dur. Tren geçtikten sonra yanmaya devam ederse başka tren geliyor. Bariyerlerin etrafından asla dolaşmayın.']
        ] },
      { h: ['When you must stop', 'Durmak zorunda olduğunuz durumlar'],
        p: [
          ['You must stop for: a police or traffic officer\'s signal, a school crossing patrol, a red light, a STOP sign, and if you are involved in a collision.', 'Şunlarda durmalısınız: polis veya trafik görevlisi işareti, okul geçidi görevlisi, kırmızı ışık, DUR levhası ve karıştığınız bir kaza.']
        ] },
      { h: ['Parking and lights', 'Park ve lambalar'], hc: '238–252',
        p: [
          ['Do not park within 10 m of a junction, at bus stops, on zigzags, opposite traffic islands, near dropped kerbs or where you obstruct others.', 'Kavşağa 10 m mesafede, otobüs durağında, zigzaglarda, refüj karşısında, alçaltılmış bordür önünde veya başkalarını engelleyecek yerde park etmeyin.'],
          ['At night: never park facing against the traffic flow. On roads over 30 mph you must leave sidelights on.', 'Gece: asla trafiğe ters park etmeyin. 30 mil üzerindeki yollarda park lambalarını açık bırakmalısınız.'],
          ['Never reverse from a side road into a main road. No U-turns in one-way streets.', 'Yan yoldan ana yola asla geri geri çıkmayın. Tek yönlü yolda U dönüşü yapılmaz.']
        ] },
      { h: ['Overtaking and towing', 'Sollama ve çekme'], hc: '162–169',
        p: [
          ['Do not overtake near junctions, on bends or hill crests, at crossings, where the road narrows, or where there are double white lines with a solid line on your side.', 'Kavşak yakınında, viraj veya tepe üstünde, geçitlerde, yolun daraldığı yerde veya sizin tarafınızda düz çizgi varsa sollamayın.'],
          ['When towing a broken-down vehicle with a rope, the gap must be no more than 4.5 m.', 'Arızalı aracı halatla çekerken aradaki mesafe en fazla 4,5 m olmalıdır.']
        ] }
    ],
    keyFacts: [
      ['30 · 60 · 70 · 70 (car) — 30 · 50 · 60 · 60 (towing)', '30 · 60 · 70 · 70 (araba) — 30 · 50 · 60 · 60 (römorklu)'],
      ['Don\'t park within 10 m of a junction', 'Kavşağa 10 m içinde park etme'],
      ['Tow rope max 4.5 m', 'Çekme halatı en fazla 4,5 m'],
      ['Horn ban 11.30 pm–7 am', 'Korna yasağı 23.30–07.00']
    ],
    tip: ['Speed-limit questions are easy marks — learn the table on the Exam guide page.', 'Hız sınırı soruları kolay puandır — Sınav rehberi sayfasındaki tabloyu öğrenin.'],
    signs: ['national', 'speed-30', 'no-stopping', 'give-way', 'stop', 'mini-roundabout', 'level-gate']
  },

  signs: {
    intro: ['Signs follow a simple system of shapes and colours. Learn the system and you can work out most signs even if you have never seen them.', 'İşaretler basit bir şekil ve renk sistemine dayanır. Sistemi öğrenirseniz hiç görmediğiniz işaretlerin çoğunu çözebilirsiniz.'],
    sections: [
      { h: ['Shapes and colours', 'Şekiller ve renkler'],
        p: [
          ['Circles give orders. Red ring = must NOT. Blue circle = MUST. Triangles warn. Rectangles inform.', 'Daireler emir verir. Kırmızı halka = YAPMA. Mavi daire = YAP. Üçgenler uyarır. Dikdörtgenler bilgi verir.'],
          ['STOP is the only octagon. GIVE WAY is the only upside-down triangle — both recognisable from behind or under snow.', 'DUR tek sekizgendir. YOL VER tek ters üçgendir — ikisi de arkadan veya kar altında tanınabilir.'],
          ['Direction signs: blue = motorway, green with yellow numbers = primary route, white = local route, brown = tourist. Yellow = diversions/temporary.', 'Yön levhaları: mavi = otoyol, yeşil zemin sarı numara = ana yol, beyaz = yerel yol, kahverengi = turistik. Sarı = sapma/geçici.']
        ] },
      { h: ['Traffic lights', 'Trafik ışıkları'], hc: '175–177',
        p: [
          ['Sequence: Red → Red + Amber → Green → Amber → Red. Red + amber still means stop.', 'Sıra: Kırmızı → Kırmızı + Turuncu → Yeşil → Turuncu → Kırmızı. Kırmızı + turuncu hâlâ dur demektir.'],
          ['Amber alone: stop, unless you have crossed the line or are so close that stopping might cause a crash.', 'Sadece turuncu: çizgiyi geçmediyseniz veya durmak kazaya yol açmayacaksa durun.'],
          ['A green filter arrow lets you go in that direction, even if the main light is red.', 'Yeşil ok, ana ışık kırmızı olsa bile o yöne gitmenize izin verir.'],
          ['Alternately flashing red lights (level crossings, swing bridges, fire stations, airfields) mean you MUST stop.', 'Dönüşümlü yanıp sönen kırmızı ışıklar (hemzemin geçit, açılır köprü, itfaiye, havaalanı) DURMALISINIZ demektir.']
        ] },
      { h: ['Road markings', 'Yol çizgileri'], hc: '127–132, Road markings section',
        p: [
          ['Across the road: double broken line = give way; single solid line = stop line (with STOP sign).', 'Yolu kesen: çift kesik çizgi = yol ver; tek düz çizgi = durma çizgisi (DUR levhasıyla).'],
          ['Along the road: hazard warning lines (long dashes) warn of hazards; edge lines mark the carriageway edge.', 'Yol boyunca: tehlike uyarı çizgileri (uzun çizgiler) tehlike bildirir; kenar çizgileri yol kenarını gösterir.'],
          ['Hatched areas: broken border = avoid unless necessary; solid border = do not enter except in an emergency.', 'Taralı alan: kesik kenarlı = gerekmedikçe girme; düz kenarlı = acil durum dışında girme.'],
          ['Zigzags: white at crossings, yellow outside schools — no stopping or parking.', 'Zigzag: geçitlerde beyaz, okul önünde sarı — durmak/park yasak.'],
          ['Yellow lines across the road getting closer together warn you to slow down before a roundabout or hazard.', 'Yolu kesen ve giderek sıklaşan sarı çizgiler döner kavşak veya tehlike öncesi yavaşlamanızı söyler.']
        ] },
      { h: ['Signals by police and other road users', 'Polis ve diğer yol kullanıcılarının işaretleri'], hc: '103–108',
        p: [
          ['A police officer\'s raised hand means stop. Police flashing headlights and pointing left means pull over on the left.', 'Polisin kaldırdığı el dur demektir. Polisin selektör yapıp sola işaret etmesi sola çekip durun demektir.'],
          ['Arm signals: right arm straight out = turning right; right arm moved up and down = slowing down; right arm circling = turning left.', 'Kol işaretleri: sağ kol düz uzatılmış = sağa dönüş; sağ kol aşağı yukarı = yavaşlıyorum; sağ kol daire çiziyor = sola dönüş.']
        ] }
    ],
    keyFacts: [
      ['Red ring = don\'t · Blue circle = do · Triangle = warning', 'Kırmızı halka = yapma · Mavi daire = yap · Üçgen = uyarı'],
      ['Red + Amber means STOP', 'Kırmızı + Turuncu = DUR'],
      ['Blue min speed · Red max speed', 'Mavi asgari hız · Kırmızı azami hız'],
      ['Green signs = primary routes', 'Yeşil levha = ana yollar']
    ],
    tip: ['Use the Signs section: learn by group, then practise with the "What does this sign mean?" quiz until every sign is green.', 'İşaretler bölümünü kullanın: gruplar hâlinde öğrenin, sonra her işaret yeşil olana kadar "Bu işaret ne?" testini çözün.'],
    signs: ['stop', 'give-way', 'no-entry', 'national', 'min-speed', 'mini-roundabout', 'give-priority', 'priority-oncoming']
  },

  documents: {
    intro: ['To drive legally you need a licence, insurance, vehicle tax and (for most cars over 3 years old) an MOT. You must also keep the DVLA informed.', 'Yasal olarak sürmek için ehliyet, sigorta, araç vergisi ve (3 yaşından büyük çoğu araç için) MOT gerekir. DVLA\'yı da bilgilendirmeniz gerekir.'],
    sections: [
      { h: ['Licence and learners', 'Ehliyet ve öğrenciler'],
        p: [
          ['Learners need a provisional licence, insurance, L plates (D plates in Wales) and a supervisor aged 21+ who has held a full licence for 3 years.', 'Öğrencilerin geçici ehliyet, sigorta, L plakası (Galler\'de D) ve en az 21 yaşında, 3 yıldır tam ehliyetli bir gözetmeni olmalıdır.'],
          ['New Drivers Act: 6 or more penalty points within 2 years of passing = licence revoked. You must retake the theory and practical tests.', 'New Drivers Act: geçtikten sonraki 2 yıl içinde 6 veya daha fazla ceza puanı = ehliyet iptali. Teori ve pratiği yeniden geçmelisiniz.'],
          ['Tell the DVLA if you change your name or address, or develop a medical condition that affects driving. Renew the photocard every 10 years.', 'Ad veya adres değişikliğini ya da sürüşü etkileyen sağlık durumunu DVLA\'ya bildirin. Fotoğraflı kartı her 10 yılda yenileyin.']
        ] },
      { h: ['Insurance', 'Sigorta'],
        p: [
          ['Third party (legal minimum): covers other people, vehicles and property. Third party, fire and theft: adds your car for fire/theft. Comprehensive: also your own car in a crash.', 'Third party (yasal asgari): diğer kişi, araç ve malları karşılar. Third party, fire and theft: kendi aracınızı yangın/hırsızlığa karşı ekler. Comprehensive: kazada kendi aracınızı da.'],
          ['Excess: the amount you pay towards each claim (e.g. the first £500).', 'Muafiyet (excess): her hasarda kendi ödediğiniz tutar (ör. ilk 500 £).'],
          ['A cover note is temporary proof of insurance until the certificate arrives.', 'Cover note, sertifika gelene kadar geçici sigorta kanıtıdır.'],
          ['Premiums can fall with Pass Plus, a no-claims bonus, a higher voluntary excess or a lower-risk car.', 'Prim; Pass Plus, hasarsızlık indirimi, yüksek gönüllü muafiyet veya düşük riskli araçla düşebilir.'],
          ['Driving uninsured: unlimited fine, 6–8 points, possible disqualification and seizure of the vehicle. Check you are insured before driving any vehicle.', 'Sigortasız sürmek: sınırsız para cezası, 6–8 puan, olası ehliyet yasağı ve araca el konulması. Her aracı sürmeden önce sigortalı olduğunuzu kontrol edin.']
        ] },
      { h: ['MOT, tax and SORN', 'MOT, vergi ve SORN'],
        p: [
          ['First MOT at 3 years old, then every year. Without a valid MOT you may only drive to a pre-booked test or repairs.', 'İlk MOT 3 yaşında, sonra her yıl. Geçerli MOT yoksa sadece önceden ayarlanmış teste veya tamire gidebilirsiniz.'],
          ['To tax a vehicle it must be insured and have a valid MOT (if required). The registered keeper is responsible for tax.', 'Aracı vergilendirmek için sigortalı ve (gerekiyorsa) geçerli MOT\'lu olmalıdır. Vergiden kayıtlı sahip sorumludur.'],
          ['SORN: declares an untaxed vehicle is kept off the road. Valid until the vehicle is taxed, sold or scrapped.', 'SORN: vergisiz aracın yol dışında tutulduğunu bildirir. Araç vergilendirilene, satılana veya hurdaya çıkana kadar geçerlidir.']
        ] },
      { h: ['V5C and producing documents', 'V5C ve belge ibrazı'],
        p: [
          ['The V5C (log book) shows the registered keeper — not necessarily the owner — and the vehicle\'s details. The keeper must keep it up to date.', 'V5C (ruhsat) kayıtlı sahibi — her zaman mal sahibi değil — ve araç bilgilerini gösterir. Kayıtlı sahip güncel tutmalıdır.'],
          ['If the police ask, you may have to produce your licence, insurance and MOT at a police station within 7 days.', 'Polis isterse ehliyet, sigorta ve MOT belgenizi 7 gün içinde bir karakola götürmeniz gerekebilir.']
        ] }
    ],
    keyFacts: [
      ['MOT: first at 3 years, then yearly', 'MOT: ilki 3 yaşında, sonra yıllık'],
      ['6 points in 2 years = licence revoked (new drivers)', '2 yılda 6 puan = ehliyet iptal (yeni sürücü)'],
      ['Produce documents within 7 days', 'Belgeleri 7 gün içinde ibraz et'],
      ['Supervisor: 21+, full licence 3 years', 'Gözetmen: 21+, 3 yıllık tam ehliyet']
    ],
    tip: ['Documents questions are pure memory. Make flashcards of the numbers: 3 years, 1 year, 7 days, 6 points, 2 years, 21/3 years.', 'Belge soruları tamamen ezberdir. Sayılar için kart yapın: 3 yıl, 1 yıl, 7 gün, 6 puan, 2 yıl, 21/3 yıl.'],
    signs: []
  },

  incidents: {
    intro: ['This topic covers what to do at a collision or breakdown, first aid, and emergencies in tunnels and on level crossings. Since 2026 it includes CPR and defibrillators (AEDs).', 'Bu konu kaza veya arızada ne yapılacağını, ilk yardımı, tünel ve hemzemin geçitteki acil durumları kapsar. 2026\'dan beri CPR ve defibrilatör (AED) de dahildir.'],
    sections: [
      { h: ['At the scene of a collision', 'Kaza yerinde'], hc: '283–287',
        p: [
          ['Use hazard lights, warn other traffic, switch off engines and forbid smoking. Call 999 or 112 with exact details.', 'Dörtlüleri yakın, trafiği uyarın, motorları kapattırın, sigarayı yasaklayın. 999 veya 112\'yi arayıp kesin bilgi verin.'],
          ['Do not move casualties unless they are in danger. Do not remove a motorcyclist\'s helmet unless essential.', 'Yaralıları tehlikede değillerse hareket ettirmeyin. Motosikletlinin kaskını zorunlu olmadıkça çıkarmayın.'],
          ['If involved, you must stop and give your details. If anyone is injured and you cannot produce insurance at the scene, report to the police within 24 hours.', 'Karıştıysanız durmalı ve bilgilerinizi vermelisiniz. Yaralı varsa ve sigortayı olay yerinde gösteremediyseniz 24 saat içinde polise bildirin.'],
          ['Vehicles with orange hazard plates carry dangerous goods. Keep clear and tell the emergency services what the plate says.', 'Turuncu tehlike levhalı araçlar tehlikeli madde taşır. Uzak durun ve levhadaki bilgiyi acil servise iletin.']
        ] },
      { h: ['First aid: DR ABC', 'İlk yardım: DR ABC'], hc: 'Annex 7',
        p: [
          ['Danger → Response → Airway → Breathing → Compressions.', 'Tehlike → Tepki → Hava yolu → Solunum → Göğüs basısı.'],
          ['Not breathing normally: call for help and start CPR. Adult: two hands, 5–6 cm deep, 100–120 per minute. Child: one hand, about 5 cm. Infant: two fingers, about 4 cm.', 'Normal nefes almıyorsa: yardım çağırın ve CPR\'a başlayın. Yetişkin: iki el, 5–6 cm, dakikada 100–120. Çocuk: tek el, yaklaşık 5 cm. Bebek: iki parmak, yaklaşık 4 cm.'],
          ['AED (defibrillator): anyone can use one. Switch it on and follow the spoken instructions.', 'AED (defibrilatör): herkes kullanabilir. Açın ve sesli talimatları izleyin.'],
          ['Unconscious but breathing: recovery position, keep checking breathing.', 'Bilinçsiz ama nefes alıyor: derlenme pozisyonu, solunumu kontrol etmeye devam.'],
          ['Bleeding: firm pressure with a clean pad. Burns: cool with clean cold water for at least 10 minutes; do not remove anything stuck to the burn.', 'Kanama: temiz bezle sıkı bastırın. Yanık: en az 10 dakika temiz soğuk suyla soğutun; yapışan şeyi çıkarmayın.'],
          ['Shock: reassure, keep warm, do not give food or drink.', 'Şok: güven verin, sıcak tutun, yiyecek-içecek vermeyin.']
        ] },
      { h: ['Breakdowns', 'Arızalar'], hc: '274–278',
        p: [
          ['Normal roads: get off the road if possible, hazard lights on (sidelights at night), warning triangle at least 45 m behind — never on a motorway.', 'Normal yol: mümkünse yoldan çıkın, dörtlüleri yakın (gece park lambaları), üçgen reflektörü en az 45 m arkaya koyun — otoyolda asla.'],
          ['Tyre blowout: hold the wheel firmly, ease off and slow down gradually.', 'Lastik patlaması: direksiyonu sıkı tutun, gazı bırakın ve yavaşça yavaşlayın.'],
          ['Engine fire: stop, get everyone out, call 999; do not open the bonnet.', 'Motor yangını: durun, herkesi çıkarın, 999\'u arayın; kaputu açmayın.']
        ] },
      { h: ['Tunnels and level crossings', 'Tüneller ve hemzemin geçitler'], hc: '299',
        p: [
          ['Fire in your car in a tunnel: drive out if you can. If not, stop, switch off, leave the car and use the emergency point.', 'Tünelde aracınız yanarsa: çıkabiliyorsanız tünelden çıkın. Çıkamıyorsanız durun, motoru kapatın, aracı terk edip acil noktayı kullanın.'],
          ['Broken down on a level crossing: get everyone out and clear, phone the signal operator, move the car only if there is time. If the alarm sounds, get clear immediately.', 'Hemzemin geçitte arıza: herkesi çıkarıp uzaklaştırın, sinyal görevlisini arayın, zaman varsa aracı itin. Alarm çalarsa hemen uzaklaşın.']
        ] }
    ],
    keyFacts: [
      ['DR ABC', 'DR ABC'],
      ['CPR: 100–120 per minute · adult 5–6 cm', 'CPR: dakikada 100–120 · yetişkin 5–6 cm'],
      ['Burns: cool water 10+ minutes', 'Yanık: 10+ dakika soğuk su'],
      ['Warning triangle 45 m · never on motorways', 'Üçgen reflektör 45 m · otoyolda asla'],
      ['Report injury collision within 24 h', 'Yaralanmalı kazayı 24 saat içinde bildir']
    ],
    tip: ['The 2026 question bank added AED questions: the answer is always "switch it on and follow the instructions".', '2026 soru bankasına AED soruları eklendi: cevap her zaman "açın ve talimatları izleyin"dir.'],
    signs: ['accident', 'level-gate', 'another-train']
  },

  loading: {
    intro: ['The driver is responsible for the vehicle and everything in it: passengers, animals and loads, including trailers and caravans.', 'Araçtan ve içindeki her şeyden — yolcular, hayvanlar, yükler, römork ve karavan dahil — sürücü sorumludur.'],
    sections: [
      { h: ['Loading the car', 'Aracı yüklemek'], hc: '98',
        p: [
          ['Never overload. Extra weight affects braking, steering and stability.', 'Asla aşırı yüklemeyin. Fazla ağırlık freni, direksiyonu ve dengeyi etkiler.'],
          ['Keep heavy items low and central. Secure everything — loose items become dangerous in a crash.', 'Ağır eşyaları alçakta ve ortada tutun. Her şeyi sabitleyin — serbest eşyalar kazada tehlikeli olur.'],
          ['Heavy loads may need higher tyre pressures and adjusted headlight aim (check the handbook).', 'Ağır yük daha yüksek lastik basıncı ve far ayarı gerektirebilir (kılavuza bakın).'],
          ['Roof racks raise the centre of gravity and add drag. Load them lightly and remove them when empty.', 'Tavan bagajı ağırlık merkezini yükseltir ve direnç yaratır. Hafif yükleyin, boşken çıkarın.']
        ] },
      { h: ['Passengers and animals', 'Yolcular ve hayvanlar'], hc: '57, 99–102',
        p: [
          ['Children under 3 must use a suitable child restraint. Children must use a child seat until 12 years old or 135 cm tall.', '3 yaş altı çocuklar uygun çocuk koltuğu kullanmalıdır. Çocuklar 12 yaşına veya 135 cm boyuna kadar çocuk koltuğu kullanmalıdır.'],
          ['Pets must be restrained (carrier, harness or guard) so they cannot distract you or be hurt.', 'Evcil hayvanlar dikkatinizi dağıtmayacak ve yaralanmayacak şekilde sabitlenmelidir (taşıma kafesi, kemer veya bölme).']
        ] },
      { h: ['Towing', 'Çekme (römork ve karavan)'], hc: '98, 160, 265',
        p: [
          ['Never exceed the towing limits in the handbook or on the VIN plate. Nose weight is the downward load on the tow ball.', 'Kılavuzdaki veya VIN plakasındaki çekme sınırlarını asla aşmayın. Burun yükü çeki topuna binen aşağı yönlü yüktür.'],
          ['A stabiliser reduces snaking. If the trailer snakes, ease off the accelerator slowly — no harsh braking or steering.', 'Stabilizatör yalpalamayı azaltır. Römork yalpalarsa gazı yavaşça bırakın — sert fren veya direksiyon yok.'],
          ['The trailer must show your number plate and working lights. Fit towing mirrors if you cannot see past it.', 'Römorkta plakanız ve çalışan lambalar olmalı. Arkasını göremiyorsanız çeki aynası takın.'],
          ['Towing limits: 50 mph single carriageway, 60 mph dual carriageway and motorway; not in the right lane of a 3-lane motorway.', 'Çekme sınırları: tek şeritli yol 50, bölünmüş yol ve otoyol 60 mil/saat; 3 şeritli otoyolda en sağ şerit yasak.']
        ] }
    ],
    keyFacts: [
      ['Driver responsible for the load', 'Yükten sürücü sorumlu'],
      ['Snaking: ease off gently', 'Yalpalama: gazı yavaşça bırak'],
      ['Towing: 50 single · 60 dual/motorway', 'Çekme: 50 tek şeritli · 60 bölünmüş/otoyol'],
      ['Child seat until 12 years or 135 cm', 'Çocuk koltuğu 12 yaş veya 135 cm\'ye kadar']
    ],
    tip: ['This is the smallest topic — usually only 1 or 2 questions — but easy marks.', 'Bu en küçük konudur — genelde 1–2 soru — ama kolay puandır.'],
    signs: ['no-caravans']
  }
}
