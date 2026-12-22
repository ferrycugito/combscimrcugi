import { TopicModule } from '../types';

export const GRADE_9_BIOLOGY_TOPICS: TopicModule[] = [
  // B1
  {
    id: 'b1-characteristics',
    code: 'B1',
    title: 'Characteristics of Living Organisms',
    subject: 'Biology',
    grade: '9',
    description: 'Definitions of Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, and Nutrition (MRS GREN).',
    lessonPlan: {
      id: 'lp-b1',
      topicTitle: 'B1: Characteristics of Living Organisms',
      syllabusCode: '0653 B1.1',
      durationMinutes: 45,
      objectives: [
        'Define the seven characteristics of living organisms using MRS GREN.',
        'Apply definitions of respiration, excretion, and sensitivity to biological contexts.',
        'Distinguish between growth (increase in dry mass) and simple swelling.'
      ],
      keyVocabulary: ['Movement', 'Respiration', 'Sensitivity', 'Growth', 'Reproduction', 'Excretion', 'Nutrition', 'Metabolism', 'Dry mass'],
      starterHook: 'Show yeast, a mechanical robot, and a growing crystal. Ask students to identify which are truly alive using scientific criteria.',
      mainActivities: [
        'Interactive card-sort activity matching biological terms to Cambridge definitions.',
        'Group discussion: Contrast Respiration (cellular energy release) vs Breathing (ventilation).',
        'Analysis of specimen data demonstrating dry mass measurement during seed germination.'
      ],
      practicalActivity: {
        title: 'Investigating Respiration in Germinating Seeds vs Boiled Seeds',
        apparatus: ['Thermos flasks', 'Germinating seeds', 'Boiled seeds', 'Thermometers', 'Cotton wool'],
        procedure: [
          'Place germinating seeds in Flask A and cooled boiled seeds in Flask B.',
          'Insert thermometers through cotton wool plugs.',
          'Record temperature changes over 24 hours to prove energy release by active metabolism.'
        ],
        safetyPrecautions: ['Wash hands after handling plant seeds.', 'Handle glass thermometers with care.']
      },
      plenaryCheck: [
        'What is the difference between excretion and egestion?',
        'Define growth in terms of cell size and dry mass.'
      ]
    },
    topicSummary: {
      id: 'ts-b1',
      title: 'Characteristics of Living Organisms (MRS GREN)',
      syllabusCode: '0653 B1.1',
      subject: 'Biology',
      grade: '9',
      overview: 'All living organisms share seven fundamental characteristics. Cambridge IGCSE 0653 requires precise definitions for each process.',
      keyPoints: [
        {
          heading: '1. The 7 Life Processes (MRS GREN)',
          bullets: [
            'Movement: An action by an organism causing a change of position or place.',
            'Respiration: Chemical reactions in cells that break down nutrient molecules and release energy for metabolism.',
            'Sensitivity: Ability to detect and respond to changes in the internal or external environment.',
            'Growth: A permanent increase in size and dry mass by an increase in cell number or cell size.',
            'Reproduction: Processes that make more of the same kind of organism.',
            'Excretion: Removal of waste products of metabolism and substances in excess of requirements.',
            'Nutrition: Taking in of materials for energy, growth and development.'
          ]
        },
        {
          heading: '2. Key Cambridge Exam Distinctions',
          bullets: [
            'Respiration is NOT breathing! Respiration is a cellular chemical reaction that releases energy.',
            'Excretion removes metabolic wastes (e.g. urea, CO2). Egestion removes undigested food as faeces.',
            'Dry mass refers to the mass of an organism after all water has been removed by gentle heating.'
          ]
        }
      ],
      examTips: [
        'Memorize the exact phrasing for Respiration ("chemical reactions in cells that break down nutrient molecules and release energy").',
        'When asked for characteristics, ensure you state "Sensitivity" rather than just "feeling" or "reacting".'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b1-mcq1',
        question: 'Which statement correctly defines respiration in living organisms?',
        options: [
          'The mechanism of inhaling oxygen into the lungs',
          'Chemical reactions in cells that break down nutrient molecules to release energy for metabolism',
          'The absorption of glucose from the digestive tract into the bloodstream',
          'The elimination of carbon dioxide during exhalation'
        ],
        correctAnswer: 1,
        explanation: 'Respiration is defined as chemical reactions inside cells that break down nutrient molecules (like glucose) to release energy for cellular processes.',
        pastPaperRef: 'Cambridge 0653 B1.1 Q1'
      },
      {
        id: 'b1-mcq2',
        question: 'Which row lists processes that are ALL characteristics of living organisms?',
        options: [
          'Ingestion, movement, reproduction, sensitivity',
          'Breathing, digestion, growth, excretion',
          'Movement, respiration, growth, excretion',
          'Decomposition, nutrition, sensitivity, reproduction'
        ],
        correctAnswer: 2,
        explanation: 'Movement, respiration, growth, and excretion are part of the standard 7 characteristics (MRS GREN).',
        pastPaperRef: 'Cambridge 0653 B1.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b1-fb1',
        sentence: 'Respiration is the chemical reaction in cells that breaks down nutrient molecules and releases _____ for metabolic processes.',
        answers: ['energy'],
        hints: ['What cellular process currency is released?']
      },
      {
        id: 'b1-fb2',
        sentence: 'Growth is defined as a permanent increase in size and _____ mass by an increase in cell number or cell size.',
        answers: ['dry'],
        hints: ['Mass after water removal']
      }
    ],
    structuredWorksheet: {
      id: 'b1-struct1',
      questionNumber: 'Question 1',
      totalMarks: 5,
      context: 'A student observes a plant shoot turning towards a light source and a human shivering in a cold room.',
      subQuestions: [
        {
          subId: 'b1-sq1',
          partLabel: '(a)',
          prompt: 'State the characteristic of living organisms demonstrated by both the plant shoot and the human in this observation.',
          marks: 1,
          sampleAnswer: 'Sensitivity',
          markSchemePoints: ['Sensitivity / response to stimulus']
        },
        {
          subId: 'b1-sq2',
          partLabel: '(b)',
          prompt: 'Explain the difference between excretion and egestion.',
          marks: 2,
          sampleAnswer: 'Excretion is the removal of metabolic waste products produced inside cells (e.g. carbon dioxide, urea). Egestion is the removal of undigested food material that passed through the digestive system without entering cells.',
          markSchemePoints: [
            'Excretion removes metabolic waste / products of cell reactions',
            'Egestion removes undigested food / faeces from alimentary canal'
          ]
        },
        {
          subId: 'b1-sq3',
          partLabel: '(c)',
          prompt: 'State why measuring "dry mass" is a more reliable indicator of plant growth than measuring "fresh mass".',
          marks: 2,
          sampleAnswer: 'Fresh mass fluctuates depending on the water content and water uptake of the plant, whereas dry mass measures the actual organic biological matter synthesized.',
          markSchemePoints: [
            'Fresh mass changes with water content / hydration level',
            'Dry mass measures actual organic matter / cell biomass synthesized'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b1',
    title: 'B1: Life Processes Crossword',
    gridSize: { rows: 12, cols: 12 },
    clues: [
      { number: 1, direction: 'across', clue: 'Chemical process in cells releasing energy from nutrients', answer: 'RESPIRATION', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Removal of metabolic waste from the body', answer: 'EXCRETION', row: 0, col: 1 },
      { number: 3, direction: 'down', clue: 'Detecting and responding to changes in environment', answer: 'SENSITIVITY', row: 0, col: 2 },
      { number: 4, direction: 'down', clue: 'Taking in nutrients for growth and development', answer: 'NUTRITION', row: 0, col: 10 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b1',
      title: 'B1: Characteristics Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'GREN', clue: 'Part of the famous mnemonic for life processes' },
        { word: 'GROWTH', clue: 'Permanent increase in dry mass and cell size' },
        { word: 'EXCRETION', clue: 'Removal of metabolic toxic wastes' },
        { word: 'ENZYME', clue: 'Biological catalyst in metabolic reactions' }
      ],
      grid: [
        ['L', 'L', 'F', 'M', 'G', 'G', 'C', 'R', 'C', 'M', 'R', 'T'],
        ['C', 'S', 'O', 'C', 'N', 'R', 'P', 'B', 'Y', 'V', 'N', 'B'],
        ['Y', 'T', 'M', 'H', 'O', 'E', 'O', 'M', 'C', 'I', 'C', 'D'],
        ['H', 'U', 'U', 'O', 'I', 'N', 'P', 'W', 'Y', 'E', 'Y', 'F'],
        ['H', 'E', 'U', 'E', 'T', 'X', 'A', 'N', 'T', 'J', 'W', 'C'],
        ['Z', 'P', 'M', 'N', 'E', 'V', 'Y', 'V', 'B', 'H', 'Z', 'N'],
        ['A', 'V', 'K', 'E', 'R', 'W', 'L', 'C', 'S', 'O', 'C', 'E'],
        ['H', 'V', 'D', 'G', 'C', 'W', 'J', 'T', 'O', 'U', 'M', 'L'],
        ['I', 'G', 'Y', 'U', 'X', 'D', 'I', 'S', 'Q', 'Y', 'U', 'P'],
        ['S', 'C', 'Q', 'J', 'E', 'E', 'F', 'O', 'Z', 'R', 'F', 'U'],
        ['Y', 'E', 'Y', 'L', 'Y', 'U', 'Z', 'N', 'F', 'F', 'P', 'E'],
        ['I', 'G', 'B', 'Q', 'J', 'M', 'E', 'Q', 'Y', 'R', 'D', 'T']
      ],
      wordLocations: [
        { word: 'EXCRETION', startRow: 9, startCol: 4, endRow: 1, endCol: 4 },
        { word: 'GROWTH', startRow: 0, startCol: 4, endRow: 5, endCol: 9 },
        { word: 'ENZYME', startRow: 11, startCol: 6, endRow: 6, endCol: 11 },
        { word: 'GREN', startRow: 0, startCol: 5, endRow: 3, endCol: 5 }
      ]
    }
  },

  // B2
  {
    id: 'b2-cells',
    code: 'B2',
    title: 'Cell Structure & Size of Specimens',
    subject: 'Biology',
    grade: '9',
    description: 'Plant, Animal, and Bacterial cells (plasmids, circular DNA), specialized cells, and magnification formula M = I / A.',
    lessonPlan: {
      id: 'lp-b2',
      topicTitle: 'B2: Cell Structure & Magnification Calculations',
      syllabusCode: '0653 B2.1 - B2.2',
      durationMinutes: 60,
      objectives: [
        'Identify cell wall, membrane, cytoplasm, nucleus, chloroplasts, ribosomes, mitochondria, and vacuoles.',
        'Describe bacterial cell structures (circular DNA, plasmids, cell wall).',
        'State functions of specialized cells: root hair (absorption), palisade mesophyll (photosynthesis), red blood cell (oxygen transport).',
        'Calculate magnification and actual size using M = I / A (converting mm to µm).'
      ],
      keyVocabulary: ['Cytoplasm', 'Nucleus', 'Chloroplast', 'Mitochondria', 'Ribosome', 'Plasmid', 'Vacuole', 'Magnification', 'Micrometer'],
      starterHook: 'Show photomicrographs of plant mesophyll, human red blood cells, and E. coli. Compare sizes and organelle features.',
      mainActivities: [
        'Microscope lab drawing onion epidermal cells and cheek epithelial cells.',
        'Magnification triangle practice (I = M x A, A = I / M, M = I / A) converting mm to µm (1 mm = 1000 µm).'
      ],
      practicalActivity: {
        title: 'Preparing Light Microscope Slides of Plant Cells',
        apparatus: ['Light microscope', 'Onion bulb', 'Forceps', 'Iodine solution', 'Glass slides', 'Coverslips'],
        procedure: [
          'Peel thin epidermal tissue layer from onion using forceps.',
          'Place flat on slide, add 2 drops of iodine stain, lower coverslip gently at 45 degree angle to avoid air bubbles.',
          'Observe under 100x and 400x magnification; draw labeled biological diagram.'
        ],
        safetyPrecautions: ['Iodine stains skin and clothes; wear safety goggles and gloves.']
      },
      plenaryCheck: [
        'Calculate actual size if Image size is 30 mm and Magnification is x500.',
        'Which cell structures are present in plant cells but absent in animal cells?'
      ]
    },
    topicSummary: {
      id: 'ts-b2',
      title: 'Cell Structure & Magnification (0653 B2)',
      syllabusCode: '0653 B2.1 - B2.2',
      subject: 'Biology',
      grade: '9',
      overview: 'Cells are the fundamental units of life. Plant, animal, and bacterial cells have distinct structural features and specialized functions.',
      keyPoints: [
        {
          heading: '1. Plant vs Animal vs Bacterial Cells',
          bullets: [
            'Plant Cell Features: Cell wall (cellulose), cell membrane, cytoplasm, nucleus, chloroplasts, mitochondria, ribosomes, large permanent vacuole.',
            'Animal Cell Features: Cell membrane, cytoplasm, nucleus, mitochondria, ribosomes (NO cell wall, NO chloroplasts, NO permanent large vacuole).',
            'Bacterial Cell Features: Cell wall (non-cellulose), cell membrane, cytoplasm, ribosomes, circular DNA loop, plasmids (NO nucleus, NO mitochondria).'
          ]
        },
        {
          heading: '2. Specialized Cells',
          bullets: [
            'Root Hair Cell: Long extension provides large surface area for water and ion absorption.',
            'Palisade Mesophyll Cell: Tightly packed with numerous chloroplasts for maximum light absorption in photosynthesis.',
            'Red Blood Cell: Biconcave disc without a nucleus, filled with hemoglobin for oxygen transport.'
          ]
        },
        {
          heading: '3. Magnification Formula',
          bullets: [
            'Magnification (M) = Image Size (I) / Actual Size (A)',
            'Unit Conversion: 1 millimeter (mm) = 1000 micrometers (μm).'
          ]
        }
      ],
      formulasAndEquations: [
        {
          name: 'Magnification Formula',
          formula: 'M = I / A',
          units: 'M (no units), I (mm or μm), A (mm or μm)',
          explanation: 'Always ensure Image Size (I) and Actual Size (A) are in the SAME units before dividing!'
        }
      ],
      examTips: [
        'Always measure Image Size in millimeters (mm) with a ruler first.',
        'To convert mm to μm, multiply by 1000.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b2-mcq1',
        question: 'Which organelle is responsible for aerobic respiration in plant and animal cells?',
        options: [
          'Chloroplast',
          'Ribosome',
          'Mitochondrion',
          'Vacuole'
        ],
        correctAnswer: 2,
        explanation: 'Mitochondria are the sites of aerobic respiration where glucose is broken down with oxygen to release energy.',
        pastPaperRef: 'Cambridge 0653 B2.1 Q1'
      },
      {
        id: 'b2-mcq2',
        question: 'A cell image measures 12 mm across under a microscope. If the magnification is x400, what is the actual size of the cell in micrometers (μm)?',
        options: [
          '30 μm',
          '3 μm',
          '300 μm',
          '0.03 μm'
        ],
        correctAnswer: 0,
        explanation: 'A = I / M = 12 mm / 400 = 0.03 mm. Convert to μm: 0.03 mm * 1000 = 30 μm.',
        pastPaperRef: 'Cambridge 0653 B2.2 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b2-fb1',
        sentence: 'Bacterial cells lack a membrane-bound nucleus and store genetic material as a circular DNA loop and small rings called _____.',
        answers: ['plasmids'],
        hints: ['Small extra circular DNA rings']
      },
      {
        id: 'b2-fb2',
        sentence: 'To calculate actual size from a micrograph, divide the image size by the _____.',
        answers: ['magnification'],
        hints: ['M in the IAM formula']
      }
    ],
    structuredWorksheet: {
      id: 'b2-struct1',
      questionNumber: 'Question 2',
      totalMarks: 6,
      context: 'Figure 1.1 shows a diagram of a plant palisade mesophyll cell.',
      subQuestions: [
        {
          subId: 'b2-sq1',
          partLabel: '(a)',
          prompt: 'Identify the structures in a plant cell that control entry/exit of substances and provide cell support.',
          marks: 2,
          sampleAnswer: 'Cell membrane controls movement of substances. Cell wall / cell sap vacuole provides support.',
          markSchemePoints: ['Cell membrane controls entry/exit', 'Cell wall / Vacuole gives support/turgidity']
        },
        {
          subId: 'b2-sq2',
          partLabel: '(b)',
          prompt: 'State two organelles found in a plant cell that are absent in an animal cell.',
          marks: 2,
          sampleAnswer: '1. Cell wall. 2. Chloroplasts (or large permanent vacuole).',
          markSchemePoints: ['Cell wall', 'Chloroplasts / Permanent vacuole']
        },
        {
          subId: 'b2-sq3',
          partLabel: '(c)',
          prompt: 'A student measures a cell diagram as 45 mm. The actual length is 0.09 mm. Calculate the magnification.',
          marks: 2,
          sampleAnswer: 'M = I / A = 45 / 0.09 = x500.',
          markSchemePoints: ['Working 45 / 0.09', 'x500 or 500']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b2',
    title: 'B2: Cell Organelles Crossword',
    gridSize: { rows: 10, cols: 12 },
    clues: [
      { number: 1, direction: 'across', clue: 'Organelle where photosynthesis occurs', answer: 'CHLOROPLAST', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Site of protein synthesis in all cells', answer: 'RIBOSOME', row: 0, col: 4 },
      { number: 3, direction: 'across', clue: 'Controls cell activities and contains chromosomes', answer: 'NUCLEUS', row: 7, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b2',
      title: 'B2: Cell Structures Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'NUCLEUS', clue: 'Control center of the cell' },
        { word: 'PLASMID', clue: 'Small circular DNA ring in bacteria' },
        { word: 'VACUOLE', clue: 'Contains cell sap in plant cells' },
        { word: 'RIBOSOME', clue: 'Site of protein synthesis' }
      ],
      grid: [
        ['R', 'M', 'M', 'D', 'D', 'H', 'F', 'C', 'F', 'H', 'T', 'H'],
        ['I', 'F', 'E', 'P', 'K', 'W', 'G', 'A', 'P', 'Y', 'Z', 'P'],
        ['B', 'N', 'Z', 'L', 'T', 'U', 'S', 'W', 'B', 'G', 'X', 'L'],
        ['O', 'K', 'V', 'A', 'C', 'U', 'O', 'L', 'E', 'U', 'J', 'B'],
        ['S', 'T', 'U', 'S', 'P', 'X', 'U', 'A', 'H', 'N', 'L', 'T'],
        ['O', 'N', 'G', 'M', 'Y', 'X', 'W', 'O', 'B', 'J', 'N', 'Y'],
        ['M', 'L', 'Q', 'I', 'N', 'U', 'C', 'L', 'E', 'U', 'S', 'Q'],
        ['E', 'N', 'K', 'D', 'U', 'J', 'S', 'F', 'B', 'R', 'V', 'O'],
        ['A', 'U', 'D', 'A', 'D', 'J', 'T', 'E', 'J', 'C', 'V', 'H'],
        ['L', 'V', 'T', 'R', 'M', 'R', 'P', 'B', 'O', 'N', 'N', 'B'],
        ['J', 'K', 'I', 'H', 'X', 'E', 'D', 'F', 'P', 'Z', 'O', 'Z'],
        ['L', 'T', 'Q', 'S', 'P', 'S', 'S', 'J', 'X', 'J', 'X', 'Z']
      ],
      wordLocations: [
        { word: 'RIBOSOME', startRow: 0, startCol: 0, endRow: 7, endCol: 0 },
        { word: 'NUCLEUS', startRow: 6, startCol: 4, endRow: 6, endCol: 10 },
        { word: 'PLASMID', startRow: 1, startCol: 3, endRow: 7, endCol: 3 },
        { word: 'VACUOLE', startRow: 3, startCol: 2, endRow: 3, endCol: 8 }
      ]
    }
  },

  // B3
  {
    id: 'b3-movement-cells',
    code: 'B3',
    title: 'Movement Into and Out of Cells',
    subject: 'Biology',
    grade: '9',
    description: 'Diffusion, Osmosis (water potential, turgidity, plasmolysis), and Active Transport (respiration energy, root hairs).',
    lessonPlan: {
      id: 'lp-b3',
      topicTitle: 'B3: Diffusion, Osmosis & Active Transport',
      syllabusCode: '0653 B3.1 - B3.3',
      durationMinutes: 60,
      objectives: [
        'Define diffusion as net movement of particles down concentration gradient.',
        'Define osmosis as net movement of water molecules through partially permeable membrane down water potential gradient.',
        'Explain turgid, turgor pressure, plasmolysis, and flaccid in plant cells.',
        'Define active transport as particle movement against concentration gradient requiring energy from respiration.'
      ],
      keyVocabulary: ['Diffusion', 'Osmosis', 'Active Transport', 'Water Potential', 'Turgid', 'Plasmolysis', 'Flaccid', 'Partially Permeable'],
      starterHook: 'Place potato cylinders in pure water vs concentrated salt solution. Why does one cylinder become stiff and crunchy while the other turns limp and floppy?',
      mainActivities: [
        'Osmosis potato cylinder mass change investigation.',
        'Venn diagram comparing Diffusion vs Osmosis vs Active Transport (energy requirement, membrane requirement, direction of gradient).'
      ],
      practicalActivity: {
        title: 'Investigating Osmosis using Potato Tissues in Salt Solutions',
        apparatus: ['Cork borer', 'Potato', 'Sucrose/Salt solutions (0%, 5%, 10%, 20%)', 'Boiling tubes', 'Electronic balance'],
        procedure: [
          'Cut potato cylinders to equal 30 mm lengths; blot dry and measure initial mass.',
          'Submerge in different salt concentrations for 30 minutes.',
          'Remove, blot dry, measure final mass and calculate percentage mass change.'
        ],
        safetyPrecautions: ['Take care when using sharp cork borer and scalpels.']
      },
      plenaryCheck: [
        'How does active transport differ from diffusion regarding energy and concentration gradient?',
        'What term describes a plant cell that has lost water and whose cell membrane pulls away from the cell wall?'
      ]
    },
    topicSummary: {
      id: 'ts-b3',
      title: 'Movement Into & Out of Cells (0653 B3)',
      syllabusCode: '0653 B3.1 - B3.3',
      subject: 'Biology',
      grade: '9',
      overview: 'Substances enter and leave cells via passive processes (diffusion, osmosis) or active processes (active transport).',
      keyPoints: [
        {
          heading: '1. Diffusion',
          bullets: [
            'Net movement of particles from region of higher concentration to lower concentration down concentration gradient due to random movement.',
            'Factors influencing rate: Higher surface area, higher temperature, steeper concentration gradient, shorter distance.'
          ]
        },
        {
          heading: '2. Osmosis',
          bullets: [
            'Net movement of water molecules from region of higher water potential (dilute) to lower water potential (concentrated) through partially permeable membrane.',
            'Plant cells in pure water become TURGID (high turgor pressure against cell wall).',
            'Plant cells in concentrated salt solution become FLACCID and undergo PLASMOLYSIS (cell membrane detaches from cell wall).'
          ]
        },
        {
          heading: '3. Active Transport',
          bullets: [
            'Movement of particles through cell membrane from lower concentration to higher concentration (AGAINST concentration gradient).',
            'Requires energy released during cellular RESPIRATION.',
            'Crucial for ion uptake by root hair cells in soil.'
          ]
        }
      ],
      examTips: [
        'Never write "water moves by diffusion" without specifying OSMOSIS and WATER POTENTIAL!',
        'Active transport requires RESPIRATION energy and carrier proteins in the membrane.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b3-mcq1',
        question: 'Which process requires energy from respiration to move mineral ions into root hair cells?',
        options: [
          'Diffusion',
          'Osmosis',
          'Active transport',
          'Transpiration'
        ],
        correctAnswer: 2,
        explanation: 'Active transport moves particles against a concentration gradient using energy released during respiration.',
        pastPaperRef: 'Cambridge 0653 B3.3 Q1'
      },
      {
        id: 'b3-mcq2',
        question: 'What happens to a plant cell placed in a concentrated salt solution?',
        options: [
          'Water enters by osmosis and cell becomes turgid',
          'Water leaves by osmosis and cell becomes plasmolysed',
          'Salt enters by active transport and cell swells',
          'Water leaves by diffusion and cell bursts'
        ],
        correctAnswer: 1,
        explanation: 'Water moves out of the cell down a water potential gradient by osmosis, causing the cytoplasm to shrink away from the cell wall (plasmolysis).',
        pastPaperRef: 'Cambridge 0653 B3.2 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b3-fb1',
        sentence: 'Osmosis is the net movement of _____ molecules through a partially permeable membrane.',
        answers: ['water'],
        hints: ['Liquid solvent of life']
      },
      {
        id: 'b3-fb2',
        sentence: 'Active transport moves substances against a concentration gradient using energy released from _____.',
        answers: ['respiration'],
        hints: ['Cellular energy releasing process']
      }
    ],
    structuredWorksheet: {
      id: 'b3-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'A student places strips of dialysis tubing filled with 10% starch solution into beaker A (water) and beaker B (10% glucose solution).',
      subQuestions: [
        {
          subId: 'b3-sq1',
          partLabel: '(a)',
          prompt: 'Define diffusion according to the IGCSE syllabus.',
          marks: 2,
          sampleAnswer: 'Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration down a concentration gradient as a result of their random movement.',
          markSchemePoints: [
            'Net movement from higher to lower concentration / down concentration gradient',
            'Result of random movement of particles'
          ]
        },
        {
          subId: 'b3-sq2',
          partLabel: '(b)',
          prompt: 'Explain why plant cells do not burst when placed in pure water, whereas red blood cells burst.',
          marks: 2,
          sampleAnswer: 'Plant cells have a strong cellulose cell wall that exerts turgor pressure to withstand internal water pressure. Red blood cells lack a cell wall and burst when water enters by osmosis.',
          markSchemePoints: [
            'Plant cells have a rigid cellulose cell wall',
            'Cell wall withstands turgor pressure / prevents cell membrane bursting'
          ]
        },
        {
          subId: 'b3-sq3',
          partLabel: '(c)',
          prompt: 'State two factors that increase the rate of diffusion across a membrane.',
          marks: 2,
          sampleAnswer: '1. Higher temperature (increases particle kinetic energy). 2. Steeper concentration gradient (or larger surface area).',
          markSchemePoints: ['Higher temperature', 'Steeper concentration gradient / larger surface area']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b3',
    title: 'B3: Cellular Transport Crossword',
    gridSize: { rows: 10, cols: 12 },
    clues: [
      { number: 1, direction: 'across', clue: 'Water movement through partially permeable membrane', answer: 'OSMOSIS', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'State of plant cell swollen with water', answer: 'TURGID', row: 2, col: 0 },
      { number: 3, direction: 'across', clue: 'Shrinking of cytoplasm away from plant cell wall', answer: 'PLASMOLYSIS', row: 4, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b3',
      title: 'B3: Transport Mechanisms Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'DIFFUSION', clue: 'Passive movement down concentration gradient' },
        { word: 'OSMOSIS', clue: 'Water potential movement' },
        { word: 'TURGID', clue: 'Firm and swollen plant cell' },
        { word: 'GRADIENT', clue: 'Difference in concentration between two areas' }
      ],
      grid: [
        ['D', 'J', 'P', 'U', 'C', 'T', 'A', 'K', 'D', 'T', 'X', 'E'],
        ['D', 'P', 'G', 'R', 'A', 'D', 'I', 'E', 'N', 'T', 'F', 'W'],
        ['Q', 'J', 'N', 'Y', 'G', 'Z', 'H', 'U', 'I', 'P', 'R', 'Y'],
        ['F', 'G', 'O', 'Y', 'G', 'S', 'X', 'U', 'P', 'W', 'W', 'L'],
        ['M', 'M', 'I', 'L', 'H', 'N', 'Q', 'N', 'D', 'C', 'L', 'F'],
        ['U', 'O', 'S', 'M', 'O', 'S', 'I', 'S', 'I', 'P', 'E', 'V'],
        ['N', 'O', 'U', 'W', 'G', 'M', 'N', 'M', 'G', 'B', 'U', 'U'],
        ['D', 'C', 'F', 'T', 'F', 'G', 'A', 'J', 'R', 'O', 'Z', 'A'],
        ['A', 'L', 'F', 'B', 'G', 'X', 'T', 'E', 'U', 'D', 'G', 'Y'],
        ['Q', 'Q', 'I', 'S', 'I', 'O', 'Z', 'I', 'T', 'I', 'B', 'R'],
        ['T', 'E', 'D', 'B', 'C', 'Z', 'H', 'R', 'F', 'V', 'F', 'R'],
        ['H', 'T', 'Q', 'U', 'Z', 'Q', 'O', 'Z', 'G', 'T', 'K', 'U']
      ],
      wordLocations: [
        { word: 'DIFFUSION', startRow: 10, startCol: 2, endRow: 2, endCol: 2 },
        { word: 'GRADIENT', startRow: 1, startCol: 2, endRow: 1, endCol: 9 },
        { word: 'OSMOSIS', startRow: 5, startCol: 1, endRow: 5, endCol: 7 },
        { word: 'TURGID', startRow: 9, startCol: 8, endRow: 4, endCol: 8 }
      ]
    }
  },

  // B4
  {
    id: 'b4-biological-molecules',
    code: 'B4',
    title: 'Biological Molecules & Food Tests',
    subject: 'Biology',
    grade: '9',
    description: 'Chemical elements in Carbohydrates, Fats, Proteins, smaller subunits, and qualitative food tests (Iodine, Benedicts, Biuret, Ethanol emulsion).',
    lessonPlan: {
      id: 'lp-b4',
      topicTitle: 'B4: Biological Molecules & Food Tests',
      syllabusCode: '0653 B4.1',
      durationMinutes: 50,
      objectives: [
        'List chemical elements in carbohydrates (C, H, O), fats (C, H, O), and proteins (C, H, O, N).',
        'State smaller subunits: glucose -> starch/glycogen/cellulose, amino acids -> proteins, fatty acids/glycerol -> fats.',
        'Perform food tests: Iodine (starch), Benedicts (reducing sugars), Biuret (proteins), Ethanol emulsion (fats/oils).'
      ],
      keyVocabulary: ['Glucose', 'Starch', 'Glycogen', 'Cellulose', 'Amino acid', 'Fatty acid', 'Glycerol', 'Iodine', 'Benedict', 'Biuret', 'Emulsion'],
      starterHook: 'Show four mystery white food powders. How can chemists and biologists determine which powder contains protein, sugar, starch, or fat?',
      mainActivities: [
        'Hands-on food testing lab testing unknown samples.',
        'Summary table mapping macro-molecule, constituent elements, monomer building block, test reagent, and positive color result.'
      ],
      practicalActivity: {
        title: 'Qualitative Food Testing Lab',
        apparatus: ['Test tubes', 'Iodine solution', 'Benedicts reagent', 'Biuret reagent', 'Ethanol', 'Water bath (80°C)', 'Food samples'],
        procedure: [
          'Starch: Add 2 drops iodine -> Blue-black color positive.',
          'Reducing sugar: Add 2 cm3 Benedicts, heat in 80°C water bath 5 mins -> Brick-red precipitate positive.',
          'Protein: Add 2 cm3 Biuret -> Purple/violet color positive.',
          'Fats: Dissolve in ethanol, pour into water -> Milky-white emulsion positive.'
        ],
        safetyPrecautions: ['Benedict heating requires water bath; never heat test tube directly over flame.', 'Ethanol is highly flammable; keep away from open flames.']
      },
      plenaryCheck: [
        'Which chemical element is present in proteins but absent in carbohydrates and fats?',
        'What color change indicates a positive Benedicts test for reducing sugar?'
      ]
    },
    topicSummary: {
      id: 'ts-b4',
      title: 'Biological Molecules Summary (0653 B4)',
      syllabusCode: '0653 B4.1',
      subject: 'Biology',
      grade: '9',
      overview: 'Living organisms consist of organic molecules made from carbon, hydrogen, oxygen, and nitrogen building blocks.',
      keyPoints: [
        {
          heading: '1. Macromolecules & Building Blocks',
          bullets: [
            'Carbohydrates: Contain C, H, O. Built from glucose simple sugars. Large polymers include starch, glycogen, and cellulose.',
            'Proteins: Contain C, H, O, N. Built from amino acid monomers.',
            'Fats & Oils (Lipids): Contain C, H, O. Built from 1 glycerol and 3 fatty acid molecules.'
          ]
        },
        {
          heading: '2. Four Cambridge Food Tests',
          bullets: [
            'Starch Test: Add Iodine solution. Positive result = Blue-black color (Negative = Yellow-brown).',
            'Reducing Sugar Test: Add Benedicts solution and HEAT in water bath. Positive result = Green -> Yellow -> Brick-red precipitate (Negative = Blue).',
            'Protein Test: Add Biuret reagent. Positive result = Purple/Violet color (Negative = Blue).',
            'Fats/Lipids Test: Ethanol Emulsion test (dissolve sample in ethanol, pour filtrate into water). Positive result = Cloudy/Milky-white emulsion (Negative = Clear).'
          ]
        }
      ],
      examTips: [
        'Always state "HEAT" in a hot water bath when describing the Benedicts test for reducing sugars!',
        'Nitrogen (N) is the key element unique to proteins compared to carbohydrates and lipids.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b4-mcq1',
        question: 'Which reagent and condition are required to test for reducing sugars like glucose?',
        options: [
          'Iodine solution at room temperature',
          'Benedicts solution heated in a water bath',
          'Biuret reagent shaken vigorously',
          'Ethanol added to cold water'
        ],
        correctAnswer: 1,
        explanation: 'Benedicts reagent requires heating in a hot water bath to produce a brick-red precipitate with reducing sugars.',
        pastPaperRef: 'Cambridge 0653 B4.1 Q1'
      },
      {
        id: 'b4-mcq2',
        question: 'Which chemical elements are present in proteins but NOT in carbohydrates or fats?',
        options: [
          'Carbon',
          'Hydrogen',
          'Oxygen',
          'Nitrogen'
        ],
        correctAnswer: 3,
        explanation: 'Proteins are composed of amino acids which contain Nitrogen (N) in addition to Carbon, Hydrogen, and Oxygen.',
        pastPaperRef: 'Cambridge 0653 B4.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b4-fb1',
        sentence: 'Proteins are large polymer molecules built up from smaller subunits called _____ acids.',
        answers: ['amino'],
        hints: ['Building blocks of proteins']
      },
      {
        id: 'b4-fb2',
        sentence: 'A positive test for fats using ethanol and water produces a cloudy, milky-white _____.',
        answers: ['emulsion'],
        hints: ['Colloidal liquid suspension']
      }
    ],
    structuredWorksheet: {
      id: 'b4-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'A student tests three unknown food solutions X, Y, and Z using iodine, Benedicts, Biuret, and ethanol.',
      subQuestions: [
        {
          subId: 'b4-sq1',
          partLabel: '(a)',
          prompt: 'Solution X turned purple when Biuret reagent was added. State the nutrient present in Solution X.',
          marks: 1,
          sampleAnswer: 'Protein',
          markSchemePoints: ['Protein']
        },
        {
          subId: 'b4-sq2',
          partLabel: '(b)',
          prompt: 'Describe how the student should safely carry out the Benedicts test for reducing sugars on Solution Y.',
          marks: 3,
          sampleAnswer: 'Add Benedicts solution to Solution Y in a test tube. Heat the tube in a hot water bath (80°C) for 3-5 minutes while wearing safety goggles. A color change from blue to brick-red indicates reducing sugar.',
          markSchemePoints: [
            'Add Benedicts reagent',
            'Heat in a water bath / hot water',
            'Color change from blue to green/yellow/brick-red'
          ]
        },
        {
          subId: 'b4-sq3',
          partLabel: '(c)',
          prompt: 'State the smaller molecules that combine to form fat and oil molecules.',
          marks: 2,
          sampleAnswer: 'Fatty acids and glycerol.',
          markSchemePoints: ['Fatty acids', 'Glycerol']
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b4',
    title: 'B4: Biological Molecules Crossword',
    gridSize: { rows: 10, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Reagent used to test for starch', answer: 'IODINE', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Monomer building block of proteins', answer: 'AMINO', row: 2, col: 0 },
      { number: 3, direction: 'across', clue: 'Storage carbohydrate in plant cells', answer: 'STARCH', row: 4, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b4',
      title: 'B4: Food Tests Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'BENEDICT', clue: 'Reagent for reducing sugars' },
        { word: 'BIURET', clue: 'Reagent for protein test' },
        { word: 'GLUCOSE', clue: 'Simple monosaccharide sugar' },
        { word: 'GLYCEROL', clue: 'Alcohol component of fats' }
      ],
      grid: [
        ['A', 'X', 'B', 'I', 'U', 'R', 'E', 'T', 'O', 'J', 'P', 'P'],
        ['X', 'K', 'N', 'V', 'Q', 'P', 'M', 'D', 'A', 'O', 'A', 'G'],
        ['N', 'J', 'K', 'L', 'L', 'O', 'R', 'E', 'C', 'Y', 'L', 'G'],
        ['L', 'U', 'W', 'K', 'Y', 'Q', 'S', 'T', 'Z', 'T', 'V', 'Z'],
        ['L', 'G', 'H', 'P', 'J', 'O', 'A', 'J', 'C', 'A', 'N', 'S'],
        ['S', 'T', 'K', 'Z', 'C', 'J', 'P', 'I', 'H', 'A', 'Q', 'P'],
        ['K', 'P', 'M', 'U', 'A', 'C', 'D', 'Y', 'G', 'N', 'U', 'O'],
        ['U', 'X', 'L', 'T', 'Q', 'E', 'U', 'F', 'D', 'K', 'L', 'W'],
        ['I', 'G', 'O', 'W', 'N', 'Y', 'W', 'S', 'U', 'Q', 'G', 'Y'],
        ['G', 'N', 'U', 'E', 'Q', 'K', 'U', 'R', 'J', 'G', 'Z', 'H'],
        ['J', 'K', 'B', 'H', 'W', 'G', 'I', 'Z', 'J', 'H', 'V', 'B'],
        ['V', 'B', 'L', 'X', 'A', 'S', 'U', 'Z', 'F', 'K', 'Y', 'U']
      ],
      wordLocations: [
        { word: 'BENEDICT', startRow: 10, startCol: 2, endRow: 3, endCol: 9 },
        { word: 'GLYCEROL', startRow: 2, startCol: 11, endRow: 2, endCol: 4 },
        { word: 'GLUCOSE', startRow: 8, startCol: 1, endRow: 2, endCol: 7 },
        { word: 'BIURET', startRow: 0, startCol: 2, endRow: 0, endCol: 7 }
      ]
    }
  },

  // B5
  {
    id: 'b5-enzymes',
    code: 'B5',
    title: 'Enzymes & Enzyme Action',
    subject: 'Biology',
    grade: '9',
    description: 'Biological catalysts, active site specificity, lock-and-key model, and temperature & pH denaturation effects.',
    lessonPlan: {
      id: 'lp-b5',
      topicTitle: 'B5: Enzymes & Catalytic Action',
      syllabusCode: '0653 B5.1',
      durationMinutes: 60,
      objectives: [
        'Describe enzymes as protein biological catalysts involved in metabolic reactions.',
        'Explain enzyme specificity using active site and substrate complementary shape fit.',
        'Explain temperature and pH effects on rate of reaction, kinetic energy, collision frequency, and denaturation.'
      ],
      keyVocabulary: ['Enzyme', 'Catalyst', 'Substrate', 'Active site', 'Complementary', 'Optimum', 'Denaturation', 'Kinetic energy'],
      starterHook: 'Add hydrogen peroxide to raw liver vs boiled liver. Observe intense foaming in raw liver vs nothing in boiled liver. Why did boiling destroy the catalytic activity?',
      mainActivities: [
        'Amylase starch breakdown investigation with iodine spotting tiles at various temperatures.',
        'Graph interpretation: Rate vs Temperature curve (optimum peak ~37°C, steep decline as active site denatures).'
      ],
      practicalActivity: {
        title: 'Investigating the Effect of Temperature on Amylase Activity',
        apparatus: ['1% starch solution', 'Amylase solution', 'Iodine solution', 'Spotting tiles', 'Water baths (20°C, 35°C, 60°C)', 'Stopwatch'],
        procedure: [
          'Add drops of iodine to rows of spotting tile wells.',
          'Mix 5 cm3 starch and 2 cm3 amylase in test tube held at target temperature.',
          'Take sample every 30 seconds and add to iodine well until iodine remains yellow-brown (all starch digested).'
        ],
        safetyPrecautions: ['Wear eye protection.', 'Take care with hot water baths.']
      },
      plenaryCheck: [
        'What happens to the shape of an enzyme active site when it is denatured by high temperature?',
        'Why does increasing temperature below optimum increase reaction rate?'
      ]
    },
    topicSummary: {
      id: 'ts-b5',
      title: 'Enzymes Summary (0653 B5)',
      syllabusCode: '0653 B5.1',
      subject: 'Biology',
      grade: '9',
      overview: 'Enzymes are proteins that function as biological catalysts, speeding up cellular metabolic reactions without being consumed.',
      keyPoints: [
        {
          heading: '1. Mechanism of Action',
          bullets: [
            'Enzymes have a specifically shaped ACTIVE SITE that is complementary to a specific SUBSTRATE molecule.',
            'Substrate binds to active site forming an Enzyme-Substrate Complex, converting substrate into products.'
          ]
        },
        {
          heading: '2. Temperature Effects',
          bullets: [
            'Below Optimum: Increasing temperature increases kinetic energy, causing faster particle movement and higher frequency of effective collisions.',
            'Optimum Temperature: Maximum rate of reaction.',
            'Above Optimum: High thermal energy causes active site to change shape (DENATURATION). Substrate no longer fits; reaction stops.'
          ]
        },
        {
          heading: '3. pH Effects',
          bullets: [
            'Enzymes have an optimum pH (e.g. pepsin pH 2 in stomach, amylase pH 7 in mouth).',
            'Extremes of pH alter active site shape leading to denaturation.'
          ]
        }
      ],
      examTips: [
        'NEVER say an enzyme "dies" or "is killed"! Enzymes are non-living protein molecules — they become DENATURED.',
        'Always mention "complementary shape fit between substrate and active site".'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b5-mcq1',
        question: 'What occurs when an enzyme is heated significantly above its optimum temperature?',
        options: [
          'The enzyme dies and stops reproducing',
          'The active site changes shape so substrate no longer fits (denaturation)',
          'The substrate molecules lose all kinetic energy and freeze',
          'The enzyme breaks down into glucose molecules'
        ],
        correctAnswer: 1,
        explanation: 'Excessive thermal energy breaks bonds maintaining the 3D protein structure, changing the active site shape (denaturation).',
        pastPaperRef: 'Cambridge 0653 B5.1 Q1'
      },
      {
        id: 'b5-mcq2',
        question: 'Why does increasing temperature from 10°C to 30°C increase the rate of an enzyme-catalysed reaction?',
        options: [
          'Molecules gain kinetic energy resulting in more frequent collisions between active sites and substrates',
          'The enzyme active site expands to fit more substrate molecules',
          'The activation energy of the reaction increases',
          'The enzyme produces more amino acids'
        ],
        correctAnswer: 0,
        explanation: 'Higher kinetic energy increases particle speeds, resulting in a higher frequency of effective collisions.',
        pastPaperRef: 'Cambridge 0653 B5.1 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b5-fb1',
        sentence: 'Substrate molecules bind to the specifically shaped region of an enzyme called the _____ site.',
        answers: ['active'],
        hints: ['Binding pocket on enzyme']
      },
      {
        id: 'b5-fb2',
        sentence: 'Permanent loss of enzyme activity at high temperatures due to active site shape change is called _____.',
        answers: ['denaturation'],
        hints: ['Process of becoming denatured']
      }
    ],
    structuredWorksheet: {
      id: 'b5-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'A student investigates the breakdown of hydrogen peroxide by catalase enzyme at temperatures from 10°C to 70°C.',
      subQuestions: [
        {
          subId: 'b5-sq1',
          partLabel: '(a)',
          prompt: 'Define the term "biological catalyst".',
          marks: 2,
          sampleAnswer: 'A protein that speeds up the rate of a chemical reaction in living organisms without being altered or used up.',
          markSchemePoints: [
            'Speeds up rate of reaction',
            'Without being changed/consumed / biological protein'
          ]
        },
        {
          subId: 'b5-sq2',
          partLabel: '(b)',
          prompt: 'Explain, using kinetic theory, why the rate of reaction increases between 10°C and 40°C.',
          marks: 2,
          sampleAnswer: 'As temperature rises, enzyme and substrate molecules gain kinetic energy and move faster, leading to a higher frequency of collisions per second.',
          markSchemePoints: [
            'Particles gain kinetic energy / move faster',
            'Higher frequency of collisions / enzyme-substrate complexes formed'
          ]
        },
        {
          subId: 'b5-sq3',
          partLabel: '(c)',
          prompt: 'Explain why the reaction rate drops to zero at 70°C.',
          marks: 2,
          sampleAnswer: 'At 70°C, high thermal energy breaks bonds holding the enzyme protein structure, changing the shape of the active site (denaturation) so substrate no longer fits.',
          markSchemePoints: [
            'Enzyme denatures / active site changes shape',
            'Substrate no longer fits into active site'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b5',
    title: 'B5: Enzyme Action Crossword',
    gridSize: { rows: 10, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Reactant molecule that binds to enzyme active site', answer: 'SUBSTRATE', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Loss of 3D enzyme structure from heat', answer: 'DENATURE', row: 2, col: 0 },
      { number: 3, direction: 'across', clue: 'Temperature where enzyme activity is highest', answer: 'OPTIMUM', row: 4, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b5',
      title: 'B5: Enzymes Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'CATALYST', clue: 'Substance altering reaction rate' },
        { word: 'AMYLASE', clue: 'Enzyme digesting starch into maltose' },
        { word: 'PROTEIN', clue: 'Biological chemical class of enzymes' },
        { word: 'OPTIMUM', clue: 'Peak temperature or pH for enzyme' }
      ],
      grid: [
        ['N', 'N', 'A', 'L', 'A', 'U', 'K', 'J', 'T', 'G', 'X', 'J'],
        ['I', 'Y', 'O', 'I', 'E', 'G', 'T', 'A', 'M', 'A', 'O', 'F'],
        ['E', 'B', 'O', 'P', 'T', 'I', 'M', 'U', 'M', 'S', 'Y', 'J'],
        ['T', 'X', 'U', 'D', 'S', 'B', 'B', 'T', 'N', 'R', 'Q', 'C'],
        ['O', 'Z', 'J', 'W', 'L', 'P', 'Z', 'Q', 'G', 'P', 'B', 'A'],
        ['R', 'J', 'C', 'Z', 'E', 'Q', 'E', 'C', 'L', 'T', 'E', 'T'],
        ['P', 'G', 'Z', 'R', 'R', 'S', 'K', 'I', 'X', 'E', 'S', 'A'],
        ['X', 'Q', 'D', 'M', 'F', 'R', 'A', 'V', 'J', 'L', 'G', 'L'],
        ['O', 'S', 'V', 'R', 'O', 'X', 'Y', 'L', 'I', 'S', 'V', 'Y'],
        ['K', 'L', 'U', 'N', 'Y', 'D', 'L', 'L', 'Y', 'D', 'U', 'S'],
        ['H', 'U', 'C', 'U', 'Y', 'C', 'O', 'R', 'U', 'M', 'W', 'T'],
        ['G', 'J', 'O', 'B', 'W', 'T', 'X', 'M', 'M', 'G', 'A', 'I']
      ],
      wordLocations: [
        { word: 'CATALYST', startRow: 3, startCol: 11, endRow: 10, endCol: 11 },
        { word: 'AMYLASE', startRow: 11, startCol: 10, endRow: 5, endCol: 4 },
        { word: 'PROTEIN', startRow: 6, startCol: 0, endRow: 0, endCol: 0 },
        { word: 'OPTIMUM', startRow: 2, startCol: 2, endRow: 2, endCol: 8 }
      ]
    }
  },

  // B6
  {
    id: 'b6-plant-nutrition',
    code: 'B6',
    title: 'Plant Nutrition & Photosynthesis',
    subject: 'Biology',
    grade: '9',
    description: 'Photosynthesis equations (word & balanced 6CO2 + 6H2O -> C6H12O6 + 6O2), leaf structure adaptations, chlorophyll, and limiting factors.',
    lessonPlan: {
      id: 'lp-b6',
      topicTitle: 'B6: Photosynthesis & Leaf Structure',
      syllabusCode: '0653 B6.1 - B6.2',
      durationMinutes: 60,
      objectives: [
        'State word and balanced symbol equations for photosynthesis: 6CO2 + 6H2O -> C6H12O6 + 6O2.',
        'Identify leaf structures: cuticle, guard cells, stomata, palisade mesophyll, spongy mesophyll, xylem, phloem.',
        'Investigate necessity of light, chlorophyll, and CO2, and effects of limiting factors.'
      ],
      keyVocabulary: ['Photosynthesis', 'Chlorophyll', 'Chloroplast', 'Palisade mesophyll', 'Stomata', 'Guard cell', 'Limiting factor', 'Hydrogencarbonate'],
      starterHook: 'Test a variegated leaf (green center, white border) for starch. Why does starch only form in the green sections containing chlorophyll?',
      mainActivities: [
        'Counting oxygen bubbles from Elodea pondweed under varying lamp distances (inverse square law light intensity).',
        'Microscope inspection of leaf lower epidermis showing guard cells and stomatal pores.'
      ],
      practicalActivity: {
        title: 'Investigating Light Intensity Effect on Aquatic Plant Photosynthesis Rate',
        apparatus: ['Elodea pondweed', '0.2% sodium hydrogencarbonate solution', 'Lamp', 'Metre ruler', 'Stopwatch', 'Test tube'],
        procedure: [
          'Place Elodea cut stem upside down in sodium hydrogencarbonate solution (supplies CO2).',
          'Position lamp at 10 cm distance; allow 2 minutes equilibration.',
          'Count bubbles of O2 evolved per minute. Repeat at 20 cm, 30 cm, 40 cm.'
        ],
        safetyPrecautions: ['Electrical lamp safety around water.']
      },
      plenaryCheck: [
        'Write the balanced symbol equation for photosynthesis.',
        'State the function of palisade mesophyll cells.'
      ]
    },
    topicSummary: {
      id: 'ts-b6',
      title: 'Plant Nutrition Summary (0653 B6)',
      syllabusCode: '0653 B6.1 - B6.2',
      subject: 'Biology',
      grade: '9',
      overview: 'Photosynthesis is the process by which plants synthesize carbohydrates from raw materials (CO2 and H2O) using light energy absorbed by chlorophyll.',
      keyPoints: [
        {
          heading: '1. Equations of Photosynthesis',
          bullets: [
            'Word Equation: Carbon dioxide + Water -> Glucose + Oxygen (in presence of Light & Chlorophyll).',
            'Balanced Symbol Equation: 6CO2 + 6H2O -> C6H12O6 + 6O2'
          ]
        },
        {
          heading: '2. Leaf Adaptations',
          bullets: [
            'Cuticle: Waxy waterproof layer reducing water loss.',
            'Palisade Mesophyll: Columnar cells packed with chloroplasts near upper surface to absorb maximum light.',
            'Spongy Mesophyll: Air spaces facilitate rapid gas diffusion (CO2 in, O2 out).',
            'Stomata & Guard Cells: Open/close to regulate gas exchange and transpiration water loss.'
          ]
        },
        {
          heading: '3. Limiting Factors',
          bullets: [
            'Light intensity, CO2 concentration, and temperature limit photosynthesis rate.'
          ]
        }
      ],
      formulasAndEquations: [
        {
          name: 'Photosynthesis Symbol Equation',
          formula: '6CO2 + 6H2O -> C6H12O6 + 6O2',
          units: 'Molecules',
          explanation: 'Requires light energy absorbed by green chlorophyll pigment in chloroplasts.'
        }
      ],
      examTips: [
        'Always check the balancing coefficients: 6 CO2 + 6 H2O -> 1 Glucose + 6 O2!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b6-mcq1',
        question: 'Which balanced equation represents photosynthesis in green plants?',
        options: [
          '6CO2 + 6H2O -> C6H12O6 + 6O2',
          'C6H12O6 + 6O2 -> 6CO2 + 6H2O',
          'CO2 + H2O -> C6H12O6 + O2',
          '6CO2 + 12H2O -> C6H12O6 + 6O2 + 6H2O'
        ],
        correctAnswer: 0,
        explanation: '6 molecules of carbon dioxide react with 6 molecules of water to produce 1 molecule of glucose and 6 molecules of oxygen.',
        pastPaperRef: 'Cambridge 0653 B6.1 Q1'
      },
      {
        id: 'b6-mcq2',
        question: 'Which leaf tissue layer contains the highest density of chloroplasts for light absorption?',
        options: [
          'Upper epidermis',
          'Palisade mesophyll',
          'Spongy mesophyll',
          'Lower epidermis'
        ],
        correctAnswer: 1,
        explanation: 'Palisade mesophyll cells are located near the upper leaf surface and contain the maximum concentration of chloroplasts.',
        pastPaperRef: 'Cambridge 0653 B6.2 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b6-fb1',
        sentence: 'Chlorophyll is the green pigment in chloroplasts that transfers light energy into _____ energy in carbohydrates.',
        answers: ['chemical'],
        hints: ['Type of energy stored in glucose bonds']
      },
      {
        id: 'b6-fb2',
        sentence: 'Gas exchange in leaves occurs through pores on the lower epidermis called _____.',
        answers: ['stomata'],
        hints: ['Pores controlled by guard cells']
      }
    ],
    structuredWorksheet: {
      id: 'b6-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Figure 4.1 shows a cross-section of a dicotyledonous leaf under a light microscope.',
      subQuestions: [
        {
          subId: 'b6-sq1',
          partLabel: '(a)',
          prompt: 'Write the balanced symbol equation for photosynthesis.',
          marks: 2,
          sampleAnswer: '6CO2 + 6H2O -> C6H12O6 + 6O2',
          markSchemePoints: [
            'Correct formulas 6CO2, 6H2O, C6H12O6, 6O2',
            'Fully balanced equation'
          ]
        },
        {
          subId: 'b6-sq2',
          partLabel: '(b)',
          prompt: 'Describe two structural adaptations of palisade mesophyll cells for maximum photosynthesis.',
          marks: 2,
          sampleAnswer: '1. Packed tightly near upper surface to absorb maximum light. 2. Contains large numbers of chloroplasts.',
          markSchemePoints: [
            'Tightly packed near top of leaf',
            'High concentration / large number of chloroplasts'
          ]
        },
        {
          subId: 'b6-sq3',
          partLabel: '(c)',
          prompt: 'Explain the function of guard cells in leaf gas exchange.',
          marks: 2,
          sampleAnswer: 'Guard cells change shape to open stomata pores for carbon dioxide entry during daylight and close stomata to prevent excessive water loss.',
          markSchemePoints: [
            'Controls opening/closing of stomata',
            'Allows CO2 entry / limits transpiration water loss'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b6',
    title: 'B6: Plant Nutrition Crossword',
    gridSize: { rows: 10, cols: 12 },
    clues: [
      { number: 1, direction: 'across', clue: 'Green light-absorbing pigment in chloroplasts', answer: 'CHLOROPHYLL', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Leaf pores for gas exchange', answer: 'STOMATA', row: 2, col: 0 },
      { number: 3, direction: 'across', clue: 'Sugar product of photosynthesis', answer: 'GLUCOSE', row: 4, col: 0 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b6',
      title: 'B6: Photosynthesis Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'CUTICLE', clue: 'Waxy leaf waterproof outer layer' },
        { word: 'PALISADE', clue: 'Main photosynthetic tissue' },
        { word: 'STOMATA', clue: 'Pores on lower leaf surface' },
        { word: 'GLUCOSE', clue: 'Six carbon sugar produced' }
      ],
      grid: [
        ['B', 'E', 'W', 'F', 'R', 'K', 'C', 'J', 'L', 'B', 'B', 'L'],
        ['D', 'U', 'F', 'N', 'U', 'U', 'E', 'M', 'G', 'P', 'C', 'P'],
        ['Q', 'J', 'R', 'J', 'T', 'G', 'X', 'Q', 'B', 'J', 'X', 'Q'],
        ['U', 'G', 'U', 'I', 'U', 'B', 'Z', 'Q', 'T', 'F', 'K', 'J'],
        ['U', 'A', 'C', 'A', 'I', 'Q', 'O', 'F', 'O', 'G', 'C', 'G'],
        ['O', 'L', 'T', 'O', 'D', 'A', 'G', 'D', 'X', 'L', 'X', 'N'],
        ['E', 'P', 'X', 'A', 'U', 'L', 'I', 'Z', 'E', 'U', 'R', 'F'],
        ['S', 'R', 'V', 'Q', 'M', 'Z', 'H', 'S', 'S', 'C', 'Y', 'H'],
        ['F', 'C', 'O', 'W', 'R', 'O', 'S', 'O', 'H', 'O', 'A', 'N'],
        ['O', 'B', 'D', 'W', 'E', 'F', 'T', 'D', 'S', 'S', 'A', 'E'],
        ['K', 'D', 'X', 'M', 'P', 'N', 'N', 'S', 'T', 'E', 'L', 'Y'],
        ['X', 'P', 'A', 'L', 'I', 'S', 'A', 'D', 'E', 'S', 'H', 'O']
      ],
      wordLocations: [
        { word: 'PALISADE', startRow: 11, startCol: 1, endRow: 11, endCol: 8 },
        { word: 'CUTICLE', startRow: 0, startCol: 6, endRow: 6, endCol: 0 },
        { word: 'STOMATA', startRow: 10, startCol: 7, endRow: 4, endCol: 1 },
        { word: 'GLUCOSE', startRow: 4, startCol: 9, endRow: 10, endCol: 9 }
      ]
    }
  },

  // B7
  {
    id: 'b7-human-nutrition',
    code: 'B7',
    title: 'Human Nutrition & Digestion',
    subject: 'Biology',
    grade: '9',
    description: 'Balanced diet, Alimentary canal organs, ingestion, physical vs chemical digestion, digestive enzymes (amylase, protease, lipase), and stomach HCl.',
    lessonPlan: {
      id: 'lp-b7',
      topicTitle: 'B7: Human Alimentary Canal & Digestion',
      syllabusCode: '0653 B7.1 - B7.3',
      durationMinutes: 60,
      objectives: [
        'Describe balanced diet components: carbs, fats, proteins, vitamins C & D, calcium, iron, fibre, water.',
        'Identify alimentary canal organs: mouth, oesophagus, stomach, small intestine (duodenum/ileum), large intestine, pancreas, liver, gall bladder.',
        'Define ingestion, physical digestion, chemical digestion, absorption, assimilation, and egestion.',
        'Describe functions of digestive enzymes (amylase, protease, lipase) and stomach HCl.'
      ],
      keyVocabulary: ['Alimentary canal', 'Ingestion', 'Digestion', 'Absorption', 'Assimilation', 'Egestion', 'Amylase', 'Protease', 'Lipase', 'Peristalsis'],
      starterHook: 'Show digestive system torso model. Trace a bolus of food from mouth down to anus. Where does chemical breakdown occur?',
      mainActivities: [
        'Diagram labeling of alimentary canal and associated digestive glands.',
        'Enzyme action summary matrix: Substrate, Enzyme, Product, Production site, Action site.'
      ],
      practicalActivity: {
        title: 'Investigating Fat Digestion using Lipase and Phenolphthalein Indicator',
        apparatus: ['Full cream milk', 'Sodium carbonate solution', 'Phenolphthalein', 'Lipase enzyme solution', 'Water bath (37°C)', 'Stopwatch'],
        procedure: [
          'Mix milk, sodium carbonate, and pink phenolphthalein indicator in test tube.',
          'Add lipase solution and start timer at 37°C.',
          'Record time taken for pink color to turn colorless as fatty acids are released.'
        ],
        safetyPrecautions: ['Wear eye protection.', 'Sodium carbonate is mild irritant.']
      },
      plenaryCheck: [
        'What is the function of stomach hydrochloric acid?',
        'Which enzyme breaks down proteins into amino acids?'
      ]
    },
    topicSummary: {
      id: 'ts-b7',
      title: 'Human Nutrition Summary (0653 B7)',
      syllabusCode: '0653 B7.1 - B7.3',
      subject: 'Biology',
      grade: '9',
      overview: 'The human digestive system breaks down large insoluble food molecules into small soluble molecules that can be absorbed into the blood.',
      keyPoints: [
        {
          heading: '1. Five Digestive Stages',
          bullets: [
            'Ingestion: Taking substances into the body through the mouth.',
            'Digestion: Breakdown of food into smaller pieces (physical) and small soluble molecules (chemical).',
            'Absorption: Movement of nutrients from intestines into blood.',
            'Assimilation: Uptake and use of absorbed nutrients by cells.',
            'Egestion: Removal of undigested food as faeces from anus.'
          ]
        },
        {
          heading: '2. Digestive Enzymes',
          bullets: [
            'Amylase: Breaks starch into simple reducing sugars. Secreted by salivary glands and pancreas.',
            'Protease: Breaks proteins into amino acids. Secreted by stomach and pancreas.',
            'Lipase: Breaks fats/oils into fatty acids and glycerol. Secreted by pancreas.'
          ]
        },
        {
          heading: '3. Stomach Hydrochloric Acid',
          bullets: [
            'Kills harmful microorganisms in food.',
            'Provides acidic pH (~2) optimum for stomach protease enzyme activity.'
          ]
        }
      ],
      examTips: [
        'Distinguish between physical digestion (increasing surface area without chemical change) and chemical digestion (breaking chemical bonds with enzymes).'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b7-mcq1',
        question: 'Where is lipase enzyme produced and where does it act in the alimentary canal?',
        options: [
          'Produced: Pancreas | Acts in: Small intestine (duodenum)',
          'Produced: Stomach | Acts in: Mouth',
          'Produced: Salivary glands | Acts in: Stomach',
          'Produced: Liver | Acts in: Large intestine'
        ],
        correctAnswer: 0,
        explanation: 'Lipase is secreted by the pancreas into the duodenum where it breaks down fats into fatty acids and glycerol.',
        pastPaperRef: 'Cambridge 0653 B7.3 Q1'
      },
      {
        id: 'b7-mcq2',
        question: 'What are two functions of hydrochloric acid in human gastric juice?',
        options: [
          'Kills bacteria and provides acidic pH for stomach protease',
          'Emulsifies fats and neutralizes alkaline chyme',
          'Breaks down starch into glucose and absorbs water',
          'Produces bile and stores glycogen'
        ],
        correctAnswer: 0,
        explanation: 'Stomach HCl destroys harmful pathogens in ingested food and maintains the acidic pH required for pepsin protease.',
        pastPaperRef: 'Cambridge 0653 B7.3 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b7-fb1',
        sentence: 'Physical digestion breaks down food into smaller pieces to increase the _____ area for enzyme action.',
        answers: ['surface'],
        hints: ['2D metric area']
      },
      {
        id: 'b7-fb2',
        sentence: 'The removal of undigested food material from the body as faeces through the anus is called _____.',
        answers: ['egestion'],
        hints: ['Final digestive stage']
      }
    ],
    structuredWorksheet: {
      id: 'b7-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Figure 5.1 shows the human alimentary canal and associated glands.',
      subQuestions: [
        {
          subId: 'b7-sq1',
          partLabel: '(a)',
          prompt: 'Define the term "absorption" as used in human nutrition.',
          marks: 2,
          sampleAnswer: 'Absorption is the movement of digested nutrient molecules through the wall of the intestine into the blood.',
          markSchemePoints: [
            'Movement of nutrients through intestine wall',
            'Into blood / lymph'
          ]
        },
        {
          subId: 'b7-sq2',
          partLabel: '(b)',
          prompt: 'State the enzyme that breaks down starch and the end product formed.',
          marks: 2,
          sampleAnswer: 'Enzyme: Amylase. End product: Simple reducing sugars (e.g. glucose / maltose).',
          markSchemePoints: ['Amylase', 'Simple reducing sugars / glucose / maltose']
        },
        {
          subId: 'b7-sq3',
          partLabel: '(c)',
          prompt: 'Explain the role of bile produced by the liver in lipid digestion.',
          marks: 2,
          sampleAnswer: 'Bile emulsifies large fat droplets into smaller droplets, increasing surface area for lipase action, and neutralizes stomach acid.',
          markSchemePoints: [
            'Emulsifies fats / increases surface area',
            'Neutralizes stomach acid / provides alkaline pH'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b7',
    title: 'B7: Digestive System Crossword',
    gridSize: { rows: 12, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Enzyme digesting fat into fatty acids and glycerol', answer: 'LIPASE', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Taking food into mouth', answer: 'INGESTION', row: 0, col: 1 },
      { number: 3, direction: 'down', clue: 'Wave-like muscular contraction moving food', answer: 'PERISTALSIS', row: 0, col: 2 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b7',
      title: 'B7: Human Digestion Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'AMYLASE', clue: 'Starch digesting enzyme' },
        { word: 'STOMACH', clue: 'Acidic organ containing gastric juice' },
        { word: 'PANCREAS', clue: 'Gland producing digestive enzymes' },
        { word: 'ABSORPTION', clue: 'Nutrient transfer to blood' }
      ],
      grid: [
        ['S', 'T', 'O', 'M', 'A', 'C', 'H', 'P', 'B', 'L', 'D', 'U'],
        ['O', 'I', 'L', 'F', 'H', 'A', 'A', 'U', 'E', 'Y', 'G', 'V'],
        ['J', 'G', 'L', 'R', 'O', 'N', 'B', 'N', 'E', 'Y', 'Y', 'W'],
        ['B', 'L', 'D', 'H', 'C', 'Y', 'C', 'O', 'L', 'P', 'I', 'Q'],
        ['E', 'X', 'C', 'R', 'K', 'Y', 'M', 'I', 'J', 'X', 'B', 'S'],
        ['R', 'S', 'E', 'F', 'B', 'K', 'L', 'T', 'L', 'N', 'F', 'V'],
        ['W', 'A', 'A', 'J', 'F', 'D', 'B', 'P', 'R', 'L', 'H', 'B'],
        ['S', 'B', 'X', 'L', 'P', 'L', 'G', 'R', 'C', 'F', 'Q', 'Q'],
        ['O', 'G', 'A', 'H', 'Y', 'V', 'E', 'O', 'D', 'Y', 'S', 'Y'],
        ['W', 'B', 'P', 'O', 'O', 'M', 'V', 'S', 'U', 'L', 'F', 'I'],
        ['R', 'P', 'S', 'U', 'Z', 'I', 'A', 'B', 'Y', 'D', 'X', 'T'],
        ['P', 'K', 'V', 'A', 'I', 'V', 'N', 'A', 'V', 'L', 'X', 'V']
      ],
      wordLocations: [
        { word: 'ABSORPTION', startRow: 11, startCol: 7, endRow: 2, endCol: 7 },
        { word: 'PANCREAS', startRow: 0, startCol: 7, endRow: 7, endCol: 0 },
        { word: 'AMYLASE', startRow: 10, startCol: 6, endRow: 4, endCol: 0 },
        { word: 'STOMACH', startRow: 0, startCol: 0, endRow: 0, endCol: 6 }
      ]
    }
  },

  // B8
  {
    id: 'b8-transport-plants',
    code: 'B8',
    title: 'Transport in Plants',
    subject: 'Biology',
    grade: '9',
    description: 'Xylem & Phloem vascular bundles, root hair water uptake, transpiration loss, and factors affecting transpiration (temperature, wind speed).',
    lessonPlan: {
      id: 'lp-b8',
      topicTitle: 'B8: Xylem, Phloem & Transpiration',
      syllabusCode: '0653 B8.1 - B8.3',
      durationMinutes: 60,
      objectives: [
        'State functions of xylem (water & mineral ions, support) and phloem (sucrose & amino acids).',
        'Identify xylem and phloem positions in dicotyledonous root, stem, and leaf cross-sections.',
        'Describe water uptake pathway: root hair -> root cortex -> xylem -> mesophyll cells.',
        'Define transpiration as loss of water vapour from leaves; investigate temperature and wind speed effects.'
      ],
      keyVocabulary: ['Xylem', 'Phloem', 'Vascular bundle', 'Root hair', 'Transpiration', 'Potometer', 'Stomata', 'Evaporation'],
      starterHook: 'Place white celery stalks in blue food dye solution overnight. Cut cross-sections to observe stained xylem vessels delivering water to leaf tips.',
      mainActivities: [
        'Microscope identification of vascular bundles in dicot stem and root sections.',
        'Potometer simulation calculating water uptake rate under still vs windy conditions.'
      ],
      practicalActivity: {
        title: 'Investigating Transpiration Rate using a Bubble Potometer',
        apparatus: ['Potometer apparatus', 'Leafy plant shoot', 'Beaker of water', 'Stopwatch', 'Fan (wind)', 'Lamp (heat)'],
        procedure: [
          'Cut plant shoot under water to prevent air bubble entering xylem.',
          'Attach shoot to potometer filled with water; introduce single air bubble in capillary tube.',
          'Measure bubble movement distance per 5 minutes under still air vs electric fan wind.'
        ],
        safetyPrecautions: ['Cut plant shoots under water with care. Glass capillary tube fragile.']
      },
      plenaryCheck: [
        'What substance is transported in phloem vessels?',
        'How does increasing wind speed affect transpiration rate?'
      ]
    },
    topicSummary: {
      id: 'ts-b8',
      title: 'Transport in Plants Summary (0653 B8)',
      syllabusCode: '0653 B8.1 - B8.3',
      subject: 'Biology',
      grade: '9',
      overview: 'Vascular tissues (xylem and phloem) transport water, minerals, and organic nutrients throughout the plant.',
      keyPoints: [
        {
          heading: '1. Xylem vs Phloem',
          bullets: [
            'Xylem: Transports water and mineral ions upwards from roots to leaves. Dead hollow tubes strengthened with lignin. Provides physical support.',
            'Phloem: Transports sucrose and amino acids from photosynthetic leaves to sink regions (roots/tubers/fruits). Living cells.'
          ]
        },
        {
          heading: '2. Pathway of Water Uptake',
          bullets: [
            'Water enters Root Hair Cells by osmosis down a water potential gradient.',
            'Passes across Root Cortex cells into Xylem vessels.',
            'Drawn up xylem by transpiration pull to Leaf Mesophyll cells where it evaporates into air spaces and diffuses out through stomata.'
          ]
        },
        {
          heading: '3. Factors Affecting Transpiration Rate',
          bullets: [
            'Increased Temperature: Increases water particle kinetic energy -> Increases transpiration.',
            'Increased Wind Speed: Removes humid air around stomata, maintaining steep water potential gradient -> Increases transpiration.'
          ]
        }
      ],
      examTips: [
        'Xylem is positioned on the INSIDE of stem vascular bundles, Phloem on the OUTSIDE.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'b8-mcq1',
        question: 'Which tissue transports sucrose and amino acids throughout a plant?',
        options: [
          'Xylem',
          'Phloem',
          'Palisade mesophyll',
          'Epidermis'
        ],
        correctAnswer: 1,
        explanation: 'Phloem transports sucrose and amino acids from leaves to growth and storage sinks.',
        pastPaperRef: 'Cambridge 0653 B8.1 Q1'
      },
      {
        id: 'b8-mcq2',
        question: 'How does increasing wind speed affect the transpiration rate of a leafy shoot?',
        options: [
          'Increases rate by removing water vapour from around stomata',
          'Decreases rate by closing stomata completely',
          'No effect because transpiration depends only on light',
          'Decreases rate by reducing root pressure'
        ],
        correctAnswer: 0,
        explanation: 'Wind blows away humid air, maintaining a steep water potential gradient between leaf air spaces and atmosphere.',
        pastPaperRef: 'Cambridge 0653 B8.3 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'b8-fb1',
        sentence: 'Transpiration is defined as the loss of water _____ from leaves.',
        answers: ['vapour', 'vapor'],
        hints: ['Gaseous form of water']
      },
      {
        id: 'b8-fb2',
        sentence: 'Xylem vessels transport water and dissolved mineral _____ upwards from roots.',
        answers: ['ions'],
        hints: ['Charged inorganic nutrients']
      }
    ],
    structuredWorksheet: {
      id: 'b8-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Figure 6.1 shows a potometer used to measure water uptake of a leafy shoot under different environmental conditions.',
      subQuestions: [
        {
          subId: 'b8-sq1',
          partLabel: '(a)',
          prompt: 'State the function of xylem vessels in plants.',
          marks: 2,
          sampleAnswer: 'Transport water and dissolved mineral ions from roots to leaves, and provide structural support.',
          markSchemePoints: [
            'Transport water and mineral ions',
            'Provide structural support / strength'
          ]
        },
        {
          subId: 'b8-sq2',
          partLabel: '(b)',
          prompt: 'Outline the pathway taken by water from soil into leaf mesophyll cells.',
          marks: 2,
          sampleAnswer: 'Soil water enters root hair cells by osmosis, travels across the root cortex cells, enters xylem vessels, and ascends to leaf mesophyll cells.',
          markSchemePoints: [
            'Enters root hair cell by osmosis',
            'Passes cortex cells -> xylem -> leaf mesophyll'
          ]
        },
        {
          subId: 'b8-sq3',
          partLabel: '(c)',
          prompt: 'Explain why increasing temperature increases transpiration rate.',
          marks: 2,
          sampleAnswer: 'Higher temperature gives water molecules more kinetic energy, increasing evaporation rate from mesophyll cell surfaces into leaf air spaces.',
          markSchemePoints: [
            'Water molecules gain kinetic energy',
            'Increased rate of evaporation / diffusion out stomata'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-b8',
    title: 'B8: Plant Transport Crossword',
    gridSize: { rows: 10, cols: 14 },
    clues: [
      { number: 1, direction: 'across', clue: 'Vessel transporting water and mineral ions', answer: 'XYLEM', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Evaporative water loss from plant leaves', answer: 'TRANSPIRATION', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Vessel transporting sucrose and amino acids', answer: 'PHLOEM', row: 2, col: 5 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-b8',
      title: 'B8: Plant Transport Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'XYLEM', clue: 'Water transport tissue' },
        { word: 'PHLOEM', clue: 'Sucrose transport tissue' },
        { word: 'POTOMETER', clue: 'Apparatus measuring transpiration rate' },
        { word: 'STOMATA', clue: 'Leaf pores for water vapour escape' }
      ],
      grid: [
        ['R', 'N', 'S', 'D', 'O', 'L', 'W', 'C', 'F', 'T', 'D', 'Q'],
        ['E', 'F', 'Y', 'G', 'D', 'B', 'E', 'P', 'T', 'O', 'H', 'V'],
        ['P', 'O', 'T', 'O', 'M', 'E', 'T', 'E', 'R', 'R', 'Y', 'C'],
        ['L', 'Y', 'V', 'Z', 'L', 'D', 'L', 'O', 'O', 'N', 'H', 'G'],
        ['F', 'N', 'X', 'W', 'R', 'R', 'Q', 'K', 'Z', 'W', 'V', 'L'],
        ['K', 'M', 'O', 'Q', 'L', 'O', 'N', 'F', 'V', 'M', 'T', 'M'],
        ['H', 'E', 'N', 'M', 'S', 'T', 'O', 'M', 'A', 'T', 'A', 'P'],
        ['M', 'L', 'V', 'E', 'H', 'F', 'K', 'M', 'B', 'U', 'G', 'S'],
        ['W', 'Y', 'N', 'O', 'Q', 'Q', 'W', 'H', 'Z', 'F', 'N', 'G'],
        ['I', 'X', 'L', 'L', 'L', 'I', 'R', 'U', 'O', 'F', 'X', 'F'],
        ['Q', 'I', 'J', 'H', 'O', 'U', 'D', 'G', 'R', 'S', 'N', 'T'],
        ['W', 'V', 'G', 'P', 'D', 'T', 'M', 'G', 'M', 'S', 'H', 'B']
      ],
      wordLocations: [
        { word: 'POTOMETER', startRow: 2, startCol: 0, endRow: 2, endCol: 8 },
        { word: 'STOMATA', startRow: 6, startCol: 4, endRow: 6, endCol: 10 },
        { word: 'PHLOEM', startRow: 11, startCol: 3, endRow: 6, endCol: 3 },
        { word: 'XYLEM', startRow: 9, startCol: 1, endRow: 5, endCol: 1 }
      ]
    }
  }
];
