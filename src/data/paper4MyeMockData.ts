// Sekolah Bina Persada — Combined Science 0653/2&4 Final/Mid-Year Examination Paper 4 Mock Test (80 Marks)
// Sources: COMB_S3_FYE_2526_P4_a3c0a176.pdf, MS_COMB_S3_FYE_2526_P4_7ad6e97d.pdf, 0653/43 M/J 2026 QP & MS

export interface MockMultiFieldItem {
  id: string;
  label?: string;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  correct: string;
  acceptable: string[];
  widthClass?: string;
}

export interface Paper4MockPart {
  id: string;
  partLabel: string;
  subLabel?: string;
  questionText: string;
  marks: number;
  type:
    | 'text'
    | 'choice'
    | 'multi-choice'
    | 'number'
    | 'multi-field'
    | 'bold-pairs'
    | 'interactive-naf'
    | 'interactive-graph-x'
    | 'interactive-repro-v'
    | 'interactive-cracking';
  options?: string[];
  boldPairs?: {
    prefix: string;
    choices: [string, string];
    correct: string;
    middle?: string;
  }[];
  boldPairSuffix?: string;
  multiFields?: MockMultiFieldItem[];
  showWorkingBox?: boolean;
  unit?: string;
  correctAnswer: string | string[];
  acceptableAnswers?: string[];
  markScheme: {
    criteria: string[];
    explanation: string;
    guidance?: string;
    allow?: string[];
    reject?: string[];
  };
}

export interface Paper4MockQuestion {
  questionNumber: number;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  title: string;
  contextText: string;
  totalMarks: number;
  parts: Paper4MockPart[];
}

export const PAPER_4_MOCK_INFO = {
  school: 'Sekolah Bina Persada',
  examTitle: 'Combined Science • paper 4 MYE mock test',
  paperCode: '0653/2&4 (AY 2025 – 2026)',
  level: 'Secondary 3 (Grade 9–10)',
  duration: '1 hour 30 minutes',
  totalMarks: 80
};

export const PAPER_4_MYE_MOCK_QUESTIONS: Paper4MockQuestion[] = [
  // ==================== QUESTION 1: Body Defences Against Pathogens (2 marks) ====================
  {
    questionNumber: 1,
    subject: 'Biology',
    title: 'Body Defences Against Pathogens',
    contextText:
      'Some viruses and bacteria are pathogens. Platelets in blood help to defend against pathogens by clotting the blood.',
    totalMarks: 2,
    parts: [
      {
        id: 'p4m-q1',
        partLabel: '1',
        questionText: 'State two other body defences against pathogens.',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'def1',
            prefix: '1.',
            placeholder: 'e.g. skin / mucus / stomach acid...',
            correct: 'skin',
            acceptable: [
              'skin',
              'hairs in the nose',
              'nose hair',
              'nasal hair',
              'mucus',
              'stomach acid',
              'hydrochloric acid',
              'white blood cell',
              'antibodies',
              'phagocytosis',
              'cilia',
              'tears'
            ],
            widthClass: 'flex-1'
          },
          {
            id: 'def2',
            prefix: '2.',
            placeholder: 'e.g. white blood cells / antibodies...',
            correct: 'white blood cells',
            acceptable: [
              'skin',
              'hairs in the nose',
              'nose hair',
              'nasal hair',
              'mucus',
              'stomach acid',
              'hydrochloric acid',
              'white blood cell',
              'antibodies',
              'phagocytosis',
              'cilia',
              'tears'
            ],
            widthClass: 'flex-1'
          }
        ],
        correctAnswer: ['skin', 'white blood cells / antibodies / mucus / stomach acid / hairs in the nose'],
        markScheme: {
          criteria: [
            'Any two from:',
            '• skin',
            '• hairs in the nose',
            '• mucus',
            '• stomach acid',
            '• white blood cells / antibodies',
            '• AVP (any valid point, e.g. cilia, tears)'
          ],
          explanation:
            'The body defends against pathogens using mechanical barriers (skin acts as a waterproof physical barrier; hairs in the nose filter out large particles), chemical barriers (mucus traps pathogens in airways; hydrochloric acid in the stomach kills ingested bacteria), and cellular/immune defences (white blood cells engulf pathogens by phagocytosis and produce specific antibodies). Do not repeat "blood clotting" as it is already given in the question.',
          guidance: '1 mark for each distinct valid defence mechanism (maximum 2 marks).'
        }
      }
    ]
  },

  // ==================== QUESTION 2: Lithium Atom, Ion, Alloy & Reaction (6 marks) ====================
  {
    questionNumber: 2,
    subject: 'Chemistry',
    title: 'Lithium: Atomic Structure, Alloy & Oxidation',
    contextText: 'Lithium is an element in Group I of the Periodic Table.',
    totalMarks: 6,
    parts: [
      {
        id: 'p4m-q2-a',
        partLabel: '(a)',
        questionText:
          'An atom of lithium is represented as ⁷₃Li.\nComplete Table 2.1 to show the number of protons, electrons and neutrons in one atom of ⁷₃Li.',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'protons',
            prefix: 'number of protons:',
            placeholder: '?',
            correct: '3',
            acceptable: ['3'],
            widthClass: 'w-20'
          },
          {
            id: 'electrons',
            prefix: 'number of electrons:',
            placeholder: '?',
            correct: '3',
            acceptable: ['3'],
            widthClass: 'w-20'
          },
          {
            id: 'neutrons',
            prefix: 'number of neutrons:',
            placeholder: '?',
            correct: '4',
            acceptable: ['4'],
            widthClass: 'w-20'
          }
        ],
        correctAnswer: ['3', '3', '4'],
        markScheme: {
          criteria: [
            'number of protons = 3',
            'number of electrons = 3',
            'number of neutrons = 4'
          ],
          explanation:
            'In nuclide notation ⁷₃Li, the bottom number (atomic/proton number, Z = 3) tells us there are 3 protons. Because a neutral atom has equal numbers of protons and electrons, there are also 3 electrons. The top number (mass/nucleon number, A = 7) is protons + neutrons, so neutrons = 7 − 3 = 4.',
          guidance: '3 correct = [2 marks]; 1 or 2 correct = [1 mark].'
        }
      },
      {
        id: 'p4m-q2-b',
        partLabel: '(b)',
        questionText: 'Describe what happens when an atom of lithium becomes an ion of lithium.',
        marks: 1,
        type: 'text',
        correctAnswer: 'It loses one electron (from its outer shell).',
        acceptableAnswers: ['loses one electron', 'lose one electron', 'loss of one electron', 'loses 1 electron', 'loss of 1 electron'],
        markScheme: {
          criteria: ['loss of one electron (from its outer shell) ;'],
          explanation:
            'Lithium (electronic configuration 2,1) is in Group I, so it has 1 electron in its outer shell. To achieve a stable full outer shell like helium (2), each lithium atom loses this single outer-shell electron to form a Li⁺ ion.',
          reject: ['gains electrons / loses protons']
        }
      },
      {
        id: 'p4m-q2-c',
        partLabel: '(c)',
        questionText:
          'There is an alloy that contains lithium and aluminium only.\nTick (✓) one box to show which statement describes this alloy.',
        marks: 1,
        type: 'choice',
        options: [
          'It contains one type of atom only.',
          'It is a mixture.',
          'It has the chemical properties of aluminium only.',
          'It has the physical properties of lithium only.'
        ],
        correctAnswer: 'It is a mixture.',
        markScheme: {
          criteria: ['Second box ticked: It is a mixture. ;'],
          explanation:
            'An alloy is a physical mixture of a metal with one or more other elements (metals or non-metals). Because it contains both lithium and aluminium atoms not chemically bonded into a compound, it has two types of atoms and combines properties of both metals.',
          guidance: 'Award 1 mark only if a single correct box is selected.'
        }
      },
      {
        id: 'p4m-q2-d',
        partLabel: '(d)',
        questionText:
          'Lithium reacts slowly with oxygen at room temperature to form lithium oxide.\nBalance the symbol equation for this reaction:\n(Enter the balancing numbers; enter 1 if no number is needed in front of a formula.)',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'li',
            prefix: '',
            suffix: 'Li  +',
            placeholder: '4',
            correct: '4',
            acceptable: ['4'],
            widthClass: 'w-16'
          },
          {
            id: 'o2',
            prefix: '',
            suffix: 'O₂  →',
            placeholder: '1',
            correct: '1',
            acceptable: ['1', ''],
            widthClass: 'w-16'
          },
          {
            id: 'li2o',
            prefix: '',
            suffix: 'Li₂O',
            placeholder: '2',
            correct: '2',
            acceptable: ['2'],
            widthClass: 'w-16'
          }
        ],
        correctAnswer: ['4', '1', '2'],
        markScheme: {
          criteria: ['4Li + O₂ → 2Li₂O'],
          explanation:
            'Start with O₂ on the left (2 oxygen atoms), so we need 2 Li₂O on the right to give 2 oxygen atoms. Since each Li₂O contains 2 lithium atoms, 2 Li₂O contains 2 × 2 = 4 lithium atoms, requiring 4 Li on the left. Balanced equation: 4Li + O₂ → 2Li₂O.',
          guidance: '1 mark for Li₂O coefficient (2) and O₂ (1); 1 mark for full balance (4 Li).'
        }
      }
    ]
  },

  // ==================== QUESTION 3: Motion of a Fish & Ice Density (7 marks) ====================
  {
    questionNumber: 3,
    subject: 'Physics',
    title: 'Speed–Time Graph of a Fish & Density of Ice',
    contextText:
      'Fig. 3.1 shows a speed–time graph of the motion of a fish when a constant resultant force is applied.',
    totalMarks: 7,
    parts: [
      {
        id: 'p4m-q3-a',
        partLabel: '(a)',
        questionText: 'Describe the motion of the fish between t = 0 and t = 2.0 s.',
        marks: 1,
        type: 'text',
        correctAnswer: 'Speed increasing with time / accelerating (at a constant rate).',
        acceptableAnswers: ['accelerat', 'speed increas', 'increasing speed', 'constant acceleration', 'uniform acceleration'],
        markScheme: {
          criteria: ['speed increasing with time / accelerating ;'],
          explanation:
            'Between t = 0 and t = 2.0 s, the graph is a straight line with a positive gradient sloping upward from 0 m/s to 1.1 m/s. A rising line on a speed–time graph means the fish’s speed is increasing with time (it is accelerating uniformly because a constant resultant force acts).'
        }
      },
      {
        id: 'p4m-q3-b',
        partLabel: '(b)',
        questionText: 'Describe what happens to the motion of the fish at 2.0 s.',
        marks: 1,
        type: 'text',
        correctAnswer: 'It stops (suddenly).',
        acceptableAnswers: ['stop', 'comes to rest', 'stationary', 'speed drops to zero', 'speed becomes 0'],
        markScheme: {
          criteria: ['stops (suddenly) ;'],
          explanation:
            'At t = 2.0 s, the line drops vertically straight down from 1.1 m/s to 0 m/s, showing that the fish stops suddenly (its speed immediately becomes zero).'
        }
      },
      {
        id: 'p4m-q3-c-i',
        partLabel: '(c)',
        subLabel: 'i',
        questionText:
          'The body temperature of the fish is 5 °C. The fish is put into a bucket of ice at 0 °C.\nDescribe the effect on the ice and the effect on the temperature of the fish.',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'ice',
            prefix: 'effect on the ice:',
            placeholder: 'e.g. melts...',
            correct: 'melts',
            acceptable: ['melt', 'turns to water', 'turns into liquid'],
            widthClass: 'flex-1'
          },
          {
            id: 'fish',
            prefix: 'effect on the temperature of the fish:',
            placeholder: 'e.g. decreases...',
            correct: 'decreases',
            acceptable: ['decreas', 'goes down', 'drops', 'falls', 'cools', 'lower'],
            widthClass: 'flex-1'
          }
        ],
        correctAnswer: ['melts', 'decreases / goes down'],
        markScheme: {
          criteria: [
            'effect on the ice: melts ;',
            'effect on the temperature of the fish: decreases / goes down ;'
          ],
          explanation:
            'Thermal energy transfers from the warmer fish (5 °C) to the colder ice (0 °C). As the ice absorbs thermal energy at 0 °C, it melts into liquid water. As the fish loses thermal energy, its temperature decreases until thermal equilibrium is reached.'
        }
      },
      {
        id: 'p4m-q3-c-ii',
        partLabel: '(c)',
        subLabel: 'ii',
        questionText:
          'The mass of the bucket is 2300 g.\nThe volume of ice added to the bucket is 5000 cm³.\nThe total mass of the bucket and the ice is 6900 g.\nCalculate the density of the ice.',
        marks: 3,
        type: 'number',
        showWorkingBox: true,
        unit: 'g / cm³',
        correctAnswer: '0.92',
        acceptableAnswers: ['0.92', '0.920'],
        markScheme: {
          criteria: [
            'ρ = m / V in any form ;',
            'mass of ice = 6900 − 2300 = 4600 (g) ;',
            'ρ (= 4600 ÷ 5000) = 0.92 (g / cm³) ;'
          ],
          explanation:
            'Step 1: Find the mass of the ice alone by subtracting the empty bucket mass: m = 6900 g − 2300 g = 4600 g.\nStep 2: Apply the density formula ρ = m / V = 4600 g ÷ 5000 cm³ = 0.92 g/cm³. (Notice ice is less dense than liquid water at 1.0 g/cm³, which is why ice floats!)'
        }
      }
    ]
  },

  // ==================== QUESTION 4: Sodium Fluoride & Electrolysis (9 marks) ====================
  {
    questionNumber: 4,
    subject: 'Chemistry',
    title: 'Sodium Fluoride: Ionic Properties, Bonding & Electrolysis',
    contextText: 'Sodium fluoride, NaF, is an ionic compound.',
    totalMarks: 9,
    parts: [
      {
        id: 'p4m-q4-a',
        partLabel: '(a)',
        questionText: 'Tick (✓) all the boxes that are properties of sodium fluoride.',
        marks: 1,
        type: 'multi-choice',
        options: [
          'high boiling point',
          'insoluble in water',
          'conducts electricity when solid'
        ],
        correctAnswer: ['high boiling point'],
        markScheme: {
          criteria: ['high boiling point ;'],
          explanation:
            'Ionic compounds form giant ionic lattices held together by strong electrostatic forces of attraction between oppositely charged ions, so they have high melting and boiling points. Ionic solids do NOT conduct electricity because their ions are fixed in position (they only conduct when molten or aqueous), and most simple ionic salts like NaF are soluble in water.'
        }
      },
      {
        id: 'p4m-q4-b',
        partLabel: '(b)',
        questionText:
          'Complete the dot-and-cross diagram in Fig. 4.1 to show the outer-shell electrons for each ion in sodium fluoride. Include the charge on each ion.',
        marks: 3,
        type: 'interactive-naf',
        correctAnswer: 'Na(8 crosses), 1+ | F(7 dots, 1 cross), 1-',
        markScheme: {
          criteria: [
            'sodium with 8 crosses in outer shell ;',
            'fluoride with 7 dots and 1 cross in outer shell ;',
            '(1)+ and (1)− charges ;'
          ],
          explanation:
            'A sodium atom (2,8,1) transfers its single outer electron (shown as a cross ✕) to a fluorine atom (2,7). Now the sodium ion [Na]⁺ has a full outer shell of 8 crosses (2,8) and a +1 charge. The fluoride ion [F]⁻ has its 7 original dots (●) plus 1 transferred cross (✕) = 8 outer electrons and a −1 charge.'
        }
      },
      {
        id: 'p4m-q4-c-i',
        partLabel: '(c)',
        subLabel: 'i',
        questionText: 'Fig. 4.2 shows equipment used in the electrolysis of molten sodium fluoride.\nDefine electrolysis.',
        marks: 2,
        type: 'text',
        correctAnswer:
          'The breakdown / decomposition of an ionic compound when molten or in aqueous solution by the passage of an electric current.',
        acceptableAnswers: ['ionic compound', 'breakdown', 'decomposition', 'electric current', 'electricity'],
        markScheme: {
          criteria: [
            'decomposition of an ionic compound (when molten or in aqueous solution) ;',
            'by (the passage of an electric) current ;'
          ],
          explanation:
            'Electrolysis means "splitting using electricity". You need both key ideas for 2 marks: (1) breakdown/decomposition of an ionic compound (when molten or dissolved in water/aqueous) and (2) caused by passing an electric current through it.'
        }
      },
      {
        id: 'p4m-q4-c-ii',
        partLabel: '(c)',
        subLabel: 'ii',
        questionText: 'Predict the product formed at the positive electrode and negative electrode.',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'anode',
            prefix: 'positive electrode (anode):',
            placeholder: 'e.g. fluorine',
            correct: 'fluorine',
            acceptable: ['fluorine', 'f2'],
            widthClass: 'flex-1'
          },
          {
            id: 'cathode',
            prefix: 'negative electrode (cathode):',
            placeholder: 'e.g. sodium',
            correct: 'sodium',
            acceptable: ['sodium', 'na'],
            widthClass: 'flex-1'
          }
        ],
        correctAnswer: ['fluorine', 'sodium'],
        markScheme: {
          criteria: [
            'positive electrode: fluorine / F₂ ;',
            'negative electrode: sodium / Na ;'
          ],
          explanation:
            'Molten sodium fluoride contains mobile Na⁺ cations and F⁻ anions. Negatively charged fluoride ions (F⁻) are attracted to the positive electrode (anode), lose electrons (oxidation), and form fluorine gas (F₂). Positively charged sodium ions (Na⁺) move to the negative electrode (cathode), gain electrons (reduction), and form molten sodium metal (Na).'
        }
      },
      {
        id: 'p4m-q4-d',
        partLabel: '(d)',
        questionText:
          'Aqueous sodium fluoride reacts with aqueous silver nitrate, AgNO₃, to form aqueous sodium nitrate, NaNO₃, and one other product.\nWrite the balanced symbol equation for this reaction.',
        marks: 1,
        type: 'text',
        correctAnswer: 'NaF + AgNO₃ → NaNO₃ + AgF',
        acceptableAnswers: ['naf + agno3', 'agno3 + naf', 'agf'],
        markScheme: {
          criteria: ['NaF + AgNO₃ → NaNO₃ + AgF ;'],
          explanation:
            'This is a double displacement (ion exchange) reaction: Na⁺ pairs with NO₃⁻ to form NaNO₃, and Ag⁺ pairs with F⁻ to form silver fluoride (AgF). Since Ag⁺ has charge +1 and F⁻ has charge −1, the formula is AgF, and the equation is already balanced 1:1:1:1.'
        }
      }
    ]
  },

  // ==================== QUESTION 5: Tigers, Ecosystems & Alimentary Canal (10 marks) ====================
  {
    questionNumber: 5,
    subject: 'Biology',
    title: 'Tigers, Ecosystems & the Alimentary Canal',
    contextText:
      'Tigers are endangered animals that live wild only in parts of Asia. Tigers catch and eat many different animals.',
    totalMarks: 10,
    parts: [
      {
        id: 'p4m-q5-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText:
          'Table 5.1 shows the estimated number of tigers living wild (1900: 100 000; 2000: 3500; 2020: 4500).\nSuggest two reasons for the difference in the number of tigers between 1900 and 2000.',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'r1',
            prefix: '1.',
            placeholder: 'e.g. habitat destruction / deforestation...',
            correct: 'habitat destruction / deforestation',
            acceptable: ['habitat', 'deforestation', 'hunting', 'poaching', 'climate change', 'pollution', 'disease', 'food', 'prey'],
            widthClass: 'flex-1'
          },
          {
            id: 'r2',
            prefix: '2.',
            placeholder: 'e.g. hunting / climate change / pollution...',
            correct: 'hunting',
            acceptable: ['habitat', 'deforestation', 'hunting', 'poaching', 'climate change', 'pollution', 'disease', 'food', 'prey'],
            widthClass: 'flex-1'
          }
        ],
        correctAnswer: ['habitat destruction / deforestation', 'hunting / climate change / pollution'],
        markScheme: {
          criteria: [
            'Any two from:',
            '• climate change',
            '• habitat destruction / deforestation',
            '• hunting (or poaching)',
            '• pollution'
          ],
          explanation:
            'The wild tiger population dropped sharply from 100 000 to 3500 between 1900 and 2000 due to human pressures: clearing forests for agriculture/urbanisation (habitat destruction/deforestation), illegal hunting/poaching, pollution, and climate change reducing prey availability.'
        }
      },
      {
        id: 'p4m-q5-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText: 'Circle (select) all the words that describe the tiger.',
        marks: 2,
        type: 'multi-choice',
        options: ['carnivore', 'consumer', 'decomposer', 'herbivore', 'producer'],
        correctAnswer: ['carnivore', 'consumer'],
        markScheme: {
          criteria: ['carnivore ;', 'consumer ;'],
          explanation:
            'A tiger obtains energy by eating other organisms (so it is a consumer, not a producer or decomposer) and eats only other animals (so it is a carnivore, not a herbivore).'
        }
      },
      {
        id: 'p4m-q5-b-i',
        partLabel: '(b)',
        subLabel: 'i',
        questionText: 'Select two words in bold to give a correct description of an ecosystem.',
        marks: 2,
        type: 'bold-pairs',
        boldPairs: [
          {
            prefix: 'An ecosystem is a community of',
            choices: ['habitats', 'organisms'],
            correct: 'organisms',
            middle: 'and their'
          },
          {
            prefix: '',
            choices: ['climate', 'environment'],
            correct: 'environment'
          }
        ],
        boldPairSuffix: ', interacting together.',
        correctAnswer: ['organisms', 'environment'],
        markScheme: {
          criteria: ['organisms AND environment selected ;'],
          explanation:
            'By syllabus definition, an ecosystem is a unit containing the community of living organisms and their non-living environment, interacting together.'
        }
      },
      {
        id: 'p4m-q5-b-ii',
        partLabel: '(b)',
        subLabel: 'ii',
        questionText: 'State the word that describes the number of different species that live in an area.',
        marks: 2,
        type: 'text',
        correctAnswer: 'biodiversity',
        acceptableAnswers: ['biodiversity'],
        markScheme: {
          criteria: ['biodiversity ;'],
          explanation:
            'Biodiversity is defined as the number of different species that live in an area.'
        }
      },
      {
        id: 'p4m-q5-c',
        partLabel: '(c)',
        questionText:
          'Tigers have a similar alimentary canal to humans. Complete the flow chart in Fig. 5.1 showing the direction food moves:\nmouth → [ Box 1 ] → stomach → [ Box 2 ] → large intestine',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'box1',
            prefix: 'Box 1 (between mouth and stomach):',
            placeholder: 'e.g. oesophagus',
            correct: 'oesophagus',
            acceptable: ['oesophagus', 'esophagus'],
            widthClass: 'flex-1'
          },
          {
            id: 'box2',
            prefix: 'Box 2 (between stomach and large intestine):',
            placeholder: 'e.g. small intestine',
            correct: 'small intestine',
            acceptable: ['small intestine'],
            widthClass: 'flex-1'
          }
        ],
        correctAnswer: ['oesophagus', 'small intestine'],
        markScheme: {
          criteria: ['oesophagus ;', 'small intestine ;'],
          explanation:
            'Food is swallowed from the mouth down the oesophagus (gullet) into the stomach, then passes into the small intestine (where chemical digestion is completed and digested nutrients are absorbed) before entering the large intestine.'
        }
      }
    ]
  },

  // ==================== QUESTION 6: Car Speed–Time Graph (6 marks) ====================
  {
    questionNumber: 6,
    subject: 'Physics',
    title: 'Speed–Time Graph for a Car Journey',
    contextText: 'Fig. 6.1 shows a speed–time graph for a car on part of a journey along a road.',
    totalMarks: 6,
    parts: [
      {
        id: 'p4m-q6-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'Deduce the time interval for which the car is moving at a constant speed of 20 m/s.',
        marks: 1,
        type: 'number',
        unit: 's',
        correctAnswer: '10',
        acceptableAnswers: ['10', '10.0'],
        markScheme: {
          criteria: ['10 (s) ;'],
          explanation:
            'The horizontal line at speed = 20 m/s runs from t = 0 s to t = 10 s. Each small grid square on the time axis represents 2 s, and the flat section covers 5 small squares: 10 − 0 = 10 s.'
        }
      },
      {
        id: 'p4m-q6-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText:
          'During the journey the car stops at traffic lights.\nDeduce the time interval for which the car stops at the traffic lights.',
        marks: 1,
        type: 'number',
        unit: 's',
        correctAnswer: '20',
        acceptableAnswers: ['20', '20.0'],
        markScheme: {
          criteria: ['20 (s) ;'],
          explanation:
            'The car is stopped when speed = 0 m/s, which lies along the bottom axis from t = 25 s to t = 45 s. Time interval = 45 − 25 = 20 s.'
        }
      },
      {
        id: 'p4m-q6-a-iii',
        partLabel: '(a)',
        subLabel: 'iii',
        questionText: 'On Fig. 6.1 above, click to mark with an X a point at which the car is decelerating.',
        marks: 1,
        type: 'interactive-graph-x',
        correctAnswer: 'Point on line between t = 10 s and t = 25 s',
        markScheme: {
          criteria: ['X on line between t = 10 s and t = 25 s ;'],
          explanation:
            'Deceleration occurs when speed decreases with time, which is shown by the downward-sloping line from (10 s, 20 m/s) to (25 s, 0 m/s). Marking X anywhere along this sloped line earns the mark.'
        }
      },
      {
        id: 'p4m-q6-b',
        partLabel: '(b)',
        questionText: 'For part of the journey the car is travelling at 25 m/s.\nCalculate the speed of the car in km/h.',
        marks: 1,
        type: 'number',
        showWorkingBox: true,
        unit: 'km/h',
        correctAnswer: '90',
        acceptableAnswers: ['90', '90.0'],
        markScheme: {
          criteria: ['90 (km/h) ;'],
          explanation:
            'Convert metres to kilometres (÷ 1000) and seconds to hours (× 3600): 25 m/s × 3600 s/h ÷ 1000 m/km = 25 × 3.6 = 90 km/h.'
        }
      },
      {
        id: 'p4m-q6-c',
        partLabel: '(c)',
        questionText:
          'In another part of the journey the car travels at a constant speed of 30 m/s for 65 s.\nCalculate the distance the car travels in this time interval.',
        marks: 2,
        type: 'number',
        showWorkingBox: true,
        unit: 'm',
        correctAnswer: '1950',
        acceptableAnswers: ['1950'],
        markScheme: {
          criteria: [
            'speed = distance ÷ time (in any form) / distance = 30 × 65 ;',
            '1950 (m) ;'
          ],
          explanation:
            'Using distance = speed × time: distance = 30 m/s × 65 s = 1950 m.'
        }
      }
    ]
  },

  // ==================== QUESTION 7: Palisade Cell & Root Hair Cell (6 marks) ====================
  {
    questionNumber: 7,
    subject: 'Biology',
    title: 'Palisade Cell & Root Hair Cell Adaptations',
    contextText: 'Fig. 7.1 is a diagram of a palisade cell and a root hair cell.',
    totalMarks: 6,
    parts: [
      {
        id: 'p4m-q7-a',
        partLabel: '(a)',
        questionText: 'State the name of two structures visible in both the palisade cell and the root hair cell in Fig. 7.1.',
        marks: 1,
        type: 'multi-field',
        multiFields: [
          {
            id: 's1',
            prefix: 'Structure 1:',
            placeholder: 'e.g. cell wall',
            correct: 'cell wall',
            acceptable: ['vacuole', 'cell membrane', 'cell wall', 'nucleus', 'cytoplasm'],
            widthClass: 'flex-1'
          },
          {
            id: 's2',
            prefix: 'Structure 2:',
            placeholder: 'e.g. nucleus',
            correct: 'nucleus',
            acceptable: ['vacuole', 'cell membrane', 'cell wall', 'nucleus', 'cytoplasm'],
            widthClass: 'flex-1'
          }
        ],
        correctAnswer: ['Any two from: vacuole, cell membrane, cell wall, nucleus, cytoplasm'],
        markScheme: {
          criteria: [
            'Any two from: (large) vacuole ; cell membrane ; cell wall ; nucleus ; cytoplasm ;'
          ],
          explanation:
            'Both cells are plant cells, so both possess a cell wall, cell membrane, cytoplasm, nucleus, and large central vacuole. (Do NOT include chloroplasts — root hair cells grow underground in the dark and have no chloroplasts.)',
          reject: ['chloroplasts']
        }
      },
      {
        id: 'p4m-q7-b',
        partLabel: '(b)',
        questionText: 'Explain how the root hair cell is adapted for its function.',
        marks: 2,
        type: 'text',
        correctAnswer: 'It has a large surface area to increase the rate of absorption of water and mineral ions.',
        acceptableAnswers: ['large surface area', 'surface area', 'absorption', 'absorb', 'water', 'mineral'],
        markScheme: {
          criteria: [
            'large surface area ;',
            'increases (rate of) absorption of, water / mineral ions ;'
          ],
          explanation:
            'The long thin hair-like extension gives the root hair cell a very large surface area in contact with soil water, which increases the rate of absorption of water (by osmosis) and mineral ions (by active transport).'
        }
      },
      {
        id: 'p4m-q7-c',
        partLabel: '(c)',
        questionText:
          'Palisade cells are involved in the synthesis of carbohydrates by photosynthesis.\nExplain the role of palisade cells in photosynthesis.',
        marks: 3,
        type: 'text',
        correctAnswer:
          'They contain large numbers of chloroplasts which contain chlorophyll to absorb light energy and transfer light energy to chemical energy.',
        acceptableAnswers: ['chloroplast', 'chlorophyll', 'light energy', 'chemical energy'],
        markScheme: {
          criteria: [
            'ref to (large numbers of) chloroplasts ;',
            'that contain chlorophyll ;',
            'transfers light energy to chemical energy ;'
          ],
          explanation:
            'Palisade mesophyll cells are packed near the upper surface of the leaf and contain many chloroplasts. Inside the chloroplasts is the green pigment chlorophyll, which absorbs light energy and transfers it into chemical energy stored in glucose/carbohydrates.'
        }
      }
    ]
  },

  // ==================== QUESTION 8: Root Hair Cell Labelling (4 marks) ====================
  {
    questionNumber: 8,
    subject: 'Biology',
    title: 'Structure of a Root Hair Cell',
    contextText: 'Fig. 8.1 is a diagram of a root hair cell.',
    totalMarks: 4,
    parts: [
      {
        id: 'p4m-q8-a',
        partLabel: '(a)',
        questionText: 'Complete the three missing labels on Fig. 8.1.',
        marks: 3,
        type: 'multi-field',
        multiFields: [
          {
            id: 'top-left',
            prefix: 'Top-left box (central space):',
            placeholder: '?',
            correct: 'vacuole',
            acceptable: ['vacuole', 'large vacuole', 'sap vacuole'],
            widthClass: 'flex-1'
          },
          {
            id: 'bottom-left',
            prefix: 'Bottom-left box (dotted jelly region):',
            placeholder: '?',
            correct: 'cytoplasm',
            acceptable: ['cytoplasm'],
            widthClass: 'flex-1'
          },
          {
            id: 'bottom-right',
            prefix: 'Bottom-right box (dark oval):',
            placeholder: '?',
            correct: 'nucleus',
            acceptable: ['nucleus'],
            widthClass: 'flex-1'
          }
        ],
        correctAnswer: ['vacuole', 'cytoplasm', 'nucleus'],
        markScheme: {
          criteria: [
            'Top-left box: vacuole ;',
            'Bottom-left box: cytoplasm ;',
            'Bottom-right box: nucleus ;'
          ],
          explanation:
            'The large central space filled with cell sap is the vacuole; the stippled region surrounding it inside the cell membrane is the cytoplasm; the dark oval structure is the nucleus.'
        }
      },
      {
        id: 'p4m-q8-b',
        partLabel: '(b)',
        questionText: 'State the function of the cell wall.',
        marks: 1,
        type: 'text',
        correctAnswer: 'Support / strengthen the cell.',
        acceptableAnswers: ['support', 'strengthen', 'strength', 'shape', 'structure', 'burst'],
        markScheme: {
          criteria: ['support / strengthen the cell ;'],
          explanation:
            'The cellulose cell wall provides structural strength and support to the plant cell (and prevents it from bursting when water enters by osmosis).'
        }
      }
    ]
  },

  // ==================== QUESTION 9: Female Reproduction, Circulation & Diet (10 marks) ====================
  {
    questionNumber: 9,
    subject: 'Biology',
    title: 'Female Reproduction, Menstrual Cycle, Blood Vessels & Diet',
    contextText: 'Fig. 9.1 is a diagram of the female reproductive system in humans.',
    totalMarks: 10,
    parts: [
      {
        id: 'p4m-q9-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'Name the part labelled Q in Fig. 9.1.',
        marks: 1,
        type: 'text',
        correctAnswer: 'ovary',
        acceptableAnswers: ['ovary', 'ovaries'],
        markScheme: {
          criteria: ['ovary ;'],
          explanation:
            'Part Q points to one of the two ovaries, which produce and release egg cells (ova) and female sex hormones.'
        }
      },
      {
        id: 'p4m-q9-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText: 'On Fig. 9.1 above, click on the diagram to label the vagina with the letter V.',
        marks: 1,
        type: 'interactive-repro-v',
        correctAnswer: 'V pointing to the lower muscular canal (vagina)',
        markScheme: {
          criteria: ['vagina labelled with V ;'],
          explanation:
            'The vagina is the muscular tube at the bottom leading from the cervix (base of the uterus) to the outside opening.'
        }
      },
      {
        id: 'p4m-q9-b',
        partLabel: '(b)',
        questionText: 'Describe how the thickness of the uterus lining changes from day 1 to day 28 of the menstrual cycle.',
        marks: 2,
        type: 'text',
        correctAnswer: 'The thickness decreases (during days 1–5 / menstruation) and then increases (thickens again up to day 28).',
        acceptableAnswers: ['decreases and then increases', 'decreases then increases', 'thins then thickens', 'breaks down'],
        markScheme: {
          criteria: ['decreases AND then increases ;'],
          explanation:
            'During days 1–5 (menstruation), the uterus lining breaks down and sheds, so its thickness decreases. After menstruation stops, the lining repairs itself and builds up again (thickness increases) ready in case a fertilised egg implants.',
          guidance: 'Must state both the initial decrease and subsequent increase for full marks.'
        }
      },
      {
        id: 'p4m-q9-c-i',
        partLabel: '(c)',
        subLabel: 'i',
        questionText: 'Complete the sentences about blood vessels.',
        marks: 3,
        type: 'multi-field',
        multiFields: [
          {
            id: 'capillaries',
            prefix: 'The human circulatory system contains three main types of blood vessels: arteries, veins and',
            suffix: '.',
            placeholder: '?',
            correct: 'capillaries',
            acceptable: ['capillaries', 'capillary'],
            widthClass: 'w-36'
          },
          {
            id: 'lumen',
            prefix: 'Arteries have thicker walls than veins, but veins have a',
            suffix: 'with a larger diameter.',
            placeholder: '?',
            correct: 'lumen',
            acceptable: ['lumen'],
            widthClass: 'w-32'
          },
          {
            id: 'valves',
            prefix: 'Veins have',
            suffix: 'to ensure the one-way flow of blood.',
            placeholder: '?',
            correct: 'valves',
            acceptable: ['valves', 'valve'],
            widthClass: 'w-32'
          }
        ],
        correctAnswer: ['capillaries', 'lumen', 'valves'],
        markScheme: {
          criteria: ['1. capillaries ;', '2. lumen ;', '3. valves ;'],
          explanation:
            'The three main vessel types are arteries, veins, and capillaries. Veins carry blood back to the heart at lower pressure, so they have a wider central cavity (lumen) to reduce resistance and contain one-way valves to prevent backflow of blood.'
        }
      },
      {
        id: 'p4m-q9-c-ii',
        partLabel: '(c)',
        subLabel: 'ii',
        questionText: 'State the component of blood that transports oxygen.',
        marks: 1,
        type: 'text',
        correctAnswer: 'red blood cell',
        acceptableAnswers: ['red blood cell', 'red blood cells', 'rbc', 'haemoglobin', 'hemoglobin'],
        markScheme: {
          criteria: ['red blood cell ;'],
          explanation:
            'Red blood cells contain haemoglobin, which binds reversibly with oxygen in the lungs to form oxyhaemoglobin and releases oxygen to respiring body tissues.'
        }
      },
      {
        id: 'p4m-q9-d-i',
        partLabel: '(d)',
        subLabel: 'i',
        questionText: 'Iron and calcium are needed as part of a balanced diet.\nSelect one principal source of iron.',
        marks: 1,
        type: 'choice',
        options: ['apples', 'milk', 'nuts', 'vegetable oil'],
        correctAnswer: 'nuts',
        markScheme: {
          criteria: ['nuts ;'],
          explanation:
            'Among the four options, nuts are a good dietary source of iron (along with red meat, liver, and dark leafy greens). Milk is rich in calcium, apples provide vitamins/fibre, and vegetable oil provides fats.'
        }
      },
      {
        id: 'p4m-q9-d-ii',
        partLabel: '(d)',
        subLabel: 'ii',
        questionText: 'State the dietary importance of calcium.',
        marks: 1,
        type: 'text',
        correctAnswer: 'Healthy / strong bones and teeth.',
        acceptableAnswers: ['bone', 'teeth', 'tooth'],
        markScheme: {
          criteria: ['healthy bones / teeth ;'],
          explanation:
            'Calcium is an essential mineral ion needed for building and maintaining strong, healthy bones and teeth (preventing rickets in children and brittle bones).'
        }
      }
    ]
  },

  // ==================== QUESTION 10: Human Heart & Exercise Heart Rate (10 marks, Bio B9/B12) ====================
  {
    questionNumber: 10,
    subject: 'Biology',
    title: 'Human Heart Structure & Effect of Exercise on Heart Rate',
    contextText:
      'Figure 10.1 shows a diagram of the human heart, and Figure 10.2 shows a student’s heart rate before, during and after physical activity.',
    totalMarks: 10,
    parts: [
      {
        id: 'p4m-q10-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'Use the letters A–E on Figure 10.1 to identify the:',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'rv',
            prefix: 'right ventricle:',
            placeholder: 'Letter A–E',
            correct: 'D',
            acceptable: ['d'],
            widthClass: 'w-28'
          },
          {
            id: 'septum',
            prefix: 'septum:',
            placeholder: 'Letter A–E',
            correct: 'C',
            acceptable: ['c'],
            widthClass: 'w-28'
          }
        ],
        correctAnswer: ['D', 'C'],
        markScheme: {
          criteria: ['right ventricle: D ;', 'septum: C ;'],
          explanation:
            'Remember that heart diagrams are drawn as if facing the patient: the viewer’s left side shows the RIGHT side of the heart (E = right atrium, D = right ventricle). C points to the muscular septum separating oxygenated blood on the left side (A, B) from deoxygenated blood on the right side (E, D).'
        }
      },
      {
        id: 'p4m-q10-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText:
          'Describe the role of the parts labelled X and Y in Figure 10.1 in the movement of blood through the heart.',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'roleX',
            prefix: 'X (valve):',
            placeholder: 'e.g. prevents backflow / ensures one-way flow...',
            correct: 'ensures one-way flow of blood / prevents backflow of blood',
            acceptable: ['backflow', 'one-way', 'one way', 'same direction'],
            widthClass: 'flex-1 min-w-[240px]'
          },
          {
            id: 'roleY',
            prefix: 'Y (heart muscle wall):',
            placeholder: 'e.g. contracts to pump / push blood...',
            correct: 'contracts to push / pump blood out of the heart',
            acceptable: ['contract', 'pump', 'push', 'squeeze', 'compress'],
            widthClass: 'flex-1 min-w-[240px]'
          }
        ],
        correctAnswer: [
          'ensures one-way flow / prevents backflow of blood',
          'contracts to push / pump blood'
        ],
        markScheme: {
          criteria: [
            'X (valve): it ensures one-way flow (of blood) / prevents backflow (of blood) ;',
            'Y (muscle): it contracts to push / pump (blood) ;'
          ],
          explanation:
            'Label X is an atrioventricular (bicuspid) valve, which closes when the left ventricle contracts so blood cannot flow backwards into the left atrium. Label Y is the thick muscular wall of the left ventricle, which contracts forcefully to pump blood at high pressure through the aorta to the whole body.',
          guidance:
            'IGNORE just "one-way valve" for X (must state one-way flow / prevents backflow); IGNORE just "it contracts" for Y (must include pushing/pumping blood).'
        }
      },
      {
        id: 'p4m-q10-b-i',
        partLabel: '(b)',
        subLabel: 'i',
        questionText:
          'Calculate the percentage increase in heart rate between the time physical activity starts and ends shown in Figure 10.2.',
        marks: 3,
        type: 'number',
        showWorkingBox: true,
        unit: '%',
        correctAnswer: '112',
        acceptableAnswers: ['112', '111.8', '111.76', '111.7647', '110'],
        markScheme: {
          criteria: [
            'M1: 144 and 68 (seen) or difference = 76 ;',
            'M2: (76 × 100) ÷ 68 OR (144 ÷ 68 × 100) − 100 ;',
            'M3: 112 (%) ;'
          ],
          explanation:
            'From Figure 10.2:\n• At t = 5 min (activity starts): heart rate = 68 beats per minute.\n• At t = 15 min (activity ends): heart rate = 144 beats per minute.\n• Increase = 144 − 68 = 76 bpm.\n• Percentage increase = (76 ÷ 68) × 100 = 111.76% ≈ 112%.',
          guidance:
            'ALLOW 112 with no working for all 3 marks. ALLOW 111.76… or 110% (2 s.f.). Max 2 marks if readings from graph are slightly off but correct percentage-increase method and evaluation are shown.'
        }
      },
      {
        id: 'p4m-q10-b-ii',
        partLabel: '(b)',
        subLabel: 'ii',
        questionText:
          'Explain the change in heart rate between 15 minutes and 20 minutes shown in Figure 10.2.',
        marks: 3,
        type: 'text',
        correctAnswer:
          'Heart rate decreases because there is less muscle contraction, so muscles require less energy and less oxygen, resulting in a decrease in aerobic respiration.',
        acceptableAnswers: [
          'decreas',
          'drop',
          'fall',
          'muscle contraction',
          'less energy',
          'less oxygen',
          'respiration'
        ],
        markScheme: {
          criteria: [
            'Any three from:',
            '• less muscle contraction ;',
            '• (muscles) require less energy ;',
            '• (muscles) require less oxygen ;',
            '• decrease in respiration ;'
          ],
          explanation:
            'Between 15 and 20 minutes (after exercise stops), skeletal muscles are no longer contracting vigorously. Their demand for energy and oxygen falls, so the rate of cellular respiration decreases and the heart does not need to pump blood as fast (note: it falls gradually rather than instantly as oxygen debt is repaid).',
          guidance:
            'Mention of decrease / less only required once. IGNORE references to heart contraction or "provide oxygen".'
        }
      }
    ]
  },

  // ==================== QUESTION 11: Petroleum Fractions, Alkanes, Cracking & Pollutants (10 marks, Chem C10/C11) ====================
  {
    questionNumber: 11,
    subject: 'Chemistry',
    title: 'Petroleum Fractions, Alkanes, Cracking & Air Pollutants',
    contextText:
      'The list shows four fractions obtained from petroleum: bitumen, diesel oil, naphtha, refinery gas.',
    totalMarks: 10,
    parts: [
      {
        id: 'p4m-q11-a',
        partLabel: '(a)',
        questionText:
          'Each fraction contains molecules of different chain length.\nPlace these four fractions in order of increasing chain length (from shortest chain length to longest chain length).',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'f1',
            prefix: '1 (shortest):',
            placeholder: 'fraction...',
            correct: 'refinery gas',
            acceptable: ['refinery gas'],
            widthClass: 'w-36'
          },
          {
            id: 'f2',
            prefix: '2:',
            placeholder: 'fraction...',
            correct: 'naphtha',
            acceptable: ['naphtha'],
            widthClass: 'w-36'
          },
          {
            id: 'f3',
            prefix: '3:',
            placeholder: 'fraction...',
            correct: 'diesel oil',
            acceptable: ['diesel oil', 'diesel'],
            widthClass: 'w-36'
          },
          {
            id: 'f4',
            prefix: '4 (longest):',
            placeholder: 'fraction...',
            correct: 'bitumen',
            acceptable: ['bitumen'],
            widthClass: 'w-36'
          }
        ],
        correctAnswer: ['refinery gas', 'naphtha', 'diesel oil', 'bitumen'],
        markScheme: {
          criteria: [
            'M1: refinery gas at left end (position 1) and bitumen at right end (position 4) ;',
            'M2: correct order for naphtha (position 2) and diesel oil (position 3) ;'
          ],
          explanation:
            'In fractional distillation of petroleum, smaller/shorter hydrocarbons have weaker intermolecular forces and lower boiling points, so they rise to the top (refinery gas, then naphtha). Longer-chain molecules have higher boiling points and collect near the bottom (diesel oil, then thick bitumen at the very bottom).',
          guidance: 'ALLOW 1 mark for any two adjacent fractions in the right order or the full order reversed.'
        }
      },
      {
        id: 'p4m-q11-b-i',
        partLabel: '(b)',
        subLabel: 'i',
        questionText:
          'Figure 11.1 shows the displayed structure of a hydrocarbon obtained from petroleum.\nDeduce the molecular formula for this hydrocarbon.',
        marks: 1,
        type: 'text',
        correctAnswer: 'C₁₀H₂₂',
        acceptableAnswers: ['c10h22', 'h22c10'],
        markScheme: {
          criteria: ['C₁₀H₂₂ (or H₂₂C₁₀) ;'],
          explanation:
            'Counting the atoms in Figure 11.1 gives 10 carbon atoms and 22 hydrogen atoms (fitting the general alkane formula CₙH₂ₙ₊₂ → 2(10) + 2 = 22), so the molecular formula is C₁₀H₂₂.'
        }
      },
      {
        id: 'p4m-q11-b-ii',
        partLabel: '(b)',
        subLabel: 'ii',
        questionText:
          'The hydrocarbon in Figure 11.1 is a member of a homologous series.\nName this homologous series.',
        marks: 1,
        type: 'text',
        correctAnswer: 'alkane',
        acceptableAnswers: ['alkane', 'alkanes'],
        markScheme: {
          criteria: ['alkane (allow alkanes) ;'],
          explanation:
            'Because every carbon–carbon bond in Figure 11.1 is a single covalent bond (a saturated hydrocarbon) and its formula follows CₙH₂ₙ₊₂, it belongs to the alkane homologous series.'
        }
      },
      {
        id: 'p4m-q11-b-iii',
        partLabel: '(b)',
        subLabel: 'iii',
        questionText:
          'The hydrocarbon shown in Figure 11.1 is used to make smaller hydrocarbons by cracking, as shown in Figure 11.2.\nComplete Figure 11.2 below:\n• State the conditions required for cracking.\n• Construct the displayed structure of the second product, showing all atoms and bonds.',
        marks: 3,
        type: 'interactive-cracking',
        correctAnswer: ['high temperature', 'catalyst', 'C=C double bond', '2 H per C (C2H4)'],
        markScheme: {
          criteria: [
            'M1 (conditions): high temperature AND catalyst (allow 450–700 °C / zeolite) ;',
            'M2 (structure): C=C double bond shown / indication that an alkene is formed ;',
            'M3 (hydrogens): correct number of hydrogens (2 H) bonded to each carbon (C₂H₄, ethene) ;'
          ],
          explanation:
            'Cracking breaks large alkane molecules into a smaller alkane plus a reactive alkene using a high temperature (around 450–700 °C) and a catalyst.\nBalancing the atoms: C₁₀H₂₂ → C₈H₁₈ (octane) + C₂H₄ (ethene).\nEthene contains a C=C double covalent bond with two hydrogen atoms single-bonded to each carbon atom.',
          guidance: 'Allow 1 mark for C₂H₄ shown without full displayed bonds only for MP3.'
        }
      },
      {
        id: 'p4m-q11-c-i',
        partLabel: '(c)',
        subLabel: 'i',
        questionText:
          'Diesel oil contains sulfur. The complete combustion of diesel oil forms carbon dioxide.\nName one other air pollutant formed by the complete combustion of diesel oil.',
        marks: 1,
        type: 'text',
        correctAnswer: 'sulfur dioxide',
        acceptableAnswers: [
          'sulfur dioxide',
          'sulphur dioxide',
          'so2',
          'oxides of nitrogen',
          'nitrogen oxide',
          'nitrogen dioxide',
          'nox',
          'sulfur oxide'
        ],
        markScheme: {
          criteria: ['sulfur dioxide (allow oxides of nitrogen / sulfur oxide) ;'],
          explanation:
            'Because diesel oil contains sulfur impurities, when it burns completely in oxygen the sulfur oxidises to form sulfur dioxide (SO₂), which causes acid rain. High engine temperatures can also cause nitrogen and oxygen from air to form oxides of nitrogen.',
          guidance: 'IGNORE water or SO.'
        }
      },
      {
        id: 'p4m-q11-c-ii',
        partLabel: '(c)',
        subLabel: 'ii',
        questionText:
          'Higher concentrations of carbon dioxide in the air lead to increased global warming.\nState two strategies to reduce the concentration of carbon dioxide in the air.',
        marks: 2,
        type: 'multi-field',
        multiFields: [
          {
            id: 'strat1',
            prefix: '1.',
            placeholder: 'e.g. planting trees / decreasing fossil fuel use...',
            correct: 'planting trees',
            acceptable: [
              'plant',
              'tree',
              'reforest',
              'afforest',
              'fossil fuel',
              'renewable',
              'solar',
              'wind',
              'hydro',
              'nuclear',
              'carbon capture',
              'public transport',
              'electric vehicle',
              'bicycle',
              'walk'
            ],
            widthClass: 'flex-1'
          },
          {
            id: 'strat2',
            prefix: '2.',
            placeholder: 'e.g. increasing use of renewable energy...',
            correct: 'increasing use of renewable energy',
            acceptable: [
              'plant',
              'tree',
              'reforest',
              'afforest',
              'fossil fuel',
              'renewable',
              'solar',
              'wind',
              'hydro',
              'nuclear',
              'carbon capture',
              'public transport',
              'electric vehicle',
              'bicycle',
              'walk'
            ],
            widthClass: 'flex-1'
          }
        ],
        correctAnswer: ['planting trees', 'decreasing use of fossil fuels / increasing renewable energy'],
        markScheme: {
          criteria: [
            'Any two distinct strategies from:',
            '• planting trees / plants ;',
            '• decreasing use of fossil fuels ;',
            '• increasing use of renewable energy (or named renewable source e.g. solar / wind) ;',
            '• valid alternative e.g. carbon capture, using public transport / electric vehicles ;'
          ],
          explanation:
            'Planting more trees increases photosynthesis, which removes carbon dioxide from the atmosphere. Switching from fossil fuels to renewable energy sources (such as solar or wind) and using energy-efficient / public transport reduces new CO₂ emissions.',
          guidance: 'IGNORE reduction in livestock farming (that mainly reduces methane, CH₄, not CO₂).'
        }
      }
    ]
  }
];
