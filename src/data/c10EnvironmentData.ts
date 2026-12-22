import { TopicModule } from '../types';

export const C10_ENVIRONMENT_TOPIC: TopicModule = {
  id: 'c10-environmental-chemistry',
  code: 'C10',
  title: 'C10: Chemistry of the Environment',
  subject: 'Chemistry',
  grade: '10',
  description: 'Water chemical testing (CoCl2 & CuSO4), Domestic water purification, Clean air composition, Greenhouse gases (CO2 & CH4), Global warming, and Atmospheric pollutants from Cambridge IGCSE 0653 Past Papers.',
  lessonPlan: {
    id: 'lp-c10',
    topicTitle: 'C10: Water Testing, Purification & Air Chemistry',
    syllabusCode: '0653 C10.1 - C10.3',
    durationMinutes: 50,
    objectives: [
      'Describe chemical tests for water: anhydrous Cobalt(II) chloride (blue -> pink) and anhydrous Copper(II) sulfate (white -> blue).',
      'Distinguish between chemical tests for water and physical tests for pure water (boiling point at 100 °C, melting point at 0 °C).',
      'Describe domestic water purification stages: sedimentation, sand filtration, carbon treatment, and chlorination to kill bacteria.',
      'State the composition of clean dry air: ~78% Nitrogen (N2), ~21% Oxygen (O2), noble gases and carbon dioxide.',
      'Identify atmospheric pollutants (CO, SO2, NOx, CH4), their formation, sources, and adverse environmental effects.'
    ],
    keyVocabulary: [
      'Anhydrous', 'Cobalt(II) chloride', 'Copper(II) sulfate', 'Sedimentation', 'Chlorination',
      'Greenhouse effect', 'Methane', 'Carbon monoxide', 'Sulfur dioxide', 'Oxides of nitrogen', 'Acid rain'
    ],
    starterHook: 'Add water drops to white anhydrous copper(II) sulfate powder. Watch it turn bright blue and release heat. Does this prove the water is pure enough to drink?',
    mainActivities: [
      'Flowcharting municipal water treatment: from reservoir to coarse filtration, sedimentation, sand beds, carbon absorption, and chlorination.',
      'Investigating air composition and tracing combustion reactions producing CO, CO2, SO2, and NOx in motor vehicles and power stations.'
    ],
    practicalActivity: {
      title: 'Chemical Identification of Water and Physical Test for Purity',
      apparatus: ['Anhydrous CoCl2 test paper', 'Anhydrous CuSO4 powder', 'Distilled water', 'Saltwater solution', 'Thermometer & Bunsen burner'],
      procedure: [
        'Test both distilled water and saltwater with cobalt(II) chloride paper (both turn blue to pink).',
        'Test both with anhydrous copper(II) sulfate (both turn white to blue).',
        'Boil samples: distilled water boils at exactly 100 °C; saltwater boils above 100 °C, proving purity cannot be confirmed by chemical hydration tests alone.'
      ],
      safetyPrecautions: ['Anhydrous CuSO4 is harmful if swallowed; wear safety goggles and avoid inhaling dust.']
    },
    plenaryCheck: [
      'Why is chlorine added in municipal water purification?',
      'What are the two most abundant gases in clean, dry air and their percentages?'
    ]
  },
  topicSummary: {
    id: 'ts-c10',
    title: 'Environmental Chemistry Summary (0653 C10)',
    syllabusCode: '0653 C10.1 - C10.3',
    subject: 'Chemistry',
    grade: '10',
    overview: 'Water and atmospheric air are vital planetary resources. Cambridge 0653 examines water chemical tests vs physical purity, multi-stage water treatment, clean air composition, greenhouse mechanisms, and pollutant mitigation.',
    keyPoints: [
      {
        heading: '1. Chemical Testing for Water vs. Testing for Purity',
        bullets: [
          'Anhydrous Cobalt(II) chloride paper: Turns from BLUE to PINK in presence of water [CoCl2 + 6H2O -> CoCl2·6H2O].',
          'Anhydrous Copper(II) sulfate powder: Turns from WHITE to BLUE in presence of water [CuSO4 + 5H2O -> CuSO4·5H2O].',
          'CRITICAL EXAM DISTINCTION: Chemical tests only confirm the presence of water molecules. They DO NOT prove water is pure or drinkable!',
          'Physical test for pure water: Pure water has sharp fixed physical constants — boils at exactly 100 °C and freezes at 0 °C at 1 atm.'
        ]
      },
      {
        heading: '2. Domestic Water Purification Stages',
        bullets: [
          'Stage 1: Coarse screening — screens trap large floating debris, leaves, and twigs.',
          'Stage 2: Sedimentation — water settles in large tanks so dense solid mud/particles fall to the bottom.',
          'Stage 3: Filtration through sand and gravel beds — traps fine insoluble particles and suspended dirt.',
          'Stage 4: Carbon / activated charcoal treatment — removes dissolved organic compounds, bad tastes, and odours.',
          'Stage 5: Chlorination — chlorine gas or chlorine compounds are added to KILL HARMFUL BACTERIA / MICROORGANISMS and prevent waterborne diseases.'
        ]
      },
      {
        heading: '3. Clean Dry Air Composition',
        bullets: [
          'Nitrogen (N2): approximately 78%',
          'Oxygen (O2): approximately 21%',
          'Argon (Ar): approximately 0.9%',
          'Carbon dioxide (CO2): approximately 0.04%',
          'Trace noble gases (neon, helium, krypton, xenon).'
        ]
      },
      {
        heading: '4. Atmospheric Pollutants, Sources & Adverse Effects',
        bullets: [
          'Carbon monoxide (CO): Incomplete combustion of carbon fuels (insufficient O2). Toxic — irreversibly binds haemoglobin, starving tissues of oxygen.',
          'Sulfur dioxide (SO2): Combustion of fossil fuels containing sulfur impurities. Reacts with cloud moisture to form acid rain (corrodes limestone buildings, acidifies lakes).',
          'Oxides of nitrogen (NO & NO2): High temperatures and pressure inside car engines cause atmospheric N2 and O2 to react. Causes acid rain, photochemical smog, and asthma.',
          'Methane (CH4): Cattle livestock digestive waste and bacterial decomposition in landfills. Potent greenhouse gas causing climate change.'
        ]
      },
      {
        heading: '5. Greenhouse Effect & Global Warming Mechanism',
        bullets: [
          'Sun emits short-wavelength radiation that passes through the atmosphere and is absorbed by Earth.',
          'Earth re-emits longer-wavelength thermal infrared (heat) radiation.',
          'Greenhouse gases (CO2 and CH4) absorb this outgoing thermal infrared radiation and re-radiate heat back to Earth, trapping thermal energy.',
          'Mitigation: Afforestation (photosynthesis removes CO2), transition to renewable wind/solar energy, and catalytic converters in vehicle exhausts.'
        ]
      }
    ],
    formulasAndEquations: [
      {
        name: 'Cobalt(II) Chloride Hydration',
        formula: 'CoCl2 (blue) + 6H2O ⇌ CoCl2·6H2O (pink)',
        units: 'Reversible Hydration Reaction',
        explanation: 'Addition of water turns dry blue cobalt(II) chloride into pink hydrated cobalt(II) chloride.'
      },
      {
        name: 'Copper(II) Sulfate Hydration',
        formula: 'CuSO4 (white) + 5H2O ⇌ CuSO4·5H2O (blue)',
        units: 'Exothermic Hydration',
        explanation: 'Addition of water turns anhydrous white copper(II) sulfate powder into blue hydrated crystals.'
      },
      {
        name: 'Formation of Oxides of Nitrogen',
        formula: 'N2(g) + O2(g) -> 2NO(g) ; 2NO(g) + O2(g) -> 2NO2(g)',
        units: 'Car Engine Combustion Cylinder',
        explanation: 'At very high engine temperatures, atmospheric nitrogen and oxygen react together.'
      }
    ],
    examTips: [
      'Always state that chlorination KILLS BACTERIA / MICROORGANISMS. Never write "filters water" or "cleans dirt" — marks are strictly awarded for sterilization/killing pathogens.',
      'Do not confuse the test for water with the test for pure water! CuSO4 turns blue for impure seawater too. Pure water requires checking boiling point (100 °C) or melting point (0 °C).',
      'Remember the two greenhouse gases on the 0653 syllabus: Carbon dioxide (CO2) and Methane (CH4). Both absorb re-emitted thermal infrared radiation.'
    ]
  },
  mcqWorksheet: [
    {
      id: 'c10-mcq1',
      question: 'A student tests a colourless liquid with dry cobalt(II) chloride paper. The paper turns from blue to pink. What does this result prove?',
      options: [
        'The liquid contains water.',
        'The liquid is pure water.',
        'The liquid has a neutral pH of 7.',
        'The liquid is safe to drink.'
      ],
      correctAnswer: 0,
      explanation: 'Anhydrous cobalt(II) chloride paper changes from blue to pink in the presence of water. This confirms that water is present, but does NOT prove purity because dissolved impurities would not prevent this colour change.',
      pastPaperRef: 'Cambridge IGCSE 0653/11 June 2026 Q21'
    },
    {
      id: 'c10-mcq2',
      question: 'Anhydrous copper(II) sulfate is added to a sample of tap water. Which row correctly gives the initial colour of anhydrous copper(II) sulfate and the colour change observed?',
      options: [
        'Initial: blue | Final: pink',
        'Initial: white | Final: blue',
        'Initial: pink | Final: blue',
        'Initial: white | Final: colourless'
      ],
      correctAnswer: 1,
      explanation: 'Anhydrous copper(II) sulfate is a white powder. Upon adding water, it becomes hydrated to form blue copper(II) sulfate crystals (CuSO4 + 5H2O -> CuSO4·5H2O).',
      pastPaperRef: 'Cambridge IGCSE 0653/12 June 2026 Q22'
    },
    {
      id: 'c10-mcq3',
      question: 'Which test confirms that a sample of water is chemically pure?',
      options: [
        'It turns anhydrous copper(II) sulfate from white to blue.',
        'It turns anhydrous cobalt(II) chloride from blue to pink.',
        'It boils at exactly 100 °C at standard atmospheric pressure (1 atm).',
        'It has a pH of 7.0 and leaves no residue when filtered through paper.'
      ],
      correctAnswer: 2,
      explanation: 'Purity is tested using fixed physical properties: pure water has an exact boiling point of 100 °C and melting point of 0 °C at 1 atm. Chemical hydration tests only detect the presence of water, not purity.',
      pastPaperRef: 'Cambridge IGCSE 0653/21 June 2026 Q21'
    },
    {
      id: 'c10-mcq4',
      question: 'During the municipal purification of water for the domestic supply, why is chlorine added?',
      options: [
        'To kill harmful bacteria and microorganisms',
        'To remove insoluble dirt and suspended mud',
        'To neutralise acidic substances dissolved from rocks',
        'To remove unpleasant smells and colours'
      ],
      correctAnswer: 0,
      explanation: 'Chlorine is a disinfectant added to sterilize drinking water by killing pathogenic bacteria and microorganisms, preventing waterborne illnesses such as cholera.',
      pastPaperRef: 'Cambridge IGCSE 0653/11 June 2026 Q22'
    },
    {
      id: 'c10-mcq5',
      question: 'River water is treated to make it safe for drinking. Which sequence gives the correct order of stages in domestic water treatment?',
      options: [
        'Chlorination -> filtration through sand -> sedimentation',
        'Sedimentation -> filtration through sand -> chlorination',
        'Filtration through sand -> chlorination -> sedimentation',
        'Chlorination -> sedimentation -> filtration through sand'
      ],
      correctAnswer: 1,
      explanation: 'First, coarse screening and sedimentation allow dense insoluble solids to settle. Next, sand filtration removes finer suspended particles. Finally, chlorination kills bacteria before distribution.',
      pastPaperRef: 'Cambridge IGCSE 0653/22 June 2026 Q21'
    },
    {
      id: 'c10-mcq6',
      question: 'What are the approximate percentages by volume of nitrogen and oxygen in clean, dry air?',
      options: [
        'Nitrogen: 21% | Oxygen: 78%',
        'Nitrogen: 50% | Oxygen: 50%',
        'Nitrogen: 78% | Oxygen: 21%',
        'Nitrogen: 90% | Oxygen: 10%'
      ],
      correctAnswer: 2,
      explanation: 'Clean dry air is composed of approximately 78% nitrogen (N2), 21% oxygen (O2), ~0.9% argon, and ~0.04% carbon dioxide.',
      pastPaperRef: 'Cambridge IGCSE 0653/13 June 2026 Q21'
    },
    {
      id: 'c10-mcq7',
      question: 'Carbon monoxide (CO) is an atmospheric pollutant formed by human activities. What is the source and the toxic effect of carbon monoxide?',
      options: [
        'Source: Incomplete combustion of carbon-containing fuels | Effect: Binds to haemoglobin and starves body tissues of oxygen',
        'Source: Complete combustion of fossil fuels | Effect: Causes acid rain and corrodes limestone buildings',
        'Source: High-temperature reactions in car engines | Effect: Causes depletion of the stratospheric ozone layer',
        'Source: Bacterial decay in landfills | Effect: Causes photochemical smog and respiratory asthma'
      ],
      correctAnswer: 0,
      explanation: 'Incomplete combustion of fuels (when oxygen is limited) produces poisonous carbon monoxide. CO binds irreversibly with haemoglobin in red blood cells, blocking oxygen transport around the body.',
      pastPaperRef: 'Cambridge IGCSE 0653/21 June 2026 Q22'
    },
    {
      id: 'c10-mcq8',
      question: 'Which pair contains two greenhouse gases, and which type of radiation do they absorb to cause global warming?',
      options: [
        'Gases: O2 and N2 | Radiation: Ultraviolet radiation from the Sun',
        'Gases: CO2 and CH4 | Radiation: Thermal infrared radiation re-emitted from Earth',
        'Gases: CO and SO2 | Radiation: Gamma rays reflected by clouds',
        'Gases: CO2 and Ar | Radiation: Visible light arriving directly from the Sun'
      ],
      correctAnswer: 1,
      explanation: 'Carbon dioxide (CO2) and methane (CH4) are principal greenhouse gases. They allow solar shortwave radiation through, but absorb longer-wavelength thermal infrared (heat) radiation emitted by Earth, re-radiating heat back to Earth.',
      pastPaperRef: 'Cambridge IGCSE 0653/22 June 2026 Q22'
    },
    {
      id: 'c10-mcq9',
      question: 'Sulfur dioxide (SO2) is an atmospheric pollutant. How is sulfur dioxide formed and what environmental problem does it cause?',
      options: [
        'Formed by lightning strikes; causes ocean temperature inversion',
        'Formed by combustion of fossil fuels containing sulfur impurities; dissolves in clouds to form acid rain',
        'Formed by cattle digestion; causes greenhouse warming in the upper troposphere',
        'Formed by vehicle catalytic converters; causes respiratory asthma but no acidity'
      ],
      correctAnswer: 1,
      explanation: 'Fossil fuels (especially coal and crude oil) contain sulfur impurities. When burned, sulfur reacts with oxygen to form sulfur dioxide (S + O2 -> SO2). In the atmosphere, it reacts with water and oxygen to form sulfuric acid, causing acid rain.',
      pastPaperRef: 'Cambridge IGCSE 0653/12 June 2026 Q23'
    },
    {
      id: 'c10-mcq10',
      question: 'Why do oxides of nitrogen (NO and NO2) form inside motor car vehicle engines?',
      options: [
        'Petrol and diesel fuel contain large amounts of nitrogen compounds that burn.',
        'Exhaust catalytic converters decompose carbon monoxide into nitrogen gas.',
        'Nitrogen and oxygen from the intake air react together at the extremely high temperatures inside the engine.',
        'Car batteries release nitrogen gas that oxidises during rapid vehicle acceleration.'
      ],
      correctAnswer: 2,
      explanation: 'Nitrogen gas (N2) is normally unreactive because of its strong triple covalent bond. However, the extremely high temperatures and sparks inside car engine cylinders provide enough energy for atmospheric N2 and O2 to react together, forming oxides of nitrogen (NOx).',
      pastPaperRef: 'Cambridge IGCSE 0653/23 June 2026 Q22'
    }
  ],
  fillBlankWorksheet: [
    {
      id: 'c10-fb1',
      sentence: 'Clean, dry air contains approximately 78% _____ gas by volume.',
      answers: ['nitrogen', 'N2'],
      hints: ['The most abundant atmospheric diatomic gas']
    },
    {
      id: 'c10-fb2',
      sentence: 'Anhydrous copper(II) sulfate turns from white to _____ in the presence of water.',
      answers: ['blue'],
      hints: ['Colour of hydrated copper(II) sulfate crystals']
    },
    {
      id: 'c10-fb3',
      sentence: 'Anhydrous cobalt(II) chloride paper turns from blue to _____ when exposed to water.',
      answers: ['pink'],
      hints: ['Characteristic hydrated cobalt color']
    },
    {
      id: 'c10-fb4',
      sentence: 'In municipal water treatment, _____ is added to kill harmful bacteria and microorganisms.',
      answers: ['chlorine', 'chlorination'],
      hints: ['A halogen gas used as a disinfectant']
    },
    {
      id: 'c10-fb5',
      sentence: 'Two major greenhouse gases responsible for global warming are carbon dioxide and _____.',
      answers: ['methane', 'CH4'],
      hints: ['Hydrocarbon gas released from cattle farming and landfills']
    }
  ],
  structuredWorksheet: {
    id: 'c10-struct-paper',
    questionNumber: 'Cambridge 0653 Structured Exam Paper',
    totalMarks: 15,
    context: 'Topical Past Paper Structured Questions covering 0653 C10: Water Purification, Clean Air Composition, Pollutants, and Climate Change. Answer all parts below.',
    subQuestions: [
      {
        subId: 'c10-sq1-a',
        partLabel: 'Question 1(a)',
        prompt: 'A colourless liquid is suspected to contain water. Describe a chemical test to confirm that water is present in the liquid. State the reagent used and the positive observation.',
        marks: 2,
        sampleAnswer: 'Reagent: Anhydrous copper(II) sulfate powder (or anhydrous cobalt(II) chloride paper). Positive observation: Turns from white to blue (or from blue to pink for cobalt chloride).',
        markSchemePoints: [
          'Reagent: Anhydrous copper(II) sulfate OR anhydrous cobalt(II) chloride [1 mark]',
          'Observation: Turns from white to blue OR turns from blue to pink [1 mark]',
          'Note: Must mention anhydrous state and both start and end colours or the clear colour change.'
        ]
      },
      {
        subId: 'c10-sq1-b',
        partLabel: 'Question 1(b)',
        prompt: 'Explain why the chemical test in (a) does NOT prove that the water is safe to drink. State how a student could test if the water is pure.',
        marks: 2,
        sampleAnswer: 'The chemical test only detects water molecules and does not detect dissolved toxic salts or harmful pathogenic microorganisms. Purity can be tested by measuring the boiling point: pure water boils at exactly 100 °C (or freezes at 0 °C) at 1 atm.',
        markSchemePoints: [
          'Chemical test only detects presence of water / does not detect harmful bacteria / dissolved toxic impurities [1 mark]',
          'Determine boiling point / freezing point: pure water boils at exactly 100 °C / freezes at 0 °C (at standard atmospheric pressure) [1 mark]'
        ]
      },
      {
        subId: 'c10-sq1-c',
        partLabel: 'Question 1(c)',
        prompt: 'In a municipal water treatment plant, water passes through a sand and gravel filter bed before being treated with chlorine gas. State the purpose of (i) filtration through sand and gravel, and (ii) chlorination.',
        marks: 2,
        sampleAnswer: '(i) Sand and gravel filtration removes insoluble solid dirt, suspended mud, and fine sediment. (ii) Chlorination kills harmful bacteria and microorganisms to sterilize drinking water.',
        markSchemePoints: [
          '(i) Sand filtration: Removes insoluble solids / sediment / suspended mud particles [1 mark]',
          '(ii) Chlorination: Kills harmful bacteria / microorganisms / sterilizes drinking water [1 mark]',
          'CRITICAL: Do NOT credit "cleans water" or "filters microbes" for chlorination.'
        ]
      },
      {
        subId: 'c10-sq2-a',
        partLabel: 'Question 2(a)',
        prompt: 'State the percentage by volume of nitrogen gas in clean, dry air.',
        marks: 1,
        sampleAnswer: '78% (accept 78% to 79%).',
        markSchemePoints: [
          '78% [1 mark] (Allow 78% - 79%)'
        ]
      },
      {
        subId: 'c10-sq2-b',
        partLabel: 'Question 2(b)',
        prompt: 'Oxides of nitrogen (NO and NO2) are released from the exhausts of motor vehicles. Explain how oxides of nitrogen are formed inside vehicle engines, and describe one harmful environmental effect of these gases.',
        marks: 2,
        sampleAnswer: 'Formation: The very high temperatures and sparks inside the car engine cylinder cause atmospheric nitrogen and oxygen from the air to react together. Harmful effect: They dissolve in rainwater to form acid rain, which acidifies lakes and damages trees/limestone buildings (or cause respiratory problems / photochemical smog).',
        markSchemePoints: [
          'Formation: High temperatures (and pressure/spark) in car engine cause nitrogen and oxygen from intake air to react [1 mark]',
          'Harmful effect: Acid rain (damages aquatic life / trees / buildings) OR photochemical smog / respiratory problems / asthma [1 mark]'
        ]
      },
      {
        subId: 'c10-sq2-c',
        partLabel: 'Question 2(c)',
        prompt: 'Carbon monoxide (CO) is another toxic atmospheric pollutant produced by road vehicles. (i) State the reaction condition that leads to the formation of carbon monoxide instead of carbon dioxide. (ii) Explain why carbon monoxide is hazardous to human health.',
        marks: 2,
        sampleAnswer: '(i) Incomplete combustion of carbon-containing fuels due to a limited or insufficient supply of oxygen. (ii) Carbon monoxide binds irreversibly to haemoglobin in red blood cells, preventing them from carrying oxygen to vital organs.',
        markSchemePoints: [
          '(i) Incomplete combustion / limited or insufficient supply of oxygen [1 mark]',
          '(ii) Binds irreversibly with haemoglobin, preventing/reducing oxygen transport in the blood to body cells [1 mark]'
        ]
      },
      {
        subId: 'c10-sq3-a',
        partLabel: 'Question 3(a)',
        prompt: 'Name one major human activity that releases significant quantities of methane (CH4) into the atmosphere.',
        marks: 1,
        sampleAnswer: 'Livestock farming (cattle / digestive fermentation in cows) OR bacterial decomposition of organic waste in landfill sites OR rice paddy field cultivation.',
        markSchemePoints: [
          'Cattle farming / livestock digestion OR decomposition in landfill sites OR rice paddy cultivation [1 mark]'
        ]
      },
      {
        subId: 'c10-sq3-b',
        partLabel: 'Question 3(b)',
        prompt: 'Describe the mechanism by which greenhouse gases such as carbon dioxide and methane cause the enhanced greenhouse effect and global warming.',
        marks: 2,
        sampleAnswer: 'Short-wavelength solar radiation passes through the atmosphere and is absorbed by the Earth\'s surface. The Earth then re-emits longer-wavelength thermal infrared radiation. Greenhouse gases absorb this outgoing infrared radiation and re-radiate heat back towards the Earth, trapping thermal energy in the atmosphere.',
        markSchemePoints: [
          'Earth absorbs solar radiation and re-emits longer-wavelength thermal infrared (heat) radiation [1 mark]',
          'Greenhouse gases absorb this thermal infrared radiation and re-radiate it back towards Earth, trapping heat [1 mark]'
        ]
      },
      {
        subId: 'c10-sq3-c',
        partLabel: 'Question 3(c)',
        prompt: 'State one practical strategy that communities or governments can implement to reduce the accumulation of carbon dioxide in the atmosphere.',
        marks: 1,
        sampleAnswer: 'Planting trees / afforestation (photosynthesis absorbs CO2) OR switching electricity generation from coal/gas to renewable energy (solar, wind, hydroelectric) OR using public transit / electric vehicles.',
        markSchemePoints: [
          'Reforestation / planting trees (photosynthesis removes CO2) OR switching to renewable energy sources (wind/solar) OR using electric vehicles / public transport [1 mark]'
        ]
      }
    ]
  },
  crosswordPuzzle: {
    id: 'cw-c10',
    title: 'C10: Environment Crossword',
    gridSize: { rows: 10, cols: 14 },
    clues: [
      { number: 1, direction: 'across', clue: 'Disinfection step adding a halogen to kill waterborne bacteria', answer: 'CHLORINATION', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Dry salt lacking bound water of crystallization', answer: 'ANHYDROUS', row: 0, col: 7 },
      { number: 3, direction: 'across', clue: 'Potent greenhouse hydrocarbon released by cattle and landfills', answer: 'METHANE', row: 2, col: 4 },
      { number: 4, direction: 'down', clue: 'Most abundant gas in clean, dry air at approximately 78%', answer: 'NITROGEN', row: 0, col: 6 },
      { number: 5, direction: 'across', clue: 'Atmospheric pollutant formed when fuels with this impurity burn', answer: 'SULFUR', row: 8, col: 7 }
    ]
  },
  wordSearchPuzzle: {
    id: 'ws-c10',
    title: 'C10: Environment Word Search',
    gridSize: { rows: 12, cols: 12 },
    words: [
      { word: 'ANHYDROUS', clue: 'Chemical salt lacking water of crystallisation' },
      { word: 'CHLORINE', clue: 'Disinfectant halogen gas added to drinking water' },
      { word: 'NITROGEN', clue: 'Dominant gas in clean dry air (78%)' },
      { word: 'METHANE', clue: 'Potent greenhouse gas from cattle and waste' },
      { word: 'OXYGEN', clue: 'Essential atmospheric gas supporting respiration (21%)' },
      { word: 'POLLUTANT', clue: 'Harmful substance released into air or water' },
      { word: 'SEDIMENT', clue: 'Insoluble matter settling out in water tanks' },
      { word: 'CARBON', clue: 'Element found in organic fuels and carbon monoxide' }
    ],
    grid: [
      ['A', 'N', 'H', 'Y', 'D', 'R', 'O', 'U', 'S', 'D', 'L', 'S'],
      ['C', 'S', 'W', 'D', 'H', 'V', 'V', 'T', 'P', 'U', 'T', 'C'],
      ['H', 'Z', 'N', 'I', 'T', 'R', 'O', 'G', 'E', 'N', 'R', 'A'],
      ['L', 'U', 'Q', 'H', 'A', 'V', 'C', 'D', 'K', 'D', 'Q', 'R'],
      ['O', 'A', 'X', 'M', 'E', 'T', 'H', 'A', 'N', 'E', 'R', 'B'],
      ['R', 'X', 'L', 'G', 'N', 'J', 'M', 'M', 'N', 'Z', 'S', 'O'],
      ['I', 'W', 'O', 'X', 'Y', 'G', 'E', 'N', 'C', 'Z', 'L', 'N'],
      ['N', 'C', 'T', 'T', 'K', 'K', 'Q', 'E', 'W', 'Y', 'Y', 'U'],
      ['E', 'P', 'O', 'L', 'L', 'U', 'T', 'A', 'N', 'T', 'K', 'A'],
      ['Y', 'M', 'M', 'Q', 'P', 'C', 'N', 'U', 'T', 'R', 'D', 'P'],
      ['S', 'V', 'S', 'E', 'D', 'I', 'M', 'E', 'N', 'T', 'R', 'N'],
      ['S', 'J', 'P', 'U', 'R', 'S', 'S', 'A', 'U', 'H', 'E', 'B']
    ]
  }
};
