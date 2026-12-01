// UK road signs used in the app.
// `dft` is the diagram number of the official Department for Transport image
// (https://www.gov.uk/guidance/traffic-sign-images). scripts/prepare-signs.py turns the
// DfT JPG archives into src/assets/signs/<id>.jpg.
// Sign images: Crown copyright, reproduced under the Open Government Licence v3.0.
// Meanings follow "Know Your Traffic Signs" (DfT) and The Highway Code.

export const signGroups = [
  {
    id: 'warning',
    en: 'Warning signs',
    tr: 'Uyarı işaretleri',
    ruleEn: 'Mostly triangular with a red border. They warn you of a hazard ahead — slow down and be ready.',
    ruleTr: 'Çoğunlukla kırmızı kenarlı üçgen. Önünüzdeki bir tehlikeye karşı uyarır — yavaşlayın ve hazırlıklı olun.'
  },
  {
    id: 'order',
    en: 'Signs giving orders (prohibitions)',
    tr: 'Emir veren işaretler (yasaklar)',
    ruleEn: 'Circles with a red border tell you what you must NOT do. STOP is octagonal; GIVE WAY is an upside-down triangle.',
    ruleTr: 'Kırmızı kenarlı daireler YAPMAMANIZ gerekeni söyler. DUR (STOP) sekizgendir; YOL VER (GIVE WAY) ters üçgendir.'
  },
  {
    id: 'speed',
    en: 'Speed limit signs',
    tr: 'Hız sınırı işaretleri',
    ruleEn: 'A red circle with a number is a MAXIMUM limit. A blue circle with a number is a MINIMUM limit.',
    ruleTr: 'Kırmızı daire içinde sayı = AZAMİ hız. Mavi daire içinde sayı = ASGARİ hız.'
  },
  {
    id: 'mandatory',
    en: 'Mandatory signs (positive instructions)',
    tr: 'Zorunluluk işaretleri (yapılması gerekenler)',
    ruleEn: 'Blue circles with no red border tell you what you MUST do.',
    ruleTr: 'Kırmızı kenarı olmayan mavi daireler YAPMANIZ gerekeni söyler.'
  },
  {
    id: 'info',
    en: 'Information signs',
    tr: 'Bilgi işaretleri',
    ruleEn: 'Rectangles give information. Blue = motorways/information, green = primary routes, white = local routes, brown = tourist.',
    ruleTr: 'Dikdörtgenler bilgi verir. Mavi = otoyol/bilgi, yeşil = ana yollar, beyaz = yerel yollar, kahverengi = turistik yerler.'
  },
  {
    id: 'buscycle',
    en: 'Bus, tram and cycle signs',
    tr: 'Otobüs, tramvay ve bisiklet işaretleri',
    ruleEn: 'Lanes and routes reserved for buses, trams or cycles. Check the times on the plate.',
    ruleTr: 'Otobüs, tramvay veya bisiklete ayrılmış şeritler/yollar. Levhadaki saatleri kontrol edin.'
  },
  {
    id: 'rail',
    en: 'Level crossings and trams',
    tr: 'Hemzemin geçitler ve tramvay',
    ruleEn: 'Railway and tram crossing signs. Never stop on a level crossing.',
    ruleTr: 'Demiryolu ve tramvay geçidi işaretleri. Hemzemin geçidin üzerinde asla durmayın.'
  },
  {
    id: 'motorway',
    en: 'Motorway signs and signals',
    tr: 'Otoyol işaretleri ve sinyalleri',
    ruleEn: 'Blue signs. Overhead and roadside signals with flashing amber lamps warn of hazards; a red X closes a lane.',
    ruleTr: 'Mavi levhalar. Yanıp sönen turuncu lambalı sinyaller tehlike bildirir; kırmızı X şeridi kapatır.'
  },
  {
    id: 'temporary',
    en: 'Roadworks and temporary signs',
    tr: 'Yol çalışması ve geçici işaretler',
    ruleEn: 'Temporary signs and diversions. Yellow diversion signs show a route to follow; temporary speed limits are mandatory.',
    ruleTr: 'Geçici işaretler ve güzergâh değişiklikleri. Sarı levhalar izlenecek yolu gösterir; geçici hız sınırları zorunludur.'
  }
]

export const signs = [
  // ---------- Warning ----------
  { id: 'crossroads', dft: '504.1', group: 'warning', en: 'Crossroads ahead', tr: 'İleride dörtyol kavşak' },
  { id: 't-junction', dft: '505.1', group: 'warning', en: 'T-junction ahead', tr: 'İleride T kavşak (yol sona eriyor, sağa ya da sola dönmelisiniz)' },
  { id: 'side-road', dft: '506.1', group: 'warning', en: 'Side road ahead', tr: 'İleride yan yol bağlantısı' },
  { id: 'staggered', dft: '507.1', group: 'warning', en: 'Staggered junction ahead', tr: 'İleride kademeli (kaydırılmış) kavşak' },
  { id: 'merge-left', dft: '508.1', group: 'warning', en: 'Traffic merging from the left ahead', tr: 'İleride soldan katılan trafik' },
  { id: 'roundabout-ahead', dft: '510', group: 'warning', en: 'Roundabout ahead', tr: 'İleride döner kavşak' },
  { id: 'bend-left', dft: '512L', group: 'warning', en: 'Bend to the left ahead', tr: 'İleride sola viraj' },
  { id: 'double-bend', dft: '513', group: 'warning', en: 'Double bend ahead, first to the left', tr: 'İleride çift viraj, ilki sola' },
  { id: 'adverse-camber', dft: '513.1', group: 'warning', en: 'Adverse camber (road slopes the wrong way on a bend)', tr: 'Ters eğim (virajda yol dışa doğru eğimli)' },
  { id: 'narrows-both', dft: '516', group: 'warning', en: 'Road narrows on both sides', tr: 'Yol her iki taraftan daralıyor' },
  { id: 'narrows-right', dft: '517', group: 'warning', en: 'Road narrows on the right', tr: 'Yol sağdan daralıyor' },
  { id: 'dual-ends', dft: '520', group: 'warning', en: 'Dual carriageway ends', tr: 'Bölünmüş yol sona eriyor' },
  { id: 'two-way', dft: '521', group: 'warning', en: 'Two-way traffic straight ahead', tr: 'İleride çift yönlü trafik' },
  { id: 'two-way-crosses', dft: '522', group: 'warning', en: 'Two-way traffic crosses a one-way road', tr: 'Çift yönlü trafik tek yönlü yolu kesiyor' },
  { id: 'steep-down', dft: '523.1', group: 'warning', en: 'Steep hill downwards', tr: 'Dik iniş' },
  { id: 'steep-up', dft: '524.1', group: 'warning', en: 'Steep hill upwards', tr: 'Dik yokuş (çıkış)' },
  { id: 'hump-bridge', dft: '528', group: 'warning', en: 'Hump bridge', tr: 'Kambur köprü (görüş kısıtlı)' },
  { id: 'tunnel', dft: '529.1', group: 'warning', en: 'Tunnel ahead', tr: 'İleride tünel' },
  { id: 'swing-bridge', dft: '529', group: 'warning', en: 'Opening or swing bridge ahead', tr: 'İleride açılır/döner köprü' },
  { id: 'arch-bridge', dft: '531.1M', group: 'warning', en: 'Low bridge — maximum headroom at arch bridge ahead', tr: 'Alçak köprü — kemer köprüde azami yükseklik' },
  { id: 'signals-ahead', dft: '543', group: 'warning', en: 'Traffic signals ahead', tr: 'İleride trafik ışıkları' },
  { id: 'ped-crossing', dft: '544', group: 'warning', en: 'Pedestrian crossing ahead', tr: 'İleride yaya geçidi' },
  { id: 'peds-in-road', dft: '544.1', group: 'warning', en: 'Pedestrians in road ahead (no footway)', tr: 'İleride yolda yayalar (kaldırım yok)' },
  { id: 'frail-peds', dft: '544.2', group: 'warning', en: 'Frail (elderly) or disabled pedestrians likely to cross', tr: 'Yaşlı veya engelli yayalar karşıya geçebilir' },
  { id: 'children', dft: '545', group: 'warning', en: 'Children going to or from school', tr: 'Okula giden/okuldan gelen çocuklar' },
  { id: 'school-patrol', dft: '547.1', group: 'warning', en: 'School crossing patrol ahead', tr: 'İleride okul geçidi görevlisi' },
  { id: 'cattle', dft: '548', group: 'warning', en: 'Cattle in the road', tr: 'Yolda sığır olabilir' },
  { id: 'sheep', dft: '549', group: 'warning', en: 'Sheep in the road', tr: 'Yolda koyun olabilir' },
  { id: 'horses', dft: '550.1', group: 'warning', en: 'Accompanied horses or ponies', tr: 'Binicili/eşlik edilen atlar veya midilliler' },
  { id: 'wild-horses', dft: '550', group: 'warning', en: 'Wild horses or ponies', tr: 'Yabani atlar veya midilliler' },
  { id: 'wild-animals', dft: '551', group: 'warning', en: 'Wild animals (deer)', tr: 'Yabani hayvanlar (geyik)' },
  { id: 'ducks', dft: '551.2', group: 'warning', en: 'Wild fowl (ducks)', tr: 'Yaban kuşları (ördekler)' },
  { id: 'cattle-grid', dft: '552', group: 'warning', en: 'Cattle grid', tr: 'Hayvan ızgarası (yolda metal ızgara)' },
  { id: 'agri', dft: '553.1', group: 'warning', en: 'Agricultural vehicles', tr: 'Tarım araçları' },
  { id: 'ford', dft: '554', group: 'warning', en: 'Ford ahead (water across the road)', tr: 'İleride su geçidi (yol suyla kaplı)' },
  { id: 'ice', dft: '554.2', group: 'warning', en: 'Risk of ice', tr: 'Buzlanma tehlikesi' },
  { id: 'quayside', dft: '555', group: 'warning', en: 'Quayside or river bank', tr: 'Rıhtım veya nehir kenarı' },
  { id: 'uneven', dft: '556', group: 'warning', en: 'Uneven road', tr: 'Bozuk/engebeli yol' },
  { id: 'soft-verges', dft: '556.1', group: 'warning', en: 'Soft verges', tr: 'Yumuşak banket (yol kenarı)' },
  { id: 'humps', dft: '557.1', group: 'warning', en: 'Road humps', tr: 'Hız tümsekleri' },
  { id: 'slippery', dft: '557', group: 'warning', en: 'Slippery road', tr: 'Kaygan yol' },
  { id: 'aircraft', dft: '558', group: 'warning', en: 'Low-flying aircraft or sudden aircraft noise', tr: 'Alçak uçan uçak veya ani uçak gürültüsü' },
  { id: 'rocks', dft: '559', group: 'warning', en: 'Falling or fallen rocks', tr: 'Düşen/düşmüş kaya' },
  { id: 'other-danger', dft: '562', group: 'warning', en: 'Other danger (plate below says what)', tr: 'Diğer tehlike (alttaki levha ne olduğunu söyler)' },
  { id: 'side-winds', dft: '581', group: 'warning', en: 'Side winds', tr: 'Yan rüzgâr' },
  { id: 'queues', dft: '584', group: 'warning', en: 'Traffic queues likely ahead', tr: 'İleride trafik kuyruğu olabilir' },
  { id: 'cycle-route-ahead', dft: '950', group: 'warning', en: 'Cycle route ahead', tr: 'İleride bisiklet yolu' },
  { id: 'stop-100', dft: '502', group: 'warning', en: 'Distance to STOP line ahead', tr: 'İleride DUR çizgisine mesafe' },

  // ---------- Orders / prohibitions ----------
  { id: 'stop', dft: '601.1', group: 'order', en: 'Stop and give way', tr: 'DUR ve yol ver (tamamen durmak zorunlu)' },
  { id: 'give-way', dft: '602', group: 'order', en: 'Give way to traffic on the major road', tr: 'Ana yoldaki trafiğe yol ver' },
  { id: 'no-entry', dft: '616', group: 'order', en: 'No entry for vehicular traffic', tr: 'Taşıt giremez' },
  { id: 'no-right', dft: '612', group: 'order', en: 'No right turn', tr: 'Sağa dönülmez' },
  { id: 'no-left', dft: '613', group: 'order', en: 'No left turn', tr: 'Sola dönülmez' },
  { id: 'no-u-turn', dft: '614', group: 'order', en: 'No U-turns', tr: 'U dönüşü yapılmaz' },
  { id: 'no-overtaking', dft: '632', group: 'order', en: 'No overtaking', tr: 'Sollamak yasak' },
  { id: 'no-vehicles', dft: '617', group: 'order', en: 'No vehicles except bicycles being pushed', tr: 'Taşıt giremez (elle itilen bisikletler hariç)' },
  { id: 'no-motor-vehicles', dft: '619', group: 'order', en: 'No motor vehicles', tr: 'Motorlu taşıt giremez' },
  { id: 'no-motorcycles', dft: '619.2', group: 'order', en: 'No motorcycles', tr: 'Motosiklet giremez' },
  { id: 'no-goods', dft: '622.1A', group: 'order', en: 'No goods vehicles over the maximum gross weight shown', tr: 'Gösterilen ağırlığı aşan yük taşıtları giremez' },
  { id: 'no-caravans', dft: '622.7', group: 'order', en: 'No towed caravans', tr: 'Römork/karavan çeken araç giremez' },
  { id: 'no-horses', dft: '622.6', group: 'order', en: 'No ridden or accompanied horses', tr: 'Atlı giremez' },
  { id: 'no-pedestrians', dft: '625.1', group: 'order', en: 'No pedestrians', tr: 'Yaya giremez' },
  { id: 'no-cycling', dft: '951', group: 'order', en: 'No cycling', tr: 'Bisiklet sürülmez' },
  { id: 'no-buses', dft: '952', group: 'order', en: 'No buses (over 8 passenger seats)', tr: 'Otobüs giremez (8 yolcu koltuğundan fazla)' },
  { id: 'max-height', dft: '629.2A', group: 'order', en: 'No vehicles over the height shown', tr: 'Gösterilen yüksekliği aşan araç giremez' },
  { id: 'max-width', dft: '629', group: 'order', en: 'No vehicles wider than shown', tr: 'Gösterilen genişliği aşan araç giremez' },
  { id: 'give-priority', dft: '615', group: 'order', en: 'Give priority to vehicles from the opposite direction', tr: 'Karşı yönden gelen araçlara öncelik ver' },
  { id: 'no-stopping', dft: '642', group: 'order', en: 'No stopping (clearway)', tr: 'Durmak yasak (clearway)' },
  { id: 'stop-police', dft: '633', group: 'order', en: 'Stop — police', tr: 'Dur — polis' },

  // ---------- Speed ----------
  { id: 'speed-20', dft: '670V20', group: 'speed', en: 'Maximum speed 20 mph', tr: 'Azami hız 20 mil/saat' },
  { id: 'speed-30', dft: '670V30', group: 'speed', en: 'Maximum speed 30 mph', tr: 'Azami hız 30 mil/saat' },
  { id: 'speed-40', dft: '670', group: 'speed', en: 'Maximum speed 40 mph', tr: 'Azami hız 40 mil/saat' },
  { id: 'speed-50', dft: '670V50', group: 'speed', en: 'Maximum speed 50 mph', tr: 'Azami hız 50 mil/saat' },
  { id: 'speed-60', dft: '670V60', group: 'speed', en: 'Maximum speed 60 mph', tr: 'Azami hız 60 mil/saat' },
  { id: 'national', dft: '671', group: 'speed', en: 'National speed limit applies', tr: 'Ulusal hız sınırı geçerli (araba: tek şeritli yolda 60, bölünmüş yol/otoyolda 70)' },
  { id: 'min-speed', dft: '672', group: 'speed', en: 'Minimum speed 30 mph', tr: 'Asgari hız 30 mil/saat' },
  { id: 'end-min-speed', dft: '673', group: 'speed', en: 'End of minimum speed', tr: 'Asgari hız sınırı sonu' },
  { id: 'zone-20', dft: '674', group: 'speed', en: 'Start of 20 mph zone', tr: '20 mil/saat bölgesi başlangıcı' },
  { id: 'zone-20-end', dft: '675', group: 'speed', en: 'End of 20 mph zone', tr: '20 mil/saat bölgesi sonu' },
  { id: 'camera', dft: '880', group: 'speed', en: 'Speed camera ahead (with speed limit reminder)', tr: 'İleride hız kamerası (hız sınırı hatırlatmalı)' },
  { id: 'avg-camera', dft: '878', group: 'speed', en: 'Average speed cameras in use', tr: 'Ortalama hız kameraları kullanılıyor' },

  // ---------- Mandatory ----------
  { id: 'turn-left', dft: '606', group: 'mandatory', en: 'Turn left', tr: 'Sola dönünüz' },
  { id: 'turn-left-ahead', dft: '609', group: 'mandatory', en: 'Turn left ahead', tr: 'İleriden sola dönünüz' },
  { id: 'keep-left', dft: '610', group: 'mandatory', en: 'Keep left', tr: 'Soldan gidiniz' },
  { id: 'either-side', dft: '611', group: 'mandatory', en: 'Vehicles may pass either side to reach the same destination', tr: 'Aynı yere varmak için her iki taraftan geçilebilir' },
  { id: 'mini-roundabout', dft: '611.1', group: 'mandatory', en: 'Mini-roundabout (give way to traffic from the immediate right)', tr: 'Mini döner kavşak (hemen sağınızdan gelene yol verin)' },
  { id: 'buses-cycles-only', dft: '953', group: 'mandatory', en: 'Route for buses and cycles only', tr: 'Sadece otobüs ve bisiklet yolu' },
  { id: 'trams-only', dft: '953.1', group: 'mandatory', en: 'Trams only', tr: 'Sadece tramvay' },
  { id: 'cycles-only', dft: '955', group: 'mandatory', en: 'Route for pedal cycles only', tr: 'Sadece bisiklet yolu' },
  { id: 'shared-path', dft: '956', group: 'mandatory', en: 'Shared route for pedal cycles and pedestrians', tr: 'Bisiklet ve yayalar için ortak yol' },
  { id: 'segregated-path', dft: '957', group: 'mandatory', en: 'Segregated pedal cycle and pedestrian route', tr: 'Ayrılmış bisiklet ve yaya yolu' },

  // ---------- Information ----------
  { id: 'parking', dft: '801', group: 'info', en: 'Parking place', tr: 'Park yeri' },
  { id: 'one-way', dft: '810L', group: 'info', en: 'One-way traffic', tr: 'Tek yönlü yol' },
  { id: 'priority-oncoming', dft: '811', group: 'info', en: 'Priority over vehicles from the opposite direction', tr: 'Karşıdan gelen araçlara göre önceliğiniz var' },
  { id: 'no-through', dft: '816', group: 'info', en: 'No through road', tr: 'Çıkmaz yol' },
  { id: 'passing-place', dft: '822', group: 'info', en: 'Passing place (single-track road)', tr: 'Geçiş cebi (tek şeritli yolda)' },
  { id: 'hospital', dft: '827.2', group: 'info', en: 'Hospital ahead with Accident and Emergency', tr: 'İleride acil servisli hastane' },
  { id: 'countdown-motorway', dft: '823', group: 'info', en: 'Countdown marker: 300 yards to the exit (motorway)', tr: 'Geri sayım işareti: çıkışa 300 yard (otoyol)' },
  { id: 'countdown-primary', dft: '823V', group: 'info', en: 'Countdown marker: 300 yards to the next junction/roundabout (primary road)', tr: 'Geri sayım işareti: sonraki kavşağa 300 yard (ana yol)' },
  { id: 'home-zone', dft: '881A', group: 'info', en: 'Home zone entry (pedestrians and children may be in the road)', tr: 'Yaşam bölgesi girişi (yolda yaya ve çocuk olabilir)' },
  { id: 'traffic-calming', dft: '883', group: 'info', en: 'Traffic calming area', tr: 'Trafik sakinleştirme bölgesi' },
  { id: 'quiet-lane', dft: '884', group: 'info', en: 'Quiet lane (expect pedestrians, cyclists, horse riders)', tr: 'Sakin yol (yaya, bisikletli, atlı beklenir)' },
  { id: 'disabled-parking', dft: '661A', group: 'info', en: 'Parking reserved for Blue Badge holders', tr: 'Mavi Kart (engelli) sahiplerine ayrılmış park' },

  // ---------- Bus / cycle ----------
  { id: 'bus-lane-junction', dft: '962', group: 'buscycle', en: 'Bus lane on road at junction ahead', tr: 'İlerideki kavşakta yolda otobüs şeridi' },
  { id: 'contraflow-bus', dft: '960', group: 'buscycle', en: 'Contraflow bus lane', tr: 'Ters yönlü otobüs şeridi' },
  { id: 'with-flow-cycle', dft: '959.1', group: 'buscycle', en: 'With-flow cycle lane', tr: 'Trafikle aynı yönde bisiklet şeridi' },
  { id: 'cycle-lane-junction', dft: '962.1', group: 'buscycle', en: 'Cycle lane at junction ahead', tr: 'İlerideki kavşakta bisiklet şeridi' },
  { id: 'bus-stop', dft: '970', group: 'buscycle', en: 'Bus stop', tr: 'Otobüs durağı' },
  { id: 'cycle-parking', dft: '968.1', group: 'buscycle', en: 'Parking place for pedal cycles', tr: 'Bisiklet park yeri' },

  // ---------- Rail / tram ----------
  { id: 'level-gate', dft: '770', group: 'rail', en: 'Level crossing with barrier or gate ahead', tr: 'İleride bariyerli/kapılı hemzemin geçit' },
  { id: 'level-no-gate', dft: '771', group: 'rail', en: 'Level crossing without barrier or gate ahead', tr: 'İleride bariyersiz hemzemin geçit' },
  { id: 'trams-crossing', dft: '772', group: 'rail', en: 'Trams crossing ahead', tr: 'İleride tramvay geçişi' },
  { id: 'level-cross', dft: '774', group: 'rail', en: 'Location of level crossing without barrier', tr: 'Bariyersiz hemzemin geçidin yeri' },
  { id: 'another-train', dft: '776', group: 'rail', en: 'Another train coming (lights keep flashing — keep waiting)', tr: 'Başka tren geliyor (ışıklar yanıp sönmeye devam ediyor — beklemeye devam)' },
  { id: 'overhead-cable', dft: '779', group: 'rail', en: 'Overhead electric cable; plate shows maximum safe height', tr: 'Havai elektrik hattı; levha güvenli azami yüksekliği gösterir' },
  { id: 'level-countdown', dft: '789', group: 'rail', en: 'Countdown marker to a concealed level crossing', tr: 'Görünmeyen hemzemin geçide geri sayım işareti' },
  { id: 'tramway-look', dft: '963.3', group: 'rail', en: 'Tramway — look both ways (for pedestrians)', tr: 'Tramvay yolu — iki yöne de bakın (yayalar için)' },

  // ---------- Motorway ----------
  { id: 'motorway-start', dft: '2901', group: 'motorway', en: 'Start of motorway and point from which motorway regulations apply', tr: 'Otoyol başlangıcı — otoyol kuralları buradan itibaren geçerli' },
  { id: 'motorway-end-1mile', dft: '2930', group: 'motorway', en: 'End of motorway in 1 mile', tr: '1 mil sonra otoyol bitiyor' },
  { id: 'motorway-end', dft: '2931', group: 'motorway', en: 'End of motorway', tr: 'Otoyol sonu' },
  { id: 'motorway-direction', dft: '2911', group: 'motorway', en: 'Motorway direction sign (blue background)', tr: 'Otoyol yön levhası (mavi zemin)' },
  { id: 'signal-speed', dft: '6001', group: 'motorway', en: 'Temporary maximum speed advised (flashing amber lamps)', tr: 'Geçici azami hız (yanıp sönen turuncu lambalar)' },
  { id: 'signal-change-lane', dft: '6003', group: 'motorway', en: 'Change lane — move to the lane on the left', tr: 'Şerit değiştir — soldaki şeride geç' },
  { id: 'signal-lanes-closed', dft: '6006', group: 'motorway', en: 'Lanes closed ahead — use the lanes shown', tr: 'İleride şeritler kapalı — gösterilen şeritleri kullanın' },
  { id: 'signal-fog', dft: '6011', group: 'motorway', en: 'Temporary warning: fog', tr: 'Geçici uyarı: sis' },
  { id: 'signal-end', dft: '6012', group: 'motorway', en: 'End of restriction', tr: 'Kısıtlama sonu' },
  { id: 'signal-red-x', dft: '6031.1', group: 'motorway', en: 'Red X with flashing red lamps — do not proceed further in this lane', tr: 'Kırmızı X ve yanıp sönen kırmızı lambalar — bu şeritte daha ileri gitmeyin' },
  { id: 'keep-apart', dft: '2933', group: 'motorway', en: 'Keep apart 2 chevrons — keep a safe gap', tr: '2 ok işareti arası mesafe bırakın — güvenli mesafe' },
  { id: 'emergency-phone', dft: '2713', group: 'motorway', en: 'Direction to the nearest emergency telephone', tr: 'En yakın acil telefonun yönü' },
  { id: 'no-hard-shoulder', dft: '820.1', group: 'motorway', en: 'No hard shoulder for 400 yards', tr: '400 yard boyunca emniyet şeridi yok' },
  { id: 'services', dft: '2918', group: 'motorway', en: 'Services 10 miles ahead', tr: '10 mil ileride dinlenme tesisi' },

  // ---------- Temporary ----------
  { id: 'try-brakes', dft: '554.1', group: 'temporary', en: 'Try your brakes (after a ford or flood)', tr: 'Frenlerinizi deneyin (su geçidinden sonra)' },
  { id: 'accident', dft: '563', group: 'temporary', en: 'Accident ahead', tr: 'İleride kaza' },
  { id: 'new-layout', dft: '7014', group: 'temporary', en: 'New road layout ahead', tr: 'İleride yeni yol düzeni' },
  { id: 'diversion', dft: '2702', group: 'temporary', en: 'Diversion route', tr: 'Güzergâh değişikliği (sapma) yolu' },
  { id: 'diverted-traffic', dft: '2704', group: 'temporary', en: 'Diverted traffic — follow this route', tr: 'Yönlendirilen trafik — bu yolu izleyin' },
  { id: 'dual-ahead', dft: '818', group: 'info', en: 'Dual carriageway ahead', tr: 'İleride bölünmüş yol' },
  { id: 'single-track', dft: '821', group: 'info', en: 'Single track road with passing places', tr: 'Geçiş cepli tek şeritli yol' },
  { id: 'tourist-info', dft: 'T1', group: 'info', en: 'Tourist information point (brown sign)', tr: 'Turist bilgi noktası (kahverengi levha)' },
  { id: 'tourist-direction', dft: '2925', group: 'info', en: 'Tourist attraction directions (brown sign)', tr: 'Turistik yer yönlendirmesi (kahverengi levha)' },
  { id: 'police-slow', dft: '829.1', group: 'temporary', en: 'Police sign — slow down', tr: 'Polis levhası — yavaşlayın' }
]

export const signById = Object.fromEntries(signs.map((s) => [s.id, s]))
