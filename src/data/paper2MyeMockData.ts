// Secondary 3 Combined Science 0653/2 & 0653/22 Mock Test (40 MCQs, 40 Marks)
// Sources: COMB_S3_FYE_2526_P2_82e9ae4d.pdf, MS_COMB_S3_FYE_2526_P2_9ba22cf0.pdf, 0653_22_M_J_26 QP & MS

export interface Paper2TableData {
  headers: string[];
  rows: {
    label: string;
    cells: string[];
  }[];
  keyNote?: string;
}

export interface Paper2Question {
  number: number;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  questionText: string;
  subText?: string;
  options: string[];
  correctAnswer: number; // 0 = A, 1 = B, 2 = C, 3 = D
  correctLetter: 'A' | 'B' | 'C' | 'D';
  diagramType?:
    | 'q5-table'
    | 'q7-speed-time'
    | 'q8-cliff-graph'
    | 'q10-cell-table'
    | 'q11-particle-boxes'
    | 'q15-ruler-rod'
    | 'q17-female-repro'
    | 'q18-speed-graphs'
    | 'q20-structures'
    | 'q21-plant-cell'
    | 'q24-indicator-tube'
    | 'q29-rate-graph'
    | 'q32-steel-alloy'
    | 'q40-plane-mirror';
  tableData?: Paper2TableData;
  explanation: string;
  syllabusTopic: string;
}

export const PAPER_2_MYE_MOCK_INFO = {
  school: 'Sekolah Bina Persada',
  examTitle: 'Combined Science • Paper 2 MYE Mock Test',
  paperCode: '0653/2 & 0653/22 (AY 2025 – 2026)',
  level: 'Secondary 3 (Grade 9–10)',
  duration: '1 hour 30 minutes',
  totalMarks: 40,
  instructions: [
    'Answer all 40 multiple choice questions.',
    'Each question has four possible answers: A, B, C and D.',
    'Each correct answer is worth 1 mark (Total: 40 marks).',
    'Select an option to receive immediate feedback, the official mark scheme answer, and a full explanation.',
    'Use the Periodic Table reference button whenever needed for Chemistry questions.'
  ]
};

export const PAPER_2_MYE_MOCK_QUESTIONS: Paper2Question[] = [
  {
    number: 1,
    subject: 'Biology',
    syllabusTopic: 'B6 Plant nutrition (Photosynthesis & Respiration gas exchange)',
    questionText:
      'A student places identical aquatic plants in two test-tubes containing hydrogencarbonate indicator solution.\nOne plant is placed in the dark for 24 hours and the other is placed in the light for 24 hours.\nThe hydrogencarbonate indicator solution of the plant placed in the dark turned yellow and the hydrogencarbonate indicator solution of the plant placed in the light turned purple.',
    subText: 'Which row explains the results?',
    options: [
      'Row A (dark: only respires, light: only photosynthesises)',
      'Row B (dark: only respires, light: photosynthesises more than it respires)',
      'Row C (dark: respires more than it photosynthesises, light: only photosynthesises)',
      'Row D (dark: respires more than it photosynthesises, light: photosynthesises more than it respires)'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    diagramType: 'q24-indicator-tube',
    tableData: {
      headers: ['plant placed in the dark', 'plant placed in the light'],
      rows: [
        { label: 'A', cells: ['the plant only respires', 'the plant only photosynthesises'] },
        { label: 'B', cells: ['the plant only respires', 'the plant photosynthesises more than it respires'] },
        { label: 'C', cells: ['the plant respires more than it photosynthesises', 'the plant only photosynthesises'] },
        { label: 'D', cells: ['the plant respires more than it photosynthesises', 'the plant photosynthesises more than it respires'] }
      ]
    },
    explanation:
      'Plants respire continuously (24 hours a day) in both dark and light, whereas photosynthesis requires light. In the dark, no photosynthesis occurs so the plant ONLY respires, releasing CO₂ and turning hydrogencarbonate indicator yellow. In bright light, the rate of photosynthesis exceeds the rate of respiration, resulting in net CO₂ uptake and turning the indicator purple.'
  },
  {
    number: 2,
    subject: 'Physics',
    syllabusTopic: 'P1 Energy (Kinetic energy calculation)',
    questionText: 'An object with a mass of 10 kg is moving at a speed of 5.0 m/s.',
    subText: 'What is its kinetic energy?',
    options: [
      '25 J',
      '50 J',
      '125 J',
      '250 J'
    ],
    correctAnswer: 2,
    correctLetter: 'C',
    explanation:
      'Kinetic energy is calculated using KE = ½mv². Substituting m = 10 kg and v = 5.0 m/s: KE = ½ × 10 × (5.0)² = 5 × 25 = 125 J.'
  },
  {
    number: 3,
    subject: 'Chemistry',
    syllabusTopic: 'C2 Atomic structure & Ionic bonding',
    questionText: 'Sodium reacts with chlorine to form sodium chloride.',
    subText: 'Which statement describes a change that occurs during this reaction?',
    options: [
      'Each chlorine atom loses one proton.',
      'Each sodium atom loses one electron.',
      'The mass number of each chlorine atom increases.',
      'The atomic number of sodium decreases.'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    explanation:
      'Sodium is a Group I metal (2,8,1) and transfers its single outer-shell electron to a chlorine atom (2,8,7) to form Na⁺ and Cl⁻ ions. Chemical reactions involve valence electrons only — protons and neutrons in the nucleus (and thus atomic number and mass number) never change.'
  },
  {
    number: 4,
    subject: 'Biology',
    syllabusTopic: 'B3 Movement into and out of cells',
    questionText: 'Osmosis is the net movement of water molecules through a partially permeable membrane.',
    subText: 'In which direction does this net movement of water molecules take place?',
    options: [
      'from a concentrated solution to a dilute solution',
      'from a dilute solution to pure water',
      'from a region of lower water potential to a region of higher water potential',
      'from a region of higher water potential to a region of lower water potential'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    explanation:
      'Osmosis is defined as the net movement of water molecules from a region of higher water potential (a dilute solution or pure water) to a region of lower water potential (a more concentrated solution) through a partially permeable membrane.'
  },
  {
    number: 5,
    subject: 'Physics',
    syllabusTopic: 'P2 Thermal physics (Convection in liquids)',
    questionText: 'A cooling device in a tank of water cools all the water.',
    subText: 'What is the best position for the device, and what is the main method of thermal energy transfer in the water?',
    options: [
      'Row A (position: at the bottom, main method: conduction)',
      'Row B (position: at the bottom, main method: convection)',
      'Row C (position: at the top, main method: conduction)',
      'Row D (position: at the top, main method: convection)'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    tableData: {
      headers: ['position to fit cooling device', 'main method of thermal energy transfer'],
      rows: [
        { label: 'A', cells: ['at the bottom', 'conduction'] },
        { label: 'B', cells: ['at the bottom', 'convection'] },
        { label: 'C', cells: ['at the top', 'conduction'] },
        { label: 'D', cells: ['at the top', 'convection'] }
      ]
    },
    explanation:
      'A cooling unit should be placed at the top of the tank. As the water at the top cools, it contracts, becomes denser, and sinks to the bottom while warmer, less dense water rises to take its place. This creates a convection current that cools all the water in the tank.'
  },
  {
    number: 6,
    subject: 'Chemistry',
    syllabusTopic: 'C6 Chemical reactions (Rate of reaction graphs)',
    questionText: 'Which line on the graph represents the reaction with the greatest rate?',
    options: [
      'Line A (steepest initial gradient)',
      'Line B',
      'Line C',
      'Line D'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    diagramType: 'q29-rate-graph',
    explanation:
      'The rate of a reaction is given by the gradient (steepness) of the volume of gas vs time curve, especially at the start of the reaction. Curve A rises most steeply from the origin and levels off first, showing it has the fastest rate of reaction even though it produces a smaller total volume of gas.'
  },
  {
    number: 7,
    subject: 'Biology',
    syllabusTopic: 'B16 Human reproduction',
    questionText: 'The diagram shows the human female reproductive system.',
    subText: 'Which row identifies the functions of the labelled parts?',
    options: [
      'Row A (releases eggs: P, site of fertilisation: P, where the fetus develops: S)',
      'Row B (releases eggs: P, site of fertilisation: Q, where the fetus develops: R)',
      'Row C (releases eggs: Q, site of fertilisation: P, where the fetus develops: S)',
      'Row D (releases eggs: Q, site of fertilisation: Q, where the fetus develops: R)'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    diagramType: 'q17-female-repro',
    tableData: {
      headers: ['releases eggs', 'site of fertilisation', 'where the fetus develops'],
      rows: [
        { label: 'A', cells: ['P', 'P', 'S'] },
        { label: 'B', cells: ['P', 'Q', 'R'] },
        { label: 'C', cells: ['Q', 'P', 'S'] },
        { label: 'D', cells: ['Q', 'Q', 'R'] }
      ]
    },
    explanation:
      'Part P is the ovary, which releases eggs (ova). Part Q is the oviduct (fallopian tube), which is the site of fertilisation. Part R is the uterus, where the fetus implants and develops. Part S is the vagina.'
  },
  {
    number: 8,
    subject: 'Physics',
    syllabusTopic: 'P1 Motion (Area under speed–time graph)',
    questionText: 'A stone falls from the top of a cliff to the ground.',
    subText: 'The graph shows how the speed of the stone varies with time until it hits the ground. What is the height of the top of the cliff above the ground?',
    options: [
      '9.8 m',
      '54 m',
      '123 m',
      '245 m'
    ],
    correctAnswer: 2,
    correctLetter: 'C',
    diagramType: 'q8-cliff-graph',
    explanation:
      'The distance fallen (height of the cliff) equals the area under the speed–time graph. Because the graph forms a right-angled triangle: Area = ½ × base × height = ½ × 5.0 s × 49 m/s = 122.5 m, which rounds to 123 m.'
  },
  {
    number: 9,
    subject: 'Chemistry',
    syllabusTopic: 'C2 Elements, compounds and mixtures',
    questionText: 'Oxygen gas is dissolved in pure water to form a solution.',
    subText: 'What is the solution?',
    options: [
      'a compound',
      'a mixture of an element and a compound',
      'a mixture of compounds',
      'a mixture of elements'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    explanation:
      'Oxygen gas (O₂) is an element because it consists of only oxygen atoms, while pure water (H₂O) is a compound made of hydrogen and oxygen chemically bonded together. Dissolving oxygen in water without chemical reaction forms a mixture of an element and a compound.'
  },
  {
    number: 10,
    subject: 'Biology',
    syllabusTopic: 'B2 Cells (Plant cell structure)',
    questionText: 'The diagram shows a plant cell as seen under a light microscope.',
    subText: 'What is the function of the part labelled X?',
    options: [
      'photosynthesis',
      'site of chemical reactions',
      'stores DNA',
      'supports the cell'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    diagramType: 'q21-plant-cell',
    explanation:
      'The pointer X indicates the outer cell wall made of cellulose, which gives strength and structural support to the plant cell. (Chloroplasts carry out photosynthesis, cytoplasm is the site of chemical reactions, and the nucleus stores DNA.)'
  },
  {
    number: 11,
    subject: 'Physics',
    syllabusTopic: 'P1 Mass and weight',
    questionText: 'The gravitational field strength at the Earth’s surface is 9.8 N/kg.',
    subText: 'What is the weight of an object of mass 100 g at the Earth’s surface?',
    options: [
      '0.98 N',
      '9.8 N',
      '98 N',
      '980 N'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    explanation:
      'First convert mass from grams to kilograms: 100 g = 100 ÷ 1000 = 0.100 kg. Then use W = mg = 0.100 kg × 9.8 N/kg = 0.98 N.'
  },
  {
    number: 12,
    subject: 'Chemistry',
    syllabusTopic: 'C3 Empirical vs Molecular Formulae',
    questionText: 'Which formula is an empirical formula?',
    options: [
      'C₂H₄O',
      'C₄H₈O₂',
      'C₃H₇COOH',
      'CH₃CH₂CH₂COOH'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    explanation:
      'An empirical formula shows the simplest whole-number ratio of atoms of each element in a compound. For C₂H₄O, the ratio 2 : 4 : 1 cannot be simplified further. Options B, C, and D all contain 4 C, 8 H, and 2 O atoms (molecular/structural forms of C₄H₈O₂), which simplifies by dividing by 2 to C₂H₄O.'
  },
  {
    number: 13,
    subject: 'Physics',
    syllabusTopic: 'P3 Waves (Reflection in a plane mirror)',
    questionText: 'The diagram shows rays of light from an object being reflected by a plane mirror.',
    subText: 'At which labelled point is the image formed and is the image real or virtual?',
    options: [
      'Row A (image formed: at X, real or virtual: real)',
      'Row B (image formed: at X, real or virtual: virtual)',
      'Row C (image formed: at Y, real or virtual: real)',
      'Row D (image formed: at Y, real or virtual: virtual)'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    diagramType: 'q40-plane-mirror',
    tableData: {
      headers: ['image formed', 'real or virtual'],
      rows: [
        { label: 'A', cells: ['at X', 'real'] },
        { label: 'B', cells: ['at X', 'virtual'] },
        { label: 'C', cells: ['at Y', 'real'] },
        { label: 'D', cells: ['at Y', 'virtual'] }
      ]
    },
    explanation:
      'In a plane mirror, the image forms directly behind the mirror at the same perpendicular distance as the object is in front of it (along the horizontal normal from the object, which is point Y — also found by extending the two reflected rays backward behind the mirror). Because light rays only appear to come from behind the mirror and do not actually pass through Y, the image is virtual.'
  },
  {
    number: 14,
    subject: 'Biology',
    syllabusTopic: 'B3 Diffusion & B11 Gas exchange',
    questionText: 'Why does oxygen diffuse into the blood from an alveolus in the lungs?',
    options: [
      'The oxygen concentration in the alveolus is greater than the carbon dioxide concentration in the blood.',
      'The oxygen concentration in the alveolus is greater than in the blood.',
      'The oxygen concentration in the blood is greater than in the alveolus.',
      'The oxygen concentration in the blood is greater than the carbon dioxide concentration in the alveolus.'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    explanation:
      'Diffusion is the net movement of particles of a specific substance down its own concentration gradient (from higher concentration to lower concentration). Inhaled air inside the alveolus has a higher oxygen concentration than the deoxygenated blood arriving at the lungs, so oxygen diffuses into the blood.'
  },
  {
    number: 15,
    subject: 'Chemistry',
    syllabusTopic: 'C8 The Periodic Table (Group VII halogen displacement)',
    questionText: 'The equation for a reaction is shown.\nCl₂ + 2Br⁻ → 2Cl⁻ + Br₂',
    subText: 'Which statement about this reaction is correct?',
    options: [
      'Bromine displaces chlorine because chlorine is less reactive than bromine.',
      'Bromine displaces chlorine because bromine is less reactive than chlorine.',
      'Chlorine displaces bromine because chlorine is more reactive than bromine.',
      'Chlorine displaces bromine because bromine is more reactive than chlorine.'
    ],
    correctAnswer: 2,
    correctLetter: 'C',
    explanation:
      'Reactivity decreases down Group VII (the halogens): F₂ > Cl₂ > Br₂ > I₂. Because chlorine (Cl₂) is more reactive than bromine (Br₂), chlorine displaces bromide ions (Br⁻) from aqueous solution, forming chloride ions (Cl⁻) and bromine (Br₂).'
  },
  {
    number: 16,
    subject: 'Physics',
    syllabusTopic: 'P1 Forces (Resultant force & terminal velocity)',
    questionText: 'A raindrop falls vertically at a constant speed.',
    subText: 'What is the resultant force on the raindrop as it falls?',
    options: [
      'It is equal to the air pressure on the drop.',
      'It is equal to the air resistance on the drop.',
      'It is equal to the weight of the drop.',
      'It is zero.'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    explanation:
      'By Newton’s First Law, an object moving at a constant speed in a straight line has zero acceleration, which means the resultant (net) force acting on it is zero. At terminal velocity, the downward weight of the raindrop is exactly balanced by the upward air resistance.'
  },
  {
    number: 17,
    subject: 'Biology',
    syllabusTopic: 'B5 Enzymes (Effect of temperature)',
    questionText: 'The rate of an enzyme-controlled reaction decreases when the temperature decreases below the optimum.',
    subText: 'Which statement explains why the rate of reaction decreases?',
    options: [
      'The effective collisions between enzyme and substrate molecules occur less often.',
      'The enzyme and substrate molecules have more kinetic energy.',
      'The enzyme’s active site is denatured.',
      'There is an increase in the concentration of products.'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    explanation:
      'Lowering temperature below the optimum reduces the kinetic energy of both enzyme and substrate molecules. They move more slowly, so effective collisions between the substrate and the enzyme’s active site occur less frequently. Enzymes only denature at high temperatures above the optimum, not at low temperatures.'
  },
  {
    number: 18,
    subject: 'Chemistry',
    syllabusTopic: 'C9 Metals (Alloys and their properties)',
    questionText:
      'The diagram shows the arrangement of atoms in a type of steel.\nWhich statements about this type of steel are correct?\n1  It is a compound.\n2  It is an alloy.\n3  It contains only metal atoms.\n4  Its properties are not exactly the same as the properties of pure iron.',
    options: [
      '1 and 3',
      '1 and 4',
      '2 and 3',
      '2 and 4'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    diagramType: 'q32-steel-alloy',
    explanation:
      'Steel is a mixture of iron (a metal) and carbon (a non-metal), so it is an alloy (Statement 2 is true), NOT a compound (1 is false) and does NOT contain only metal atoms (3 is false). The smaller carbon atoms disrupt the regular iron layers, making steel harder and stronger than pure iron (Statement 4 is true).'
  },
  {
    number: 19,
    subject: 'Chemistry',
    syllabusTopic: 'C8 The Periodic Table',
    questionText: 'Which statement describes the elements in a period of the Periodic Table?',
    options: [
      'Metals are on the left and non-metals are on the right of the period.',
      'Metals are on the left and right, non-metals are in the middle of the period.',
      'Non-metals are on the left and right, metals are in the middle of the period.',
      'Non-metals are on the left and metals are on the right of the period.'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    explanation:
      'Across any period from left to right, elements show a clear trend from metallic character on the left (e.g. Group I alkali metals and Group II alkaline earth metals) to non-metallic character on the right (Groups V, VI, VII and VIII).'
  },
  {
    number: 20,
    subject: 'Physics',
    syllabusTopic: 'P2 Thermal physics (Evaporation cooling)',
    questionText: 'A container of milk is wrapped in a wet cloth. Air blows over the cloth. The temperature of the milk changes as the water in the cloth evaporates.',
    subText: 'Which statement is correct?',
    options: [
      'The temperature of the milk decreases because the less energetic water molecules escape from the cloth.',
      'The temperature of the milk decreases because the more energetic water molecules escape from the cloth.',
      'The temperature of the milk increases because the less energetic water molecules escape from the cloth.',
      'The temperature of the milk increases because the more energetic water molecules escape from the cloth.'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    explanation:
      'During evaporation, the most energetic (fastest-moving) water molecules escape from the liquid surface into the air. This lowers the average kinetic energy of the remaining water molecules, cooling the wet cloth, which in turn absorbs thermal energy from the milk and lowers the milk’s temperature.'
  },
  {
    number: 21,
    subject: 'Biology',
    syllabusTopic: 'B3 Movement into and out of cells (Active transport)',
    questionText: 'The table shows some information about active transport.',
    subText: 'Which row describes features of active transport?',
    options: [
      'Row A (lower to higher conc.: no, molecules only: no, requires energy: no)',
      'Row B (lower to higher conc.: no, molecules only: yes, requires energy: yes)',
      'Row C (lower to higher conc.: yes, molecules only: no, requires energy: no)',
      'Row D (lower to higher conc.: yes, molecules only: no, requires energy: yes)'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    tableData: {
      headers: [
        'moves particles from a lower concentration to a higher concentration',
        'transports molecules only',
        'requires energy'
      ],
      rows: [
        { label: 'A', cells: ['no', 'no', 'no'] },
        { label: 'B', cells: ['no', 'yes', 'yes'] },
        { label: 'C', cells: ['yes', 'no', 'no'] },
        { label: 'D', cells: ['yes', 'no', 'yes'] }
      ]
    },
    explanation:
      'Active transport is the movement of particles (both molecules and ions, such as nitrate ions in root hair cells — so "molecules only" is no) through a cell membrane from a region of lower concentration to a region of higher concentration (against a concentration gradient), using energy from respiration.'
  },
  {
    number: 22,
    subject: 'Physics',
    syllabusTopic: 'P1 Motion (Distance from speed–time graphs)',
    questionText: 'Which speed–time graph represents the motion of an object that travels a distance of 24 m?',
    options: [
      'Graph A (constant 4.0 m/s for 6.0 s)',
      'Graph B (uniform acceleration from 0 to 3.0 m/s over 8.0 s)',
      'Graph C (constant 4.0 m/s for 3.0 s)',
      'Graph D (uniform acceleration from 0 to 1.0 m/s over 12 s)'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    diagramType: 'q18-speed-graphs',
    explanation:
      'Distance travelled = area under the speed–time graph.\n• Graph A: rectangle area = 4.0 m/s × 6.0 s = 24 m (Correct!)\n• Graph B: triangle area = ½ × 8.0 × 3.0 = 12 m\n• Graph C: rectangle area = 4.0 × 3.0 = 12 m\n• Graph D: triangle area = ½ × 12 × 1.0 = 6.0 m'
  },
  {
    number: 23,
    subject: 'Chemistry',
    syllabusTopic: 'C3 Stoichiometry (Balancing equations)',
    questionText: 'Which equation is balanced?',
    options: [
      '2CO + O₂ → 2CO₂',
      'Cu + O₂ → CuO',
      '2Mg + 2HCl → MgCl₂ + H₂',
      '2N₂ + 3H₂ → 2NH₃'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    explanation:
      'Checking atom counts on both sides of Option A: Reactants have 2 C atoms and (2 + 2) = 4 O atoms; Products have 2 C atoms and (2 × 2) = 4 O atoms. Thus Option A is balanced. (In B, O is 2 vs 1; in C, Mg is 2 vs 1; in D, N is 4 vs 2.)'
  },
  {
    number: 24,
    subject: 'Biology',
    syllabusTopic: 'B8 Transport in plants (Transpiration)',
    questionText: 'Which row shows changes that decrease the rate of transpiration by the greatest amount?',
    options: [
      'Row A (temperature: decrease, wind speed: decrease)',
      'Row B (temperature: decrease, wind speed: increase)',
      'Row C (temperature: increase, wind speed: increase)',
      'Row D (temperature: increase, wind speed: decrease)'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    tableData: {
      headers: ['temperature', 'wind speed'],
      rows: [
        { label: 'A', cells: ['decrease', 'decrease'] },
        { label: 'B', cells: ['decrease', 'increase'] },
        { label: 'C', cells: ['increase', 'increase'] },
        { label: 'D', cells: ['increase', 'decrease'] }
      ]
    },
    explanation:
      'Decreasing temperature reduces evaporation of water from mesophyll cell surfaces and slows diffusion of water vapour out through stomata. Decreasing wind speed allows humid air to accumulate outside the leaf, reducing the water vapour concentration gradient. Both changes together decrease transpiration rate the most.'
  },
  {
    number: 25,
    subject: 'Physics',
    syllabusTopic: 'P1 Physical quantities & measurement techniques',
    questionText: 'The diagram shows a metal rod placed next to a 5 cm scale.',
    subText: 'What is the length of the rod?',
    options: [
      '2.2 cm',
      '2.4 cm',
      '2.7 cm',
      '2.8 cm'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    diagramType: 'q15-ruler-rod',
    explanation:
      'Each small subdivision between whole numbers on the 5 cm ruler represents 0.2 cm (5 divisions per 1 cm). The left end of the rod aligns at 0.6 cm (three divisions past 0) and the right end aligns at 3.0 cm. Therefore, the length = 3.0 cm − 0.6 cm = 2.4 cm.'
  },
  {
    number: 26,
    subject: 'Chemistry',
    syllabusTopic: 'C5 Chemical energetics (Endothermic reactions)',
    questionText: 'Which row describes an endothermic reaction?',
    options: [
      'Row A (energy of reactants: less than products, temperature of surroundings: decreases)',
      'Row B (energy of reactants: less than products, temperature of surroundings: increases)',
      'Row C (energy of reactants: more than products, temperature of surroundings: decreases)',
      'Row D (energy of reactants: more than products, temperature of surroundings: increases)'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    tableData: {
      headers: ['energy of reactants', 'temperature of surroundings'],
      rows: [
        { label: 'A', cells: ['less than products', 'decreases'] },
        { label: 'B', cells: ['less than products', 'increases'] },
        { label: 'C', cells: ['more than products', 'decreases'] },
        { label: 'D', cells: ['more than products', 'increases'] }
      ]
    },
    explanation:
      'An endothermic reaction absorbs thermal energy from the surroundings, causing the temperature of the surroundings to decrease. Because energy is taken in, the products store more chemical energy than the reactants (so the energy of the reactants is less than the energy of the products).'
  },
  {
    number: 27,
    subject: 'Biology',
    syllabusTopic: 'B9 Transport in animals (CHD)',
    questionText: 'Which row shows possible causes of coronary heart disease?',
    options: [
      'Row A (lack of exercise: ✓, smoking: ✓, stress: ✓)',
      'Row B (lack of exercise: ✓, smoking: ✗, stress: ✓)',
      'Row C (lack of exercise: ✗, smoking: ✓, stress: ✓)',
      'Row D (lack of exercise: ✗, smoking: ✗, stress: ✗)'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    diagramType: 'q5-table',
    tableData: {
      headers: ['lack of exercise', 'smoking', 'stress'],
      rows: [
        { label: 'A', cells: ['✓', '✓', '✓'] },
        { label: 'B', cells: ['✓', '✗', '✓'] },
        { label: 'C', cells: ['✗', '✓', '✓'] },
        { label: 'D', cells: ['✗', '✗', '✗'] }
      ]
    },
    explanation:
      'All three factors — lack of physical exercise, tobacco smoking, and chronic stress — are major lifestyle risk factors that increase the risk of developing coronary heart disease (blockage of the coronary arteries).'
  },
  {
    number: 28,
    subject: 'Physics',
    syllabusTopic: 'P1 Energy (Efficiency)',
    questionText: 'What does efficiency of energy transfer mean?',
    options: [
      'the energy output when energy is transferred as useful energy',
      'the energy input when energy is transferred as useful energy',
      'the percentage of the energy input that is transferred as useful energy output',
      'the rate at which energy is transferred as useful energy output'
    ],
    correctAnswer: 2,
    correctLetter: 'C',
    explanation:
      'Percentage efficiency = (useful energy output ÷ total energy input) × 100%. Therefore, efficiency measures the percentage of total energy input that is transferred as useful energy output. (Rate of energy transfer is power.)'
  },
  {
    number: 29,
    subject: 'Chemistry',
    syllabusTopic: 'C6 Chemical reactions (Collision theory)',
    questionText: 'Which row explains why increasing the temperature and increasing the concentration both increase the rate of a reaction?',
    options: [
      'Row A (temperature: activation energy lowered, concentration: more have Ea)',
      'Row B (temperature: more have Ea, concentration: activation energy lowered)',
      'Row C (temperature: more particles have activation energy, concentration: frequency of collisions increases)',
      'Row D (temperature: frequency of collisions increases, concentration: more particles have activation energy)'
    ],
    correctAnswer: 2,
    correctLetter: 'C',
    tableData: {
      headers: ['increasing temperature', 'increasing concentration'],
      rows: [
        { label: 'A', cells: ['activation energy of the reaction is lowered', 'more particles have the activation energy'] },
        { label: 'B', cells: ['more particles have the activation energy', 'activation energy of the reaction is lowered'] },
        { label: 'C', cells: ['more particles have the activation energy', 'frequency of collisions increases'] },
        { label: 'D', cells: ['frequency of collisions increases', 'more particles have the activation energy'] }
      ]
    },
    explanation:
      'Increasing temperature gives particles greater kinetic energy, so a higher proportion of particles have energy equal to or greater than the activation energy (Ea), increasing successful collision frequency. Increasing concentration puts more particles in a given volume, so collisions occur more frequently. (Only a catalyst lowers activation energy.)'
  },
  {
    number: 30,
    subject: 'Chemistry',
    syllabusTopic: 'C1 States of matter & C2 Elements, compounds, mixtures',
    questionText: 'Which diagram represents particles in a gaseous element?',
    options: [
      'Diagram A (closely packed regular arrangement of identical atoms)',
      'Diagram B (widely spaced mixture of unbonded black atoms and diatomic molecules)',
      'Diagram C (closely packed irregular arrangement of identical atoms)',
      'Diagram D (widely spaced identical single atoms)'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    diagramType: 'q11-particle-boxes',
    explanation:
      'In a gas, particles are far apart and arranged randomly. Because the substance is an element, every particle must be identical (same colour/type). Diagram A is a solid element, C is a liquid element, B is a gaseous mixture containing two different types of atoms, and D correctly shows a gaseous element.'
  },
  {
    number: 31,
    subject: 'Physics',
    syllabusTopic: 'P3 Waves (Transverse vs Longitudinal waves)',
    questionText: 'Which row gives an example of a transverse wave and a longitudinal wave?',
    options: [
      'Row A (transverse: light wave, longitudinal: radio wave)',
      'Row B (transverse: radio wave, longitudinal: sound wave)',
      'Row C (transverse: sound wave, longitudinal: light wave)',
      'Row D (transverse: sound wave, longitudinal: radio wave)'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    tableData: {
      headers: ['transverse', 'longitudinal'],
      rows: [
        { label: 'A', cells: ['light wave', 'radio wave'] },
        { label: 'B', cells: ['radio wave', 'sound wave'] },
        { label: 'C', cells: ['sound wave', 'light wave'] },
        { label: 'D', cells: ['sound wave', 'radio wave'] }
      ]
    },
    explanation:
      'All electromagnetic waves (including light waves and radio waves) are transverse waves, where vibrations are perpendicular to the direction of energy transfer. Sound waves are longitudinal waves, where vibrations (compressions and rarefactions) are parallel to the direction of travel.'
  },
  {
    number: 32,
    subject: 'Biology',
    syllabusTopic: 'B15 Drugs & Antibiotics',
    questionText: 'Which statements about antibiotics are correct?\n1  An antibiotic is a drug.\n2  Antibiotics kill bacteria and viruses.\n3  MRSA is a type of bacteria resistant to antibiotics.',
    options: [
      '1 and 2',
      '1 and 3',
      '2 and 3',
      '3 only'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    explanation:
      'Statement 1 is correct: antibiotics are drugs used to treat bacterial infections. Statement 2 is false: antibiotics kill bacteria ONLY and do NOT kill viruses. Statement 3 is correct: MRSA (methicillin-resistant Staphylococcus aureus) is a strain of bacteria that has evolved resistance to commonly used antibiotics.'
  },
  {
    number: 33,
    subject: 'Biology',
    syllabusTopic: 'B12 Respiration',
    questionText: 'What is the balanced symbol equation for aerobic respiration?',
    options: [
      'C₆H₁₂O₆ + O₂ → CO₂ + H₂O',
      'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
      'CO₂ + H₂O → C₆H₁₂O₆ + O₂',
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    explanation:
      'In aerobic respiration, one molecule of glucose (C₆H₁₂O₆) reacts with six molecules of oxygen (6O₂) to produce six molecules of carbon dioxide (6CO₂) and six molecules of water (6H₂O), releasing energy: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. (Option D is photosynthesis.)'
  },
  {
    number: 34,
    subject: 'Physics',
    syllabusTopic: 'P1 Motion (Speed–time graphs)',
    questionText: 'The diagram shows a speed–time graph for a car.',
    subText: 'What does the graph show about the car?',
    options: [
      'It is accelerating.',
      'It is at rest.',
      'It is decelerating.',
      'It is travelling at constant speed.'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    diagramType: 'q7-speed-time',
    explanation:
      'On a speed–time graph, a horizontal line above zero means the speed value remains unchanged as time passes. Therefore, the car is travelling at constant speed (zero acceleration). A car at rest would sit along the bottom axis at speed = 0.'
  },
  {
    number: 35,
    subject: 'Chemistry',
    syllabusTopic: 'C3 Stoichiometry & Chemical Formulae',
    questionText: 'The formula of an iron(III) ion is Fe³⁺. The formula of a sulfate ion is SO₄²⁻.',
    subText: 'What is the formula of iron(III) sulfate?',
    options: [
      'FeSO₄',
      'Fe₃SO₄',
      'Fe₂(SO₄)₃',
      'Fe₃(SO₄)₂'
    ],
    correctAnswer: 2,
    correctLetter: 'C',
    explanation:
      'To balance the total positive and negative charges in an ionic compound, swap and simplify the valencies: Fe³⁺ has charge +3 and SO₄²⁻ has charge −2. Two Fe³⁺ ions give +6 and three SO₄²⁻ ions give −6, so the neutral formula is Fe₂(SO₄)₃.'
  },
  {
    number: 36,
    subject: 'Biology',
    syllabusTopic: 'B2 Cells',
    questionText: 'Which structures are present in an animal cell?',
    options: [
      'Row A (cell membrane: ✓, cell wall: ✗, cytoplasm: ✓, nucleus: ✓)',
      'Row B (cell membrane: ✓, cell wall: ✓, cytoplasm: ✗, nucleus: ✓)',
      'Row C (cell membrane: ✓, cell wall: ✗, cytoplasm: ✗, nucleus: ✓)',
      'Row D (cell membrane: ✗, cell wall: ✓, cytoplasm: ✓, nucleus: ✗)'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    diagramType: 'q10-cell-table',
    tableData: {
      headers: ['cell membrane', 'cell wall', 'cytoplasm', 'nucleus'],
      rows: [
        { label: 'A', cells: ['✓', '✗', '✓', '✓'] },
        { label: 'B', cells: ['✓', '✓', '✗', '✓'] },
        { label: 'C', cells: ['✓', '✗', '✗', '✓'] },
        { label: 'D', cells: ['✗', '✓', '✓', '✗'] }
      ],
      keyNote: 'Key: ✓ = present, ✗ = not present'
    },
    explanation:
      'A typical animal cell has a cell membrane, cytoplasm, and a nucleus, but it does NOT possess a cell wall (cell walls made of cellulose are found in plant cells).'
  },
  {
    number: 37,
    subject: 'Biology',
    syllabusTopic: 'B1 Characteristics of living organisms',
    questionText: 'One of the characteristics of living organisms is the ability to detect and respond to changes in the environment.',
    subText: 'What is this characteristic?',
    options: [
      'excretion',
      'growth',
      'movement',
      'sensitivity'
    ],
    correctAnswer: 3,
    correctLetter: 'D',
    explanation:
      'Sensitivity is the ability to detect and respond to changes in the internal or external environment (stimuli). Excretion is the removal of toxic materials and metabolic waste, growth is a permanent increase in size and dry mass, and movement is an action by an organism causing a change of position or place.'
  },
  {
    number: 38,
    subject: 'Chemistry',
    syllabusTopic: 'C2 Ionic & Covalent Bonding',
    questionText: 'Which structure represents an ionic compound?',
    options: [
      'Structure A ([Li]⁺ [F]⁻ dot-and-cross ion brackets)',
      'Structure B (displayed structural formula of propane C₃H₈)',
      'Structure C (shared electron pair in Cl₂ molecule)',
      'Structure D (regular closely packed atomic lattice)'
    ],
    correctAnswer: 0,
    correctLetter: 'A',
    diagramType: 'q20-structures',
    explanation:
      'Structure A shows positive lithium ions ([Li]⁺) and negative fluoride ions ([F]⁻) formed by electron transfer, which is the defining representation of an ionic compound (LiF). Structure B is a covalent alkane (propane), Structure C is a covalent molecule (Cl₂), and Structure D shows a metallic/solid lattice.'
  },
  {
    number: 39,
    subject: 'Chemistry',
    syllabusTopic: 'C8 The Periodic Table (Period trends)',
    questionText: 'Which statement about Period 2 of the Periodic Table is correct?',
    options: [
      'All the elements are non-metals.',
      'There is a change from metal to non-metal, going from left to right.',
      'There is a change from non-metal to metal, going from left to right.',
      'Most of the elements are metals.'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    explanation:
      'Period 2 contains Li, Be (metals on the left) followed by B, C, N, O, F, Ne (non-metals on the right). Therefore, there is a clear change from metallic to non-metallic character going from left to right across Period 2.'
  },
  {
    number: 40,
    subject: 'Biology',
    syllabusTopic: 'B16 Reproduction in plants',
    questionText: 'What is the definition of pollination?',
    options: [
      'the transfer of pollen grains from an anther to an ovule',
      'the transfer of pollen grains from an anther to a stigma',
      'the transfer of pollen grains from a stigma to an anther',
      'the transfer of pollen grains from a stigma to an ovule'
    ],
    correctAnswer: 1,
    correctLetter: 'B',
    explanation:
      'Pollination is the transfer of pollen grains from the anther (the male part that produces pollen) to the stigma (the receptive female surface). Note that pollen does not travel directly to the ovule during pollination; a pollen tube grows afterward for fertilisation.'
  }
];
