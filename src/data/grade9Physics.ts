import { TopicModule } from '../types';

export const GRADE_9_PHYSICS_TOPICS: TopicModule[] = [
  // P1
  {
    id: 'p1-motion',
    code: 'P1',
    title: 'Motion, Forces and Energy',
    subject: 'Physics',
    grade: '9',
    description: 'Speed, Acceleration, Mass & Weight (g = 9.8 N/kg), Density, Resultant Force (F = ma), Work (W = Fd), Power (P = W/t), and Pressure (p = F/A).',
    lessonPlan: {
      id: 'lp-p1',
      topicTitle: 'P1: Mechanics, Density & Energy',
      syllabusCode: '0653 P1.1 - P1.7',
      durationMinutes: 60,
      objectives: [
        'Recall and apply v = s/t, a = Δv/Δt, W = mg (g = 9.8 N/kg), ρ = m/V, F = ma, W = Fd, P = W/t, p = F/A.',
        'Calculate speed and acceleration from distance-time and speed-time graphs.',
        'Determine density of irregular solids using water displacement.'
      ],
      keyVocabulary: ['Speed', 'Velocity', 'Acceleration', 'Density', 'Resultant force', 'Kinetic energy', 'Gravitational potential energy', 'Work done', 'Pressure'],
      starterHook: 'Drop a golf ball and a hollow ping pong ball into a displacement vessel. Why does one float while the other sinks?',
      mainActivities: [
        'Graph plotting activity: Interpret speed-time graph with accelerating, constant speed, and decelerating sections.',
        'Lab activity: Measure mass on electronic balance (to 0.1 g) and displaced volume in measuring cylinder (to nearest cm3) to calculate density.'
      ],
      practicalActivity: {
        title: 'Determining the Density of an Irregular Solid Object',
        apparatus: ['Electronic balance (0.1 g precision)', '100 cm3 measuring cylinder', 'Irregular metal object', 'Water', 'Thread'],
        procedure: [
          'Measure and record mass m of object on balance.',
          'Fill measuring cylinder with initial volume V1 of water.',
          'Submerge object fully; record final volume V2.',
          'Calculate volume V = V2 - V1 and density ρ = m / V.'
        ],
        safetyPrecautions: ['Lower metal objects gently using thread to avoid breaking glass measuring cylinders.']
      },
      plenaryCheck: [
        'How do you calculate distance travelled from a speed-time graph?',
        'State the formula for pressure and its SI unit.'
      ]
    },
    topicSummary: {
      id: 'ts-p1',
      title: 'Motion, Forces & Energy Summary (0653 P1)',
      syllabusCode: '0653 P1.1 - P1.7',
      subject: 'Physics',
      grade: '9',
      overview: 'Comprehensive summary of mechanics equations and physical relationships.',
      keyPoints: [
        {
          heading: '1. Key Formulas in Mechanics',
          bullets: [
            'Speed: v = s / t [m/s]',
            'Acceleration: a = Δv / Δt [m/s²]',
            'Weight: W = m * g [N] (where g = 9.8 N/kg near Earth)',
            'Density: ρ = m / V [g/cm³ or kg/m³]',
            'Resultant Force: F = m * a [N]',
            'Work Done: W = F * d [J]',
            'Power: P = W / t [W] (where 1 Watt = 1 Joule/second)',
            'Pressure: p = F / A [N/m² or Pa]'
          ]
        },
        {
          heading: '2. Motion Graph Rules',
          bullets: [
            'Distance-Time Graph: Gradient = Speed. Horizontal line = At rest.',
            'Speed-Time Graph: Gradient = Acceleration. Area under graph = Distance travelled. Horizontal line = Constant speed.'
          ]
        }
      ],
      formulasAndEquations: [
        {
          name: 'Density Equation',
          formula: 'ρ = m / V',
          units: 'ρ (g/cm³), m (g), V (cm³)',
          explanation: 'Mass per unit volume. Water has a density of 1.0 g/cm³.'
        },
        {
          name: 'Pressure Equation',
          formula: 'p = F / A',
          units: 'p (N/cm² or Pa), F (N), A (cm² or m²)',
          explanation: 'Force distributed per unit contact area.'
        }
      ],
      examTips: [
        'Always use g = 9.8 N/kg for gravitational field strength in calculations as required by 2025-2027 syllabus!',
        'On speed-time graphs, divide the area under the graph into simple triangles and rectangles to calculate total distance.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'p1-mcq1',
        question: 'A car of weight 7800 N has four tyres with a total contact area of 650 cm² on the road. What pressure does the car exert on the ground?',
        options: [
          '12 N/cm²',
          '5,070,000 N/cm²',
          '0.083 N/cm²',
          '120 N/cm²'
        ],
        correctAnswer: 0,
        explanation: 'p = F / A = 7800 N / 650 cm² = 12 N/cm².',
        pastPaperRef: 'Cambridge 0653 P1.7 Q1'
      },
      {
        id: 'p1-mcq2',
        question: 'A metal object has a mass of 301.6 g and displaces 43.0 cm³ of water. What is the calculated density of the metal?',
        options: [
          '7.0 g/cm³',
          '0.14 g/cm³',
          '12,968 g/cm³',
          '14.3 g/cm³'
        ],
        correctAnswer: 0,
        explanation: 'ρ = m / V = 301.6 g / 43.0 cm³ = 7.0 g/cm³.',
        pastPaperRef: 'Cambridge 0653 P1.4 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'p1-fb1',
        sentence: 'The area under a speed-time graph represents the total _____ travelled by the moving object.',
        answers: ['distance'],
        hints: ['Physical quantity measured in meters']
      },
      {
        id: 'p1-fb2',
        sentence: 'Power is defined as the work done per unit _____, measured in Watts.',
        answers: ['time'],
        hints: ['Measured in seconds']
      }
    ],
    structuredWorksheet: {
      id: 'p1-struct1',
      questionNumber: 'Question 1',
      totalMarks: 7,
      context: 'Figure 7.1 shows a distance-time graph for a car travelling along a straight horizontal road.',
      subQuestions: [
        {
          subId: 'p1-sq1',
          partLabel: '(a)(i)',
          prompt: 'Calculate the speed of the car between t = 10 s (distance = 10 m) and t = 30 s (distance = 60 m).',
          marks: 2,
          sampleAnswer: 'Speed = Δs / Δt = (60 - 10) / (30 - 10) = 50 / 20 = 2.5 m/s.',
          markSchemePoints: ['Evidence of v = Δs / Δt or 50 / 20', '2.5 m/s']
        },
        {
          subId: 'p1-sq2',
          partLabel: '(a)(ii)',
          prompt: 'Describe the motion of the car between t = 30 s and t = 50 s where the graph is horizontal at 60 m.',
          marks: 1,
          sampleAnswer: 'The car is stationary / at rest (speed is 0 m/s).',
          markSchemePoints: ['Stationary / at rest / not moving']
        },
        {
          subId: 'p1-sq3',
          partLabel: '(b)',
          prompt: 'The car is acted on by a forward driving force X of 6000 N and a backward drag force Y of 6000 N. Describe its motion.',
          marks: 2,
          sampleAnswer: 'The resultant force is zero (forces are balanced), so the car continues moving forward at constant speed.',
          markSchemePoints: ['Balanced forces / zero resultant force', 'Moves at constant speed']
        },
        {
          subId: 'p1-sq4',
          partLabel: '(c)',
          prompt: 'Define power in terms of energy transferred and state its SI unit.',
          marks: 2,
          sampleAnswer: 'Power is the energy transferred (or work done) per unit time. The unit is Watt (W) or Joule per second (J/s).',
          markSchemePoints: ['Energy transferred / work done per unit time', 'Watt / W']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-p1',
    title: 'P1: Mechanics & Energy Crossword',
    gridSize: { rows: 10, cols: 13 },
    clues: [
      { number: 1, direction: 'across', clue: 'Force per unit area', answer: 'PRESSURE', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Rate of change of velocity', answer: 'ACCELERATION', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Unit of energy or work done', answer: 'JOULE', row: 1, col: 10 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-p1',
      title: 'P1: Physics Mechanics Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'DENSITY', clue: 'Mass divided by volume' },
        { word: 'POWER', clue: 'Work done per unit time' },
        { word: 'JOULE', clue: 'SI unit of work and energy' },
        { word: 'WATT', clue: 'SI unit of power' }
      ],
      grid: [
        ['U', 'J', 'B', 'N', 'A', 'R', 'L', 'V', 'Y', 'F', 'K', 'N'],
        ['B', 'J', 'I', 'B', 'W', 'D', 'K', 'N', 'D', 'R', 'N', 'Z'],
        ['M', 'F', 'O', 'K', 'U', 'F', 'T', 'E', 'E', 'Z', 'Y', 'F'],
        ['E', 'D', 'M', 'S', 'J', 'K', 'I', 'W', 'A', 'T', 'X', 'H'],
        ['L', 'W', 'J', 'H', 'F', 'U', 'O', 'S', 'T', 'M', 'N', 'H'],
        ['U', 'C', 'U', 'O', 'X', 'P', 'U', 'A', 'N', 'N', 'Y', 'U'],
        ['O', 'O', 'W', 'G', 'O', 'Z', 'W', 'C', 'T', 'E', 'S', 'L'],
        ['J', 'B', 'D', 'E', 'N', 'S', 'I', 'T', 'Y', 'E', 'P', 'B'],
        ['K', 'V', 'T', 'X', 'R', 'D', 'I', 'Y', 'U', 'F', 'J', 'V'],
        ['C', 'S', 'F', 'F', 'L', 'H', 'T', 'U', 'B', 'D', 'B', 'K'],
        ['Y', 'V', 'C', 'A', 'Y', 'U', 'U', 'T', 'J', 'M', 'P', 'U'],
        ['A', 'O', 'G', 'L', 'N', 'S', 'Y', 'F', 'D', 'N', 'B', 'H']
      ],
      wordLocations: [
        { word: 'DENSITY', startRow: 7, startCol: 2, endRow: 7, endCol: 8 },
        { word: 'POWER', startRow: 5, startCol: 5, endRow: 1, endCol: 9 },
        { word: 'JOULE', startRow: 7, startCol: 0, endRow: 3, endCol: 0 },
        { word: 'WATT', startRow: 6, startCol: 6, endRow: 3, endCol: 9 }
      ]
    }
  },

  // P2
  {
    id: 'p2-thermal',
    code: 'P2',
    title: 'Thermal Physics',
    subject: 'Physics',
    grade: '9',
    description: 'Kinetic particle model, particle motion vs temperature, thermal expansion, evaporation cooling, and thermal energy transfer by Conduction, Convection, and Radiation.',
    lessonPlan: {
      id: 'lp-p2',
      topicTitle: 'P2: Thermal Physics & Heat Transfer',
      syllabusCode: '0653 P2.1 - P2.3',
      durationMinutes: 60,
      objectives: [
        'Describe particle motion and temperature relationship.',
        'Describe gas pressure in terms of particle collisions per unit area.',
        'Explain thermal expansion, evaporation, and cooling effect.',
        'Describe conduction (lattice vibrations & delocalised electrons), convection (density changes), and thermal radiation (infrared emission/absorption).'
      ],
      keyVocabulary: ['Kinetic model', 'Thermal expansion', 'Evaporation', 'Conduction', 'Convection', 'Radiation', 'Delocalised electrons', 'Infrared'],
      starterHook: 'Heat a bimetallic strip over a Bunsen burner. Why does the metal strip bend dramatically when heated?',
      mainActivities: [
        'Thermal conduction race comparing copper, iron, glass, and wood rods with wax-attached drawing pins.',
        'Convection current demonstration using potassium manganate(VII) crystal in heated beaker of water.'
      ],
      practicalActivity: {
        title: 'Comparing Thermal Emission of Matt Black vs Shiny Silver Surfaces (Leslie Cube)',
        apparatus: ['Leslie cube (black, white, shiny silver, dull silver faces)', 'Boiling water', 'Infrared thermometer / Thermopile'],
        procedure: [
          'Fill Leslie cube with boiling water.',
          'Hold infrared sensor at fixed 10 cm distance from matt black face and record temperature/radiation reading.',
          'Repeat for shiny silver face and compare thermal emission rates.'
        ],
        safetyPrecautions: ['Boiling water burns; handle hot cube with insulated gloves.']
      },
      plenaryCheck: [
        'Why are metals much better thermal conductors than non-metals?',
        'Which surface color is the best absorber and emitter of thermal radiation?'
      ]
    },
    topicSummary: {
      id: 'ts-p2',
      title: 'Thermal Physics Summary (0653 P2)',
      syllabusCode: '0653 P2.1 - P2.3',
      subject: 'Physics',
      grade: '9',
      overview: 'Thermal energy relates to kinetic motion of subatomic particles and transfers via conduction, convection, and radiation.',
      keyPoints: [
        {
          heading: '1. Kinetic Particle Model & Gas Pressure',
          bullets: [
            'Temperature is a measure of the average kinetic energy of particles.',
            'Gas pressure is caused by gas particles colliding with container walls, exerting force per unit area.'
          ]
        },
        {
          heading: '2. Evaporation & Expansion',
          bullets: [
            'Evaporation: Escape of most energetic particles from liquid surface, leaving lower energy particles behind -> Causes cooling.',
            'Thermal Expansion: Solids, liquids, and gases expand when heated because particles gain kinetic energy and vibrate/move further apart.'
          ]
        },
        {
          heading: '3. Three Methods of Heat Transfer',
          bullets: [
            'Conduction: In solids. Occurs by lattice vibrations AND mobile delocalised electrons (why metals are superior conductors).',
            'Convection: In liquids and gases. Heated fluid expands -> Becomes less dense -> Rises -> Replaced by cooler dense fluid.',
            'Radiation: Electromagnetic infrared waves. Requires NO medium (can travel through vacuum). Dull black = Best emitter & absorber. Shiny silver = Worst emitter & best reflector.'
          ]
        }
      ],
      examTips: [
        'When explaining conduction in metals, ALWAYS mention delocalised mobile electrons transferring kinetic energy rapidly!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'p2-mcq1',
        question: 'Why are metals much better thermal conductors than non-metals like wood or glass?',
        options: [
          'Metals contain mobile delocalised electrons that transfer kinetic energy rapidly through the lattice',
          'Metal atoms expand much more when heated',
          'Metals absorb infrared radiation faster than non-metals',
          'Metals have lower density than non-metals'
        ],
        correctAnswer: 0,
        explanation: 'Free delocalised electrons move rapidly between metal ions, transferring kinetic energy throughout the metal lattice.',
        pastPaperRef: 'Cambridge 0653 P2.3 Q1'
      },
      {
        id: 'p2-mcq2',
        question: 'Which surface texture and color is the best absorber and best emitter of thermal radiation?',
        options: [
          'Dull, matt black',
          'Shiny, polished silver',
          'Dull, white',
          'Shiny, dark blue'
        ],
        correctAnswer: 0,
        explanation: 'Matt black surfaces absorb and emit thermal infrared radiation most efficiently, whereas shiny silver reflects radiation.',
        pastPaperRef: 'Cambridge 0653 P2.3 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'p2-fb1',
        sentence: 'Convection currents occur in fluids because heated fluid expands, becomes less _____ and rises.',
        answers: ['dense'],
        hints: ['Mass per unit volume']
      },
      {
        id: 'p2-fb2',
        sentence: 'Thermal radiation consists of electromagnetic waves in the _____ region of the spectrum.',
        answers: ['infrared'],
        hints: ['Heat ray region']
      }
    ],
    structuredWorksheet: {
      id: 'p2-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'A student places a hot metal cup of water inside two insulating jackets: Flask A (shiny aluminum foil) and Flask B (dull black felt).',
      subQuestions: [
        {
          subId: 'p2-sq1',
          partLabel: '(a)',
          prompt: 'Explain how energy is transferred through the metal wall of the cup by conduction.',
          marks: 2,
          sampleAnswer: 'Metal cations vibrate more vigorously when heated and pass vibrations to neighboring ions. Mobile delocalised electrons gain kinetic energy and move rapidly through the lattice transferring thermal energy.',
          markSchemePoints: [
            'Lattice ion vibrations passed to neighbors',
            'Mobile delocalised electrons transfer kinetic energy'
          ]
        },
        {
          subId: 'p2-sq2',
          partLabel: '(b)',
          prompt: 'Predict and explain which flask (A or B) will keep the water warm for a longer time.',
          marks: 2,
          sampleAnswer: 'Flask A with shiny aluminum foil will keep water warm longer because shiny surfaces are poor emitters of thermal infrared radiation compared to dull black felt.',
          markSchemePoints: [
            'Flask A / Shiny aluminum',
            'Shiny surfaces are poor emitters / good reflectors of infrared radiation'
          ]
        },
        {
          subId: 'p2-sq3',
          partLabel: '(c)',
          prompt: 'Explain why evaporation causes cooling of the remaining liquid in a cup.',
          marks: 2,
          sampleAnswer: 'Only the most energetic particles overcome attractive forces and escape the liquid surface, reducing the average kinetic energy and temperature of remaining particles.',
          markSchemePoints: [
            'Most energetic particles escape surface',
            'Reduces average kinetic energy / temperature of remaining liquid'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-p2',
    title: 'P2: Thermal Physics Crossword',
    gridSize: { rows: 13, cols: 11 },
    clues: [
      { number: 1, direction: 'across', clue: 'Heat transfer in fluids due to density changes', answer: 'CONVECTION', row: 0, col: 0 },
      { number: 1, direction: 'down', clue: 'Thermal transfer through solids', answer: 'CONDUCTION', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Heat transfer by electromagnetic infrared waves', answer: 'RADIATION', row: 11, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-p2',
      title: 'P2: Thermal Physics Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'CONDUCTION', clue: 'Solid heat transfer' },
        { word: 'CONVECTION', clue: 'Fluid density heat transfer' },
        { word: 'RADIATION', clue: 'Infrared wave heat transfer' },
        { word: 'INFRARED', clue: 'Thermal electromagnetic spectrum region' }
      ],
      grid: [
        ['E', 'N', 'O', 'I', 'T', 'C', 'U', 'D', 'N', 'O', 'C', 'Q'],
        ['T', 'N', 'O', 'I', 'T', 'C', 'E', 'V', 'N', 'O', 'C', 'N'],
        ['F', 'P', 'U', 'W', 'D', 'I', 'J', 'K', 'Y', 'R', 'O', 'V'],
        ['I', 'N', 'F', 'R', 'A', 'R', 'E', 'D', 'B', 'I', 'Z', 'G'],
        ['G', 'Q', 'W', 'R', 'C', 'E', 'R', 'Q', 'T', 'H', 'C', 'N'],
        ['R', 'T', 'I', 'J', 'B', 'P', 'S', 'A', 'N', 'B', 'E', 'W'],
        ['L', 'F', 'S', 'O', 'S', 'R', 'I', 'R', 'K', 'F', 'O', 'J'],
        ['Y', 'X', 'D', 'P', 'Q', 'D', 'U', 'W', 'S', 'Q', 'C', 'B'],
        ['F', 'U', 'C', 'O', 'A', 'I', 'M', 'C', 'D', 'B', 'A', 'P'],
        ['P', 'M', 'B', 'R', 'E', 'U', 'D', 'A', 'D', 'H', 'E', 'G'],
        ['X', 'W', 'I', 'E', 'F', 'K', 'V', 'Z', 'B', 'V', 'G', 'Z'],
        ['N', 'C', 'W', 'V', 'U', 'S', 'C', 'U', 'Y', 'G', 'V', 'U']
      ],
      wordLocations: [
        { word: 'CONDUCTION', startRow: 0, startCol: 10, endRow: 0, endCol: 1 },
        { word: 'CONVECTION', startRow: 1, startCol: 10, endRow: 1, endCol: 1 },
        { word: 'RADIATION', startRow: 9, startCol: 3, endRow: 1, endCol: 11 },
        { word: 'INFRARED', startRow: 3, startCol: 0, endRow: 3, endCol: 7 }
      ]
    }
  }
];
