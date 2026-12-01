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
    ruleEn: 'Mostly triangular with a red border. They warn you of a hazard ahead — slow down and be ready.'
  },
  {
    id: 'order',
    en: 'Signs giving orders (prohibitions)',
    ruleEn: 'Circles with a red border tell you what you must NOT do. STOP is octagonal; GIVE WAY is an upside-down triangle.'
  },
  {
    id: 'speed',
    en: 'Speed limit signs',
    ruleEn: 'A red circle with a number is a MAXIMUM limit. A blue circle with a number is a MINIMUM limit.'
  },
  {
    id: 'mandatory',
    en: 'Mandatory signs (positive instructions)',
    ruleEn: 'Blue circles with no red border tell you what you MUST do.'
  },
  {
    id: 'info',
    en: 'Information signs',
    ruleEn: 'Rectangles give information. Blue = motorways/information, green = primary routes, white = local routes, brown = tourist.'
  },
  {
    id: 'buscycle',
    en: 'Bus, tram and cycle signs',
    ruleEn: 'Lanes and routes reserved for buses, trams or cycles. Check the times on the plate.'
  },
  {
    id: 'rail',
    en: 'Level crossings and trams',
    ruleEn: 'Railway and tram crossing signs. Never stop on a level crossing.'
  },
  {
    id: 'motorway',
    en: 'Motorway signs and signals',
    ruleEn: 'Blue signs. Overhead and roadside signals with flashing amber lamps warn of hazards; a red X closes a lane.'
  },
  {
    id: 'temporary',
    en: 'Roadworks and temporary signs',
    ruleEn: 'Temporary signs and diversions. Yellow diversion signs show a route to follow; temporary speed limits are mandatory.'
  }
]

export const signs = [
  // ---------- Warning ----------
  { id: 'crossroads', dft: '504.1', group: 'warning', en: 'Crossroads ahead' },
  { id: 't-junction', dft: '505.1', group: 'warning', en: 'T-junction ahead' },
  { id: 'side-road', dft: '506.1', group: 'warning', en: 'Side road ahead' },
  { id: 'staggered', dft: '507.1', group: 'warning', en: 'Staggered junction ahead' },
  { id: 'merge-left', dft: '508.1', group: 'warning', en: 'Traffic merging from the left ahead' },
  { id: 'roundabout-ahead', dft: '510', group: 'warning', en: 'Roundabout ahead' },
  { id: 'bend-left', dft: '512L', group: 'warning', en: 'Bend to the left ahead' },
  { id: 'double-bend', dft: '513', group: 'warning', en: 'Double bend ahead, first to the left' },
  { id: 'adverse-camber', dft: '513.1', group: 'warning', en: 'Adverse camber (road slopes the wrong way on a bend)' },
  { id: 'narrows-both', dft: '516', group: 'warning', en: 'Road narrows on both sides' },
  { id: 'narrows-right', dft: '517', group: 'warning', en: 'Road narrows on the right' },
  { id: 'dual-ends', dft: '520', group: 'warning', en: 'Dual carriageway ends' },
  { id: 'two-way', dft: '521', group: 'warning', en: 'Two-way traffic straight ahead' },
  { id: 'two-way-crosses', dft: '522', group: 'warning', en: 'Two-way traffic crosses a one-way road' },
  { id: 'steep-down', dft: '523.1', group: 'warning', en: 'Steep hill downwards' },
  { id: 'steep-up', dft: '524.1', group: 'warning', en: 'Steep hill upwards' },
  { id: 'hump-bridge', dft: '528', group: 'warning', en: 'Hump bridge' },
  { id: 'tunnel', dft: '529.1', group: 'warning', en: 'Tunnel ahead' },
  { id: 'swing-bridge', dft: '529', group: 'warning', en: 'Opening or swing bridge ahead' },
  { id: 'arch-bridge', dft: '531.1M', group: 'warning', en: 'Low bridge — maximum headroom at arch bridge ahead' },
  { id: 'signals-ahead', dft: '543', group: 'warning', en: 'Traffic signals ahead' },
  { id: 'ped-crossing', dft: '544', group: 'warning', en: 'Pedestrian crossing ahead' },
  { id: 'peds-in-road', dft: '544.1', group: 'warning', en: 'Pedestrians in road ahead (no footway)' },
  { id: 'frail-peds', dft: '544.2', group: 'warning', en: 'Frail (elderly) or disabled pedestrians likely to cross' },
  { id: 'children', dft: '545', group: 'warning', en: 'Children going to or from school' },
  { id: 'school-patrol', dft: '547.1', group: 'warning', en: 'School crossing patrol ahead' },
  { id: 'cattle', dft: '548', group: 'warning', en: 'Cattle in the road' },
  { id: 'sheep', dft: '549', group: 'warning', en: 'Sheep in the road' },
  { id: 'horses', dft: '550.1', group: 'warning', en: 'Accompanied horses or ponies' },
  { id: 'wild-horses', dft: '550', group: 'warning', en: 'Wild horses or ponies' },
  { id: 'wild-animals', dft: '551', group: 'warning', en: 'Wild animals (deer)' },
  { id: 'ducks', dft: '551.2', group: 'warning', en: 'Wild fowl (ducks)' },
  { id: 'cattle-grid', dft: '552', group: 'warning', en: 'Cattle grid' },
  { id: 'agri', dft: '553.1', group: 'warning', en: 'Agricultural vehicles' },
  { id: 'ford', dft: '554', group: 'warning', en: 'Ford ahead (water across the road)' },
  { id: 'ice', dft: '554.2', group: 'warning', en: 'Risk of ice' },
  { id: 'quayside', dft: '555', group: 'warning', en: 'Quayside or river bank' },
  { id: 'uneven', dft: '556', group: 'warning', en: 'Uneven road' },
  { id: 'soft-verges', dft: '556.1', group: 'warning', en: 'Soft verges' },
  { id: 'humps', dft: '557.1', group: 'warning', en: 'Road humps' },
  { id: 'slippery', dft: '557', group: 'warning', en: 'Slippery road' },
  { id: 'aircraft', dft: '558', group: 'warning', en: 'Low-flying aircraft or sudden aircraft noise' },
  { id: 'rocks', dft: '559', group: 'warning', en: 'Falling or fallen rocks' },
  { id: 'other-danger', dft: '562', group: 'warning', en: 'Other danger (plate below says what)' },
  { id: 'side-winds', dft: '581', group: 'warning', en: 'Side winds' },
  { id: 'queues', dft: '584', group: 'warning', en: 'Traffic queues likely ahead' },
  { id: 'cycle-route-ahead', dft: '950', group: 'warning', en: 'Cycle route ahead' },
  { id: 'stop-100', dft: '502', group: 'warning', en: 'Distance to STOP line ahead' },

  // ---------- Orders / prohibitions ----------
  { id: 'stop', dft: '601.1', group: 'order', en: 'Stop and give way' },
  { id: 'give-way', dft: '602', group: 'order', en: 'Give way to traffic on the major road' },
  { id: 'no-entry', dft: '616', group: 'order', en: 'No entry for vehicular traffic' },
  { id: 'no-right', dft: '612', group: 'order', en: 'No right turn' },
  { id: 'no-left', dft: '613', group: 'order', en: 'No left turn' },
  { id: 'no-u-turn', dft: '614', group: 'order', en: 'No U-turns' },
  { id: 'no-overtaking', dft: '632', group: 'order', en: 'No overtaking' },
  { id: 'no-vehicles', dft: '617', group: 'order', en: 'No vehicles except bicycles being pushed' },
  { id: 'no-motor-vehicles', dft: '619', group: 'order', en: 'No motor vehicles' },
  { id: 'no-motorcycles', dft: '619.2', group: 'order', en: 'No motorcycles' },
  { id: 'no-goods', dft: '622.1A', group: 'order', en: 'No goods vehicles over the maximum gross weight shown' },
  { id: 'no-caravans', dft: '622.7', group: 'order', en: 'No towed caravans' },
  { id: 'no-horses', dft: '622.6', group: 'order', en: 'No ridden or accompanied horses' },
  { id: 'no-pedestrians', dft: '625.1', group: 'order', en: 'No pedestrians' },
  { id: 'no-cycling', dft: '951', group: 'order', en: 'No cycling' },
  { id: 'no-buses', dft: '952', group: 'order', en: 'No buses (over 8 passenger seats)' },
  { id: 'max-height', dft: '629.2A', group: 'order', en: 'No vehicles over the height shown' },
  { id: 'max-width', dft: '629', group: 'order', en: 'No vehicles wider than shown' },
  { id: 'give-priority', dft: '615', group: 'order', en: 'Give priority to vehicles from the opposite direction' },
  { id: 'no-stopping', dft: '642', group: 'order', en: 'No stopping (clearway)' },
  { id: 'stop-police', dft: '633', group: 'order', en: 'Stop — police' },

  // ---------- Speed ----------
  { id: 'speed-20', dft: '670V20', group: 'speed', en: 'Maximum speed 20 mph' },
  { id: 'speed-30', dft: '670V30', group: 'speed', en: 'Maximum speed 30 mph' },
  { id: 'speed-40', dft: '670', group: 'speed', en: 'Maximum speed 40 mph' },
  { id: 'speed-50', dft: '670V50', group: 'speed', en: 'Maximum speed 50 mph' },
  { id: 'speed-60', dft: '670V60', group: 'speed', en: 'Maximum speed 60 mph' },
  { id: 'national', dft: '671', group: 'speed', en: 'National speed limit applies' },
  { id: 'min-speed', dft: '672', group: 'speed', en: 'Minimum speed 30 mph' },
  { id: 'end-min-speed', dft: '673', group: 'speed', en: 'End of minimum speed' },
  { id: 'zone-20', dft: '674', group: 'speed', en: 'Start of 20 mph zone' },
  { id: 'zone-20-end', dft: '675', group: 'speed', en: 'End of 20 mph zone' },
  { id: 'camera', dft: '880', group: 'speed', en: 'Speed camera ahead (with speed limit reminder)' },
  { id: 'avg-camera', dft: '878', group: 'speed', en: 'Average speed cameras in use' },

  // ---------- Mandatory ----------
  { id: 'turn-left', dft: '606', group: 'mandatory', en: 'Turn left' },
  { id: 'turn-left-ahead', dft: '609', group: 'mandatory', en: 'Turn left ahead' },
  { id: 'keep-left', dft: '610', group: 'mandatory', en: 'Keep left' },
  { id: 'either-side', dft: '611', group: 'mandatory', en: 'Vehicles may pass either side to reach the same destination' },
  { id: 'mini-roundabout', dft: '611.1', group: 'mandatory', en: 'Mini-roundabout (give way to traffic from the immediate right)' },
  { id: 'buses-cycles-only', dft: '953', group: 'mandatory', en: 'Route for buses and cycles only' },
  { id: 'trams-only', dft: '953.1', group: 'mandatory', en: 'Trams only' },
  { id: 'cycles-only', dft: '955', group: 'mandatory', en: 'Route for pedal cycles only' },
  { id: 'shared-path', dft: '956', group: 'mandatory', en: 'Shared route for pedal cycles and pedestrians' },
  { id: 'segregated-path', dft: '957', group: 'mandatory', en: 'Segregated pedal cycle and pedestrian route' },

  // ---------- Information ----------
  { id: 'parking', dft: '801', group: 'info', en: 'Parking place' },
  { id: 'one-way', dft: '810L', group: 'info', en: 'One-way traffic' },
  { id: 'priority-oncoming', dft: '811', group: 'info', en: 'Priority over vehicles from the opposite direction' },
  { id: 'no-through', dft: '816', group: 'info', en: 'No through road' },
  { id: 'passing-place', dft: '822', group: 'info', en: 'Passing place (single-track road)' },
  { id: 'hospital', dft: '827.2', group: 'info', en: 'Hospital ahead with Accident and Emergency' },
  { id: 'countdown-motorway', dft: '823', group: 'info', en: 'Countdown marker: 300 yards to the exit (motorway)' },
  { id: 'countdown-primary', dft: '823V', group: 'info', en: 'Countdown marker: 300 yards to the next junction/roundabout (primary road)' },
  { id: 'home-zone', dft: '881A', group: 'info', en: 'Home zone entry (pedestrians and children may be in the road)' },
  { id: 'traffic-calming', dft: '883', group: 'info', en: 'Traffic calming area' },
  { id: 'quiet-lane', dft: '884', group: 'info', en: 'Quiet lane (expect pedestrians, cyclists, horse riders)' },
  { id: 'disabled-parking', dft: '661A', group: 'info', en: 'Parking reserved for Blue Badge holders' },

  // ---------- Bus / cycle ----------
  { id: 'bus-lane-junction', dft: '962', group: 'buscycle', en: 'Bus lane on road at junction ahead' },
  { id: 'contraflow-bus', dft: '960', group: 'buscycle', en: 'Contraflow bus lane' },
  { id: 'with-flow-cycle', dft: '959.1', group: 'buscycle', en: 'With-flow cycle lane' },
  { id: 'cycle-lane-junction', dft: '962.1', group: 'buscycle', en: 'Cycle lane at junction ahead' },
  { id: 'bus-stop', dft: '970', group: 'buscycle', en: 'Bus stop' },
  { id: 'cycle-parking', dft: '968.1', group: 'buscycle', en: 'Parking place for pedal cycles' },

  // ---------- Rail / tram ----------
  { id: 'level-gate', dft: '770', group: 'rail', en: 'Level crossing with barrier or gate ahead' },
  { id: 'level-no-gate', dft: '771', group: 'rail', en: 'Level crossing without barrier or gate ahead' },
  { id: 'trams-crossing', dft: '772', group: 'rail', en: 'Trams crossing ahead' },
  { id: 'level-cross', dft: '774', group: 'rail', en: 'Location of level crossing without barrier' },
  { id: 'another-train', dft: '776', group: 'rail', en: 'Another train coming (lights keep flashing — keep waiting)' },
  { id: 'overhead-cable', dft: '779', group: 'rail', en: 'Overhead electric cable; plate shows maximum safe height' },
  { id: 'level-countdown', dft: '789', group: 'rail', en: 'Countdown marker to a concealed level crossing' },
  { id: 'tramway-look', dft: '963.3', group: 'rail', en: 'Tramway — look both ways (for pedestrians)' },

  // ---------- Motorway ----------
  { id: 'motorway-start', dft: '2901', group: 'motorway', en: 'Start of motorway and point from which motorway regulations apply' },
  { id: 'motorway-end-1mile', dft: '2930', group: 'motorway', en: 'End of motorway in 1 mile' },
  { id: 'motorway-end', dft: '2931', group: 'motorway', en: 'End of motorway' },
  { id: 'motorway-direction', dft: '2911', group: 'motorway', en: 'Motorway direction sign (blue background)' },
  { id: 'signal-speed', dft: '6001', group: 'motorway', en: 'Temporary maximum speed advised (flashing amber lamps)' },
  { id: 'signal-change-lane', dft: '6003', group: 'motorway', en: 'Change lane — move to the lane on the left' },
  { id: 'signal-lanes-closed', dft: '6006', group: 'motorway', en: 'Lanes closed ahead — use the lanes shown' },
  { id: 'signal-fog', dft: '6011', group: 'motorway', en: 'Temporary warning: fog' },
  { id: 'signal-end', dft: '6012', group: 'motorway', en: 'End of restriction' },
  { id: 'signal-red-x', dft: '6031.1', group: 'motorway', en: 'Red X with flashing red lamps — do not proceed further in this lane' },
  { id: 'keep-apart', dft: '2933', group: 'motorway', en: 'Keep apart 2 chevrons — keep a safe gap' },
  { id: 'emergency-phone', dft: '2713', group: 'motorway', en: 'Direction to the nearest emergency telephone' },
  { id: 'no-hard-shoulder', dft: '820.1', group: 'motorway', en: 'No hard shoulder for 400 yards' },
  { id: 'services', dft: '2918', group: 'motorway', en: 'Services 10 miles ahead' },

  // ---------- Temporary ----------
  { id: 'try-brakes', dft: '554.1', group: 'temporary', en: 'Try your brakes (after a ford or flood)' },
  { id: 'accident', dft: '563', group: 'temporary', en: 'Accident ahead' },
  { id: 'new-layout', dft: '7014', group: 'temporary', en: 'New road layout ahead' },
  { id: 'diversion', dft: '2702', group: 'temporary', en: 'Diversion route' },
  { id: 'diverted-traffic', dft: '2704', group: 'temporary', en: 'Diverted traffic — follow this route' },
  { id: 'dual-ahead', dft: '818', group: 'info', en: 'Dual carriageway ahead' },
  { id: 'single-track', dft: '821', group: 'info', en: 'Single track road with passing places' },
  { id: 'tourist-info', dft: 'T1', group: 'info', en: 'Tourist information point (brown sign)' },
  { id: 'tourist-direction', dft: '2925', group: 'info', en: 'Tourist attraction directions (brown sign)' },
  { id: 'police-slow', dft: '829.1', group: 'temporary', en: 'Police sign — slow down' }
]

export const signById = Object.fromEntries(signs.map((s) => [s.id, s]))
