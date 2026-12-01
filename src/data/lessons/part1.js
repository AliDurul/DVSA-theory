// Lessons 1–7. 
// Based on The Highway Code (rule numbers in `hc`) and DVSA theory test topics.
export default {
  alertness: {
    intro: 'Alertness means concentrating, observing and anticipating. Most collisions happen because a driver did not see or did not expect a hazard.',
    sections: [
      { h: 'Observation: mirrors and blind spots', hc: '159–161',
        p: [
          'Use the Mirrors – Signal – Manoeuvre (MSM) routine before moving off, changing lanes, turning, slowing or stopping.',
          'Mirrors do not show everything. Before moving off or changing lanes, look over your shoulder into the blind spot.',
          'Windscreen pillars can hide a cyclist, motorcyclist or pedestrian at junctions and roundabouts — move your head to look around them.',
          'At junctions with a poor view, creep forward slowly ("peep and creep") until you can see properly.'
        ] },
      { h: 'Distractions', hc: '148–150',
        p: [
          'It is illegal to hold a phone or sat-nav while driving — even when stopped in traffic. Penalty: 6 points and £200. New drivers lose their licence at 6 points.',
          'Hands-free is legal but still distracting. If a call comes in, let it go to voicemail and stop somewhere safe to call back.',
          'Set your sat-nav, radio and climate before you set off. Eating, drinking, loud music and passengers can all distract you.'
        ] },
      { h: 'Tiredness', hc: '91',
        p: [
          'Plan a break of at least 15 minutes every 2 hours. The riskiest times are early morning, mid-afternoon and late at night.',
          'If you feel sleepy, stop somewhere safe. On a motorway, leave at the next exit or services — never stop on the hard shoulder to rest.',
          'Fresh air helps only for a short time. Two caffeine drinks and a 15-minute nap are recommended.'
        ] },
      { h: 'Anticipation',
        p: [
          'Scan far ahead, to the sides and behind. Look for clues: brake lights, a ball in the road, a bus at a stop, feet under parked cars.',
          'Slow down for hump bridges, bends and hill crests — you cannot see what is beyond them.',
          'Before slowing down, check your mirrors so you know how the traffic behind will be affected.'
        ] },
      { h: 'Lights and the horn', hc: '110–112',
        p: [
          'Flashing your headlights only means "I am here". Never use it as an instruction, and never assume it is one.',
          'When dazzled at night, slow down or stop. Do not retaliate with main beam.'
        ] }
    ],
    keyFacts: [
      'MSM: Mirrors – Signal – Manoeuvre',
      'Hand-held phone: 6 points + £200',
      'Break: 15 minutes every 2 hours',
      'Overtaking a cyclist: at least 1.5 m at up to 30 mph'
    ],
    tip: 'In the test, the safest answer is usually the one where you look again, slow down or wait.',
    signs: []
  },

  attitude: {
    intro: 'Attitude is about patience, courtesy and responsibility. A good attitude reduces risk for you and for everyone around you.',
    sections: [
      { h: 'The hierarchy of road users', hc: 'H1–H3',
        p: [
          'Since 2022 The Highway Code says those who can cause the greatest harm have the greatest responsibility. Drivers must look out for pedestrians, cyclists and horse riders.',
          'At a junction, give way to pedestrians crossing or waiting to cross the road you are turning into.',
          'Do not cut across cyclists, horse riders or horse-drawn vehicles going straight ahead when you turn.'
        ] },
      { h: 'Following distance and tailgating', hc: '126',
        p: [
          'Keep at least a two-second gap on fast roads. Tailgating is dangerous and intimidating.',
          'If someone tailgates you, do not brake-test them. Gradually increase the gap in front so you can slow down more gently if needed.'
        ] },
      { h: 'Courtesy and patience', hc: '147, 168–169',
        p: [
          'When being overtaken, keep a steady course and do not speed up. Ease off if needed to let the vehicle pull in.',
          'If you are driving slowly and a queue builds up, pull in where it is safe and let traffic pass.',
          'Be patient with learners, new drivers, older drivers and anyone who makes a mistake. Avoid eye contact with aggressive drivers.',
          'Do not wave pedestrians or other drivers out — you may be leading them into danger.'
        ] },
      { h: 'Emergency and special vehicles', hc: '219',
        p: [
          'Blue lights: police, fire, ambulance, and others such as coastguard. Green flashing: a doctor on call. Amber: slow-moving vehicle.',
          'Let emergency vehicles pass when it is safe and legal. Do not go through red lights, mount the pavement dangerously or brake harshly.',
          'Give way to buses pulling out from stops when safe. Trams cannot steer — never stop on tram lines.'
        ] },
      { h: 'Horses and the horn', hc: '112, 215',
        p: [
          'Pass horses at no more than 10 mph and leave at least 2 metres. Never sound your horn or rev near them.',
          'Use the horn only to warn of your presence. Not when stationary, and not in a built-up area between 11.30 pm and 7 am.'
        ] },
      { h: 'Advanced stop lines', hc: '178',
        p: [
          'Some traffic lights have a second stop line with a box for cyclists. Stop at the first line. If the lights change after you crossed the first line, stop at the second.'
        ] }
    ],
    keyFacts: [
      'Pass horses: under 10 mph, 2 m away',
      'Horn ban: 11.30 pm – 7 am in built-up areas',
      'Green flashing light = doctor',
      'Being overtaken: never speed up'
    ],
    tip: 'Answers that show anger, hurry or "teaching someone a lesson" are always wrong.',
    signs: []
  },

  'safety-vehicle': {
    intro: 'Your vehicle must be roadworthy. You are responsible for its condition, its emissions and the safety of your passengers.',
    sections: [
      { h: 'Tyres',
        p: [
          'Legal minimum tread for cars: 1.6 mm across the central three-quarters of the tread, around the whole circumference.',
          'Check pressures when tyres are cold. Under-inflation increases fuel use, makes steering heavy and wears tyre edges.',
          'Look for cuts, bulges and uneven wear. Uneven wear can mean faulty brakes, suspension or wheel alignment.'
        ] },
      { h: 'Checks and warning signs',
        p: [
          'Regularly check: engine oil, coolant, brake fluid, screenwash, lights, tyres. Remember "POWDER": Petrol, Oil, Water, Damage, Electrics, Rubber.',
          'Steering wheel vibrates → wheels out of balance. Car pulls when braking → brake fault. Car keeps bouncing → worn shock absorbers.',
          'A red warning light (oil pressure, brakes) means stop safely as soon as possible.'
        ] },
      { h: 'Seat belts, head restraints and children', hc: '99–102',
        p: [
          'The driver is responsible for passengers under 14 wearing a seat belt or using the correct child restraint.',
          'Children must use a child seat until they are 12 years old or 135 cm tall, whichever comes first.',
          'Never put a rear-facing baby seat in front of an active airbag.',
          'Adjust the head restraint so its top is level with the top of your ears or eyes, close to your head — this prevents whiplash.'
        ] },
      { h: 'The environment and fuel economy', hc: '123',
        p: [
          'Drive smoothly, plan ahead, change up early, keep tyres correctly inflated and remove empty roof racks.',
          'Switch off the engine if stationary for a while. Do not rev unnecessarily. Avoid very short journeys.',
          'A catalytic converter reduces harmful exhaust gases. Take old oil and batteries to a local authority site.'
        ] },
      { h: 'Lights, parking and security', hc: '116, 239, 249',
        p: [
          'Hazard warning lights: when stopped and causing an obstruction, or briefly on a motorway/dual carriageway to warn of a hazard ahead. Never as an excuse for illegal parking.',
          'At night on roads with a limit over 30 mph, park with sidelights on. Never park facing against the traffic at night.',
          'Lock the car, take the keys, and hide valuables. An immobiliser and visible security reduce theft.'
        ] }
    ],
    keyFacts: [
      'Tyre tread: 1.6 mm minimum',
      'Child seat until 12 years or 135 cm',
      'Driver responsible for under-14s',
      'Check tyre pressure when cold'
    ],
    tip: 'If a question describes a symptom (vibration, pulling, bouncing), match it to the part: balance, brakes, shock absorbers.',
    signs: []
  },

  'safety-margins': {
    intro: 'Safety margins are the space and time you leave so you can stop or react. They must grow with speed and with bad weather.',
    sections: [
      { h: 'Stopping distances', hc: '126',
        p: [
          'Overall stopping distance = thinking distance + braking distance. The table on the Exam guide page shows every speed.',
          'Thinking distance in metres is about 3 × (speed ÷ 10): 30 mph → 9 m, 70 mph → 21 m.',
          'Typical totals: 20 mph 12 m · 30 mph 23 m · 40 mph 36 m · 50 mph 53 m · 60 mph 73 m · 70 mph 96 m.'
        ] },
      { h: 'The two-second rule', hc: '126, 227, 230',
        p: [
          'On fast roads leave at least a two-second gap. In the wet, at least four seconds (double). On ice, braking distances can be up to ten times longer.',
          'In tunnels and in queues of traffic the same principle applies: leave space to stop.'
        ] },
      { h: 'Rain, ice, snow and fog', hc: '226–237',
        p: [
          'Aquaplaning: the steering suddenly feels light. Ease off the accelerator; do not brake or steer sharply.',
          'On ice the steering feels light and tyres are quiet. In snow, move off in the highest gear possible and be gentle with all controls.',
          'Fog: dipped headlights; use fog lights when visibility is below 100 m and switch them off when it improves.',
          'After a flood or ford, drive slowly and test your brakes.'
        ] },
      { h: 'Skids, ABS and hills', hc: '119–122',
        p: [
          'Skids are mainly caused by the driver: too fast, harsh braking, harsh steering or harsh acceleration.',
          'If the rear skids to the right, steer right (into the skid). Ease off the accelerator.',
          'ABS stops the wheels locking so you can steer while braking. It does not always shorten stopping distance, especially on gravel or snow.',
          'Do not coast (neutral or clutch down). On long downhill slopes use a lower gear for engine braking.'
        ] },
      { h: 'Wind and other road users', hc: '232–233',
        p: [
          'Strong winds affect cyclists, motorcyclists, high-sided vehicles and caravans most. Give them extra room.',
          'Expect gusts at gaps between buildings, on bridges and when passing large vehicles.'
        ] }
    ],
    keyFacts: [
      '2 seconds dry · 4 seconds wet · up to 10× on ice',
      '30 mph = 23 m · 50 mph = 53 m · 70 mph = 96 m',
      'Fog lights only below 100 m visibility',
      'Light steering in rain = aquaplaning'
    ],
    tip: 'Learn the stopping distance table by heart — several questions use it directly.',
    signs: ['slippery', 'ice', 'ford', 'side-winds', 'steep-down']
  },

  'hazard-awareness': {
    intro: 'A hazard is anything that might make you change speed or direction. Spotting hazards early — and understanding what affects your own ability — is the key to safe driving.',
    sections: [
      { h: 'Fitness to drive: alcohol, drugs and medicine', hc: '90–96',
        p: [
          'Alcohol slows reactions, reduces coordination, affects judgement of speed and distance, and gives false confidence.',
          'Legal limits in England, Wales and NI: 80 mg per 100 ml of blood, 35 µg per 100 ml of breath. Scotland: 50 mg and 22 µg. The only safe amount is none.',
          'Alcohol can still be in your body the next morning.',
          'It is illegal to drive with certain drugs in your blood or while impaired. Check medicine labels and ask your doctor or pharmacist.'
        ] },
      { h: 'Eyesight and emotions', hc: '92',
        p: [
          'You must be able to read a car number plate from 20 metres in good daylight (with glasses if needed).',
          'Anger, stress and tiredness reduce concentration. Calm down before you drive.'
        ] },
      { h: 'Reading the road',
        p: [
          'Static hazards: bends, junctions, parked cars, hump bridges, road narrowing. Developing hazards: a pedestrian stepping out, a car pulling out, a cyclist moving out.',
          'Ice cream vans, school buses and buses at stops mean people may cross unexpectedly.',
          'Long vehicles may move right before turning left. Cyclists looking over their shoulder may move out or turn right.',
          'Hazard warning lines (long lines, short gaps) mean a hazard ahead — do not cross unless you can see the road is clear.'
        ] },
      { h: 'Vulnerable people and places', hc: '205–210',
        p: [
          'Older people may be slow and may not see or hear you. Children are unpredictable.',
          'You must stop when a school crossing patrol shows a STOP sign.',
          'Traffic calming (humps, chicanes, 20 mph zones) means vulnerable road users are likely. Keep speed low throughout.'
        ] }
    ],
    keyFacts: [
      'Number plate from 20 m',
      'Breath limit 35 µg (Scotland 22 µg)',
      'Flashing amber beacon = slow vehicle',
      'Tired? Stop and rest — nothing else works'
    ],
    tip: 'For "what should you do" questions, look for the answer that slows down early and keeps options open.',
    signs: ['children', 'school-patrol', 'humps', 'other-danger', 'queues']
  },

  vulnerable: {
    intro: 'Vulnerable road users are pedestrians, cyclists, motorcyclists, horse riders, children, older and disabled people, and new drivers. They have little or no protection in a collision.',
    sections: [
      { h: 'Pedestrians', hc: 'H2, 152, 204–210',
        p: [
          'On country roads without pavements, pedestrians walk on the right facing traffic — on your side. Take care on left-hand bends.',
          'Give way to pedestrians crossing or waiting to cross a road you are turning into, and to people on a zebra crossing.',
          'A white stick means blind or partially sighted; a white stick with two red bands means deafblind. Guide dogs and hearing dogs also signal a disability.',
          'When parked, open your door with the far hand (the "Dutch Reach") so you look back for cyclists.'
        ] },
      { h: 'Crossings', hc: '191–199',
        p: [
          'Zebra: give way once someone is on the crossing. Pelican: flashing amber = give way to people still crossing. Puffin: sensors, no flashing amber.',
          'Toucan: pedestrians and cyclists ("two can" cross). Equestrian (Pegasus): horse riders, with higher push buttons.',
          'Never park or overtake the leading vehicle on the zigzag lines. Do not overtake a vehicle stopped at a crossing.'
        ] },
      { h: 'Cyclists and motorcyclists', hc: '140, 163, 183, 187, 211–213',
        p: [
          'Give at least 1.5 m when overtaking a cyclist at up to 30 mph, more at higher speeds. Cyclists may ride in the centre of the lane for safety.',
          'Solid white cycle lane line: you must not drive or park in it during its hours. Broken line: do not enter unless unavoidable.',
          'Cyclists may stay in the left lane on a roundabout even when going right. Give them room.',
          'Before turning left, check your left mirror and blind spot for cyclists. When turning right, look carefully for motorcyclists — they are easy to miss.',
          'Potholes, drain covers and wind can make cyclists and motorcyclists swerve suddenly.'
        ] },
      { h: 'Horses and animals', hc: '214–215',
        p: [
          'Pass horses slowly (max 10 mph) and wide (2 m). Do not sound the horn or rev. Wait behind if there is no room.',
          'Animals on unfenced roads (sheep, ponies, cattle) are unpredictable. Go slowly and be ready to stop.'
        ] },
      { h: 'Disabled and new drivers', hc: '220',
        p: [
          'Powered wheelchairs and mobility scooters (Class 3) can use the road at up to 8 mph; on dual carriageways they may show a flashing amber light.',
          'New drivers are most at risk. Green P plates (optional) mean newly qualified — be patient. Pass Plus adds experience.'
        ] }
    ],
    keyFacts: [
      'Cyclist: 1.5 m at up to 30 mph',
      'Horse: max 10 mph, 2 m',
      'Mobility scooter on road: max 8 mph',
      'Red and white stick = deafblind'
    ],
    tip: 'Most answers here are about giving more time and space — choose the most patient option.',
    signs: ['peds-in-road', 'frail-peds', 'horses', 'cycles-only', 'shared-path', 'cycle-route-ahead', 'children']
  },

  'other-vehicles': {
    intro: 'Lorries, buses, trams, tractors, motorcycles and emergency vehicles all behave differently. Understanding their limits helps you predict what they will do.',
    sections: [
      { h: 'Large vehicles', hc: '164, 221–222',
        p: [
          'If you cannot see a lorry\'s mirrors, the driver cannot see you. Keep well back so you can also see the road ahead.',
          'Long vehicles may swing out to the right before turning left, or use both lanes at a roundabout. Do not try to pass on the inside.',
          'Overtaking them takes longer and needs a long clear road. In wind, expect a gust as you pass the front.',
          'Large vehicles throw up spray in the wet — drop back.'
        ] },
      { h: 'Buses and trams', hc: '223–224, 300–307',
        p: [
          'Give way to buses pulling out from stops when safe. Watch for people crossing in front of stopped buses.',
          'Trams are quiet, fast and cannot steer. Do not stop on tram lines, and do not enter tram-only lanes.',
          'Tram rails are slippery, especially when wet, and can trap narrow wheels — give two-wheelers extra room.'
        ] },
      { h: 'Slow and special vehicles', hc: '219–220, 225',
        p: [
          'Flashing amber beacons: slow vehicles — gritters, recovery trucks, road maintenance, mobility scooters on dual carriageways.',
          'Keep well back from gritters. Be patient behind tractors; only overtake when it is clearly safe.',
          'Emergency vehicles: help them pass without breaking the law.'
        ] },
      { h: 'Motorcycles and bicycles',
        p: [
          'They are hard to see, especially at junctions, and are badly affected by wind and poor surfaces. Look twice and leave space.'
        ] }
    ],
    keyFacts: [
      'Can\'t see their mirrors = they can\'t see you',
      'Long vehicle signalling left may move right first',
      'Amber beacon = slow vehicle',
      'Never stop on tram lines'
    ],
    tip: 'If a question shows a large vehicle doing something odd, the answer is almost always "hold back and give it room".',
    signs: ['trams-only', 'trams-crossing', 'no-goods', 'agri', 'bus-stop']
  }
}
