import { TopicModule } from '../types';

export const GRADE_10_BIOLOGY_TOPICS: TopicModule[] = [
  // B9
  {
    id: 'b9-transport-animals',
    code: 'B9',
    title: 'Transport in Animals (Circulatory System)',
    subject: 'Biology',
    grade: '10',
    description: 'Structure of the heart, valves, blood vessels (arteries, veins, capillaries), and blood components.',
    lessonPlan: {
      id: 'lp-b9',
      topicTitle: 'B9: Mammalian Heart & Blood Vessels',
      syllabusCode: '0653 B9.1 - B9.4',
      durationMinutes: 60,
      objectives: [
        'Identify heart structures: muscular wall, septum, ventricles, atria, one-way valves, coronary arteries.',
        'Compare structure and function of arteries, veins, and capillaries.',
        'List blood components and their functions: RBCs (hemoglobin oxygen transport), WBCs (phagocytosis/antibodies), Platelets (clotting), Plasma.'
      ],
      keyVocabulary: ['Aorta', 'Vena cava', 'Coronary artery', 'Hemoglobin', 'Phagocytosis', 'Antibody', 'Capillary', 'Valves', 'Lumen'],
      starterHook: 'Use a pulse sensor or stethoscope. Listen to heart valve closure sounds ("lub-dub"). What causes these two distinct sounds?',
      mainActivities: [
        'Dissection demonstration or 3D model analysis of a mammalian heart.',
        'Data analysis: Compare cross-sectional area and pressure in aorta vs vena cava.'
      ],
      practicalActivity: {
        title: 'Investigating the Effect of Physical Exercise on Heart Rate',
        apparatus: ['Stopwatch / Digital timer', 'Pulse rate log sheets'],
        procedure: [
          'Measure resting pulse rate at radial artery for 1 minute (repeat 3 times for average).',
          'Perform 2 minutes of step-ups or jumping jacks.',
          'Measure pulse rate immediately after exercise and every minute during recovery until resting pulse is restored.'
        ],
        safetyPrecautions: ['Ensure students with medical exemptions perform seated monitoring.']
      },
      plenaryCheck: [
        'Why do veins require one-way valves while arteries do not?',
        'State the function of blood plasma.'
      ]
    },
    topicSummary: {
      id: 'ts-b9',
      title: 'Transport in Animals Summary (0653 B9)',
      syllabusCode: '0653 B9.1 - B9.4',
      subject: 'Biology',
      grade: '10',
      overview: 'The human circulatory system is a double circulatory system powered by a muscular heart pump to deliver oxygen and nutrients to body tissues.',
      keyPoints: [
        {
          heading: '1. Heart Structure & Function',
          bullets: [
            'Atria receive blood (Right atrium from Vena Cava, Left atrium from Pulmonary Vein).',
            'Ventricles pump blood out (Right ventricle to Pulmonary Artery, Left ventricle to Aorta).',
            'Left Ventricle Wall is much thicker than right because it pumps blood at high pressure to the entire body.',
            'Valves prevent backflow of blood.',
            'Coronary Arteries supply oxygenated blood directly to heart muscle cells.'
          ]
        },
        {
          heading: '2. Blood Vessels Comparison',
          bullets: [
            'Arteries: Thick muscular & elastic wall, narrow lumen, high pressure, no valves. Transport blood AWAY from heart.',
            'Veins: Thin muscular wall, WIDE lumen, low pressure, presence of VALVES. Transport blood TOWARDS heart.',
            'Capillaries: Wall is ONE CELL THICK for rapid diffusion, extremely narrow, links arteries to veins.'
          ]
        },
        {
          heading: '3. Blood Components',
          bullets: [
            'Red Blood Cells: Biconcave disc, no nucleus, contains hemoglobin to transport oxygen.',
            'White Blood Cells: Phagocytes (engulf pathogens by phagocytosis) & Lymphocytes (produce antibodies).',
            'Platelets: Fragments of cells involved in blood clotting to prevent blood loss and pathogen entry.',
            'Plasma: Liquid portion transporting blood cells, nutrients, CO2, urea, ions, and hormones.'
          ]
        }
      ],
      examTips: [
        'Remember "Artery = Away from heart". Veins carry blood towards the heart.',
        'Explain that wider lumen in veins reduces resistance to low-pressure blood flow.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b9-mcq1',
        question: 'Which row correctly identifies features of a vein?',
        options: [
          'Valves present: YES | Wide lumen: YES | Thick wall: NO',
          'Valves present: NO | Wide lumen: NO | Thick wall: YES',
          'Valves present: NO | Wide lumen: YES | Thick wall: NO',
          'Valves present: YES | Wide lumen: YES | Thick wall: YES'
        ],
        correctAnswer: 0,
        explanation: 'Veins carry low-pressure blood back to the heart, so they have one-way valves to prevent backflow, a wide lumen to reduce resistance, and relatively thin walls.',
        pastPaperRef: 'Cambridge 0653 B9.3 Q1'
      },
      {
        id: 'b9-mcq2',
        question: 'Why is the left ventricle wall thicker than the right ventricle wall?',
        options: [
          'To pump blood at high pressure throughout the systemic circulation to the entire body',
          'To withstand high pressure of blood coming from the lungs',
          'To prevent deoxygenated blood mixing with oxygenated blood',
          'To store extra oxygenated blood during exercise'
        ],
        correctAnswer: 0,
        explanation: 'The left ventricle requires a thicker muscular wall to generate greater pressure to pump blood to the entire body.',
        pastPaperRef: 'Cambridge 0653 B9.2 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b9-fb1',
        sentence: 'Oxygen combines reversibly with _____ inside red blood cells to form oxyhemoglobin.',
        answers: ['hemoglobin', 'haemoglobin'],
        hints: ['Red iron-containing protein']
      },
      {
        id: 'b9-fb2',
        sentence: 'Blood vessel valves close during heart muscle relaxation to prevent the _____ of blood.',
        answers: ['backflow'],
        hints: ['Flowing in reverse direction']
      }
    ],
    structuredWorksheet: {
      id: 'b9-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Table 3.1 compares the aorta (artery) and vena cava (vein) in a human.',
      subQuestions: [
        {
          subId: 'b9-sq1',
          partLabel: '(a)',
          prompt: 'State the name of the chemical inside red blood cells that combines with oxygen.',
          marks: 1,
          sampleAnswer: 'Hemoglobin (or Haemoglobin).',
          markSchemePoints: ['Hemoglobin / Haemoglobin']
        },
        {
          subId: 'b9-sq2',
          partLabel: '(b)',
          prompt: 'Describe how oxygen moves through the cell membrane of a red blood cell into tissues.',
          marks: 3,
          sampleAnswer: 'Oxygen moves by diffusion down a concentration gradient from a region of higher concentration in red blood cells to lower concentration in tissue cells, passing through the partially permeable membrane by random molecular movement.',
          markSchemePoints: [
            'By diffusion',
            'From high to low concentration / down concentration gradient',
            'Through partially permeable cell membrane'
          ]
        },
        {
          subId: 'b9-sq3',
          partLabel: '(c)',
          prompt: 'Describe two structural adaptations of red blood cells that increase the rate of oxygen diffusion.',
          marks: 2,
          sampleAnswer: '1. Biconcave disc shape provides a large surface area to volume ratio. 2. Thin cell membrane provides a short diffusion distance.',
          markSchemePoints: [
            'Large surface area / biconcave shape',
            'Thin cell membrane / short diffusion path'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b9',
    title: 'B9: Circulatory System Crossword',
    gridSize: { rows: 10, cols: 11 },
    clues: [
      { number: 1, direction: 'across', clue: 'Main artery carrying blood away from the left ventricle', answer: 'AORTA', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Protein carrying oxygen in red blood cells', answer: 'HEMOGLOBIN', row: 2, col: 0 },
      { number: 3, direction: 'across', clue: 'Microscopic blood vessel one cell thick', answer: 'CAPILLARY', row: 4, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b9',
      title: 'B9: Circulation Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'AORTA', clue: 'Largest artery in the body' },
        { word: 'PLATELET', clue: 'Cell fragment responsible for blood clotting' },
        { word: 'PLASMA', clue: 'Liquid matrix of blood' },
        { word: 'VALVE', clue: 'Structure preventing backflow in veins' }
      ],
      grid: [
        ['X', 'T', 'F', 'D', 'G', 'K', 'G', 'P', 'R', 'S', 'Q', 'M'],
        ['N', 'S', 'D', 'B', 'K', 'L', 'P', 'P', 'R', 'W', 'S', 'M'],
        ['D', 'E', 'Z', 'X', 'W', 'L', 'T', 'S', 'R', 'B', 'Z', 'Z'],
        ['W', 'F', 'O', 'B', 'A', 'W', 'H', 'H', 'M', 'G', 'O', 'R'],
        ['E', 'N', 'T', 'S', 'N', 'P', 'P', 'Y', 'O', 'O', 'L', 'Q'],
        ['Z', 'Y', 'M', 'E', 'L', 'H', 'H', 'M', 'O', 'A', 'W', 'A'],
        ['V', 'A', 'Q', 'H', 'L', 'T', 'A', 'L', 'D', 'T', 'V', 'H'],
        ['K', 'A', 'V', 'O', 'I', 'E', 'G', 'O', 'H', 'R', 'R', 'Q'],
        ['I', 'G', 'L', 'B', 'M', 'O', 'T', 'H', 'B', 'O', 'B', 'T'],
        ['G', 'D', 'R', 'V', 'H', 'C', 'J', 'A', 'C', 'A', 'O', 'K'],
        ['B', 'X', 'M', 'R', 'E', 'S', 'L', 'G', 'L', 'U', 'H', 'F'],
        ['Z', 'X', 'X', 'E', 'O', 'X', 'X', 'Y', 'H', 'P', 'J', 'C']
      ],
      wordLocations: [
        { word: 'PLATELET', startRow: 11, startCol: 9, endRow: 4, endCol: 2 },
        { word: 'PLASMA', startRow: 1, startCol: 6, endRow: 6, endCol: 1 },
        { word: 'AORTA', startRow: 9, startCol: 9, endRow: 5, endCol: 9 },
        { word: 'VALVE', startRow: 6, startCol: 0, endRow: 10, endCol: 4 }
      ]
    }
  },

  // B10
  {
    id: 'b10-diseases-immunity',
    code: 'B10',
    title: 'Diseases and Immunity',
    subject: 'Biology',
    grade: '10',
    description: 'Pathogens, transmissible diseases (direct/indirect transmission), body defences, virus structure, hygiene/sanitation, and active immunity via infection/vaccines.',
    lessonPlan: {
      id: 'lp-b10',
      topicTitle: 'B10: Pathogens, Body Defences & Active Immunity',
      syllabusCode: '0653 B10.1',
      durationMinutes: 50,
      objectives: [
        'Define pathogen (disease-causing organism) and transmissible disease.',
        'State features of viruses (protein coat and genetic material).',
        'Describe body defences: skin, nose hairs, mucus, stomach acid, white blood cells.',
        'Explain importance of clean water, food hygiene, personal hygiene, waste & sewage disposal.',
        'Describe active immunity as defence by antibody production gained after infection or vaccination.'
      ],
      keyVocabulary: ['Pathogen', 'Transmissible', 'Virus', 'Protein coat', 'Antibody', 'Active immunity', 'Vaccination', 'Phagocytosis'],
      starterHook: 'Show agar plate streak of unwashed vs hand-sanitized fingertips. Discuss how pathogens spread and how body defences prevent infection.',
      mainActivities: [
        'Flowcharting immune response: Pathogen entry -> White blood cells recognize antigens -> Antibody production -> Pathogen destruction.',
        'Role of vaccination in stimulating active memory cells.'
      ],
      practicalActivity: {
        title: 'Modeling Pathogen Transmission and Hand Hygiene',
        apparatus: ['UV fluorescent lotion ("Glitter Germ")', 'UV light lamp', 'Soap and water'],
        procedure: [
          'Apply fluorescent lotion to hands and shake hands with peers.',
          'Examine spread under UV lamp before and after thorough 20-second handwashing with soap.'
        ],
        safetyPrecautions: ['Do not shine UV light directly into eyes.']
      },
      plenaryCheck: [
        'How does a vaccine stimulate active immunity in the body?',
        'State two chemical or mechanical body defences against pathogens.'
      ]
    },
    topicSummary: {
      id: 'ts-b10',
      title: 'Diseases & Immunity Summary (0653 B10)',
      syllabusCode: '0653 B10.1',
      subject: 'Biology',
      grade: '10',
      overview: 'Pathogens cause transmissible diseases. The human body uses physical barriers and immune antibody responses to protect against infection.',
      keyPoints: [
        {
          heading: '1. Pathogens & Transmission',
          bullets: [
            'Pathogen: Disease-causing organism (bacteria, viruses, fungi).',
            'Viruses: Non-cellular particles containing genetic material inside a protein coat.',
            'Direct Transmission: Contact through blood or body fluids.',
            'Indirect Transmission: Contaminated food, water, surfaces, or airborne droplets.'
          ]
        },
        {
          heading: '2. Body Defences & Hygiene Control',
          bullets: [
            'Mechanical Barriers: Skin, nose hairs.',
            'Chemical Barriers: Mucus (traps microbes), Stomach acid (kills ingested bacteria).',
            'Cellular Defences: White blood cells (phagocytes engulf, lymphocytes produce antibodies).',
            'Disease Control: Clean water supply, hygienic food prep, personal hygiene, sewage treatment.'
          ]
        },
        {
          heading: '3. Active Immunity',
          bullets: [
            'Defence against pathogen by specific ANTIBODY production inside the body.',
            'Acquired naturally after surviving an infection, or artificially via VACCINATION (harmless/weakened pathogen antigens).'
          ]
        }
      ],
      examTips: [
        'Active immunity involves the body producing its OWN antibodies and memory cells.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b10-mcq1',
        question: 'Which structure is present in ALL viruses?',
        options: [
          'Protein coat and genetic material',
          'Cell membrane and cytoplasm',
          'Flagellum and circular plasmid',
          'Mitochondria and nucleus'
        ],
        correctAnswer: 0,
        explanation: 'Viruses consist simply of genetic material (DNA or RNA) enclosed within a protective protein coat.',
        pastPaperRef: 'Cambridge 0653 B10.1 Q1'
      },
      {
        id: 'b10-mcq2',
        question: 'How does vaccination provide active immunity against a specific transmissible disease?',
        options: [
          'Introduces harmless antigens that stimulate white blood cells to produce specific antibodies and memory cells',
          'Provides ready-made antibodies from another organism that kill bacteria instantly',
          'Increases the acidity of stomach juice to dissolve viruses',
          'Destroys the skin layer to allow rapid lymphocyte entry'
        ],
        correctAnswer: 0,
        explanation: 'Vaccines contain weakened or dead pathogen antigens, triggering lymphocytes to manufacture antibodies and memory cells.',
        pastPaperRef: 'Cambridge 0653 B10.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b10-fb1',
        sentence: 'Active immunity is gained after an infection by a pathogen or by receiving a _____.',
        answers: ['vaccination', 'vaccine'],
        hints: ['Immunization injection']
      },
      {
        id: 'b10-fb2',
        sentence: 'Stomach acid provides a chemical defence by killing harmful _____ present in ingested food.',
        answers: ['microorganisms', 'bacteria', 'pathogens'],
        hints: ['Disease causing microbes']
      }
    ],
    structuredWorksheet: {
      id: 'b10-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'Cholera is a water-borne transmissible disease caused by bacteria in contaminated drinking water.',
      subQuestions: [
        {
          subId: 'b10-sq1',
          partLabel: '(a)',
          prompt: 'Define the term "transmissible disease".',
          marks: 2,
          sampleAnswer: 'A disease in which the pathogen can be passed from one host to another.',
          markSchemePoints: [
            'Disease caused by pathogen',
            'Passed from one host to another'
          ]
        },
        {
          subId: 'b10-sq2',
          partLabel: '(b)',
          prompt: 'Describe two methods used to control the spread of water-borne pathogens in populations.',
          marks: 2,
          sampleAnswer: '1. Providing a clean, treated water supply (chlorination). 2. Proper sewage treatment to prevent human waste contaminating water sources.',
          markSchemePoints: [
            'Clean water supply / water chlorination',
            'Effective sewage treatment / waste disposal'
          ]
        },
        {
          subId: 'b10-sq3',
          partLabel: '(c)',
          prompt: 'State the function of antibodies produced by lymphocytes.',
          marks: 1,
          sampleAnswer: 'Antibodies bind specifically to pathogen antigens, destroying them or marking them for phagocytosis.',
          markSchemePoints: ['Binds to antigens / destroys pathogens / marks for destruction']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b10',
    title: 'B10: Diseases & Immunity Crossword',
    gridSize: { rows: 11, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Disease causing organism', answer: 'PATHOGEN', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Protein produced by lymphocytes destroying pathogens', answer: 'ANTIBODY', row: 0, col: 1 },
      { number: 3, direction: 'across', clue: 'Immunization stimulating active immunity', answer: 'VACCINE', row: 9, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b10',
      title: 'B10: Immunity Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'PATHOGEN', clue: 'Disease-causing microbe' },
        { word: 'ANTIBODY', clue: 'Targeted immune protein' },
        { word: 'VACCINE', clue: 'Stimulates active memory cells' },
        { word: 'VIRUS', clue: 'Genetic core inside protein coat' }
      ],
      grid: [
        ['U', 'P', 'G', 'H', 'E', 'Y', 'L', 'E', 'K', 'Q', 'S', 'R'],
        ['F', 'D', 'H', 'B', 'N', 'Y', 'U', 'G', 'U', 'T', 'S', 'K'],
        ['D', 'X', 'R', 'J', 'H', 'T', 'N', 'N', 'M', 'G', 'U', 'N'],
        ['J', 'R', 'R', 'F', 'M', 'G', 'E', 'G', 'E', 'T', 'R', 'H'],
        ['Y', 'Q', 'C', 'E', 'X', 'G', 'U', 'Q', 'J', 'Y', 'I', 'Q'],
        ['Z', 'P', 'S', 'E', 'O', 'S', 'E', 'R', 'H', 'J', 'V', 'N'],
        ['E', 'I', 'G', 'H', 'D', 'V', 'A', 'C', 'C', 'I', 'N', 'E'],
        ['Z', 'C', 'T', 'D', 'D', 'Z', 'Z', 'D', 'G', 'A', 'W', 'Z'],
        ['S', 'A', 'U', 'K', 'J', 'K', 'A', 'R', 'C', 'N', 'V', 'J'],
        ['P', 'S', 'H', 'B', 'K', 'I', 'A', 'K', 'H', 'Y', 'W', 'I'],
        ['L', 'J', 'B', 'A', 'N', 'T', 'I', 'B', 'O', 'D', 'Y', 'D'],
        ['L', 'M', 'F', 'G', 'O', 'W', 'L', 'S', 'J', 'M', 'P', 'P']
      ],
      wordLocations: [
        { word: 'PATHOGEN', startRow: 9, startCol: 0, endRow: 2, endCol: 7 },
        { word: 'ANTIBODY', startRow: 10, startCol: 3, endRow: 10, endCol: 10 },
        { word: 'VACCINE', startRow: 6, startCol: 5, endRow: 6, endCol: 11 },
        { word: 'VIRUS', startRow: 5, startCol: 10, endRow: 1, endCol: 10 }
      ]
    }
  },

  // B11
  {
    id: 'b11-gas-exchange',
    code: 'B11',
    title: 'Gas Exchange in Humans',
    subject: 'Biology',
    grade: '10',
    description: 'Human breathing system (trachea, bronchi, bronchioles, alveoli, capillaries), adaptations of gas exchange surfaces, and exercise effects.',
    lessonPlan: {
      id: 'lp-b11',
      topicTitle: 'B11: Human Respiratory System & Gas Exchange',
      syllabusCode: '0653 B11.1',
      durationMinutes: 50,
      objectives: [
        'Identify structures: lungs, diaphragm, ribs, intercostal muscles, larynx, trachea, bronchi, bronchioles, alveoli, capillaries.',
        'Describe features of gas exchange surfaces: large surface area, thin surface, good blood supply, good ventilation.',
        'Investigate and describe effects of physical activity on breathing rate and depth.'
      ],
      keyVocabulary: ['Trachea', 'Bronchi', 'Alveoli', 'Capillary', 'Gas exchange', 'Ventilation', 'Diaphragm', 'Intercostal'],
      starterHook: 'Exhale through a straw into limewater solution. Watch it turn milky white in seconds. What does this demonstrate about expired air vs atmospheric air?',
      mainActivities: [
        'Labeling breathing system anatomical diagram.',
        'Analyzing alveolus cross-section highlighting thin epithelial walls (one cell thick) and surrounding capillary network.'
      ],
      practicalActivity: {
        title: 'Investigating Effect of Exercise on Human Breathing Rate',
        apparatus: ['Stopwatch', 'Breathing rate log sheets'],
        procedure: [
          'Count number of breaths per minute at rest (repeat 3 times for average).',
          'Perform 2 minutes of vigorous exercise (star jumps / running on spot).',
          'Measure breathing rate immediately after exercise and every minute during recovery.'
        ],
        safetyPrecautions: ['Students with asthma/respiratory conditions perform timing role.']
      },
      plenaryCheck: [
        'State three adaptations of alveoli for rapid gas exchange.',
        'Why does breathing rate remain elevated immediately after exercise?'
      ]
    },
    topicSummary: {
      id: 'ts-b11',
      title: 'Gas Exchange Summary (0653 B11)',
      syllabusCode: '0653 B11.1',
      subject: 'Biology',
      grade: '10',
      overview: 'Gas exchange takes place in the lungs across millions of microscopic air sacs called alveoli.',
      keyPoints: [
        {
          heading: '1. Breathing System Anatomy',
          bullets: [
            'Air pathway: Nose/Mouth -> Larynx -> Trachea -> Bronchi -> Bronchioles -> Alveoli.',
            'Ventilation: Diaphragm and intercostal muscles contract/relax to alter thoracic volume and pressure.'
          ]
        },
        {
          heading: '2. Four Adaptations of Gas Exchange Surfaces',
          bullets: [
            'Large Surface Area: Millions of alveoli provide huge total surface area (~70 m²).',
            'Thin Wall: Alveolus and capillary walls are ONE CELL THICK -> Extremely short diffusion distance.',
            'Good Blood Supply: Dense capillary network maintains steep concentration gradient.',
            'Good Ventilation: Constant breathing maintains high oxygen and low carbon dioxide concentrations.'
          ]
        }
      ],
      examTips: [
        'Remember that alveoli walls are ONE CELL THICK, not one cell thin or one mm thick!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b11-mcq1',
        question: 'Which feature of human alveoli ensures a short diffusion distance for oxygen?',
        options: [
          'Alveolus and capillary walls are both one cell thick',
          'Lungs are enclosed within rigid ribs',
          'Trachea contains C-shaped cartilage rings',
          'Diaphragm contracts downwards during inhalation'
        ],
        correctAnswer: 0,
        explanation: 'Single-cell-thick epithelial walls of alveoli and endothelial walls of capillaries minimize diffusion distance.',
        pastPaperRef: 'Cambridge 0653 B11.1 Q1'
      },
      {
        id: 'b11-mcq2',
        question: 'What happens to breathing rate and depth during vigorous physical exercise?',
        options: [
          'Both breathing rate and depth increase to supply extra oxygen and remove carbon dioxide',
          'Breathing rate increases but depth decreases',
          'Breathing rate decreases to conserve muscular energy',
          'Depth increases while breathing rate stays constant'
        ],
        correctAnswer: 0,
        explanation: 'Exercise increases cellular respiration, requiring faster and deeper breathing to deliver O2 and remove CO2.',
        pastPaperRef: 'Cambridge 0653 B11.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b11-fb1',
        sentence: 'Microscopic air sacs in the lungs where gas exchange occurs are called _____.',
        answers: ['alveoli', 'alveolus'],
        hints: ['Air sacs in lungs']
      },
      {
        id: 'b11-fb2',
        sentence: 'Continuous blood flow through alveolar capillaries maintains a steep concentration _____ for oxygen.',
        answers: ['gradient'],
        hints: ['Difference in concentration']
      }
    ],
    structuredWorksheet: {
      id: 'b11-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'Figure 2.1 shows a microscopic cross-section of an alveolus surrounded by blood capillaries.',
      subQuestions: [
        {
          subId: 'b11-sq1',
          partLabel: '(a)',
          prompt: 'Name the process by which oxygen moves from the alveolus into the blood.',
          marks: 1,
          sampleAnswer: 'Diffusion',
          markSchemePoints: ['Diffusion']
        },
        {
          subId: 'b11-sq2',
          partLabel: '(b)',
          prompt: 'Describe three features of alveoli that adapt them for efficient gas exchange.',
          marks: 3,
          sampleAnswer: '1. Millions of alveoli provide a very large surface area. 2. Alveolus walls are one cell thick providing a short diffusion path. 3. Surrounded by a dense capillary network giving a good blood supply.',
          markSchemePoints: [
            'Large surface area',
            'Thin walls / one cell thick / short diffusion path',
            'Good blood supply / dense capillary network'
          ]
        },
        {
          subId: 'b11-sq3',
          partLabel: '(c)',
          prompt: 'State the effect of physical exercise on breathing depth.',
          marks: 1,
          sampleAnswer: 'Breathing depth increases (deeper breaths).',
          markSchemePoints: ['Breathing depth increases / deeper breathing']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b11',
    title: 'B11: Gas Exchange Crossword',
    gridSize: { rows: 10, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Microscopic air sac in lungs', answer: 'ALVEOLUS', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Windpipe lined with cartilage', answer: 'TRACHEA', row: 2, col: 0 },
      { number: 3, direction: 'across', clue: 'Muscular sheet below lungs assisting breathing', answer: 'DIAPHRAGM', row: 4, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b11',
      title: 'B11: Respiration & Lungs Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'ALVEOLI', clue: 'Gas exchange air sacs' },
        { word: 'TRACHEA', clue: 'Main airway tube' },
        { word: 'BRONCHUS', clue: 'Air branch entering lung' },
        { word: 'DIAPHRAGM', clue: 'Breathing muscle sheet' }
      ],
      grid: [
        ['H', 'V', 'V', 'C', 'E', 'R', 'Z', 'K', 'T', 'D', 'L', 'Z'],
        ['W', 'G', 'D', 'I', 'A', 'P', 'H', 'R', 'A', 'G', 'M', 'N'],
        ['C', 'R', 'R', 'H', 'S', 'T', 'T', 'E', 'N', 'N', 'O', 'A'],
        ['M', 'Y', 'M', 'K', 'D', 'R', 'U', 'R', 'J', 'U', 'Q', 'F'],
        ['C', 'S', 'R', 'E', 'A', 'I', 'L', 'O', 'E', 'V', 'L', 'A'],
        ['P', 'R', 'E', 'C', 'U', 'Y', 'Q', 'D', 'U', 'M', 'U', 'I'],
        ['Z', 'L', 'H', 'K', 'S', 'M', 'T', 'W', 'Z', 'H', 'T', 'L'],
        ['V', 'E', 'R', 'B', 'R', 'O', 'N', 'C', 'H', 'U', 'S', 'U'],
        ['A', 'Z', 'J', 'W', 'O', 'P', 'H', 'I', 'L', 'A', 'C', 'G'],
        ['A', 'O', 'B', 'I', 'W', 'A', 'S', 'A', 'S', 'S', 'R', 'T'],
        ['Y', 'J', 'G', 'N', 'Q', 'O', 'H', 'K', 'S', 'Y', 'J', 'V'],
        ['X', 'F', 'D', 'Y', 'L', 'J', 'V', 'X', 'L', 'I', 'B', 'K']
      ],
      wordLocations: [
        { word: 'DIAPHRAGM', startRow: 1, startCol: 2, endRow: 1, endCol: 10 },
        { word: 'BRONCHUS', startRow: 7, startCol: 3, endRow: 7, endCol: 10 },
        { word: 'ALVEOLI', startRow: 4, startCol: 11, endRow: 4, endCol: 5 },
        { word: 'TRACHEA', startRow: 2, startCol: 6, endRow: 8, endCol: 0 }
      ]
    }
  },

  // B12
  {
    id: 'b12-respiration',
    code: 'B12',
    title: 'Cellular Respiration',
    subject: 'Biology',
    grade: '10',
    description: 'Uses of energy in living organisms, aerobic respiration chemical process, word and balanced symbol equations (C6H12O6 + 6O2 -> 6CO2 + 6H2O).',
    lessonPlan: {
      id: 'lp-b12',
      topicTitle: 'B12: Cellular Aerobic Respiration',
      syllabusCode: '0653 B12.1',
      durationMinutes: 45,
      objectives: [
        'State uses of energy: muscle contraction, protein synthesis, cell division, growth, constant body temperature maintenance.',
        'Describe aerobic respiration as breakdown of nutrient molecules in cells using oxygen to release energy.',
        'State word and balanced symbol equations: C6H12O6 + 6O2 -> 6CO2 + 6H2O.'
      ],
      keyVocabulary: ['Aerobic', 'Respiration', 'Glucose', 'ATP', 'Metabolism', 'Endothermic maintenance', 'Exothermic cellular process'],
      starterHook: 'Why do human bodies maintain a constant core temperature of 37°C even in a freezing room? Where does this internal heat originate?',
      mainActivities: [
        'Comparison matrix: Respiration vs Photosynthesis equations and organelle locations (Mitochondria vs Chloroplast).',
        'Investigating carbon dioxide production in germinating seeds using hydrogencarbonate indicator.'
      ],
      practicalActivity: {
        title: 'Investigating Carbon Dioxide Production by Respiring Organisms',
        apparatus: ['Test tubes', 'Hydrogencarbonate indicator solution', 'Germinating seeds', 'Invertebrates (woodlice/maggots)', 'Gauze'],
        procedure: [
          'Add 2 cm3 red hydrogencarbonate indicator to bottom of two tubes.',
          'Suspend germinating seeds on gauze above indicator in Tube A; leave Tube B empty as control.',
          'Observe color change from red to yellow as CO2 dissolves forming carbonic acid.'
        ],
        safetyPrecautions: ['Handle living organisms with care and return to natural habitat after test.']
      },
      plenaryCheck: [
        'Write the balanced symbol equation for aerobic respiration.',
        'List three biological uses of energy in humans.'
      ]
    },
    topicSummary: {
      id: 'ts-b12',
      title: 'Respiration Summary (0653 B12)',
      syllabusCode: '0653 B12.1',
      subject: 'Biology',
      grade: '10',
      overview: 'Respiration is a universal cellular chemical process releasing energy from nutrients for metabolic work.',
      keyPoints: [
        {
          heading: '1. Uses of Energy in Living Organisms',
          bullets: [
            'Muscle contraction (movement).',
            'Protein synthesis (building enzymes and tissue proteins).',
            'Cell division (mitosis for growth and repair).',
            'Growth.',
            'Maintenance of constant body temperature (in birds and mammals).'
          ]
        },
        {
          heading: '2. Aerobic Respiration Equations',
          bullets: [
            'Word Equation: Glucose + Oxygen -> Carbon dioxide + Water (Releases Energy).',
            'Balanced Symbol Equation: C6H12O6 + 6O2 -> 6CO2 + 6H2O'
          ]
        }
      ],
      formulasAndEquations: [
        {
          name: 'Aerobic Respiration Equation',
          formula: 'C6H12O6 + 6O2 -> 6CO2 + 6H2O',
          units: 'Molecules',
          explanation: 'Occurs continuously inside mitochondria of all living plant and animal cells.'
        }
      ],
      examTips: [
        'Aerobic respiration is the exact REVERSE equation of photosynthesis!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b12-mcq1',
        question: 'Which balanced chemical equation correctly represents aerobic respiration in cells?',
        options: [
          'C6H12O6 + 6O2 -> 6CO2 + 6H2O',
          '6CO2 + 6H2O -> C6H12O6 + 6O2',
          'C6H12O6 -> 2C2H5OH + 2CO2',
          'C6H12O6 -> 2C3H6O3'
        ],
        correctAnswer: 0,
        explanation: 'Glucose reacts with oxygen in mitochondria to yield carbon dioxide, water, and energy.',
        pastPaperRef: 'Cambridge 0653 B12.1 Q1'
      },
      {
        id: 'b12-mcq2',
        question: 'Which list contains three processes that require cellular energy released by respiration?',
        options: [
          'Muscle contraction, protein synthesis, cell division',
          'Diffusion, osmosis, evaporation',
          'Transpiration, melting, condensation',
          'Filtration, neutralisation, precipitation'
        ],
        correctAnswer: 0,
        explanation: 'Muscle contraction, protein synthesis, and cell division all consume metabolic energy.',
        pastPaperRef: 'Cambridge 0653 B12.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b12-fb1',
        sentence: 'Aerobic respiration takes place in the organelle called the _____ inside cells.',
        answers: ['mitochondria', 'mitochondrion'],
        hints: ['Cell powerhouses']
      },
      {
        id: 'b12-fb2',
        sentence: 'During aerobic respiration, glucose is broken down using _____ to release energy.',
        answers: ['oxygen'],
        hints: ['Gaseous reactant in air']
      }
    ],
    structuredWorksheet: {
      id: 'b12-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'Aerobic respiration occurs continuously inside mitochondria in active living tissue.',
      subQuestions: [
        {
          subId: 'b12-sq1',
          partLabel: '(a)',
          prompt: 'State the word equation for aerobic respiration.',
          marks: 1,
          sampleAnswer: 'glucose + oxygen -> carbon dioxide + water',
          markSchemePoints: ['glucose + oxygen -> carbon dioxide + water']
        },
        {
          subId: 'b12-sq2',
          partLabel: '(b)',
          prompt: 'Write the balanced symbol equation for aerobic respiration.',
          marks: 2,
          sampleAnswer: 'C6H12O6 + 6O2 -> 6CO2 + 6H2O',
          markSchemePoints: [
            'Correct chemical formulas',
            'Correct balancing 6O2, 6CO2, 6H2O'
          ]
        },
        {
          subId: 'b12-sq3',
          partLabel: '(c)',
          prompt: 'State two uses of the energy released during respiration in humans.',
          marks: 2,
          sampleAnswer: '1. Muscle contraction for movement. 2. Protein synthesis / maintenance of constant body temperature.',
          markSchemePoints: ['Muscle contraction', 'Protein synthesis / Body temperature maintenance / Cell division']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b12',
    title: 'B12: Respiration Crossword',
    gridSize: { rows: 12, cols: 13 },
    clues: [
      { number: 1, direction: 'across', clue: 'Organelle site of aerobic respiration', answer: 'MITOCHONDRIA', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Sugar fuel broken down in respiration', answer: 'GLUCOSE', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Chemical process releasing energy from nutrients', answer: 'RESPIRATION', row: 0, col: 9 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b12',
      title: 'B12: Cellular Energy Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'AEROBIC', clue: 'Respiration using oxygen' },
        { word: 'GLUCOSE', clue: 'Nutrient molecule fuel' },
        { word: 'ENERGY', clue: 'Released for metabolic work' },
        { word: 'SYNTHESIS', clue: 'Building complex molecules' }
      ],
      grid: [
        ['E', 'B', 'F', 'O', 'X', 'U', 'S', 'C', 'I', 'S', 'Q', 'Q'],
        ['S', 'T', 'N', 'X', 'H', 'P', 'C', 'S', 'H', 'Z', 'A', 'C'],
        ['O', 'C', 'Z', 'O', 'L', 'I', 'P', 'S', 'F', 'B', 'J', 'Q'],
        ['C', 'F', 'O', 'P', 'B', 'G', 'S', 'I', 'H', 'U', 'F', 'G'],
        ['U', 'V', 'Z', 'O', 'I', 'Z', 'Y', 'G', 'R', 'E', 'N', 'E'],
        ['L', 'Z', 'R', 'S', 'I', 'S', 'E', 'H', 'T', 'N', 'Y', 'S'],
        ['G', 'E', 'H', 'G', 'X', 'W', 'A', 'R', 'Z', 'I', 'L', 'Z'],
        ['A', 'B', 'W', 'E', 'T', 'R', 'M', 'X', 'D', 'V', 'A', 'U'],
        ['B', 'T', 'M', 'Q', 'H', 'R', 'D', 'O', 'E', 'M', 'X', 'B'],
        ['I', 'O', 'C', 'I', 'H', 'K', 'H', 'H', 'C', 'S', 'O', 'I'],
        ['Y', 'I', 'Z', 'S', 'E', 'P', 'D', 'G', 'N', 'F', 'F', 'U'],
        ['R', 'S', 'E', 'O', 'H', 'X', 'O', 'G', 'X', 'O', 'Z', 'F']
      ],
      wordLocations: [
        { word: 'SYNTHESIS', startRow: 5, startCol: 11, endRow: 5, endCol: 3 },
        { word: 'AEROBIC', startRow: 7, startCol: 0, endRow: 1, endCol: 6 },
        { word: 'GLUCOSE', startRow: 6, startCol: 0, endRow: 0, endCol: 0 },
        { word: 'ENERGY', startRow: 4, startCol: 11, endRow: 4, endCol: 6 }
      ]
    }
  },

  // B13
  {
    id: 'b13-drugs',
    code: 'B13',
    title: 'Drugs & Antibiotic Resistance',
    subject: 'Biology',
    grade: '10',
    description: 'Definition of drugs, use of antibiotics against bacterial infections, antibiotic resistance (MRSA), and why antibiotics do NOT affect viruses.',
    lessonPlan: {
      id: 'lp-b13',
      topicTitle: 'B13: Antibiotics & Bacterial Resistance',
      syllabusCode: '0653 B13.1',
      durationMinutes: 45,
      objectives: [
        'Define a drug as any substance taken into the body that modifies or affects chemical reactions in the body.',
        'Describe the use of antibiotics for treating bacterial infections.',
        'State that antibiotics kill bacteria but do NOT affect viruses.',
        'Explain how antibiotic overuse leads to resistant bacterial strains (MRSA).'
      ],
      keyVocabulary: ['Drug', 'Antibiotic', 'Bacteria', 'Virus', 'Resistance', 'MRSA', 'Natural selection'],
      starterHook: 'Why do doctors refuse to prescribe antibiotics when a patient presents with a cold or influenza virus?',
      mainActivities: [
        'Case study analysis: Evolution of MRSA superbug via antibiotic over-prescription.',
        'Inhibition zone measuring activity on bacterial agar plates.'
      ],
      practicalActivity: {
        title: 'Measuring Antibiotic Inhibition Zones on Bacterial Lawn Plates',
        apparatus: ['Pre-prepared agar plates inoculated with E. coli', 'Antibiotic paper discs (Penicillin, Ampicillin, Streptomycin)', 'Ruler'],
        procedure: [
          'Place paper discs soaked in different antibiotics on agar lawn plate.',
          'Incubate at 25°C for 24 hours.',
          'Measure clear zone diameter of inhibition (no bacterial growth) in mm.'
        ],
        safetyPrecautions: ['Sealed agar plates must not be opened after incubation.']
      },
      plenaryCheck: [
        'Why are antibiotics effective against bacteria but ineffective against viruses?',
        'How can responsible antibiotic prescribing prevent MRSA development?'
      ]
    },
    topicSummary: {
      id: 'ts-b13',
      title: 'Drugs Summary (0653 B13)',
      syllabusCode: '0653 B13.1',
      subject: 'Biology',
      grade: '10',
      overview: 'Drugs affect cellular chemical reactions. Antibiotics destroy bacterial cell walls/structures but have no effect on non-cellular viruses.',
      keyPoints: [
        {
          heading: '1. Drug Definition & Antibiotic Action',
          bullets: [
            'Drug: Any substance taken into the body that modifies or affects chemical reactions in the body.',
            'Antibiotics: Chemicals that kill or inhibit bacteria by targeting bacterial cell walls, cell membranes, or bacterial ribosomes.',
            'Viruses LACK cell walls and cellular machinery, making antibiotics completely INEFFECTIVE against viral infections (flu, cold, HIV).'
          ]
        },
        {
          heading: '2. Antibiotic Resistance (MRSA)',
          bullets: [
            'Random mutations in bacteria create resistant strains.',
            'Overuse or incomplete courses of antibiotics select for resistant bacteria, allowing them to multiply.',
            'MRSA (Methicillin-Resistant Staphylococcus Aureus) is a major superbug resistant to multiple antibiotics.'
          ]
        }
      ],
      examTips: [
        'Always explain that viruses reproduce INSIDE host cells and LACK cell walls, so antibiotics cannot target them!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b13-mcq1',
        question: 'Why do antibiotics kill bacteria but fail to treat viral infections like influenza?',
        options: [
          'Viruses do not have cell walls or cellular metabolism for antibiotics to target',
          'Viruses are too large for antibiotic molecules to enter',
          'Antibiotics are destroyed by stomach acid before reaching viruses',
          'Viruses reproduce by mitosis rather than binary fission'
        ],
        correctAnswer: 0,
        explanation: 'Antibiotics target bacterial cell wall synthesis or bacterial ribosomes. Viruses live inside host cells and lack these structures.',
        pastPaperRef: 'Cambridge 0653 B13.1 Q1'
      },
      {
        id: 'b13-mcq2',
        question: 'How can doctors limit the development of antibiotic-resistant bacterial strains like MRSA?',
        options: [
          'Prescribe antibiotics only when essential for genuine bacterial infections and ensure full courses are completed',
          'Prescribe antibiotics for all viral colds to prevent secondary infections',
          'Use lower doses of antibiotics for shorter durations',
          'Mix three different antibiotics in drinking water routinely'
        ],
        correctAnswer: 0,
        explanation: 'Restricting antibiotic use to necessary bacterial cases and completing full courses prevents surviving mutant bacteria from proliferating.',
        pastPaperRef: 'Cambridge 0653 B13.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b13-fb1',
        sentence: 'Antibiotics are drugs used specifically to kill or inhibit _____.',
        answers: ['bacteria'],
        hints: ['Prokaryotic pathogens']
      },
      {
        id: 'b13-fb2',
        sentence: 'MRSA stands for Methicillin-Resistant Staphylococcus _____.',
        answers: ['aureus'],
        hints: ['Bacterial species name']
      }
    ],
    structuredWorksheet: {
      id: 'b13-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'A hospital monitors the emergence of MRSA strains in surgical wards.',
      subQuestions: [
        {
          subId: 'b13-sq1',
          partLabel: '(a)',
          prompt: 'Define the term "drug" according to the Cambridge syllabus.',
          marks: 2,
          sampleAnswer: 'A drug is any substance taken into the body that modifies or affects chemical reactions in the body.',
          markSchemePoints: [
            'Substance taken into the body',
            'Modifies / affects chemical reactions in the body'
          ]
        },
        {
          subId: 'b13-sq2',
          partLabel: '(b)',
          prompt: 'Explain why taking antibiotics for a viral sore throat is ineffective and dangerous.',
          marks: 2,
          sampleAnswer: 'Ineffective because viruses lack cell walls and cellular target sites. Dangerous because unnecessary antibiotic exposure selects for resistant bacterial strains.',
          markSchemePoints: [
            'Viruses lack cell walls / cellular structures',
            'Selects for resistant bacteria / increases risk of MRSA'
          ]
        },
        {
          subId: 'b13-sq3',
          partLabel: '(c)',
          prompt: 'State one rule patients must follow when prescribed antibiotics.',
          marks: 1,
          sampleAnswer: 'Complete the entire prescribed course of antibiotics.',
          markSchemePoints: ['Complete the full course / take as directed']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b13',
    title: 'B13: Drugs & Antibiotics Crossword',
    gridSize: { rows: 10, cols: 11 },
    clues: [
      { number: 1, direction: 'across', clue: 'Drug killing bacterial pathogens', answer: 'ANTIBIOTIC', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Resistant superbug strain', answer: 'MRSA', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Substance modifying body chemical reactions', answer: 'DRUG', row: 1, col: 1 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b13',
      title: 'B13: Pharmacology Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'ANTIBIOTIC', clue: 'Bacterial infection treatment' },
        { word: 'RESISTANCE', clue: 'Bacterial immunity to drugs' },
        { word: 'BACTERIA', clue: 'Prokaryotic target of antibiotics' },
        { word: 'MUTATION', clue: 'DNA change causing drug resistance' }
      ],
      grid: [
        ['M', 'L', 'C', 'N', 'B', 'Q', 'Y', 'D', 'Y', 'K', 'J', 'B'],
        ['A', 'N', 'T', 'I', 'B', 'I', 'O', 'T', 'I', 'C', 'U', 'B'],
        ['S', 'N', 'F', 'Y', 'D', 'Z', 'R', 'V', 'I', 'G', 'K', 'S'],
        ['V', 'O', 'H', 'N', 'M', 'N', 'U', 'G', 'N', 'Z', 'O', 'W'],
        ['T', 'A', 'L', 'H', 'O', 'V', 'E', 'I', 'N', 'T', 'L', 'W'],
        ['X', 'L', 'R', 'E', 'S', 'I', 'S', 'T', 'A', 'N', 'C', 'E'],
        ['O', 'Y', 'G', 'C', 'L', 'R', 'T', 'F', 'P', 'E', 'O', 'W'],
        ['N', 'L', 'M', 'B', 'F', 'N', 'Q', 'A', 'R', 'S', 'T', 'F'],
        ['L', 'Z', 'U', 'I', 'J', 'A', 'S', 'U', 'T', 'N', 'W', 'N'],
        ['R', 'R', 'H', 'Q', 'T', 'L', 'F', 'P', 'R', 'U', 'X', 'J'],
        ['J', 'A', 'I', 'R', 'E', 'T', 'C', 'A', 'B', 'T', 'M', 'K'],
        ['C', 'B', 'V', 'W', 'K', 'U', 'A', 'X', 'C', 'P', 'D', 'V']
      ],
      wordLocations: [
        { word: 'ANTIBIOTIC', startRow: 1, startCol: 0, endRow: 1, endCol: 9 },
        { word: 'RESISTANCE', startRow: 5, startCol: 2, endRow: 5, endCol: 11 },
        { word: 'BACTERIA', startRow: 10, startCol: 8, endRow: 10, endCol: 1 },
        { word: 'MUTATION', startRow: 10, startCol: 10, endRow: 3, endCol: 3 }
      ]
    }
  },

  // B14
  {
    id: 'b14-reproduction',
    code: 'B14',
    title: 'Reproduction in Plants & Humans',
    subject: 'Biology',
    grade: '10',
    description: 'Sexual reproduction in plants (insect vs wind-pollinated flowers, fertilisation, seed germination conditions), human male/female reproductive systems, fertilisation, and menstrual cycle.',
    lessonPlan: {
      id: 'lp-b14',
      topicTitle: 'B14: Plant & Human Sexual Reproduction',
      syllabusCode: '0653 B14.1 - B14.2',
      durationMinutes: 60,
      objectives: [
        'Identify flower structures (sepals, petals, stamens, anthers, carpels, stigma, ovary, ovules) and compare insect vs wind pollination.',
        'Define pollination (pollen transfer from anther to stigma) and fertilisation (nucleus fusion).',
        'Investigate germination conditions: water, oxygen, suitable temperature.',
        'Identify human reproductive organs (male: testes, sperm ducts, prostate, urethra, penis; female: ovaries, oviducts, uterus, cervix, vagina) and menstrual cycle.'
      ],
      keyVocabulary: ['Pollination', 'Fertilisation', 'Germination', 'Anther', 'Stigma', 'Ovary', 'Gamete', 'Menstrual cycle', 'Testes'],
      starterHook: 'Compare a bright fragrant lily flower with feathery dull grass flowers. How do their structural features reflect their different pollination strategies?',
      mainActivities: [
        'Dissection and mounting of flower reproductive organs.',
        'Matching human reproductive anatomical structures to gamete production and transport functions.'
      ],
      practicalActivity: {
        title: 'Investigating Environmental Conditions Required for Seed Germination',
        apparatus: ['Test tubes', 'Mung bean / Cress seeds', 'Cotton wool', 'Water', 'Pyrogallol (absorbs O2)', 'Refrigerator (4°C)'],
        procedure: [
          'Set up Tube 1 (Water, O2, 20°C - Control), Tube 2 (No water, O2, 20°C), Tube 3 (Water, No O2, 20°C), Tube 4 (Water, O2, 4°C).',
          'Observe germination growth after 3-5 days to confirm necessity of water, O2, and warm temperature.'
        ],
        safetyPrecautions: ['Pyrogallol chemical handle with care.']
      },
      plenaryCheck: [
        'What are the three environmental conditions required for seed germination?',
        'Define fertilisation in sexual reproduction.'
      ]
    },
    topicSummary: {
      id: 'ts-b14',
      title: 'Reproduction Summary (0653 B14)',
      syllabusCode: '0653 B14.1 - B14.2',
      subject: 'Biology',
      grade: '10',
      overview: 'Sexual reproduction involves the fusion of male and female gamete nuclei to produce genetically unique offspring.',
      keyPoints: [
        {
          heading: '1. Plant Sexual Reproduction',
          bullets: [
            'Insect-Pollinated Flower: Large colorful petals, scent, nectaries, sticky stigma, stamens inside flower.',
            'Wind-Pollinated Flower: Small dull petals, NO scent, feathery stigmas hanging outside flower, loose dangling anthers.',
            'Pollination: Transfer of pollen grains from anther to stigma.',
            'Fertilisation: Fusion of pollen nucleus with egg nucleus inside ovule.',
            'Germination Conditions: Water (activates enzymes), Oxygen (aerobic respiration), Suitable Temperature (optimum enzyme rate).'
          ]
        },
        {
          heading: '2. Human Sexual Reproduction',
          bullets: [
            'Male Organs: Testes (sperm/testosterone production), Sperm duct, Prostate gland, Urethra, Penis.',
            'Female Organs: Ovaries (egg production), Oviducts/Fallopian tubes (site of fertilisation), Uterus (lining thickens for embryo implantation), Cervix, Vagina.',
            'Menstrual Cycle: ~28 day cycle involving uterine lining breakdown (menstruation), thickening, and ovulation.'
          ]
        }
      ],
      examTips: [
        'Light is NOT required for seed germination (seeds germinate underground in the dark!). Remember WOW = Water, Oxygen, Warmth.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b14-mcq1',
        question: 'Which row correctly identifies features of a wind-pollinated flower?',
        options: [
          'Petals: Small & green | Anthers: Dangling outside | Stigma: Feathery outside',
          'Petals: Large & bright | Anthers: Enclosed inside | Stigma: Sticky inside',
          'Petals: Large & white | Anthers: Dangling outside | Stigma: Sticky inside',
          'Petals: Absent | Anthers: Enclosed inside | Stigma: Smooth inside'
        ],
        correctAnswer: 0,
        explanation: 'Wind-pollinated flowers have small green petals, exposed dangling anthers releasing light pollen, and feathery stigmas to catch airborne pollen.',
        pastPaperRef: 'Cambridge 0653 B14.1 Q1'
      },
      {
        id: 'b14-mcq2',
        question: 'Which three environmental factors are ALL essential for seed germination?',
        options: [
          'Water, oxygen, suitable temperature',
          'Water, light, carbon dioxide',
          'Soil, fertilizer, sunlight',
          'Oxygen, glucose, chlorophyll'
        ],
        correctAnswer: 0,
        explanation: 'Germination requires water to hydrate cells, oxygen for aerobic respiration, and suitable temperature for enzyme activity.',
        pastPaperRef: 'Cambridge 0653 B14.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b14-fb1',
        sentence: 'Fertilisation is defined as the fusion of nuclei from a male gamete and a female _____.',
        answers: ['gamete'],
        hints: ['Sex cell']
      },
      {
        id: 'b14-fb2',
        sentence: 'In humans, fertilisation takes place inside the _____ (fallopian tube).',
        answers: ['oviduct', 'oviducts'],
        hints: ['Tube connecting ovary to uterus']
      }
    ],
    structuredWorksheet: {
      id: 'b14-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Figure 6.1 shows the female human reproductive system.',
      subQuestions: [
        {
          subId: 'b14-sq1',
          partLabel: '(a)',
          prompt: 'State the site of egg production and the site of fertilisation in the female body.',
          marks: 2,
          sampleAnswer: 'Egg production: Ovary. Fertilisation: Oviduct (Fallopian tube).',
          markSchemePoints: ['Ovary', 'Oviduct / Fallopian tube']
        },
        {
          subId: 'b14-sq2',
          partLabel: '(b)',
          prompt: 'Distinguish between pollination and fertilisation in flowering plants.',
          marks: 2,
          sampleAnswer: 'Pollination is the transfer of pollen grains from an anther to a stigma. Fertilisation is the subsequent fusion of the pollen nucleus with an ovule egg nucleus.',
          markSchemePoints: [
            'Pollination = transfer of pollen from anther to stigma',
            'Fertilisation = fusion of gamete nuclei'
          ]
        },
        {
          subId: 'b14-sq3',
          partLabel: '(c)',
          prompt: 'Explain why seeds do not germinate if oxygen is excluded.',
          marks: 2,
          sampleAnswer: 'Oxygen is required for aerobic respiration to release energy needed for embryo growth and cell division.',
          markSchemePoints: [
            'Oxygen needed for aerobic respiration',
            'Releases energy for embryo growth'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b14',
    title: 'B14: Reproduction Crossword',
    gridSize: { rows: 10, cols: 14 },
    clues: [
      { number: 1, direction: 'across', clue: 'Fusion of male and female nuclei', answer: 'FERTILISATION', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Transfer of pollen from anther to stigma', answer: 'POLLINATION', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Organ producing sperm and testosterone', answer: 'TESTIS', row: 2, col: 7 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b14',
      title: 'B14: Reproduction Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'ANTHER', clue: 'Pollen producing organ' },
        { word: 'STIGMA', clue: 'Pollen receiving surface' },
        { word: 'OVIDUCT', clue: 'Fertilisation site tube' },
        { word: 'GERMINATION', clue: 'Seed sprouting growth' }
      ],
      grid: [
        ['Z', 'L', 'O', 'O', 'I', 'K', 'U', 'A', 'C', 'I', 'B', 'E'],
        ['E', 'U', 'P', 'M', 'F', 'L', 'T', 'V', 'N', 'A', 'N', 'T'],
        ['F', 'R', 'W', 'E', 'Z', 'C', 'Y', 'V', 'M', 'O', 'W', 'R'],
        ['N', 'B', 'T', 'I', 'U', 'K', 'U', 'G', 'I', 'A', 'H', 'I'],
        ['I', 'N', 'H', 'D', 'K', 'T', 'I', 'T', 'R', 'W', 'Q', 'Z'],
        ['G', 'E', 'I', 'R', 'B', 'T', 'A', 'D', 'E', 'G', 'M', 'G'],
        ['G', 'V', 'H', 'B', 'S', 'N', 'T', 'Y', 'H', 'O', 'Y', 'N'],
        ['O', 'V', 'K', 'M', 'I', 'S', 'X', 'G', 'T', 'O', 'M', 'A'],
        ['H', 'A', 'M', 'M', 'T', 'A', 'N', 'C', 'N', 'S', 'U', 'W'],
        ['O', 'A', 'R', 'L', 'K', 'S', 'L', 'C', 'A', 'P', 'S', 'U'],
        ['L', 'E', 'V', 'G', 'D', 'D', 'M', 'Z', 'Q', 'S', 'V', 'B'],
        ['G', 'R', 'P', 'X', 'L', 'A', 'Y', 'K', 'E', 'P', 'F', 'O']
      ],
      wordLocations: [
        { word: 'GERMINATION', startRow: 11, startCol: 0, endRow: 1, endCol: 10 },
        { word: 'OVIDUCT', startRow: 7, startCol: 0, endRow: 1, endCol: 6 },
        { word: 'ANTHER', startRow: 9, startCol: 8, endRow: 4, endCol: 8 },
        { word: 'STIGMA', startRow: 6, startCol: 4, endRow: 1, endCol: 9 }
      ]
    }
  },

  // B15
  {
    id: 'b15-organisms-environment',
    code: 'B15',
    title: 'Organisms and Environment',
    subject: 'Biology',
    grade: '10',
    description: 'Energy flow (Sun input), Food chains & Food webs, Producers, Consumers (primary, secondary, tertiary), Herbivores, Carnivores, Decomposers, and Carbon cycle.',
    lessonPlan: {
      id: 'lp-b15',
      topicTitle: 'B15: Ecosystem Energy Flow & Carbon Cycle',
      syllabusCode: '0653 B15.1 - B15.3',
      durationMinutes: 50,
      objectives: [
        'State that the Sun is the principal source of energy input to biological systems.',
        'Construct and interpret food chains and food webs.',
        'Define producer, consumer, herbivore, carnivore, decomposer.',
        'Describe the carbon cycle: photosynthesis, respiration, feeding, decomposition, fossil fuel formation, combustion.'
      ],
      keyVocabulary: ['Producer', 'Consumer', 'Herbivore', 'Carnivore', 'Decomposer', 'Food web', 'Carbon cycle', 'Combustion'],
      starterHook: 'Construct an interconnected food web of an African savanna. What happens to the lion population if disease wipes out zebras?',
      mainActivities: [
        'Building carbon cycle flow diagrams indicating atmospheric CO2 pools and biological transfer processes.',
        'Analyzing overharvesting impacts on marine food webs.'
      ],
      practicalActivity: {
        title: 'Modeling Carbon Cycle Exchanges using Chemical Indicators',
        apparatus: ['Boiling tubes', 'Hydrogencarbonate indicator', 'Elodea pondweed', 'Water snails', 'Light source'],
        procedure: [
          'Set up Tube 1 (Pondweed + Light), Tube 2 (Snail + Light), Tube 3 (Pondweed + Snail + Light).',
          'Observe color changes (Yellow = CO2 produced by respiration; Purple = CO2 removed by photosynthesis).'
        ],
        safetyPrecautions: ['Handle living organisms with care.']
      },
      plenaryCheck: [
        'State two processes that remove CO2 from or add CO2 to the atmosphere.',
        'Why are food chains usually limited to 4 or 5 trophic steps?'
      ]
    },
    topicSummary: {
      id: 'ts-b15',
      title: 'Organisms & Environment Summary (0653 B15)',
      syllabusCode: '0653 B15.1 - B15.3',
      subject: 'Biology',
      grade: '10',
      overview: 'Energy flows unidirectionally from the Sun through producers and consumers, while nutrients like carbon cycle continuously.',
      keyPoints: [
        {
          heading: '1. Food Chains & Trophic Roles',
          bullets: [
            'Sun = Principal energy source.',
            'Producer: Organism making organic nutrients using sunlight (Photosynthesis).',
            'Primary Consumer (Herbivore): Eats producers.',
            'Secondary/Tertiary Consumer (Carnivore): Eats other animals.',
            'Decomposer: Gets energy from dead organic matter.'
          ]
        },
        {
          heading: '2. The Carbon Cycle',
          bullets: [
            'CO2 Removal: Photosynthesis by green plants.',
            'CO2 Release: Respiration (plants, animals, decomposers) and Combustion of fossil fuels.'
          ]
        }
      ],
      examTips: [
        'In food chains, arrows indicate the direction of ENERGY TRANSFER, pointing from organism eaten TO organism consuming it!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b15-mcq1',
        question: 'Which process is the ONLY natural mechanism that removes carbon dioxide from the atmosphere in the carbon cycle?',
        options: [
          'Photosynthesis',
          'Respiration',
          'Decomposition',
          'Combustion'
        ],
        correctAnswer: 0,
        explanation: 'Photosynthesis absorbs atmospheric carbon dioxide to synthesize glucose carbohydrates.',
        pastPaperRef: 'Cambridge 0653 B15.3 Q1'
      },
      {
        id: 'b15-mcq2',
        question: 'What do arrows in a food web diagram represent?',
        options: [
          'Transfer of energy from one organism to the next',
          'Movement of organisms between habitats',
          'Increasing body mass of predators',
          'Population growth rates'
        ],
        correctAnswer: 0,
        explanation: 'Arrows show the flow of energy and biomass passing from food source to consumer.',
        pastPaperRef: 'Cambridge 0653 B15.2 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b15-fb1',
        sentence: 'An organism that manufactures its own organic nutrients using sunlight is called a _____.',
        answers: ['producer'],
        hints: ['Green plants']
      },
      {
        id: 'b15-fb2',
        sentence: 'The principal source of energy input to almost all biological systems is the _____.',
        answers: ['sun'],
        hints: ['Solar star']
      }
    ],
    structuredWorksheet: {
      id: 'b15-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'Figure 7.1 shows a woodland food web comprising oak trees, caterpillars, thrushes, hawks, and fungi.',
      subQuestions: [
        {
          subId: 'b15-sq1',
          partLabel: '(a)',
          prompt: 'Name the producer and a secondary consumer in this food web.',
          marks: 2,
          sampleAnswer: 'Producer: Oak tree. Secondary consumer: Thrush.',
          markSchemePoints: ['Oak tree', 'Thrush']
        },
        {
          subId: 'b15-sq2',
          partLabel: '(b)',
          prompt: 'Describe the role of fungi as decomposers in the carbon cycle.',
          marks: 2,
          sampleAnswer: 'Fungi break down dead organic matter and animal waste, releasing carbon dioxide back into the atmosphere via cellular respiration.',
          markSchemePoints: [
            'Breaks down dead organic matter / waste',
            'Releases CO2 by respiration'
          ]
        },
        {
          subId: 'b15-sq3',
          partLabel: '(c)',
          prompt: 'State the process by which fossil fuels release carbon dioxide.',
          marks: 1,
          sampleAnswer: 'Combustion (burning).',
          markSchemePoints: ['Combustion / burning']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b15',
    title: 'B15: Ecosystems Crossword',
    gridSize: { rows: 12, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Organism making organic nutrients via photosynthesis', answer: 'PRODUCER', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Animal eating only plants', answer: 'HERBIVORE', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Burning of fuels releasing CO2', answer: 'COMBUSTION', row: 1, col: 6 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b15',
      title: 'B15: Ecosystems Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'PRODUCER', clue: 'Photosynthetic autotroph' },
        { word: 'CARNIVORE', clue: 'Meat eating consumer' },
        { word: 'DECOMPOSER', clue: 'Organism digesting dead waste' },
        { word: 'COMBUSTION', clue: 'Fuel burning process' }
      ],
      grid: [
        ['D', 'Q', 'C', 'A', 'R', 'N', 'I', 'V', 'O', 'R', 'E', 'B'],
        ['W', 'L', 'J', 'D', 'Q', 'I', 'J', 'G', 'T', 'H', 'U', 'G'],
        ['V', 'D', 'S', 'M', 'X', 'R', 'O', 'I', 'Z', 'D', 'T', 'N'],
        ['D', 'E', 'C', 'O', 'M', 'P', 'O', 'S', 'E', 'R', 'O', 'L'],
        ['Q', 'M', 'B', 'P', 'T', 'P', 'O', 'V', 'P', 'I', 'D', 'V'],
        ['F', 'I', 'Z', 'N', 'Y', 'L', 'P', 'R', 'T', 'R', 'W', 'T'],
        ['Z', 'B', 'Y', 'D', 'Y', 'S', 'O', 'S', 'O', 'W', 'P', 'V'],
        ['W', 'D', 'A', 'U', 'N', 'D', 'U', 'O', 'V', 'J', 'S', 'H'],
        ['S', 'V', 'X', 'B', 'U', 'B', 'E', 'D', 'M', 'A', 'H', 'A'],
        ['B', 'D', 'A', 'C', 'M', 'V', 'P', 'S', 'P', 'R', 'Q', 'F'],
        ['S', 'F', 'E', 'O', 'Y', 'R', 'T', 'P', 'L', 'A', 'Y', 'R'],
        ['R', 'R', 'C', 'B', 'Y', 'P', 'J', 'H', 'Z', 'X', 'V', 'J']
      ],
      wordLocations: [
        { word: 'DECOMPOSER', startRow: 3, startCol: 0, endRow: 3, endCol: 9 },
        { word: 'COMBUSTION', startRow: 11, startCol: 2, endRow: 2, endCol: 11 },
        { word: 'CARNIVORE', startRow: 0, startCol: 2, endRow: 0, endCol: 10 },
        { word: 'PRODUCER', startRow: 4, startCol: 8, endRow: 11, endCol: 1 }
      ]
    }
  },

  // B16
  {
    id: 'b16-human-influences',
    code: 'B16',
    title: 'Human Influences on Ecosystems',
    subject: 'Biology',
    grade: '10',
    description: 'Habitat destruction, Deforestation undesirable effects, Biodiversity loss, Endangered species, and Conservation strategies (protected habitats, seed banks, captive breeding).',
    lessonPlan: {
      id: 'lp-b16',
      topicTitle: 'B16: Deforestation, Biodiversity & Conservation',
      syllabusCode: '0653 B16.1 - B16.2',
      durationMinutes: 50,
      objectives: [
        'Define ecosystem and biodiversity (number of different species in an area).',
        'Describe reasons for habitat destruction: housing, crop/livestock production, natural resource extraction, pollution.',
        'Explain undesirable effects of deforestation: reduced biodiversity, extinction, soil erosion, flooding, CO2 increase.',
        'Describe conservation methods: habitat protection, education, captive breeding programmes, seed banks.'
      ],
      keyVocabulary: ['Ecosystem', 'Biodiversity', 'Deforestation', 'Extinction', 'Soil erosion', 'Conservation', 'Seed bank', 'Captive breeding'],
      starterHook: 'Display satellite imagery of Amazon rainforest loss over 20 years. Discuss consequences for global climate and biodiversity.',
      mainActivities: [
        'Evaluating rainforest clearance case studies.',
        'Conservation strategy matrix comparing habitat reserves vs seed banks vs captive breeding.'
      ],
      practicalActivity: {
        title: 'Surveying Plant Species Biodiversity using Quadrat Sampling',
        apparatus: ['1m x 1m Quadrat frames', 'Identification keys', 'Tape measures'],
        procedure: [
          'Randomly throw 1m2 quadrats in mown field vs untended meadow.',
          'Count number of different plant species (species richness) in each area to compare biodiversity indices.'
        ],
        safetyPrecautions: ['Wash hands after handling soil and plants.']
      },
      plenaryCheck: [
        'State three undesirable effects of deforestation.',
        'Explain how seed banks contribute to species conservation.'
      ]
    },
    topicSummary: {
      id: 'ts-b16',
      title: 'Human Influences Summary (0653 B16)',
      syllabusCode: '0653 B16.1 - B16.2',
      subject: 'Biology',
      grade: '10',
      overview: 'Human activities threaten global biodiversity through habitat destruction, but conservation strategies aim to preserve endangered species.',
      keyPoints: [
        {
          heading: '1. Deforestation Consequences',
          bullets: [
            'Reduction in Biodiversity & Extinction of species.',
            'Loss of Soil: Tree roots bind soil; clearing causes topsoil erosion by rain.',
            'Flooding: Absence of trees reduces water absorption.',
            'Increased Atmospheric CO2: Less photosynthesis to absorb CO2, and burning trees releases stored carbon.'
          ]
        },
        {
          heading: '2. Conservation Methods',
          bullets: [
            'Monitoring & Protecting Species/Habitats (Nature reserves).',
            'Education.',
            'Captive Breeding Programmes (Zoos/wildlife parks).',
            'Seed Banks (Storing dormant seeds in cold conditions to preserve plant genetic diversity).'
          ]
        }
      ],
      examTips: [
        'Biodiversity is defined specifically as the NUMBER OF DIFFERENT SPECIES in an area!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b16-mcq1',
        question: 'Which effect is an undesirable consequence of large-scale deforestation?',
        options: [
          'Increased soil erosion, flooding, and atmospheric carbon dioxide',
          'Increased biodiversity and new habitat formation',
          'Decreased atmospheric carbon dioxide due to higher grass growth',
          'Increased soil fertility due to wood ash'
        ],
        correctAnswer: 0,
        explanation: 'Trees bind soil and absorb CO2; removing them causes soil washing, flooding, and elevated greenhouse CO2 levels.',
        pastPaperRef: 'Cambridge 0653 B16.1 Q1'
      },
      {
        id: 'b16-mcq2',
        question: 'How do seed banks conserve endangered plant species?',
        options: [
          'Store dormant seeds under cool, dry conditions to preserve genetic material for future reintroduction',
          'Genetically modify seeds to make them immune to pesticides',
          'Burn adult trees to force seeds to germinate faster',
          'Convert plant seeds into synthetic protein food'
        ],
        correctAnswer: 0,
        explanation: 'Seed banks store dry seeds at low temperatures, keeping them viable for decades to safeguard against extinction.',
        pastPaperRef: 'Cambridge 0653 B16.2 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b16-fb1',
        sentence: 'Biodiversity is defined as the number of different _____ that live in an area.',
        answers: ['species'],
        hints: ['Taxonomic group']
      },
      {
        id: 'b16-fb2',
        sentence: 'Trees prevent soil _____ because their roots bind topsoil particles together against rainfall.',
        answers: ['erosion'],
        hints: ['Washing away of soil']
      }
    ],
    structuredWorksheet: {
      id: 'b16-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'Large areas of tropical rainforest are cleared annually for cattle ranching and palm oil plantations.',
      subQuestions: [
        {
          subId: 'b16-sq1',
          partLabel: '(a)',
          prompt: 'Define the term "biodiversity".',
          marks: 1,
          sampleAnswer: 'The number of different species that live in an area.',
          markSchemePoints: ['Number of different species in an area']
        },
        {
          subId: 'b16-sq2',
          partLabel: '(b)',
          prompt: 'Explain how deforestation leads to an increase in atmospheric carbon dioxide levels.',
          marks: 2,
          sampleAnswer: 'Fewer trees remain to absorb carbon dioxide by photosynthesis, and burning or decaying cut trees releases stored carbon into the atmosphere.',
          markSchemePoints: [
            'Less carbon dioxide absorbed by photosynthesis',
            'Burning / decay of trees releases stored carbon'
          ]
        },
        {
          subId: 'b16-sq3',
          partLabel: '(c)',
          prompt: 'State two methods used to conserve endangered animal species.',
          marks: 2,
          sampleAnswer: '1. Captive breeding programmes in zoos. 2. Legal protection of natural habitats and wildlife reserves.',
          markSchemePoints: [
            'Captive breeding programmes',
            'Habitat protection / nature reserves / education'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b16',
    title: 'B16: Human Influences Crossword',
    gridSize: { rows: 10, cols: 14 },
    clues: [
      { number: 1, direction: 'across', clue: 'Clearing of forests and trees', answer: 'DEFORESTATION', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Number of different species in area', answer: 'BIODIVERSITY', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Facility storing seeds at low temperature', answer: 'SEEDBANK', row: 0, col: 6 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b16',
      title: 'B16: Conservation Word Search',
      gridSize: { rows: 13, cols: 13 },
      words: [
        { word: 'ECOSYSTEM', clue: 'Community interacting with environment' },
        { word: 'EXTINCTION', clue: 'Complete disappearance of species' },
        { word: 'CONSERVATION', clue: 'Protecting natural species' },
        { word: 'EROSION', clue: 'Washing away of topsoil' }
      ],
      grid: [
        ['M', 'Z', 'Y', 'E', 'I', 'H', 'J', 'D', 'N', 'E', 'D', 'F', 'M'],
        ['P', 'I', 'N', 'O', 'I', 'S', 'O', 'R', 'E', 'T', 'X', 'I', 'N'],
        ['L', 'E', 'G', 'V', 'R', 'D', 'W', 'S', 'B', 'B', 'C', 'O', 'Y'],
        ['N', 'V', 'D', 'E', 'X', 'T', 'I', 'N', 'C', 'T', 'I', 'O', 'N'],
        ['M', 'P', 'H', 'D', 'R', 'V', 'W', 'E', 'D', 'T', 'T', 'L', 'M'],
        ['K', 'T', 'E', 'I', 'C', 'Z', 'G', 'S', 'A', 'X', 'O', 'E', 'K'],
        ['U', 'E', 'A', 'M', 'U', 'A', 'A', 'V', 'D', 'A', 'T', 'C', 'M'],
        ['P', 'A', 'S', 'T', 'Z', 'H', 'R', 'Y', 'S', 'S', 'J', 'M', 'H'],
        ['E', 'M', 'K', 'C', 'I', 'E', 'Y', 'F', 'Y', 'F', 'V', 'S', 'A'],
        ['N', 'X', 'T', 'Z', 'S', 'I', 'W', 'S', 'Y', 'A', 'U', 'E', 'V'],
        ['W', 'X', 'B', 'N', 'C', 'E', 'O', 'Y', 'F', 'F', 'S', 'E', 'K'],
        ['V', 'S', 'O', 'B', 'M', 'C', 'I', 'T', 'X', 'S', 'F', 'K', 'H'],
        ['Y', 'C', 'J', 'J', 'E', 'E', 'H', 'L', 'D', 'Q', 'Z', 'X', 'H']
      ],
      wordLocations: [
        { word: 'CONSERVATION', startRow: 12, startCol: 1, endRow: 1, endCol: 12 },
        { word: 'EXTINCTION', startRow: 3, startCol: 3, endRow: 3, endCol: 12 },
        { word: 'ECOSYSTEM', startRow: 12, startCol: 4, endRow: 4, endCol: 12 },
        { word: 'EROSION', startRow: 1, startCol: 8, endRow: 1, endCol: 2 }
      ]
    }
  }
];
