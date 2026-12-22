import { TopicModule } from '../types';

export const GRADE_10_PHYSICS_TOPICS: TopicModule[] = [
  // P3
  {
    id: 'p3-waves',
    code: 'P3',
    title: 'Wave Properties & Light/Sound',
    subject: 'Physics',
    grade: '10',
    description: 'Transverse vs Longitudinal waves, wave equation v = f λ, Reflection, Refraction, Electromagnetic Spectrum order & uses, and Sound waves.',
    lessonPlan: {
      id: 'lp-p3',
      topicTitle: 'P3: Wave Behavior, EM Spectrum & Sound',
      syllabusCode: '0653 P3.1 - P3.4',
      durationMinutes: 60,
      objectives: [
        'Distinguish transverse (light, EM) and longitudinal (sound) waves.',
        'Apply wave equation v = f * λ.',
        'Describe law of reflection (i = r) and refraction (glass block bending towards normal).',
        'Order Electromagnetic Spectrum: Radio, Microwave, Infrared, Visible, Ultraviolet, X-rays, Gamma rays.',
        'Describe sound wave properties (compression/rarefaction) and measure speed of sound (~330-350 m/s).'
      ],
      keyVocabulary: ['Wavelength', 'Frequency', 'Amplitude', 'Transverse', 'Longitudinal', 'Refraction', 'Electromagnetic spectrum', 'Speed of light'],
      starterHook: 'Shine a white light beam through a triangular glass prism. Observe rainbow color dispersion (ROYGBIV). What causes different wavelengths to bend by different amounts?',
      mainActivities: [
        'Ripple tank demonstration measuring wave speed v = f * λ.',
        'Ray tracing practical: Measure angle of incidence i and angle of refraction r through rectangular glass block.'
      ],
      practicalActivity: {
        title: 'Measuring the Speed of Sound in Air using Echo Method or Dual Microphones',
        apparatus: ['Measuring tape (100 m)', 'Clapper boards', 'Digital timer', 'Reflecting wall'],
        procedure: [
          'Stand 100 m from large flat wall.',
          'Clap boards regularly at echo frequency.',
          'Time 20 claps and calculate speed = (2 * distance) / time per clap.'
        ],
        safetyPrecautions: ['Wear ear defenders if standing close to clapping source.']
      },
      plenaryCheck: [
        'State the wave equation relating speed, frequency, and wavelength.',
        'List the EM spectrum regions in order of increasing frequency.'
      ]
    },
    topicSummary: {
      id: 'ts-p3',
      title: 'Wave Properties Summary (0653 P3)',
      syllabusCode: '0653 P3.1 - P3.4',
      subject: 'Physics',
      grade: '10',
      overview: 'Waves transfer energy without transferring matter. Electromagnetic waves travel at 3 x 10^8 m/s in a vacuum.',
      keyPoints: [
        {
          heading: '1. Wave Types & Equation',
          bullets: [
            'Transverse: Oscillations perpendicular to direction of energy transfer (e.g. Light, EM waves, water waves).',
            'Longitudinal: Oscillations parallel to direction of energy transfer (e.g. Sound waves).',
            'Wave Equation: v = f * λ (where v = speed [m/s], f = frequency [Hz], λ = wavelength [m]).'
          ]
        },
        {
          heading: '2. Electromagnetic Spectrum (Order of Decreasing Wavelength / Increasing Frequency)',
          bullets: [
            '1. Radio waves: Radio/TV communications.',
            '2. Microwaves: Satellite communications and cooking.',
            '3. Infrared: Remote controls, thermal imaging, heating.',
            '4. Visible light: Optical fibres, photography.',
            '5. Ultraviolet: Fluorescent lamps, sunbeds, sterilization.',
            '6. X-rays: Medical imaging of bones.',
            '7. Gamma rays: Cancer radiotherapy and sterilizing equipment.'
          ]
        },
        {
          heading: '3. Sound Waves',
          bullets: [
            'Longitudinal wave consisting of compressions and rarefactions in a medium.',
            'Speed of sound in air is ~330-350 m/s (travels faster in solids and liquids).',
            'Pitch increases with frequency; Loudness increases with amplitude.'
          ]
        }
      ],
      formulasAndEquations: [
        {
          name: 'Wave Speed Equation',
          formula: 'v = f * λ',
          units: 'v (m/s), f (Hz), λ (m)',
          explanation: 'Calculates wave speed from frequency and wavelength.'
        }
      ],
      examTips: [
        'ALL electromagnetic waves travel at the exact same speed in a vacuum: 3.0 x 10^8 m/s!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'p3-mcq1',
        question: 'A sound wave has a frequency of 440 Hz and travels through air at 330 m/s. What is the wavelength of the sound wave?',
        options: [
          '0.75 m',
          '1.33 m',
          '145,200 m',
          '330 m'
        ],
        correctAnswer: 0,
        explanation: 'v = f * λ -> λ = v / f = 330 / 440 = 0.75 m.',
        pastPaperRef: 'Cambridge 0653 P3.1 Q1'
      },
      {
        id: 'p3-mcq2',
        question: 'Which list places electromagnetic radiation in order of INCREASING frequency (lowest to highest)?',
        options: [
          'Radio waves -> Infrared -> Visible light -> Ultraviolet -> Gamma rays',
          'Gamma rays -> X-rays -> Ultraviolet -> Visible light -> Radio waves',
          'Radio waves -> Ultraviolet -> Infrared -> Visible light -> X-rays',
          'Microwaves -> Radio waves -> Visible light -> X-rays -> Gamma rays'
        ],
        correctAnswer: 0,
        explanation: 'Radio waves have the lowest frequency (longest wavelength) and gamma rays have the highest frequency (shortest wavelength).',
        pastPaperRef: 'Cambridge 0653 P3.3 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'p3-fb1',
        sentence: 'In a transverse wave, oscillations are _____ to the direction of energy transfer.',
        answers: ['perpendicular', 'at right angles'],
        hints: ['90 degrees angle']
      },
      {
        id: 'p3-fb2',
        sentence: 'All electromagnetic waves travel through a vacuum at a speed of 3.0 x 10^8 _____.',
        answers: ['m/s', 'meters per second'],
        hints: ['Speed units']
      }
    ],
    structuredWorksheet: {
      id: 'p3-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Figure 5.1 shows a light ray entering a glass block from air at an angle of incidence i = 45°.',
      subQuestions: [
        {
          subId: 'p3-sq1',
          partLabel: '(a)',
          prompt: 'State what happens to the direction and speed of the light ray as it enters the glass block.',
          marks: 2,
          sampleAnswer: 'The light ray slows down in glass and bends towards the normal line.',
          markSchemePoints: [
            'Light slows down',
            'Bends towards the normal'
          ]
        },
        {
          subId: 'p3-sq2',
          partLabel: '(b)',
          prompt: 'A water wave has a wavelength of 0.05 m and a speed of 0.20 m/s. Calculate its frequency.',
          marks: 2,
          sampleAnswer: 'f = v / λ = 0.20 / 0.05 = 4.0 Hz.',
          markSchemePoints: [
            'Evidence of f = v / λ or 0.20 / 0.05',
            '4.0 Hz'
          ]
        },
        {
          subId: 'p3-sq3',
          partLabel: '(c)',
          prompt: 'State one industrial or medical use for X-rays and one use for Gamma rays.',
          marks: 2,
          sampleAnswer: 'X-rays: Medical bone fracture imaging / airport baggage security. Gamma rays: Cancer radiotherapy / sterilizing medical equipment.',
          markSchemePoints: [
            'X-rays: Bone imaging / baggage security',
            'Gamma rays: Radiotherapy / sterilization'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-p3',
    title: 'P3: Waves Crossword',
    gridSize: { rows: 11, cols: 11 },
    clues: [
      { number: 1, direction: 'across', clue: 'Wave type with oscillations perpendicular to energy transfer', answer: 'TRANSVERSE', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Bending of light passing into denser medium', answer: 'REFRACTION', row: 0, col: 1 },
      { number: 3, direction: 'across', clue: 'Highest frequency region of EM spectrum', answer: 'GAMMARAYS', row: 4, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-p3',
      title: 'P3: Waves & Optics Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'FREQUENCY', clue: 'Wave cycles per second' },
        { word: 'WAVELENGTH', clue: 'Distance between adjacent crests' },
        { word: 'REFRACTION', clue: 'Bending of wave at boundary' },
        { word: 'SPECTRUM', clue: 'EM radiation band range' }
      ],
      grid: [
        ['M', 'A', 'T', 'C', 'P', 'K', 'M', 'L', 'U', 'K', 'Y', 'M'],
        ['X', 'E', 'R', 'Z', 'L', 'D', 'S', 'Y', 'Z', 'D', 'C', 'U'],
        ['J', 'R', 'T', 'E', 'W', 'T', 'J', 'S', 'Y', 'M', 'N', 'R'],
        ['L', 'V', 'C', 'H', 'F', 'G', 'T', 'E', 'T', 'Y', 'E', 'T'],
        ['Q', 'D', 'I', 'V', 'W', 'R', 'I', 'Y', 'S', 'J', 'U', 'C'],
        ['W', 'Z', 'H', 'M', 'V', 'P', 'A', 'H', 'F', 'Q', 'Q', 'E'],
        ['C', 'I', 'X', 'I', 'W', 'N', 'L', 'C', 'A', 'R', 'E', 'P'],
        ['W', 'A', 'V', 'E', 'L', 'E', 'N', 'G', 'T', 'H', 'R', 'S'],
        ['P', 'C', 'U', 'D', 'V', 'G', 'L', 'I', 'R', 'I', 'F', 'W'],
        ['M', 'O', 'Y', 'E', 'Z', 'U', 'R', 'Z', 'K', 'X', 'O', 'B'],
        ['Q', 'A', 'G', 'X', 'M', 'N', 'F', 'L', 'L', 'B', 'B', 'N'],
        ['V', 'N', 'O', 'Q', 'X', 'N', 'V', 'V', 'R', 'M', 'D', 'L']
      ],
      wordLocations: [
        { word: 'WAVELENGTH', startRow: 7, startCol: 0, endRow: 7, endCol: 9 },
        { word: 'REFRACTION', startRow: 1, startCol: 2, endRow: 10, endCol: 11 },
        { word: 'FREQUENCY', startRow: 8, startCol: 10, endRow: 0, endCol: 10 },
        { word: 'SPECTRUM', startRow: 7, startCol: 11, endRow: 0, endCol: 11 }
      ]
    }
  },

  // P4
  {
    id: 'p4-electricity-magnetism',
    code: 'P4',
    title: 'Electricity & Magnetism',
    subject: 'Physics',
    grade: '10',
    description: 'Magnetism, Electric charge, Current I = Q/t, e.m.f and p.d., Resistance R = V/I, Energy E = IVt, Power P = IV, Series and Parallel circuits, and Electrical safety (fuses & earthing).',
    lessonPlan: {
      id: 'lp-p4',
      topicTitle: 'P4: Electric Circuits, Equations & Electrical Safety',
      syllabusCode: '0653 P4.1 - P4.5',
      durationMinutes: 60,
      objectives: [
        'Recall and apply I = Q/t, R = V/I, P = IV, E = IVt.',
        'Distinguish e.m.f (energy converted to electrical per unit charge) and p.d.',
        'Analyze series circuits (same current, voltage splits) vs parallel circuits (same voltage across branches, current splits).',
        'Explain electrical hazards and safety devices: fuses, circuit breakers, earthing.'
      ],
      keyVocabulary: ['Charge', 'Current', 'Voltage', 'Resistance', 'Electromotive force', 'Potential difference', 'Fuse', 'Earthing', 'Parallel circuit'],
      starterHook: 'Connect two 6V light bulbs in series vs parallel to a battery pack. Why do parallel bulbs shine at full brightness while series bulbs glow dimly?',
      mainActivities: [
        'Breadboard circuit building: Measure current I and voltage V to calculate resistance R = V/I.',
        'Calculating cost and safety fuse ratings for high-power appliances.'
      ],
      practicalActivity: {
        title: 'Investigating Current-Voltage (I-V) Characteristics of a Resistor and Filament Lamp',
        apparatus: ['DC power supply (0-12V)', 'Ammeter (0-1A)', 'Voltmeter (0-12V)', 'Variable resistor (rheostat)', 'Fixed resistor', 'Filament lamp'],
        procedure: [
          'Connect circuit with ammeter in series and voltmeter in parallel across test component.',
          'Vary voltage using rheostat and record I and V pairs.',
          'Plot I vs V graph (straight line through origin for fixed resistor vs S-curve for filament lamp due to heating).'
        ],
        safetyPrecautions: ['Filament lamp glass gets hot during extended operation.']
      },
      plenaryCheck: [
        'How does total resistance change when resistors are added in parallel?',
        'Why must a fuse always be connected in the live wire rather than the neutral wire?'
      ]
    },
    topicSummary: {
      id: 'ts-p4',
      title: 'Electricity & Magnetism Summary (0653 P4)',
      syllabusCode: '0653 P4.1 - P4.5',
      subject: 'Physics',
      grade: '10',
      overview: 'Electric current is the flow of charge per second. Circuit laws govern voltage, current, and resistance in series and parallel connections.',
      keyPoints: [
        {
          heading: '1. Essential Circuit Formulas',
          bullets: [
            'Current: I = Q / t [Amperes = Coulombs / second]',
            'Resistance: R = V / I [Ohms = Volts / Ampere]',
            'Electrical Power: P = I * V [Watts = Amperes * Volts]',
            'Electrical Energy: E = I * V * t [Joules = Amperes * Volts * seconds]'
          ]
        },
        {
          heading: '2. Series vs Parallel Circuits',
          bullets: [
            'Series Circuit: Current I is IDENTICAL at all points. Total Voltage V = V1 + V2. Total Resistance R_total = R1 + R2.',
            'Parallel Circuit: Voltage V across each branch is IDENTICAL. Total Current I_total = I1 + I2. Total resistance is LESS than the resistance of the smallest individual resistor.'
          ]
        },
        {
          heading: '3. Electrical Safety',
          bullets: [
            'Hazards: Damaged insulation, overheating cables, damp conditions.',
            'Fuses: Thin wire that melts if current exceeds rated limit, breaking live wire.',
            'Earth Wire: Low-resistance safety path to ground protecting user from electric shock if live wire contacts metal casing.'
          ]
        }
      ],
      formulasAndEquations: [
        {
          name: 'Ohm\'s Law / Resistance Equation',
          formula: 'R = V / I',
          units: 'R (Ω), V (V), I (A)',
          explanation: 'Calculates electrical resistance from voltage and current.'
        },
        {
          name: 'Electrical Power Equation',
          formula: 'P = I * V',
          units: 'P (W), I (A), V (V)',
          explanation: 'Power consumed by an electrical appliance.'
        }
      ],
      examTips: [
        'An ammeter is ALWAYS connected in SERIES. A voltmeter is ALWAYS connected in PARALLEL!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'p4-mcq1',
        question: 'An electric heater operates on a 230 V supply and draws a current of 10 A. What is the power output of the heater and the recommended fuse rating?',
        options: [
          'Power: 2300 W | Fuse rating: 13 A',
          'Power: 23 W | Fuse rating: 5 A',
          'Power: 2300 W | Fuse rating: 3 A',
          'Power: 2.3 W | Fuse rating: 10 A'
        ],
        correctAnswer: 0,
        explanation: 'P = I * V = 10 A * 230 V = 2300 W. Fuse rating must be slightly higher than normal operating current (13 A fuse for 10 A current).',
        pastPaperRef: 'Cambridge 0653 P4.3 Q1'
      },
      {
        id: 'p4-mcq2',
        question: 'Two 6.0 Ω resistors are connected in PARALLEL across a 12 V battery. What is the total current drawn from the battery?',
        options: [
          '4.0 A',
          '1.0 A',
          '2.0 A',
          '0.25 A'
        ],
        correctAnswer: 0,
        explanation: 'In parallel, total resistance R = 6 / 2 = 3.0 Ω. Total current I = V / R = 12 V / 3.0 Ω = 4.0 A.',
        pastPaperRef: 'Cambridge 0653 P4.4 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'p4-fb1',
        sentence: 'An ammeter is connected in _____ with a component to measure electric current.',
        answers: ['series'],
        hints: ['Series or parallel?']
      },
      {
        id: 'p4-fb2',
        sentence: 'The unit of electrical resistance is the _____, represented by the symbol Ω.',
        answers: ['ohm', 'ohms'],
        hints: ['SI resistance unit']
      }
    ],
    structuredWorksheet: {
      id: 'p4-struct1',
      questionNumber: 'Question 1',
      totalMarks: 7,
      context: 'Figure 6.1 shows a circuit diagram containing a 12 V battery, a 4.0 Ω resistor, and an unknown resistor R connected in series.',
      subQuestions: [
        {
          subId: 'p4-sq1',
          partLabel: '(a)',
          prompt: 'The ammeter reads 1.5 A. Calculate the total resistance of the series circuit.',
          marks: 2,
          sampleAnswer: 'R_total = V / I = 12 / 1.5 = 8.0 Ω.',
          markSchemePoints: [
            'Evidence of R = V / I or 12 / 1.5',
            '8.0 Ω'
          ]
        },
        {
          subId: 'p4-sq2',
          partLabel: '(b)',
          prompt: 'Deduce the resistance of resistor R.',
          marks: 1,
          sampleAnswer: 'R = R_total - 4.0 = 8.0 - 4.0 = 4.0 Ω.',
          markSchemePoints: ['4.0 Ω']
        },
        {
          subId: 'p4-sq3',
          partLabel: '(c)',
          prompt: 'Calculate the electrical power dissipated by the 4.0 Ω resistor.',
          marks: 2,
          sampleAnswer: 'P = I^2 * R = (1.5)^2 * 4.0 = 2.25 * 4.0 = 9.0 W (or V = 6V -> P = 1.5 * 6 = 9.0 W).',
          markSchemePoints: [
            'Evidence of P = I*V or P = I^2*R',
            '9.0 W'
          ]
        },
        {
          subId: 'p4-sq4',
          partLabel: '(d)',
          prompt: 'Explain how an earth wire protects a user from electric shock if a fault occurs.',
          marks: 2,
          sampleAnswer: 'If a loose live wire touches the metal casing, the earth wire provides a very low resistance path to ground. A huge surge of current flows, melting the fuse and isolating the power.',
          markSchemePoints: [
            'Provides low resistance path to ground',
            'Causes high current to melt fuse and disconnect power'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-p4',
    title: 'P4: Electricity Crossword',
    gridSize: { rows: 11, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Rate of flow of electric charge', answer: 'CURRENT', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Opposition to current flow measured in Ohms', answer: 'RESISTANCE', row: 0, col: 2 },
      { number: 3, direction: 'across', clue: 'Safety device containing a thin wire that melts', answer: 'FUSE', row: 2, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-p4',
      title: 'P4: Electricity Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'CURRENT', clue: 'Charge flow rate' },
        { word: 'VOLTAGE', clue: 'Potential difference' },
        { word: 'RESISTOR', clue: 'Current limiting component' },
        { word: 'PARALLEL', clue: 'Branching circuit arrangement' }
      ],
      grid: [
        ['A', 'L', 'R', 'E', 'S', 'I', 'S', 'T', 'O', 'R', 'B', 'H'],
        ['Y', 'V', 'S', 'Z', 'A', 'B', 'G', 'B', 'K', 'T', 'Z', 'N'],
        ['S', 'D', 'O', 'O', 'K', 'R', 'S', 'V', 'U', 'Q', 'Q', 'Z'],
        ['J', 'C', 'T', 'L', 'Z', 'M', 'Y', 'U', 'L', 'Q', 'X', 'M'],
        ['B', 'Q', 'B', 'E', 'T', 'R', 'Y', 'E', 'I', 'Q', 'Z', 'K'],
        ['Q', 'Z', 'K', 'H', 'L', 'A', 'L', 'E', 'L', 'D', 'V', 'O'],
        ['H', 'Y', 'Z', 'D', 'V', 'L', 'G', 'P', 'A', 'C', 'A', 'U'],
        ['L', 'B', 'N', 'H', 'A', 'H', 'P', 'E', 'X', 'W', 'Y', 'I'],
        ['S', 'U', 'L', 'R', 'C', 'U', 'R', 'R', 'E', 'N', 'T', 'E'],
        ['W', 'H', 'A', 'V', 'L', 'T', 'S', 'Z', 'G', 'P', 'H', 'J'],
        ['H', 'P', 'B', 'O', 'F', 'Y', 'D', 'C', 'C', 'N', 'X', 'M'],
        ['I', 'X', 'W', 'Y', 'Y', 'A', 'V', 'Z', 'Y', 'A', 'D', 'K']
      ],
      wordLocations: [
        { word: 'RESISTOR', startRow: 0, startCol: 2, endRow: 0, endCol: 9 },
        { word: 'PARALLEL', startRow: 10, startCol: 1, endRow: 3, endCol: 8 },
        { word: 'CURRENT', startRow: 8, startCol: 4, endRow: 8, endCol: 10 },
        { word: 'VOLTAGE', startRow: 1, startCol: 1, endRow: 7, endCol: 7 }
      ]
    }
  },

  // P5
  {
    id: 'p5-nuclear-physics',
    code: 'P5',
    title: 'Nuclear Physics & Radioactivity',
    subject: 'Physics',
    grade: '10',
    description: 'Atomic nucleus structure, nuclide notation, Alpha, Beta, and Gamma radiation properties, Radioactive decay, and Half-life calculations.',
    lessonPlan: {
      id: 'lp-p5',
      topicTitle: 'P5: Nuclear Structure, Radiation & Half-Life',
      syllabusCode: '0653 P5.1 - P5.2',
      durationMinutes: 50,
      objectives: [
        'Describe nuclear structure (protons and neutrons) and write nuclide notation AX_Z.',
        'Describe properties of Alpha (α - helium nucleus), Beta (β - high speed electron), and Gamma (γ - EM wave) radiation in terms of ionising power and penetration.',
        'Define half-life as time taken for half the unstable nuclei in a sample to decay.',
        'Calculate half-life and activity remaining after multiple half-life intervals.'
      ],
      keyVocabulary: ['Nucleus', 'Proton number', 'Nucleon number', 'Alpha', 'Beta', 'Gamma', 'Ionising power', 'Penetration', 'Half-life'],
      starterHook: 'Demonstrate a Geiger-Müller counter clicking in response to background radiation. What is the source of this invisible background count?',
      mainActivities: [
        'Decay simulation activity using 100 coins/dice to plot exponential half-life decay curve.',
        'Radiation shielding comparison matrix (Paper vs Aluminum sheet vs Lead block).'
      ],
      practicalActivity: {
        title: 'Modeling Radioactive Decay and Half-Life using Coin Flips',
        apparatus: ['100 coins / dice', 'Beaker', 'Graph paper'],
        procedure: [
          'Shake 100 coins in beaker and pour onto tray.',
          'Remove all coins landing "Tails" (decayed nuclei).',
          'Count remaining "Heads" coins and record for Generation 1.',
          'Repeat for 6 generations and plot remaining count vs generation number.'
        ],
        safetyPrecautions: ['Wash hands after handling coins.']
      },
      plenaryCheck: [
        'Which type of nuclear radiation has the highest ionising power?',
        'If a isotope has a half-life of 6 hours, what fraction of activity remains after 18 hours?'
      ]
    },
    topicSummary: {
      id: 'ts-p5',
      title: 'Nuclear Physics Summary (0653 P5)',
      syllabusCode: '0653 P5.1 - P5.2',
      subject: 'Biology',
      grade: '10',
      overview: 'Unstable atomic nuclei undergo spontaneous radioactive decay, emitting alpha, beta, or gamma radiation.',
      keyPoints: [
        {
          heading: '1. Three Types of Nuclear Emission',
          bullets: [
            'Alpha (α): Helium nucleus (2 protons, 2 neutrons, charge +2). VERY HIGH ionising power, LOW penetrating power (stopped by paper or a few cm of air).',
            'Beta (β): High-speed electron (charge -1). MEDIUM ionising power, MEDIUM penetrating power (stopped by a few mm of aluminum).',
            'Gamma (γ): High-frequency electromagnetic wave (no charge, no mass). LOW ionising power, VERY HIGH penetrating power (reduced by thick lead or concrete).'
          ]
        },
        {
          heading: '2. Radioactive Half-Life',
          bullets: [
            'Definition: Time taken for half the unstable nuclei in a radioactive sample to decay (or time for count rate / activity to drop by half).',
            'Calculation steps: 1 half-life = 50% remaining; 2 half-lives = 25% remaining; 3 half-lives = 12.5% remaining (1/8th).'
          ]
        }
      ],
      examTips: [
        'Half-life is completely CONSTANT and unaffected by external physical conditions like temperature or pressure!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'p5-mcq1',
        question: 'Which radiation type possesses the highest ionising power and is stopped by a single sheet of paper?',
        options: [
          'Alpha particle (α)',
          'Beta particle (β)',
          'Gamma ray (γ)',
          'X-ray'
        ],
        correctAnswer: 0,
        explanation: 'Alpha particles are large, highly charged +2 helium nuclei that ionize air molecules strongly but lose energy rapidly, stopped by paper.',
        pastPaperRef: 'Cambridge 0653 P5.1 Q1'
      },
      {
        id: 'p5-mcq2',
        question: 'A radioactive isotope has an initial activity of 800 Bq and a half-life of 4 hours. What will its activity be after 12 hours?',
        options: [
          '100 Bq',
          '200 Bq',
          '400 Bq',
          '50 Bq'
        ],
        correctAnswer: 0,
        explanation: '12 hours = 3 half-lives (12/4 = 3). Activity = 800 -> 400 -> 200 -> 100 Bq.',
        pastPaperRef: 'Cambridge 0653 P5.2 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'p5-fb1',
        sentence: 'An alpha particle consists of two protons and two _____ bound together.',
        answers: ['neutrons'],
        hints: ['Subatomic neutral particles']
      },
      {
        id: 'p5-fb2',
        sentence: 'The time required for half the unstable nuclei in a sample to decay is called the _____.',
        answers: ['half-life', 'halflife'],
        hints: ['Decay time metric']
      }
    ],
    structuredWorksheet: {
      id: 'p5-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'A radioactive source emits radiation that passes through paper but is stopped by 5 mm of aluminum.',
      subQuestions: [
        {
          subId: 'p5-sq1',
          partLabel: '(a)',
          prompt: 'Identify the type of radiation emitted by this source.',
          marks: 1,
          sampleAnswer: 'Beta radiation (β).',
          markSchemePoints: ['Beta / β']
        },
        {
          subId: 'p5-sq2',
          partLabel: '(b)',
          prompt: 'A sample contains 1.2 x 10^20 radioactive nuclei with a half-life of 15 minutes. Calculate the number of undecayed nuclei remaining after 45 minutes.',
          marks: 3,
          sampleAnswer: 'Number of half-lives = 45 / 15 = 3. Remaining fraction = (1/2)^3 = 1/8. Remaining nuclei = 1.2 x 10^20 / 8 = 1.5 x 10^19 nuclei.',
          markSchemePoints: [
            '3 half-lives identified',
            'Dividing initial count by 8 / (1/2)^3',
            '1.5 x 10^19'
          ]
        },
        {
          subId: 'p5-sq3',
          partLabel: '(c)',
          prompt: 'Explain why gamma radiation is used in medical hospitals to sterilize surgical scalpels inside plastic packaging.',
          marks: 2,
          sampleAnswer: 'Gamma rays are highly penetrating and can pass through plastic packaging to kill bacteria on scalpels without melting plastic or opening the seal.',
          markSchemePoints: [
            'Highly penetrating / passes through packaging',
            'Kills bacteria / sterilizes without damaging heat-sensitive plastic'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-p5',
    title: 'P5: Nuclear Physics Crossword',
    gridSize: { rows: 10, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Time for half of radioactive nuclei to decay', answer: 'HALFLIFE', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Helium nucleus radiation particle', answer: 'ALPHA', row: 0, col: 1 },
      { number: 3, direction: 'across', clue: 'High frequency electromagnetic nuclear radiation', answer: 'GAMMA', row: 4, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-p5',
      title: 'P5: Nuclear Physics Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'NUCLEUS', clue: 'Atomic central core' },
        { word: 'RADIATION', clue: 'Emitted energy particles' },
        { word: 'HALFLIFE', clue: 'Decay time interval' },
        { word: 'ISOTOPE', clue: 'Atoms with same proton number' }
      ],
      grid: [
        ['T', 'K', 'L', 'C', 'A', 'S', 'E', 'V', 'F', 'U', 'G', 'H'],
        ['W', 'J', 'C', 'T', 'K', 'M', 'X', 'H', 'J', 'E', 'C', 'W'],
        ['E', 'F', 'Z', 'A', 'E', 'A', 'E', 'W', 'F', 'P', 'E', 'J'],
        ['C', 'H', 'T', 'Y', 'M', 'I', 'Z', 'V', 'T', 'R', 'H', 'F'],
        ['K', 'L', 'U', 'F', 'J', 'M', 'I', 'A', 'B', 'F', 'Y', 'E'],
        ['B', 'R', 'A', 'D', 'I', 'A', 'T', 'I', 'O', 'N', 'F', 'S'],
        ['E', 'P', 'O', 'T', 'O', 'S', 'I', 'V', 'O', 'I', 'U', 'C'],
        ['F', 'A', 'B', 'E', 'J', 'B', 'M', 'C', 'L', 'E', 'F', 'L'],
        ['C', 'Y', 'B', 'U', 'S', 'V', 'A', 'F', 'L', 'X', 'C', 'O'],
        ['K', 'T', 'F', 'J', 'Q', 'A', 'L', 'C', 'Z', 'O', 'B', 'G'],
        ['Y', 'Q', 'X', 'I', 'I', 'A', 'U', 'U', 'Q', 'E', 'R', 'K'],
        ['O', 'D', 'Z', 'M', 'H', 'N', 'B', 'P', 'Q', 'D', 'Q', 'M']
      ],
      wordLocations: [
        { word: 'RADIATION', startRow: 5, startCol: 1, endRow: 5, endCol: 9 },
        { word: 'HALFLIFE', startRow: 11, startCol: 4, endRow: 4, endCol: 11 },
        { word: 'NUCLEUS', startRow: 11, startCol: 5, endRow: 5, endCol: 11 },
        { word: 'ISOTOPE', startRow: 6, startCol: 6, endRow: 6, endCol: 0 }
      ]
    }
  }
];
