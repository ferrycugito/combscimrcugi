import { TopicModule } from '../types';

export const GRADE_9_CHEMISTRY_TOPICS: TopicModule[] = [
  // C1
  {
    id: 'c1-states',
    code: 'C1',
    title: 'States of Matter & Kinetic Theory',
    subject: 'Chemistry',
    grade: '9',
    description: 'Properties and arrangements of Solids, Liquids, and Gases, state changes, and Kinetic Particle Theory.',
    lessonPlan: {
      id: 'lp-c1',
      topicTitle: 'C1: Particle Model & Changes of State',
      syllabusCode: '0653 C1.1',
      durationMinutes: 45,
      objectives: [
        'Describe properties and particle arrangements in solids, liquids, and gases.',
        'Explain state changes (melting, boiling, freezing, condensing, evaporating) in terms of kinetic particle theory.',
        'Describe the effect of temperature and pressure on gas volume.'
      ],
      keyVocabulary: ['Kinetic energy', 'Intermolecular forces', 'Melting point', 'Boiling point', 'Condensation', 'Evaporation', 'Diffusion'],
      starterHook: 'Heat a small volume of water in a sealed syringe. Push plunger to compress air vs water. Why can air compress easily while water cannot?',
      mainActivities: [
        'Particle simulation roleplay (students act as tightly packed vibrating solid particles vs free-moving gas particles).',
        'Heating curve analysis for pure ice melting to steam, identifying flat plateau lines as energy breaks bonds.'
      ],
      practicalActivity: {
        title: 'Investigating Diffusion Rate of Gases (NH3 vs HCl)',
        apparatus: ['Glass tube', 'Concentrated ammonia solution', 'Concentrated hydrochloric acid', 'Cotton wool plugs', 'Rubber bungs'],
        procedure: [
          'Insert cotton soaked in NH3 at one end of glass tube and HCl at the opposite end.',
          'Seal both ends with bungs and start timer.',
          'Observe location where white ammonium chloride ring forms.'
        ],
        safetyPrecautions: ['Concentrated NH3 and HCl produce corrosive fumes; work inside a fume cupboard.']
      },
      plenaryCheck: [
        'Why does the white ring form closer to the HCl end in the diffusion tube?',
        'What happens to particle kinetic energy when temperature increases?'
      ]
    },
    topicSummary: {
      id: 'ts-c1',
      title: 'States of Matter Summary (0653 C1)',
      syllabusCode: '0653 C1.1',
      subject: 'Chemistry',
      grade: '9',
      overview: 'Matter exists as solids, liquids, or gases depending on temperature, pressure, and particle kinetic energy.',
      keyPoints: [
        {
          heading: '1. Particle Properties',
          bullets: [
            'Solid: Regular arrangement (lattice), closely packed, particles vibrate about fixed positions. Fixed shape & volume.',
            'Liquid: Random arrangement, closely packed, particles slide past each other. Fixed volume, takes container shape.',
            'Gas: Random arrangement, far apart, particles move rapidly in all directions. No fixed shape or volume.'
          ]
        },
        {
          heading: '2. Changes of State & Kinetic Theory',
          bullets: [
            'Melting & Boiling: Endothermic processes (absorb thermal energy). Particles gain kinetic energy, overcoming attractive forces.',
            'Freezing & Condensing: Exothermic processes (release thermal energy). Particles lose kinetic energy, forming stronger attractive bonds.',
            'Evaporation vs Boiling: Evaporation occurs at any temperature from the surface only. Boiling occurs throughout the liquid at a fixed boiling point.'
          ]
        }
      ],
      examTips: [
        'Remember that during a state change, temperature stays CONSTANT because energy is used to break bonds rather than increase kinetic energy.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c1-mcq1',
        question: 'Which statement describes oxygen particles in container 1 at 20°C and 200 kPa compared to container 2 at 50°C and 150 kPa?',
        options: [
          'Oxygen molecules in container 1 are closer together and moving slower',
          'Oxygen molecules in container 1 are closer together and moving faster',
          'Oxygen molecules in container 1 are further apart and moving slower',
          'Oxygen molecules in container 1 are further apart and moving faster'
        ],
        correctAnswer: 0,
        explanation: 'Higher pressure pushes molecules closer together. Lower temperature means lower average kinetic energy and slower movement.',
        pastPaperRef: 'Cambridge 0653 C1.1 Q1'
      },
      {
        id: 'c1-mcq2',
        question: 'What happens to liquid particles during evaporation?',
        options: [
          'Particles with lower energy escape, increasing the temperature of remaining liquid',
          'Particles with higher energy escape, decreasing the temperature of remaining liquid',
          'All particles escape simultaneously at the boiling point',
          'Particles gain potential energy and stop moving'
        ],
        correctAnswer: 1,
        explanation: 'Only particles with higher kinetic energy overcome attractive forces and escape the surface, leaving lower energy particles behind, which cools the liquid.',
        pastPaperRef: 'Cambridge 0653 C1.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c1-fb1',
        sentence: 'During melting, thermal energy absorbed by a solid is used to overcome particle _____ forces rather than increase temperature.',
        answers: ['attractive'],
        hints: ['Intermolecular bonding/forces']
      },
      {
        id: 'c1-fb2',
        sentence: 'Gases are easily compressed because their particles are very _____ apart with empty space between them.',
        answers: ['far'],
        hints: ['Distance between gas particles']
      }
    ],
    structuredWorksheet: {
      id: 'c1-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'A sample of pure solid substance X is heated uniformly from 20°C to 120°C.',
      subQuestions: [
        {
          subId: 'c1-sq1',
          partLabel: '(a)',
          prompt: 'Describe the arrangement and motion of particles in solid X at 20°C.',
          marks: 2,
          sampleAnswer: 'Arrangement: Regular lattice / tightly packed in ordered rows. Motion: Vibrating about fixed positions.',
          markSchemePoints: ['Regular arrangement / lattice structure', 'Vibrating about fixed positions']
        },
        {
          subId: 'c1-sq2',
          partLabel: '(b)',
          prompt: 'Explain why the temperature remains constant while substance X is melting.',
          marks: 2,
          sampleAnswer: 'Thermal energy input is used to overcome/break intermolecular forces holding particles in the solid lattice, so average kinetic energy does not rise.',
          markSchemePoints: [
            'Energy absorbed breaks bonds / attractive forces',
            'Kinetic energy does not increase during state change'
          ]
        },
        {
          subId: 'c1-sq3',
          partLabel: '(c)',
          prompt: 'State what happens to the volume of a gas when its temperature is increased at constant pressure.',
          marks: 1,
          sampleAnswer: 'The volume increases (expands).',
          markSchemePoints: ['Volume increases / expands']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-c1',
    title: 'C1: States of Matter Crossword',
    gridSize: { rows: 12, cols: 11 },
    clues: [
      { number: 1, direction: 'across', clue: 'State of matter with no fixed shape or volume', answer: 'GAS', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Phase change from gas to liquid', answer: 'CONDENSING', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Net movement of particles down a concentration gradient', answer: 'DIFFUSION', row: 2, col: 3 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-c1',
      title: 'C1: States & Kinetic Theory Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'KINETIC', clue: 'Energy of moving particles' },
        { word: 'MELTING', clue: 'Solid to liquid state change' },
        { word: 'LATTICE', clue: 'Regular 3D arrangement in solids' },
        { word: 'PRESSURE', clue: 'Force per unit area exerted by gas collisions' }
      ],
      grid: [
        ['A', 'K', 'F', 'B', 'U', 'H', 'D', 'B', 'W', 'B', 'H', 'B'],
        ['L', 'R', 'G', 'G', 'K', 'S', 'Y', 'B', 'T', 'E', 'C', 'L'],
        ['L', 'N', 'Q', 'G', 'M', 'Z', 'Q', 'H', 'P', 'G', 'F', 'P'],
        ['W', 'G', 'F', 'H', 'J', 'Z', 'U', 'F', 'I', 'C', 'K', 'M'],
        ['J', 'V', 'P', 'R', 'E', 'S', 'S', 'U', 'R', 'E', 'W', 'L'],
        ['C', 'G', 'K', 'L', 'A', 'T', 'T', 'I', 'C', 'E', 'M', 'C'],
        ['G', 'J', 'N', 'I', 'N', 'P', 'W', 'Q', 'I', 'B', 'O', 'Y'],
        ['E', 'J', 'I', 'I', 'N', 'Q', 'U', 'T', 'G', 'X', 'U', 'L'],
        ['W', 'F', 'S', 'T', 'T', 'E', 'T', 'U', 'M', 'J', 'Q', 'P'],
        ['N', 'D', 'C', 'S', 'F', 'L', 'T', 'L', 'M', 'C', 'K', 'J'],
        ['J', 'F', 'K', 'Y', 'T', 'S', 'E', 'I', 'Y', 'O', 'K', 'L'],
        ['M', 'H', 'U', 'F', 'O', 'C', 'K', 'M', 'C', 'Y', 'Q', 'C']
      ],
      wordLocations: [
        { word: 'PRESSURE', startRow: 4, startCol: 2, endRow: 4, endCol: 9 },
        { word: 'KINETIC', startRow: 5, startCol: 2, endRow: 11, endCol: 8 },
        { word: 'MELTING', startRow: 11, startCol: 7, endRow: 5, endCol: 1 },
        { word: 'LATTICE', startRow: 5, startCol: 3, endRow: 5, endCol: 9 }
      ]
    }
  },

  // C2
  {
    id: 'c2-atoms-bonding',
    code: 'C2',
    title: 'Atoms, Elements, Compounds & Bonding',
    subject: 'Chemistry',
    grade: '9',
    description: 'Atomic structure (protons, neutrons, electrons), electronic configuration (elements 1-20), Ions & Ionic Bonding, Simple molecules & Covalent Bonding.',
    lessonPlan: {
      id: 'lp-c2',
      topicTitle: 'C2: Atomic Structure, Ionic & Covalent Bonding',
      syllabusCode: '0653 C2.1 - C2.4',
      durationMinutes: 60,
      objectives: [
        'Describe atomic structure: central nucleus with protons (+) and neutrons (0), surrounded by electrons (-) in shells.',
        'Define proton number (Z) and mass number (A); deduce electronic configurations for elements 1 to 20.',
        'Describe formation of ions, ionic bonds (Group I with Group VII), and giant lattice NaCl structure.',
        'Describe covalent bonding in simple molecules (H2, Cl2, H2O, CH4, NH3, HCl, O2, CO2) using dot-and-cross diagrams.'
      ],
      keyVocabulary: ['Proton', 'Neutron', 'Electron', 'Nucleon number', 'Cation', 'Anion', 'Ionic bond', 'Covalent bond', 'Lattice'],
      starterHook: 'Show models of sodium chloride crystal lattice (NaCl) vs water molecules (H2O). Why does salt melt at 801°C while ice melts at 0°C?',
      mainActivities: [
        'Drawing dot-and-cross diagrams for NaCl, H2O, CH4, and CO2.',
        'Comparing physical properties: high melting point & electrical conductivity in molten state (ionic) vs low melting point & non-conducting (simple covalent).'
      ],
      practicalActivity: {
        title: 'Testing Electrical Conductivity of Ionic and Covalent Compounds',
        apparatus: ['Power pack (6V)', 'Bulb / Ammeter', 'Graphite electrodes', 'Solid NaCl', 'Distilled water', 'Molten salt / aqueous NaCl', 'Sugar solution'],
        procedure: [
          'Insert graphite electrodes into solid NaCl, sugar solution, and aqueous NaCl.',
          'Record current flow / bulb illumination in each state to demonstrate mobile ions conducting electricity.'
        ],
        safetyPrecautions: ['Wear eye protection.', 'Avoid touching live electrical contacts.']
      },
      plenaryCheck: [
        'What is the electronic configuration of a sodium atom (Z = 11)?',
        'Define a covalent bond in terms of electrons.'
      ]
    },
    topicSummary: {
      id: 'ts-c2',
      title: 'Atoms & Bonding Summary (0653 C2)',
      syllabusCode: '0653 C2.1 - C2.4',
      subject: 'Chemistry',
      grade: '9',
      overview: 'All matter is built from atoms. Chemical bonding (ionic and covalent) allows atoms to achieve stable full outer electron shells.',
      keyPoints: [
        {
          heading: '1. Subatomic Particles',
          bullets: [
            'Proton: Relative Mass = 1, Relative Charge = +1. Located in nucleus.',
            'Neutron: Relative Mass = 1, Relative Charge = 0. Located in nucleus.',
            'Electron: Relative Mass = 1/1840 (negligible), Relative Charge = -1. Located in shells.',
            'Proton Number (Z) = Number of protons. Mass Number (A) = Protons + Neutrons.'
          ]
        },
        {
          heading: '2. Ionic Bonding',
          bullets: [
            'Transfer of electrons from metal (forms positive Cation) to non-metal (forms negative Anion).',
            'Strong electrostatic attraction between oppositely charged ions.',
            'Properties: High melting/boiling points, conducts electricity when aqueous or molten (mobile ions).'
          ]
        },
        {
          heading: '3. Covalent Bonding',
          bullets: [
            'Sharing of pairs of electrons between non-metal atoms leading to noble gas configurations.',
            'Properties of Simple Molecules: Low melting/boiling points (weak intermolecular forces), poor electrical conductors.'
          ]
        }
      ],
      examTips: [
        'Ionic compounds DO NOT conduct electricity when solid because ions are locked in fixed positions in the lattice!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c2-mcq1',
        question: 'Which subatomic particle arrangement is correct for a neutral fluorine atom with mass number 19 and proton number 9?',
        options: [
          'Protons: 9 | Neutrons: 10 | Electrons: 9',
          'Protons: 9 | Neutrons: 19 | Electrons: 9',
          'Protons: 10 | Neutrons: 9 | Electrons: 10',
          'Protons: 19 | Neutrons: 9 | Electrons: 10'
        ],
        correctAnswer: 0,
        explanation: 'Proton number = 9 protons and 9 electrons in a neutral atom. Neutrons = Mass number - Proton number = 19 - 9 = 10.',
        pastPaperRef: 'Cambridge 0653 C2.2 Q1'
      },
      {
        id: 'c2-mcq2',
        question: 'Why do simple covalent molecular compounds have low melting points?',
        options: [
          'Covalent bonds between atoms inside the molecules are very weak',
          'Intermolecular forces between separate molecules are weak and easily broken',
          'They do not contain any electrons',
          'Their giant lattice structures collapse at low temperatures'
        ],
        correctAnswer: 1,
        explanation: 'While covalent bonds within molecules are strong, the weak intermolecular forces between molecules require little thermal energy to overcome.',
        pastPaperRef: 'Cambridge 0653 C2.4 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c2-fb1',
        sentence: 'An ionic bond is defined as a strong electrostatic attraction between oppositely charged _____.',
        answers: ['ions'],
        hints: ['Charged atoms']
      },
      {
        id: 'c2-fb2',
        sentence: 'A covalent bond is formed when a pair of _____ is shared between two non-metal atoms.',
        answers: ['electrons'],
        hints: ['Negatively charged particles']
      }
    ],
    structuredWorksheet: {
      id: 'c2-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Consider the element magnesium (Z = 12, A = 24) and chlorine (Z = 17, A = 35.5).',
      subQuestions: [
        {
          subId: 'c2-sq1',
          partLabel: '(a)',
          prompt: 'Deduce the electronic configuration of a magnesium atom and a chloride ion (Cl-).',
          marks: 2,
          sampleAnswer: 'Magnesium atom: 2,8,2. Chloride ion (Cl-): 2,8,8.',
          markSchemePoints: ['Magnesium: 2,8,2', 'Chloride ion: 2,8,8']
        },
        {
          subId: 'c2-sq2',
          partLabel: '(b)',
          prompt: 'Describe how a magnesium atom reacts with chlorine atoms to form magnesium chloride (MgCl2).',
          marks: 2,
          sampleAnswer: 'One magnesium atom loses 2 outer electrons to form a Mg2+ cation. Each of two chlorine atoms gains 1 electron to form Cl- anions.',
          markSchemePoints: [
            'Mg loses 2 electrons -> Mg2+',
            'Two Cl atoms gain 1 electron each -> Cl-'
          ]
        },
        {
          subId: 'c2-sq3',
          partLabel: '(c)',
          prompt: 'State why magnesium chloride conducts electricity when molten but not when solid.',
          marks: 2,
          sampleAnswer: 'In solid state, ions are locked in fixed positions in the lattice. When molten, the ionic bonds are broken and ions are free to move and carry charge.',
          markSchemePoints: [
            'Solid: ions locked in fixed lattice',
            'Molten: ions are mobile / free to move'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-c2',
    title: 'C2: Bonding & Structure Crossword',
    gridSize: { rows: 11, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Positively charged ion', answer: 'CATION', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Negatively charged subatomic particle', answer: 'ELECTRON', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Sharing pair of electrons bond', answer: 'COVALENT', row: 2, col: 3 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-c2',
      title: 'C2: Chemistry Bonding Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'PROTON', clue: 'Positively charged nuclear particle' },
        { word: 'NEUTRON', clue: 'Neutral nuclear particle' },
        { word: 'LATTICE', clue: 'Giant 3D repeating crystal framework' },
        { word: 'ANION', clue: 'Negatively charged ion' }
      ],
      grid: [
        ['E', 'S', 'F', 'O', 'G', 'U', 'N', 'B', 'S', 'A', 'V', 'I'],
        ['W', 'S', 'S', 'C', 'R', 'J', 'V', 'B', 'P', 'Z', 'X', 'T'],
        ['K', 'I', 'T', 'M', 'P', 'I', 'E', 'G', 'E', 'R', 'G', 'X'],
        ['N', 'N', 'Y', 'C', 'C', 'V', 'A', 'C', 'G', 'Y', 'O', 'E'],
        ['O', 'U', 'O', 'J', 'Y', 'P', 'I', 'E', 'H', 'S', 'L', 'C'],
        ['I', 'B', 'E', 'R', 'W', 'T', 'N', 'K', 'X', 'A', 'V', 'Y'],
        ['N', 'U', 'O', 'P', 'T', 'Y', 'G', 'V', 'U', 'K', 'J', 'Z'],
        ['A', 'T', 'R', 'A', 'R', 'U', 'D', 'V', 'R', 'S', 'Q', 'E'],
        ['A', 'M', 'L', 'Y', 'W', 'O', 'E', 'B', 'R', 'H', 'V', 'E'],
        ['E', 'L', 'F', 'L', 'Y', 'Q', 'T', 'N', 'J', 'H', 'Z', 'T'],
        ['F', 'E', 'X', 'X', 'K', 'X', 'H', 'O', 'U', 'A', 'W', 'P'],
        ['D', 'P', 'T', 'J', 'K', 'Q', 'G', 'G', 'N', 'A', 'I', 'I']
      ],
      wordLocations: [
        { word: 'NEUTRON', startRow: 9, startCol: 7, endRow: 3, endCol: 1 },
        { word: 'LATTICE', startRow: 8, startCol: 2, endRow: 2, endCol: 8 },
        { word: 'PROTON', startRow: 6, startCol: 3, endRow: 11, endCol: 8 },
        { word: 'ANION', startRow: 7, startCol: 0, endRow: 3, endCol: 0 }
      ]
    }
  },

  // C3
  {
    id: 'c3-stoichiometry',
    code: 'C3',
    title: 'Stoichiometry & Chemical Formulas',
    subject: 'Chemistry',
    grade: '9',
    description: 'Chemical formulas, molecular formulas, word equations, balancing symbol equations, and state symbols (s, l, g, aq).',
    lessonPlan: {
      id: 'lp-c3',
      topicTitle: 'C3: Chemical Formulas & Balancing Equations',
      syllabusCode: '0653 C3.1',
      durationMinutes: 50,
      objectives: [
        'State formulas of elements and compounds named in the syllabus.',
        'Define molecular formula as number and type of atoms in one molecule.',
        'Deduce formulas from ionic charges and models.',
        'Construct word equations and balance simple symbol equations with state symbols (s, l, g, aq).'
      ],
      keyVocabulary: ['Molecular formula', 'Reactants', 'Products', 'State symbols', 'Conservation of mass', 'Coefficient'],
      starterHook: 'Balance a physical balance scale using wooden block models of CH4 + O2 -> CO2 + H2O. Why must the number of atoms on both sides be identical?',
      mainActivities: [
        'Step-by-step balancing chemical equations workshop.',
        'Deducing ionic formulas using cross-over charge method (e.g. Al3+ and O2- -> Al2O3).'
      ],
      practicalActivity: {
        title: 'Verifying Conservation of Mass in a Precipitation Reaction',
        apparatus: ['Conical flask', 'Small test tube', 'Aqueous silver nitrate', 'Aqueous sodium chloride', 'Electronic balance'],
        procedure: [
          'Place NaCl solution in flask and AgNO3 solution in small tube inside flask.',
          'Seal with stopper and record total initial mass.',
          'Invert flask to mix solutions forming white AgCl precipitate; re-weigh to confirm mass remains unchanged.'
        ],
        safetyPrecautions: ['Silver nitrate stains skin black; wear safety goggles and gloves.']
      },
      plenaryCheck: [
        'Balance the equation: Fe + O2 -> Fe2O3.',
        'What does the state symbol (aq) mean?'
      ]
    },
    topicSummary: {
      id: 'ts-c3',
      title: 'Stoichiometry Summary (0653 C3)',
      syllabusCode: '0653 C3.1',
      subject: 'Chemistry',
      grade: '9',
      overview: 'Chemical equations represent conservation of mass during chemical reactions.',
      keyPoints: [
        {
          heading: '1. Writing Chemical Formulas',
          bullets: [
            'Ionic Compounds: Sum of positive and negative charges must equal zero (e.g. Ca2+ and Cl- -> CaCl2).',
            'Molecular Compounds: Shows actual number of atoms bonded in a single molecule (e.g. H2O, CO2, C6H12O6).'
          ]
        },
        {
          heading: '2. Four State Symbols',
          bullets: [
            '(s) = Solid',
            '(l) = Liquid (pure liquid water or molten chemical)',
            '(g) = Gas',
            '(aq) = Aqueous solution (dissolved in water)'
          ]
        },
        {
          heading: '3. Balancing Symbol Equations',
          bullets: [
            'Number of atoms of each element on reactant side MUST equal number on product side.',
            'Adjust only stoichiometric coefficients in front of formulas, NEVER alter subscript numbers!'
          ]
        }
      ],
      examTips: [
        'Always check that diatomic elements (H2, N2, O2, F2, Cl2, Br2, I2) are written with subscript 2 when uncombined!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c3-mcq1',
        question: 'Which coefficients correctly balance the equation: _ Al + _ O2 -> _ Al2O3?',
        options: [
          '4, 3, 2',
          '2, 3, 1',
          '4, 2, 2',
          '2, 1, 1'
        ],
        correctAnswer: 0,
        explanation: '4 Al + 3 O2 -> 2 Al2O3 gives 4 aluminum atoms and 6 oxygen atoms on both sides.',
        pastPaperRef: 'Cambridge 0653 C3.1 Q1'
      },
      {
        id: 'c3-mcq2',
        question: 'What is the correct chemical formula for aluminum sulfate containing Al3+ and SO4(2-) ions?',
        options: [
          'Al2(SO4)3',
          'AlSO4',
          'Al3(SO4)2',
          'Al2SO4'
        ],
        correctAnswer: 0,
        explanation: 'Cross-over method: 2 x Al3+ (+6 charge) balances 3 x SO4(2-) (-6 charge) giving Al2(SO4)3.',
        pastPaperRef: 'Cambridge 0653 C3.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c3-fb1',
        sentence: 'The state symbol (aq) stands for _____ solution, indicating a substance dissolved in water.',
        answers: ['aqueous'],
        hints: ['Dissolved in water']
      },
      {
        id: 'c3-fb2',
        sentence: 'Law of Conservation of Mass states that total mass of reactants must equal total mass of _____.',
        answers: ['products'],
        hints: ['Substances formed in reaction']
      }
    ],
    structuredWorksheet: {
      id: 'c3-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'Methane (CH4) undergoes complete combustion with oxygen gas to produce carbon dioxide and water vapour.',
      subQuestions: [
        {
          subId: 'c3-sq1',
          partLabel: '(a)',
          prompt: 'Write the word equation for the complete combustion of methane.',
          marks: 1,
          sampleAnswer: 'methane + oxygen -> carbon dioxide + water',
          markSchemePoints: ['methane + oxygen -> carbon dioxide + water']
        },
        {
          subId: 'c3-sq2',
          partLabel: '(b)',
          prompt: 'Construct the balanced symbol equation including state symbols for this reaction.',
          marks: 3,
          sampleAnswer: 'CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)',
          markSchemePoints: [
            'Correct formulas CH4, O2, CO2, H2O',
            'Correct balancing 1, 2, 1, 2',
            'Correct state symbols (g) throughout'
          ]
        },
        {
          subId: 'c3-sq3',
          partLabel: '(c)',
          prompt: 'Deduce the formula of calcium nitrate formed from Ca2+ and NO3- ions.',
          marks: 1,
          sampleAnswer: 'Ca(NO3)2',
          markSchemePoints: ['Ca(NO3)2']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-c3',
    title: 'C3: Chemical Formulas Crossword',
    gridSize: { rows: 11, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Substance dissolved in water state symbol', answer: 'AQUEOUS', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Substances produced at end of reaction', answer: 'PRODUCTS', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Formula showing exact number of atoms', answer: 'MOLECULAR', row: 1, col: 2 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-c3',
      title: 'C3: Stoichiometry Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'BALANCED', clue: 'Equal numbers of atoms on both sides' },
        { word: 'REACTANT', clue: 'Starting chemical in reaction' },
        { word: 'PRODUCT', clue: 'Chemical formed in reaction' },
        { word: 'AQUEOUS', clue: 'Water-based chemical solution' }
      ],
      grid: [
        ['P', 'L', 'C', 'O', 'E', 'A', 'N', 'A', 'P', 'P', 'L', 'N'],
        ['V', 'A', 'D', 'P', 'C', 'R', 'Q', 'A', 'D', 'S', 'X', 'W'],
        ['V', 'S', 'J', 'Q', 'T', 'A', 'P', 'U', 'I', 'S', 'B', 'P'],
        ['R', 'E', 'A', 'C', 'T', 'A', 'N', 'T', 'E', 'A', 'L', 'G'],
        ['M', 'B', 'F', 'Z', 'C', 'I', 'J', 'H', 'L', 'O', 'R', 'W'],
        ['Y', 'X', 'Y', 'R', 'W', 'M', 'A', 'A', 'O', 'W', 'U', 'K'],
        ['D', 'A', 'N', 'O', 'F', 'C', 'N', 'G', 'N', 'Y', 'I', 'S'],
        ['D', 'X', 'G', 'E', 'Z', 'C', 'T', 'B', 'E', 'A', 'G', 'Q'],
        ['C', 'K', 'C', 'T', 'E', 'T', 'C', 'U', 'D', 'O', 'R', 'P'],
        ['I', 'A', 'K', 'D', 'D', 'Y', 'H', 'B', 'V', 'Q', 'R', 'T'],
        ['E', 'X', 'M', 'A', 'W', 'I', 'C', 'H', 'B', 'W', 'Y', 'F'],
        ['U', 'M', 'C', 'O', 'V', 'K', 'K', 'H', 'X', 'K', 'J', 'E']
      ],
      wordLocations: [
        { word: 'BALANCED', startRow: 2, startCol: 10, endRow: 9, endCol: 3 },
        { word: 'REACTANT', startRow: 3, startCol: 0, endRow: 3, endCol: 7 },
        { word: 'PRODUCT', startRow: 8, startCol: 11, endRow: 8, endCol: 5 },
        { word: 'AQUEOUS', startRow: 0, startCol: 5, endRow: 6, endCol: 11 }
      ]
    }
  },

  // C4
  {
    id: 'c4-electrochemistry',
    code: 'C4',
    title: 'Electrochemistry & Electrolysis',
    subject: 'Chemistry',
    grade: '9',
    description: 'Decomposition of ionic compounds by electric current, Anode (+) vs Cathode (-), Electrolytes, and Electrolysis products.',
    lessonPlan: {
      id: 'lp-c4',
      topicTitle: 'C4: Principles of Electrolysis',
      syllabusCode: '0653 C4.1',
      durationMinutes: 60,
      objectives: [
        'Define electrolysis as breakdown of ionic compound (molten or aqueous) by electric current.',
        'Identify anode (positive electrode), cathode (negative electrode), and electrolyte.',
        'Describe electrode products for molten PbBr2, concentrated NaCl(aq), and dilute H2SO4(aq).',
        'Predict products: Metals or hydrogen at cathode (-), non-metals at anode (+).'
      ],
      keyVocabulary: ['Electrolysis', 'Electrolyte', 'Anode', 'Cathode', 'Inert electrode', 'Oxidation', 'Reduction'],
      starterHook: 'Pass 6V electric current through aqueous copper(II) chloride using graphite electrodes. Watch reddish copper metal deposit on cathode and chlorine gas bubble at anode. What drives this decomposition?',
      mainActivities: [
        'Diagram mapping of electrolytic cell indicating cation (+) migration to cathode (-) and anion (-) migration to anode (+).',
        'Predicting products rules for aqueous solutions vs molten salts.'
      ],
      practicalActivity: {
        title: 'Electrolysis of Concentrated Aqueous Sodium Chloride (Brine)',
        apparatus: ['U-tube or beaker', 'Carbon electrodes', '6V DC supply', 'Concentrated NaCl solution', 'Universal indicator / Litmus paper'],
        procedure: [
          'Pour concentrated NaCl into electrolytic cell.',
          'Connect graphite rods to 6V DC power pack.',
          'Test gas at anode (+) with damp litmus paper (bleached white = Cl2 gas).',
          'Observe hydrogen gas bubbles at cathode (-).'
        ],
        safetyPrecautions: ['Chlorine gas is toxic irritant; perform in well-ventilated laboratory.']
      },
      plenaryCheck: [
        'Which electrode attracts positively charged metal cations?',
        'What gas is produced at the anode during electrolysis of dilute sulfuric acid?'
      ]
    },
    topicSummary: {
      id: 'ts-c4',
      title: 'Electrochemistry Summary (0653 C4)',
      syllabusCode: '0653 C4.1',
      subject: 'Chemistry',
      grade: '9',
      overview: 'Electrolysis uses direct current electricity to decompose ionic compounds into their constituent elements.',
      keyPoints: [
        {
          heading: '1. Basic Terminology',
          bullets: [
            'Electrolyte: Molten ionic compound or aqueous solution containing mobile ions.',
            'Anode: Positive electrode (+). Attracts negative Anions.',
            'Cathode: Negative electrode (-). Attracts positive Cations.'
          ]
        },
        {
          heading: '2. Electrolysis Examples',
          bullets: [
            'Molten Lead(II) Bromide (PbBr2): Cathode (-) = Lead metal (grey liquid/solid). Anode (+) = Bromine gas (brown fumes).',
            'Concentrated NaCl(aq): Cathode (-) = Hydrogen gas (H2). Anode (+) = Chlorine gas (Cl2). Solution becomes NaOH(aq).',
            'Dilute H2SO4(aq): Cathode (-) = Hydrogen gas (H2). Anode (+) = Oxygen gas (O2).'
          ]
        },
        {
          heading: '3. General Rules',
          bullets: [
            'Cathode (-): Metals or Hydrogen gas are formed.',
            'Anode (+): Non-metals (halogen gases, oxygen) are formed.'
          ]
        }
      ],
      examTips: [
        'Mnemonic: PANIC = Positive Anode, Negative Is Cathode!',
        'In aqueous electrolysis, Hydrogen is produced at the cathode unless the metal is LESS reactive than hydrogen (like copper).'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c4-mcq1',
        question: 'What products are formed at the electrodes during electrolysis of molten lead(II) bromide using inert carbon electrodes?',
        options: [
          'Cathode (-): Lead metal | Anode (+): Bromine gas',
          'Cathode (-): Hydrogen gas | Anode (+): Oxygen gas',
          'Cathode (-): Bromine gas | Anode (+): Lead metal',
          'Cathode (-): Lead metal | Anode (+): Oxygen gas'
        ],
        correctAnswer: 0,
        explanation: 'Positive Pb2+ cations migrate to negative cathode forming lead metal. Negative Br- anions migrate to positive anode forming bromine gas.',
        pastPaperRef: 'Cambridge 0653 C4.1 Q1'
      },
      {
        id: 'c4-mcq2',
        question: 'Which gas is evolved at the anode (+) during the electrolysis of dilute sulfuric acid?',
        options: [
          'Hydrogen gas',
          'Sulfur dioxide gas',
          'Oxygen gas',
          'Chlorine gas'
        ],
        correctAnswer: 2,
        explanation: 'Water molecules and hydroxide ions are oxidized at the anode in dilute sulfuric acid, releasing oxygen gas (O2).',
        pastPaperRef: 'Cambridge 0653 C4.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c4-fb1',
        sentence: 'During electrolysis, positive cations migrate towards the negative electrode called the _____.',
        answers: ['cathode'],
        hints: ['Negative electrode']
      },
      {
        id: 'c4-fb2',
        sentence: 'Inert electrodes are commonly made from platinum or _____ graphite.',
        answers: ['carbon'],
        hints: ['Non-metal conductor']
      }
    ],
    structuredWorksheet: {
      id: 'c4-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Figure 3.1 shows an electrolytic cell containing concentrated aqueous sodium chloride.',
      subQuestions: [
        {
          subId: 'c4-sq1',
          partLabel: '(a)',
          prompt: 'Name the gases produced at the anode (+) and cathode (-).',
          marks: 2,
          sampleAnswer: 'Anode (+): Chlorine gas (Cl2). Cathode (-): Hydrogen gas (H2).',
          markSchemePoints: ['Anode: Chlorine', 'Cathode: Hydrogen']
        },
        {
          subId: 'c4-sq2',
          partLabel: '(b)',
          prompt: 'Describe the test and positive result used to identify chlorine gas.',
          marks: 2,
          sampleAnswer: 'Test gas with damp blue litmus paper. Positive result: Litmus paper turns red then bleaches white.',
          markSchemePoints: ['Damp litmus paper', 'Bleaches white / bleached']
        },
        {
          subId: 'c4-sq3',
          partLabel: '(c)',
          prompt: 'Explain why solid sodium chloride cannot undergo electrolysis.',
          marks: 2,
          sampleAnswer: 'In solid sodium chloride, ions are held in fixed positions within the giant lattice and cannot move to carry electric current.',
          markSchemePoints: [
            'Ions in fixed positions / lattice',
            'Ions are not mobile / cannot move'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-c4',
    title: 'C4: Electrolysis Crossword',
    gridSize: { rows: 14, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Positive electrode in electrolytic cell', answer: 'ANODE', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Negative electrode attracting cations', answer: 'CATHODE', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Conducting liquid containing mobile ions', answer: 'ELECTROLYTE', row: 2, col: 6 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-c4',
      title: 'C4: Electrochemistry Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'ANODE', clue: 'Positive electrode' },
        { word: 'CATHODE', clue: 'Negative electrode' },
        { word: 'ELECTROLYTE', clue: 'Ion conducting solution' },
        { word: 'GRAPHITE', clue: 'Inert carbon electrode material' }
      ],
      grid: [
        ['G', 'E', 'S', 'H', 'T', 'M', 'E', 'U', 'D', 'V', 'G', 'W'],
        ['R', 'O', 'T', 'M', 'V', 'S', 'I', 'F', 'Y', 'E', 'B', 'Z'],
        ['A', 'E', 'P', 'Y', 'A', 'P', 'Y', 'R', 'D', 'E', 'Y', 'Z'],
        ['P', 'Y', 'J', 'Y', 'L', 'J', 'O', 'O', 'E', 'K', 'D', 'Q'],
        ['H', 'E', 'I', 'F', 'Z', 'O', 'H', 'N', 'Q', 'Z', 'U', 'U'],
        ['I', 'Z', 'I', 'G', 'O', 'T', 'R', 'T', 'N', 'Y', 'S', 'P'],
        ['T', 'S', 'W', 'A', 'A', 'G', 'B', 'T', 'V', 'Y', 'B', 'N'],
        ['E', 'I', 'U', 'C', 'I', 'T', 'Q', 'A', 'C', 'F', 'P', 'I'],
        ['C', 'O', 'S', 'J', 'K', 'C', 'B', 'Y', 'A', 'E', 'S', 'X'],
        ['P', 'B', 'E', 'A', 'P', 'V', 'W', 'Z', 'C', 'G', 'L', 'L'],
        ['F', 'H', 'M', 'F', 'O', 'D', 'P', 'J', 'R', 'C', 'J', 'E'],
        ['T', 'E', 'Z', 'I', 'C', 'A', 'N', 'O', 'D', 'E', 'M', 'I']
      ],
      wordLocations: [
        { word: 'ELECTROLYTE', startRow: 10, startCol: 11, endRow: 0, endCol: 1 },
        { word: 'GRAPHITE', startRow: 0, startCol: 0, endRow: 7, endCol: 0 },
        { word: 'CATHODE', startRow: 7, startCol: 3, endRow: 1, endCol: 9 },
        { word: 'ANODE', startRow: 11, startCol: 5, endRow: 11, endCol: 9 }
      ]
    }
  },

  // C5
  {
    id: 'c5-energetics',
    code: 'C5',
    title: 'Chemical Energetics',
    subject: 'Chemistry',
    grade: '9',
    description: 'Exothermic & Endothermic reactions, temperature changes, reaction pathway diagrams, activation energy (Ea), and bond breaking/making.',
    lessonPlan: {
      id: 'lp-c5',
      topicTitle: 'C5: Exothermic & Endothermic Energy Changes',
      syllabusCode: '0653 C5.1',
      durationMinutes: 50,
      objectives: [
        'Define exothermic (transfers thermal energy to surroundings, temp increases) and endothermic (takes in thermal energy, temp decreases).',
        'Interpret and draw reaction pathway diagrams showing reactants, products, overall enthalpy change, and activation energy Ea.',
        'State that bond breaking is endothermic and bond making is exothermic.'
      ],
      keyVocabulary: ['Exothermic', 'Endothermic', 'Enthalpy change', 'Activation energy', 'Bond breaking', 'Bond making'],
      starterHook: 'Mix anhydrous copper sulfate with water (temperature shoots up to 50°C) vs mixing citric acid with sodium hydrogencarbonate (temperature drops to 12°C). Classify energy transfers.',
      mainActivities: [
        'Polystyrene cup calorimetry experiment measuring temperature changes during neutralization.',
        'Drawing reaction energy level diagrams labelling Ea and overall energy change ΔH.'
      ],
      practicalActivity: {
        title: 'Calorimetric Measurement of Temperature Change in Neutralization',
        apparatus: ['Polystyrene cup with lid', 'Thermometer', '25 cm3 1M HCl', '25 cm3 1M NaOH', 'Measuring cylinder'],
        procedure: [
          'Measure initial temperature of HCl and NaOH in separate cups.',
          'Mix solutions together in polystyrene cup, stir gently with thermometer.',
          'Record maximum temperature reached and calculate temperature rise ΔT.'
        ],
        safetyPrecautions: ['Dilute acids and alkalis are irritants; wear safety goggles.']
      },
      plenaryCheck: [
        'Is bond breaking an exothermic or endothermic process?',
        'How does product energy compare to reactant energy in an exothermic reaction?'
      ]
    },
    topicSummary: {
      id: 'ts-c5',
      title: 'Chemical Energetics Summary (0653 C5)',
      syllabusCode: '0653 C5.1',
      subject: 'Chemistry',
      grade: '9',
      overview: 'Chemical reactions involve energy transfers between the reaction system and surroundings.',
      keyPoints: [
        {
          heading: '1. Exothermic vs Endothermic',
          bullets: [
            'Exothermic Reaction: Transfers thermal energy TO surroundings -> Temperature of surroundings INCREASES. (Products have lower energy than reactants). Examples: Combustion, Neutralization, Respiration.',
            'Endothermic Reaction: Takes in thermal energy FROM surroundings -> Temperature of surroundings DECREASES. (Products have higher energy than reactants). Examples: Thermal decomposition, Photosynthesis.'
          ]
        },
        {
          heading: '2. Activation Energy & Pathway Diagrams',
          bullets: [
            'Activation Energy (Ea): Minimum energy colliding particles must possess to react.',
            'Reaction Pathway Diagram: Shows energy peak corresponding to Ea from reactant level.'
          ]
        },
        {
          heading: '3. Bond Energy Concept',
          bullets: [
            'Bond Breaking is ENDOTHERMIC (energy absorbed to break chemical bonds).',
            'Bond Making is EXOTHERMIC (energy released when new chemical bonds form).'
          ]
        }
      ],
      examTips: [
        'Mnemonic: "BENDO MEXO" = Bond Breaking is ENDOthermic, Bond Making is EXOTHERMIC!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c5-mcq1',
        question: 'Which statement correctly describes an exothermic chemical reaction?',
        options: [
          'Thermal energy is transferred to surroundings leading to a temperature increase',
          'Thermal energy is absorbed from surroundings leading to a temperature decrease',
          'The energy of products is greater than the energy of reactants',
          'Bond breaking releases more energy than bond making'
        ],
        correctAnswer: 0,
        explanation: 'Exothermic reactions release thermal energy into the surroundings, causing the temperature to rise.',
        pastPaperRef: 'Cambridge 0653 C5.1 Q1'
      },
      {
        id: 'c5-mcq2',
        question: 'What is activation energy (Ea) in a chemical reaction?',
        options: [
          'The total thermal energy stored in product molecules',
          'The minimum energy colliding particles must have to react',
          'The energy released when chemical bonds are broken',
          'The temperature difference measured on a thermometer'
        ],
        correctAnswer: 1,
        explanation: 'Activation energy Ea represents the minimum kinetic energy needed by colliding reactant particles to break existing bonds and react.',
        pastPaperRef: 'Cambridge 0653 C5.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c5-fb1',
        sentence: 'Bond breaking is an _____ process requiring energy input.',
        answers: ['endothermic'],
        hints: ['Energy absorbing process']
      },
      {
        id: 'c5-fb2',
        sentence: 'In an exothermic reaction, the overall energy level of products is _____ than reactants.',
        answers: ['lower'],
        hints: ['Higher or lower energy?']
      }
    ],
    structuredWorksheet: {
      id: 'c5-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'A student reacts 25 cm3 of dilute hydrochloric acid with 25 cm3 of sodium hydroxide solution in a polystyrene cup.',
      subQuestions: [
        {
          subId: 'c5-sq1',
          partLabel: '(a)',
          prompt: 'The temperature increased from 21.0°C to 28.5°C. State whether this reaction is exothermic or endothermic.',
          marks: 1,
          sampleAnswer: 'Exothermic',
          markSchemePoints: ['Exothermic']
        },
        {
          subId: 'c5-sq2',
          partLabel: '(b)',
          prompt: 'Explain why a polystyrene cup is used instead of a glass beaker for calorimetry.',
          marks: 2,
          sampleAnswer: 'Polystyrene is a good thermal insulator which reduces heat loss to the surroundings, providing a more accurate temperature measurement.',
          markSchemePoints: [
            'Polystyrene is a thermal insulator',
            'Reduces heat loss to surroundings / improves accuracy'
          ]
        },
        {
          subId: 'c5-sq3',
          partLabel: '(c)',
          prompt: 'Explain in terms of bond breaking and bond making why a reaction is exothermic.',
          marks: 2,
          sampleAnswer: 'More energy is released during the formation of new bonds in products than is absorbed when breaking existing bonds in reactants.',
          markSchemePoints: [
            'Energy released in bond making > energy absorbed in bond breaking',
            'Overall net release of thermal energy'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-c5',
    title: 'C5: Energetics Crossword',
    gridSize: { rows: 13, cols: 11 },
    clues: [
      { number: 1, direction: 'across', clue: 'Reaction releasing heat to surroundings', answer: 'EXOTHERMIC', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Minimum energy needed for particles to react', answer: 'ACTIVATION', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Reaction absorbing heat causing temperature drop', answer: 'ENDOTHERMIC', row: 1, col: 9 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-c5',
      title: 'C5: Chemical Energetics Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'EXOTHERMIC', clue: 'Heat releasing reaction' },
        { word: 'ENDOTHERMIC', clue: 'Heat absorbing reaction' },
        { word: 'ACTIVATION', clue: 'Energy barrier to start reaction' },
        { word: 'INSULATOR', clue: 'Material preventing heat loss' }
      ],
      grid: [
        ['Z', 'I', 'N', 'S', 'U', 'L', 'A', 'T', 'O', 'R', 'D', 'D'],
        ['R', 'E', 'N', 'D', 'O', 'T', 'H', 'E', 'R', 'M', 'I', 'C'],
        ['E', 'B', 'A', 'K', 'Z', 'N', 'O', 'P', 'I', 'R', 'S', 'C'],
        ['H', 'H', 'X', 'C', 'H', 'R', 'W', 'D', 'F', 'A', 'I', 'A'],
        ['H', 'O', 'O', 'U', 'T', 'F', 'F', 'Y', 'E', 'M', 'E', 'I'],
        ['S', 'O', 'O', 'D', 'I', 'I', 'E', 'Y', 'R', 'G', 'R', 'J'],
        ['V', 'O', 'E', 'Q', 'P', 'P', 'V', 'E', 'T', 'G', 'V', 'O'],
        ['R', 'I', 'D', 'Y', 'V', 'O', 'H', 'A', 'L', 'C', 'G', 'P'],
        ['G', 'D', 'P', 'I', 'E', 'T', 'O', 'N', 'T', 'O', 'X', 'Y'],
        ['U', 'A', 'M', 'H', 'O', 'Y', 'Q', 'O', 'I', 'I', 'A', 'R'],
        ['M', 'H', 'Y', 'X', 'R', 'X', 'H', 'N', 'V', 'J', 'O', 'P'],
        ['W', 'L', 'E', 'S', 'A', 'W', 'L', 'H', 'C', 'P', 'E', 'N']
      ],
      wordLocations: [
        { word: 'ENDOTHERMIC', startRow: 1, startCol: 1, endRow: 1, endCol: 11 },
        { word: 'EXOTHERMIC', startRow: 11, startCol: 2, endRow: 2, endCol: 11 },
        { word: 'ACTIVATION', startRow: 2, startCol: 2, endRow: 11, endCol: 11 },
        { word: 'INSULATOR', startRow: 0, startCol: 1, endRow: 0, endCol: 9 }
      ]
    }
  },

  // C6
  {
    id: 'c6-chemical-reactions',
    code: 'C6',
    title: 'Chemical Reactions & Rates of Reaction',
    subject: 'Chemistry',
    grade: '9',
    description: 'Physical vs Chemical changes, Rate of reaction, Collision theory, Catalysts, and Redox reactions (Oxygen gain/loss).',
    lessonPlan: {
      id: 'lp-c6',
      topicTitle: 'C6: Rates of Reaction, Collision Theory & Redox',
      syllabusCode: '0653 C6.1 - C6.3',
      durationMinutes: 60,
      objectives: [
        'Distinguish physical (reversible, no new substance) and chemical changes.',
        'Describe factors affecting reaction rate: concentration, surface area, temperature, catalyst.',
        'Explain rate changes using Collision Theory (frequency of effective collisions, particle speed).',
        'Define Redox: Oxidation = gain of oxygen, Reduction = loss of oxygen.'
      ],
      keyVocabulary: ['Rate of reaction', 'Collision theory', 'Catalyst', 'Surface area', 'Concentration', 'Oxidation', 'Reduction', 'Redox'],
      starterHook: 'React powdered calcium carbonate vs large marble chips with HCl on an electronic balance. Why does the powdered flask fizz vigorously and lose mass much faster?',
      mainActivities: [
        'Measuring gas evolution volume using gas syringe over time; plotting volume-time curves.',
        'Collision theory cartoon activity illustrating successful vs unsuccessful particle collisions.'
      ],
      practicalActivity: {
        title: 'Investigating Surface Area Effect on Rate of Reaction between CaCO3 and HCl',
        apparatus: ['Conical flask', 'Gas syringe / balance', 'Large marble chips', 'Small marble chips', '1M HCl', 'Stopwatch'],
        procedure: [
          'Add 10 g large marble chips to 50 cm3 1M HCl in flask attached to gas syringe.',
          'Record volume of CO2 gas every 15 seconds for 5 minutes.',
          'Repeat using 10 g small marble chips and compare initial gradient slope.'
        ],
        safetyPrecautions: ['Wear eye protection.', 'Hydrochloric acid is an irritant.']
      },
      plenaryCheck: [
        'Define oxidation in terms of oxygen gain/loss.',
        'How does a catalyst increase reaction rate without being consumed?'
      ]
    },
    topicSummary: {
      id: 'ts-c6',
      title: 'Chemical Reactions Summary (0653 C6)',
      syllabusCode: '0653 C6.1 - C6.3',
      subject: 'Chemistry',
      grade: '9',
      overview: 'Chemical reactions produce new chemical substances. The rate of reaction can be controlled by altering collision frequency.',
      keyPoints: [
        {
          heading: '1. Rate Factors & Collision Theory',
          bullets: [
            'Concentration: Higher concentration -> More particles per unit volume -> Higher collision frequency.',
            'Surface Area: Smaller solid particles -> Greater exposed surface area -> Higher collision frequency.',
            'Temperature: Higher temperature -> Particles have higher kinetic energy -> Higher collision frequency AND higher proportion of collisions exceeding activation energy Ea.',
            'Catalyst: Provides alternative pathway with lower activation energy Ea without being consumed.'
          ]
        },
        {
          heading: '2. Redox Concepts',
          bullets: [
            'Oxidation = Gain of Oxygen.',
            'Reduction = Loss of Oxygen.',
            'Redox Reaction = Simultaneous oxidation and reduction (e.g. CuO + H2 -> Cu + H2O).'
          ]
        }
      ],
      examTips: [
        'Mnemonic: "OIL RIG" (Oxidation Is Loss, Reduction Is Gain of electrons / oxygen relationships).'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c6-mcq1',
        question: 'How does increasing temperature increase the rate of a chemical reaction according to collision theory?',
        options: [
          'Particles move faster resulting in more frequent collisions and a greater proportion exceeding activation energy',
          'Particles expand and occupy a larger volume in the flask',
          'The activation energy Ea of the reaction is permanently reduced',
          'The concentration of reactant particles per cm³ increases'
        ],
        correctAnswer: 0,
        explanation: 'Higher kinetic energy increases both collision frequency and the fraction of collisions with energy >= Ea.',
        pastPaperRef: 'Cambridge 0653 C6.2 Q1'
      },
      {
        id: 'c6-mcq2',
        question: 'In the reaction CuO + H2 -> Cu + H2O, which substance is reduced?',
        options: [
          'Copper(II) oxide (CuO)',
          'Hydrogen (H2)',
          'Copper (Cu)',
          'Water (H2O)'
        ],
        correctAnswer: 0,
        explanation: 'Copper(II) oxide loses oxygen to form copper metal, so CuO is reduced.',
        pastPaperRef: 'Cambridge 0653 C6.3 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c6-fb1',
        sentence: 'A catalyst increases reaction rate by providing an alternative pathway with a lower _____ energy.',
        answers: ['activation'],
        hints: ['Ea energy barrier']
      },
      {
        id: 'c6-fb2',
        sentence: 'Oxidation is defined as the _____ of oxygen during a chemical reaction.',
        answers: ['gain'],
        hints: ['Gain or loss of oxygen?']
      }
    ],
    structuredWorksheet: {
      id: 'c6-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'A student reacts excess zinc granules with 50 cm3 of 1.0 mol/dm3 hydrochloric acid.',
      subQuestions: [
        {
          subId: 'c6-sq1',
          partLabel: '(a)',
          prompt: 'Name the gas produced in this reaction and state the test for it.',
          marks: 2,
          sampleAnswer: 'Gas: Hydrogen. Test: Lighted splint gives a squeaky pop.',
          markSchemePoints: ['Hydrogen', 'Lighted splint -> squeaky pop']
        },
        {
          subId: 'c6-sq2',
          partLabel: '(b)',
          prompt: 'Explain using collision theory why using 2.0 mol/dm3 HCl instead of 1.0 mol/dm3 increases the initial rate.',
          marks: 2,
          sampleAnswer: 'Higher concentration means there are more acid particles per unit volume, leading to more frequent collisions per second with zinc.',
          markSchemePoints: [
            'More particles per unit volume',
            'Higher frequency of collisions per second'
          ]
        },
        {
          subId: 'c6-sq3',
          partLabel: '(c)',
          prompt: 'In the reaction Fe2O3 + 3CO -> 2Fe + 3CO2, state which substance is oxidized.',
          marks: 2,
          sampleAnswer: 'Carbon monoxide (CO) is oxidized because it gains oxygen to form carbon dioxide (CO2).',
          markSchemePoints: ['Carbon monoxide / CO', 'Gains oxygen to form CO2']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-c6',
    title: 'C6: Chemical Reactions Crossword',
    gridSize: { rows: 11, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Gain of oxygen in a chemical reaction', answer: 'OXIDATION', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Loss of oxygen in a chemical reaction', answer: 'REDUCTION', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Substance increasing reaction rate without being consumed', answer: 'CATALYST', row: 2, col: 4 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-c6',
      title: 'C6: Reactions & Rates Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'CATALYST', clue: 'Chemical rate accelerator' },
        { word: 'COLLISION', clue: 'Impact between reacting particles' },
        { word: 'OXIDATION', clue: 'Gain of oxygen' },
        { word: 'REDUCTION', clue: 'Loss of oxygen' }
      ],
      grid: [
        ['R', 'J', 'H', 'F', 'Z', 'Q', 'I', 'G', 'U', 'T', 'H', 'C'],
        ['Q', 'H', 'N', 'J', 'R', 'Q', 'P', 'D', 'G', 'X', 'Z', 'M'],
        ['E', 'P', 'A', 'U', 'Y', 'W', 'D', 'R', 'N', 'I', 'X', 'U'],
        ['O', 'R', 'O', 'J', 'B', 'W', 'F', 'M', 'C', 'R', 'H', 'C'],
        ['K', 'X', 'E', 'P', 'L', 'F', 'E', 'K', 'E', 'K', 'C', 'O'],
        ['I', 'R', 'I', 'D', 'E', 'K', 'F', 'K', 'T', 'I', 'A', 'L'],
        ['X', 'I', 'R', 'D', 'U', 'N', 'C', 'R', 'Z', 'D', 'T', 'L'],
        ['I', 'Q', 'E', 'M', 'A', 'C', 'K', 'O', 'Q', 'Z', 'A', 'I'],
        ['R', 'B', 'N', 'T', 'G', 'T', 'T', 'X', 'Z', 'G', 'L', 'S'],
        ['F', 'N', 'X', 'D', 'U', 'V', 'I', 'I', 'O', 'F', 'Y', 'I'],
        ['J', 'Y', 'E', 'L', 'R', 'V', 'U', 'O', 'O', 'Z', 'S', 'O'],
        ['O', 'S', 'N', 'E', 'T', 'U', 'E', 'T', 'N', 'N', 'T', 'N']
      ],
      wordLocations: [
        { word: 'COLLISION', startRow: 3, startCol: 11, endRow: 11, endCol: 11 },
        { word: 'OXIDATION', startRow: 3, startCol: 0, endRow: 11, endCol: 8 },
        { word: 'REDUCTION', startRow: 3, startCol: 1, endRow: 11, endCol: 9 },
        { word: 'CATALYST', startRow: 4, startCol: 10, endRow: 11, endCol: 10 }
      ]
    }
  }
];
