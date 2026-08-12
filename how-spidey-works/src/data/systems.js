export const systems = [
  {
    id: 1,
    key: 'adhesive-hands',
    title: 'ADHESIVE HANDS',
    filedUnder: 'Dermatology and Materials Science',
    hotspotLabel: 'SYSTEM 1',
    hotspotPosition: { x: 72, y: 58 },
    landingHotspot: { x: 68, y: 62 },
    diagram: 'hand',
    comics:
      'Peter Parker can stick to any surface. Walls, ceilings, glass windows. His mutation gave him "wall-crawling" abilities directly modeled after a real spider\'s ability to climb.',
    biology:
      'Spiders, geckos, and some insects use microscopic hairs called setae to cling to surfaces. These hairs are so small they take advantage of van der Waals forces: weak electromagnetic attractions between molecules that only work at extremely close distances. A gecko\'s foot has about 500,000 setae. Each one splits into hundreds of tinier hairs called spatulae. Together they create enough surface contact to hold up the animal\'s entire body weight, even upside down on glass.',
    hypothetical:
      'For Peter to actually stick, his palms and fingertips would need millions of these setae growing from modified skin cells. He\'d also need voluntary neurological control to disengage them (real geckos can\'t just "let go"; they have to peel their feet off in a specific direction). His mutation would need to have restructured his epidermis at a cellular level.',
    pullQuote: 'A gecko\'s foot has about 500,000 setae.',
    marginalia: ['wild', '!!'],
    classNotes: 'if I could grip like a gecko I wouldn\'t need to buy climbing shoes ever again',
    relatedSystems: [3, 5],
    inlineIcons: { biology: ['spider', 'gecko'], hypothetical: ['gecko'] },
    secondaryDiagrams: ['footComparison', 'vanderWaals'],
  },
  {
    id: 2,
    key: 'multi-focal-vision',
    title: 'MULTI-FOCAL VISION',
    filedUnder: 'Ophthalmology and Neurology',
    hotspotLabel: 'SYSTEM 2',
    hotspotPosition: { x: 48, y: 18 },
    landingHotspot: { x: 48, y: 22 },
    diagram: 'eye',
    comics:
      'Peter has enhanced visual awareness, sees things happening at his periphery, tracks fast-moving objects with ease.',
    biology:
      'Most spiders have eight eyes with very specialized functions. Two large "principal" eyes at the front handle detailed vision and color. Six smaller "secondary" eyes on the sides detect motion and light. This gives them near 360-degree awareness but relatively low-resolution color vision.',
    hypothetical:
      'Peter obviously doesn\'t have eight eyes. But his mutation could have altered how his existing eyes process visual information: expanding his peripheral field, increasing motion detection sensitivity in his rods, and speeding up the neural pathways from retina to visual cortex. He\'d essentially process visual data faster than a normal human.',
    pullQuote: 'Near 360-degree awareness but relatively low-resolution color vision.',
    marginalia: ['worth noting', '!!'],
    classNotes: 'spiders have 8 eyes and can barely see color. we have 2 eyes and can see millions. WHO\'S REALLY WINNING',
    relatedSystems: [4, 6],
    inlineIcons: { biology: ['spider'], hypothetical: ['spider'] },
    secondaryDiagrams: ['eightEyeLayout'],
  },
  {
    id: 3,
    key: 'web-glands',
    title: 'WEB GLANDS',
    filedUnder: 'Endocrinology and Biochemistry',
    hotspotLabel: 'SYSTEM 3',
    hotspotPosition: { x: 28, y: 48 },
    landingHotspot: { x: 30, y: 52 },
    diagram: 'wrist',
    comics:
      'In some versions and in Brand New Day, Peter\'s mutation causes him to develop organic web-shooters. The webbing comes out of glands in his wrists.',
    biology:
      'Real spiders produce silk from specialized glands in their abdomen called spinnerets. Different silk glands produce different silk types for different purposes: sticky prey-catching silk, strong drag-lines, stretchy egg sacs, and more. Spider silk is stronger than steel by weight and more elastic than nylon.',
    hypothetical:
      'Peter would need entirely new anatomy to produce silk. His mutation could have restructured his sweat glands or modified the connective tissue in his forearms to create silk-producing organs. The silk proteins (called spidroins) would need to be synthesized in his liver or the glands themselves and transported through modified ducts to his wrists.',
    pullQuote: 'Spider silk is stronger than steel by weight and more elastic than nylon.',
    marginalia: ['INSANE', '!!'],
    classNotes: 'silk stronger than steel is INSANE to me',
    relatedSystems: [1, 6],
    inlineIcons: { biology: ['spider'], hypothetical: ['spider'] },
    secondaryDiagrams: ['silkTypes'],
  },
  {
    id: 4,
    key: 'spider-sense',
    title: 'SPIDER-SENSE',
    filedUnder: 'Neurology and Sensory Physiology',
    hotspotLabel: 'SYSTEM 4',
    hotspotPosition: { x: 52, y: 12 },
    landingHotspot: { x: 52, y: 14 },
    diagram: 'brain',
    comics:
      'Peter has a precognitive warning ability. He senses danger before it happens.',
    biology:
      'Real spiders detect vibrations and air currents with hair-like structures called trichobothria on their legs. These are so sensitive they can detect the wingbeat of a fly meters away. They also have slit sensilla that measure stress in their exoskeleton, essentially feeling shifts in the world around them.',
    hypothetical:
      'Peter\'s "spider-sense" would be his nervous system processing subtle environmental cues: air displacement, sound wave patterns, vibration through the ground, much faster than a normal human brain. His mutation could have enhanced the sensory neurons in his skin and dramatically increased processing speed in his sensory cortex. What feels like "precognition" is actually his subconscious brain calculating threat trajectories faster than his conscious mind can register them.',
    pullQuote: 'What feels like "precognition" is actually his subconscious brain calculating threat trajectories faster than his conscious mind can register them.',
    marginalia: ['wild', 'worth noting'],
    classNotes: 'spider sense = brain running math faster than we can think',
    relatedSystems: [2, 5],
    inlineIcons: { biology: ['spider'], hypothetical: ['spider'] },
    secondaryDiagrams: ['vibrationWave'],
  },
  {
    id: 5,
    key: 'enhanced-musculature',
    title: 'ENHANCED MUSCULATURE',
    filedUnder: 'Physiology and Kinesiology',
    hotspotLabel: 'SYSTEM 5',
    hotspotPosition: { x: 65, y: 38 },
    landingHotspot: { x: 64, y: 42 },
    diagram: 'muscle',
    comics:
      'Peter can lift buses, jump between buildings, and take physical impacts that would kill a normal person.',
    biology:
      'Small arthropods can lift many times their body weight due to the square-cube law: as animals get smaller, their muscle cross-section decreases slower than their volume, so they have proportionally more strength. An ant can carry 50x its weight. But this doesn\'t scale up: a spider the size of a human would collapse under its own weight.',
    hypothetical:
      'For Peter\'s mutation to give him functional super-strength at human size, his muscle fibers would need modified protein composition: likely denser myosin and actin arrangements, faster twitch response, and enhanced mitochondrial density for sustained energy output. His skeletal structure would also need to be reinforced with denser bone or supplementary connective tissue to handle the forces involved. Otherwise he\'d tear his own tendons every time he punched something.',
    pullQuote: 'An ant can carry 50x its weight. But this doesn\'t scale up.',
    marginalia: ['sad', '!!'],
    classNotes: 'if we scaled up an ant it would collapse instantly. sad',
    relatedSystems: [1, 4],
    inlineIcons: { biology: ['spider'], hypothetical: ['spider'] },
    secondaryDiagrams: ['strengthRatios', 'squareCubeLaw'],
  },
  {
    id: 6,
    key: 'genetic-expression',
    title: 'GENETIC EXPRESSION',
    filedUnder: 'Molecular Biology and Genetics',
    hotspotLabel: 'SYSTEM 6',
    hotspotPosition: { x: 48, y: 42 },
    landingHotspot: { x: 48, y: 46 },
    diagram: 'dna',
    comics:
      'Peter\'s DNA was altered by a radioactive spider bite. In Brand New Day, his mutation is still "expressing" new traits, and he\'s trying to develop an mRNA inhibitor to stop it.',
    biology:
      'DNA is the master blueprint of every cell. When a gene is "expressed," the cell copies it into messenger RNA (mRNA) in a process called TRANSCRIPTION. That mRNA then travels to a ribosome, which reads it and builds a protein. This step is TRANSLATION. Gene expression is what turns a genetic instruction into an actual physical trait.',
    hypothetical:
      'In Brand New Day, Peter tries to build an inhibitor that stops the mutation from being "expressed." He targets mRNA specifically because it\'s a reversible intervention point: you can block the copy without deleting the original blueprint. This is a real technique in medicine called RNA interference (RNAi) and it\'s how mRNA vaccines work.',
    factCheck:
      'Peter mixes up transcription and translation in the film. He says his inhibitor blocks mRNA transcription, but transcription is when DNA becomes mRNA. What he means is translation, which is when mRNA becomes protein. Same idea, wrong step. Fun catch for anyone paying attention in bio class.',
    pullQuote: 'Gene expression is what turns a genetic instruction into an actual physical trait.',
    marginalia: ['love him anyway', '!!'],
    classNotes: 'transcription is DNA→RNA. translation is RNA→protein. peter mixed them up. love him anyway',
    relatedSystems: [2, 3],
    inlineIcons: { biology: ['dna'], hypothetical: ['dna'] },
    secondaryDiagrams: ['transcriptionFlow'],
  },
]

export const STORAGE_KEY = 'how-spidey-works-viewed'
