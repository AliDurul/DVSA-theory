// Lessons 8–14. 
export default {
  'vehicle-handling': {
    intro: 'Vehicle handling is about controlling your car in different road and weather conditions: speed, gears, brakes and lights.',
    sections: [
      { h: 'Gears, slopes and engine braking', hc: '122',
        p: [
          'Going downhill, choose a lower gear so the engine helps slow the car and the brakes do not overheat ("brake fade").',
          'Going uphill, the car slows quickly when you ease off and the brakes work more effectively.',
          'Never coast in neutral or with the clutch down — you lose engine braking and steering control.'
        ] },
      { h: 'Bad weather', hc: '226–237',
        p: [
          'Fog: dipped headlights, fog lights below 100 m visibility; never main beam. Slow down and keep a bigger gap.',
          'Snow and ice: highest gear possible, gentle controls, up to 10× stopping distance. Snow chains only for deep snow.',
          'Heavy rain: slow down, double the gap, use dipped headlights; spray from large vehicles hides you.',
          'Fords and floods: drive slowly in a low gear with high engine revs (slipping the clutch), then test the brakes.'
        ] },
      { h: 'Night driving and lights', hc: '113–115',
        p: [
          'Use main beam on unlit roads, but dip for oncoming traffic, when following another vehicle, and as soon as an overtaking vehicle passes you.',
          'It is harder to judge speed and distance at night. Bends and dips can hide oncoming vehicles.'
        ] },
      { h: 'Road surfaces and traffic calming', hc: '153–154',
        p: [
          'Country roads: bends, mud, animals, horses, walkers and slow tractors. Drive so you can stop within the distance you can see to be clear.',
          'Road humps, chicanes and narrowings are there to slow you down — keep speed low between them too.'
        ] },
      { h: 'Wind and tunnels',
        p: [
          'Side winds are strongest on open roads, bridges and gaps between buildings. Hold the wheel firmly and allow room for others.',
          'In tunnels: dipped headlights, no sunglasses, keep your distance, and do not overtake unless clearly permitted.'
        ] }
    ],
    keyFacts: [
      'Downhill: lower gear',
      'Fog: dipped lights, never main beam',
      'Snow: highest gear possible',
      'After water: test brakes'
    ],
    tip: '"Coasting" is always the wrong answer.',
    signs: ['steep-down', 'steep-up', 'humps', 'traffic-calming', 'try-brakes']
  },

  motorway: {
    intro: 'Motorways are the safest roads per mile, but speeds are high and mistakes are serious. Special rules apply.',
    sections: [
      { h: 'Who can use a motorway', hc: '253',
        p: [
          'Not allowed: pedestrians, cyclists, horse riders, motorcycles under 50 cc, slow vehicles, agricultural vehicles, powered wheelchairs and most learners.',
          'Learner car drivers may drive on motorways in England, Scotland and Wales only with an approved driving instructor in a dual-controlled car.'
        ] },
      { h: 'Joining, lanes and leaving', hc: '259–268, 272',
        p: [
          'Joining: use the slip road to match the speed of traffic and give priority to traffic already on the motorway.',
          'Keep in the left lane unless overtaking. Overtake on the right; only pass on the left in slow queues where your lane is moving faster.',
          'On motorways with three or more lanes, vehicles towing and goods vehicles over 7.5 t must not use the right-hand lane.',
          'Leaving: countdown markers show 300, 200 and 100 yards to the exit. Get into the left lane early. If you miss your exit, carry on to the next.'
        ] },
      { h: 'Reflective studs', hc: '132',
        p: [
          'Red: left edge (hard shoulder). White: lane lines. Amber: by the central reservation. Green: slip roads and lay-bys. Green/yellow: temporary roadworks lanes.'
        ] },
      { h: 'Signals and smart motorways', hc: '255–261, 269',
        p: [
          'A speed limit in a red ring on a gantry is mandatory and camera-enforced. Flashing amber lamps warn of a hazard ahead.',
          'A red X or flashing red lamps above your lane: you must not continue in that lane.',
          'On some smart motorways the hard shoulder is a running lane — only use it when a speed limit is shown above it.',
          'National Highways Traffic Officers can stop and direct traffic. You must follow their instructions.'
        ] },
      { h: 'Breakdowns and stopping', hc: '270–278',
        p: [
          'Only stop on the hard shoulder in an emergency. Never stop to rest, use a phone or read a map. Never reverse or walk on the carriageway.',
          'If you break down: leave at the next exit if possible; otherwise use the hard shoulder or an emergency area (orange surface), hazard lights on, get out on the left, wait behind the barrier.',
          'Marker posts every 100 m point to the nearest emergency phone. Do not use a warning triangle on a motorway.',
          'Rejoining: build up speed on the hard shoulder and merge into a safe gap.'
        ] },
      { h: 'Before a motorway journey', hc: '254',
        p: [
          'Check fuel, oil, water, tyres and lights. Plan breaks — tiredness on long, monotonous motorways is a major risk.'
        ] }
    ],
    keyFacts: [
      'Studs: red–left, white–lanes, amber–centre, green–slip roads',
      'Car limit 70 mph · towing 60 mph',
      'Red X = lane closed',
      'No warning triangle on motorways'
    ],
    tip: 'Remember the stud colours with "Red Left, Amber Right (central)".',
    signs: ['motorway-start', 'motorway-end', 'signal-red-x', 'signal-speed', 'countdown-motorway', 'emergency-phone', 'keep-apart', 'no-hard-shoulder']
  },

  'rules-road': {
    intro: 'Rules of the road cover speed limits, lines and markings, junctions, crossings, parking, lighting and overtaking.',
    sections: [
      { h: 'Speed limits', hc: '124',
        p: [
          'Cars: 30 mph built-up (street lights), 60 mph single carriageway, 70 mph dual carriageway and motorway.',
          'Cars towing caravans or trailers: 30 / 50 / 60 / 60. Limits are maximums, not targets.',
          'Temporary limits at roadworks are mandatory. Never exceed the limit, even to overtake.'
        ] },
      { h: 'Lines and markings', hc: '127–132, 238–240',
        p: [
          'Double white lines with a solid line on your side: do not cross, except to pass a stationary vehicle, or a cyclist, horse or road maintenance vehicle going 10 mph or less, or to turn.',
          'Single yellow: no waiting at the times on the plate. Double yellow: no waiting at any time. Red routes: no stopping. Clearway: no stopping on the carriageway at all.',
          'Yellow box junction: do not enter unless your exit is clear (you may wait in it to turn right if only oncoming traffic blocks you).'
        ] },
      { h: 'Junctions and roundabouts', hc: '170–190',
        p: [
          'At roundabouts give way to traffic from your right. Mini-roundabouts: same rule; avoid driving over the centre.',
          'Unmarked crossroads: nobody has priority. One-way streets: use the right lane to turn right.',
          'Dual carriageways: the right lane is for overtaking or turning right. If the central gap is too small, wait until both carriageways are clear.'
        ] },
      { h: 'Crossings and level crossings', hc: '191–199, 291–299',
        p: [
          'Pelican flashing amber: give way to pedestrians on the crossing, go if clear.',
          'Level crossing: steady amber then flashing red = stop. If the lights keep flashing after a train, another train is coming. Never zigzag round barriers.'
        ] },
      { h: 'When you must stop',
        p: [
          'You must stop for: a police or traffic officer\'s signal, a school crossing patrol, a red light, a STOP sign, and if you are involved in a collision.'
        ] },
      { h: 'Parking and lights', hc: '238–252',
        p: [
          'Do not park within 10 m of a junction, at bus stops, on zigzags, opposite traffic islands, near dropped kerbs or where you obstruct others.',
          'At night: never park facing against the traffic flow. On roads over 30 mph you must leave sidelights on.',
          'Never reverse from a side road into a main road. No U-turns in one-way streets.'
        ] },
      { h: 'Overtaking and towing', hc: '162–169',
        p: [
          'Do not overtake near junctions, on bends or hill crests, at crossings, where the road narrows, or where there are double white lines with a solid line on your side.',
          'When towing a broken-down vehicle with a rope, the gap must be no more than 4.5 m.'
        ] }
    ],
    keyFacts: [
      '30 · 60 · 70 · 70 (car) — 30 · 50 · 60 · 60 (towing)',
      'Don\'t park within 10 m of a junction',
      'Tow rope max 4.5 m',
      'Horn ban 11.30 pm–7 am'
    ],
    tip: 'Speed-limit questions are easy marks — learn the table on the Exam guide page.',
    signs: ['national', 'speed-30', 'no-stopping', 'give-way', 'stop', 'mini-roundabout', 'level-gate']
  },

  signs: {
    intro: 'Signs follow a simple system of shapes and colours. Learn the system and you can work out most signs even if you have never seen them.',
    sections: [
      { h: 'Shapes and colours',
        p: [
          'Circles give orders. Red ring = must NOT. Blue circle = MUST. Triangles warn. Rectangles inform.',
          'STOP is the only octagon. GIVE WAY is the only upside-down triangle — both recognisable from behind or under snow.',
          'Direction signs: blue = motorway, green with yellow numbers = primary route, white = local route, brown = tourist. Yellow = diversions/temporary.'
        ] },
      { h: 'Traffic lights', hc: '175–177',
        p: [
          'Sequence: Red → Red + Amber → Green → Amber → Red. Red + amber still means stop.',
          'Amber alone: stop, unless you have crossed the line or are so close that stopping might cause a crash.',
          'A green filter arrow lets you go in that direction, even if the main light is red.',
          'Alternately flashing red lights (level crossings, swing bridges, fire stations, airfields) mean you MUST stop.'
        ] },
      { h: 'Road markings', hc: '127–132, Road markings section',
        p: [
          'Across the road: double broken line = give way; single solid line = stop line (with STOP sign).',
          'Along the road: hazard warning lines (long dashes) warn of hazards; edge lines mark the carriageway edge.',
          'Hatched areas: broken border = avoid unless necessary; solid border = do not enter except in an emergency.',
          'Zigzags: white at crossings, yellow outside schools — no stopping or parking.',
          'Yellow lines across the road getting closer together warn you to slow down before a roundabout or hazard.'
        ] },
      { h: 'Signals by police and other road users', hc: '103–108',
        p: [
          'A police officer\'s raised hand means stop. Police flashing headlights and pointing left means pull over on the left.',
          'Arm signals: right arm straight out = turning right; right arm moved up and down = slowing down; right arm circling = turning left.'
        ] }
    ],
    keyFacts: [
      'Red ring = don\'t · Blue circle = do · Triangle = warning',
      'Red + Amber means STOP',
      'Blue min speed · Red max speed',
      'Green signs = primary routes'
    ],
    tip: 'Use the Signs section: learn by group, then practise with the "What does this sign mean?" quiz until every sign is green.',
    signs: ['stop', 'give-way', 'no-entry', 'national', 'min-speed', 'mini-roundabout', 'give-priority', 'priority-oncoming']
  },

  documents: {
    intro: 'To drive legally you need a licence, insurance, vehicle tax and (for most cars over 3 years old) an MOT. You must also keep the DVLA informed.',
    sections: [
      { h: 'Licence and learners',
        p: [
          'Learners need a provisional licence, insurance, L plates (D plates in Wales) and a supervisor aged 21+ who has held a full licence for 3 years.',
          'New Drivers Act: 6 or more penalty points within 2 years of passing = licence revoked. You must retake the theory and practical tests.',
          'Tell the DVLA if you change your name or address, or develop a medical condition that affects driving. Renew the photocard every 10 years.'
        ] },
      { h: 'Insurance',
        p: [
          'Third party (legal minimum): covers other people, vehicles and property. Third party, fire and theft: adds your car for fire/theft. Comprehensive: also your own car in a crash.',
          'Excess: the amount you pay towards each claim (e.g. the first £500).',
          'A cover note is temporary proof of insurance until the certificate arrives.',
          'Premiums can fall with Pass Plus, a no-claims bonus, a higher voluntary excess or a lower-risk car.',
          'Driving uninsured: unlimited fine, 6–8 points, possible disqualification and seizure of the vehicle. Check you are insured before driving any vehicle.'
        ] },
      { h: 'MOT, tax and SORN',
        p: [
          'First MOT at 3 years old, then every year. Without a valid MOT you may only drive to a pre-booked test or repairs.',
          'To tax a vehicle it must be insured and have a valid MOT (if required). The registered keeper is responsible for tax.',
          'SORN: declares an untaxed vehicle is kept off the road. Valid until the vehicle is taxed, sold or scrapped.'
        ] },
      { h: 'V5C and producing documents',
        p: [
          'The V5C (log book) shows the registered keeper — not necessarily the owner — and the vehicle\'s details. The keeper must keep it up to date.',
          'If the police ask, you may have to produce your licence, insurance and MOT at a police station within 7 days.'
        ] }
    ],
    keyFacts: [
      'MOT: first at 3 years, then yearly',
      '6 points in 2 years = licence revoked (new drivers)',
      'Produce documents within 7 days',
      'Supervisor: 21+, full licence 3 years'
    ],
    tip: 'Documents questions are pure memory. Make flashcards of the numbers: 3 years, 1 year, 7 days, 6 points, 2 years, 21/3 years.',
    signs: []
  },

  incidents: {
    intro: 'This topic covers what to do at a collision or breakdown, first aid, and emergencies in tunnels and on level crossings. Since 2026 it includes CPR and defibrillators (AEDs).',
    sections: [
      { h: 'At the scene of a collision', hc: '283–287',
        p: [
          'Use hazard lights, warn other traffic, switch off engines and forbid smoking. Call 999 or 112 with exact details.',
          'Do not move casualties unless they are in danger. Do not remove a motorcyclist\'s helmet unless essential.',
          'If involved, you must stop and give your details. If anyone is injured and you cannot produce insurance at the scene, report to the police within 24 hours.',
          'Vehicles with orange hazard plates carry dangerous goods. Keep clear and tell the emergency services what the plate says.'
        ] },
      { h: 'First aid: DR ABC', hc: 'Annex 7',
        p: [
          'Danger → Response → Airway → Breathing → Compressions.',
          'Not breathing normally: call for help and start CPR. Adult: two hands, 5–6 cm deep, 100–120 per minute. Child: one hand, about 5 cm. Infant: two fingers, about 4 cm.',
          'AED (defibrillator): anyone can use one. Switch it on and follow the spoken instructions.',
          'Unconscious but breathing: recovery position, keep checking breathing.',
          'Bleeding: firm pressure with a clean pad. Burns: cool with clean cold water for at least 10 minutes; do not remove anything stuck to the burn.',
          'Shock: reassure, keep warm, do not give food or drink.'
        ] },
      { h: 'Breakdowns', hc: '274–278',
        p: [
          'Normal roads: get off the road if possible, hazard lights on (sidelights at night), warning triangle at least 45 m behind — never on a motorway.',
          'Tyre blowout: hold the wheel firmly, ease off and slow down gradually.',
          'Engine fire: stop, get everyone out, call 999; do not open the bonnet.'
        ] },
      { h: 'Tunnels and level crossings', hc: '299',
        p: [
          'Fire in your car in a tunnel: drive out if you can. If not, stop, switch off, leave the car and use the emergency point.',
          'Broken down on a level crossing: get everyone out and clear, phone the signal operator, move the car only if there is time. If the alarm sounds, get clear immediately.'
        ] }
    ],
    keyFacts: [
      'DR ABC',
      'CPR: 100–120 per minute · adult 5–6 cm',
      'Burns: cool water 10+ minutes',
      'Warning triangle 45 m · never on motorways',
      'Report injury collision within 24 h'
    ],
    tip: 'The 2026 question bank added AED questions: the answer is always "switch it on and follow the instructions".',
    signs: ['accident', 'level-gate', 'another-train']
  },

  loading: {
    intro: 'The driver is responsible for the vehicle and everything in it: passengers, animals and loads, including trailers and caravans.',
    sections: [
      { h: 'Loading the car', hc: '98',
        p: [
          'Never overload. Extra weight affects braking, steering and stability.',
          'Keep heavy items low and central. Secure everything — loose items become dangerous in a crash.',
          'Heavy loads may need higher tyre pressures and adjusted headlight aim (check the handbook).',
          'Roof racks raise the centre of gravity and add drag. Load them lightly and remove them when empty.'
        ] },
      { h: 'Passengers and animals', hc: '57, 99–102',
        p: [
          'Children under 3 must use a suitable child restraint. Children must use a child seat until 12 years old or 135 cm tall.',
          'Pets must be restrained (carrier, harness or guard) so they cannot distract you or be hurt.'
        ] },
      { h: 'Towing', hc: '98, 160, 265',
        p: [
          'Never exceed the towing limits in the handbook or on the VIN plate. Nose weight is the downward load on the tow ball.',
          'A stabiliser reduces snaking. If the trailer snakes, ease off the accelerator slowly — no harsh braking or steering.',
          'The trailer must show your number plate and working lights. Fit towing mirrors if you cannot see past it.',
          'Towing limits: 50 mph single carriageway, 60 mph dual carriageway and motorway; not in the right lane of a 3-lane motorway.'
        ] }
    ],
    keyFacts: [
      'Driver responsible for the load',
      'Snaking: ease off gently',
      'Towing: 50 single · 60 dual/motorway',
      'Child seat until 12 years or 135 cm'
    ],
    tip: 'This is the smallest topic — usually only 1 or 2 questions — but easy marks.',
    signs: ['no-caravans']
  }
}
