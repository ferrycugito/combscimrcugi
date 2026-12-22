// Official Cambridge IGCSE Combined Science 0653 Paper 4 (32/M/J/26) Examination Data & Mark Scheme
// Total Marks: 80 marks across 9 questions (Biology: Q1-Q3, Chemistry: Q4-Q6, Physics: Q7-Q9)

export interface QuestionPart {
  id: string;
  partLabel: string;
  subLabel?: string;
  questionText: string;
  marks: number;
  type: 'text' | 'choice' | 'multi-choice' | 'cloze' | 'number' | 'interactive-label';
  options?: string[];
  correctAnswer: string | string[];
  acceptableAnswers?: string[];
  unit?: string;
  markScheme: {
    criteria: string[];
    guidance: string;
    allow?: string[];
    reject?: string[];
    ignore?: string[];
  };
  clozeParts?: {
    prefix?: string;
    suffix?: string;
    placeholder?: string;
    correct: string;
    options: string[];
  }[];
}

export interface PaperQuestion {
  questionNumber: number;
  subject: 'Biology' | 'Chemistry' | 'Physics';
  title: string;
  contextText: string;
  figureId?: string;
  figureCaption?: string;
  totalMarks: number;
  parts: QuestionPart[];
}

export const PAPER_4_MYE_REVIEW_QUESTIONS: PaperQuestion[] = [
  // ==================== QUESTION 1: Human Reproduction (9 marks) ====================
  {
    questionNumber: 1,
    subject: 'Biology',
    title: 'Human Reproduction & Living Characteristics',
    contextText: 'This question investigates the male reproductive system, fertilisation in humans, characteristics of living organisms, and sexually transmitted infections.',
    figureId: 'fig1_1',
    figureCaption: 'Figure 1.1: Structure of the male reproductive system in humans.',
    totalMarks: 9,
    parts: [
      {
        id: 'q1-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'State the letter in Figure 1.1 that identifies the penis.',
        marks: 1,
        type: 'choice',
        options: ['A', 'B', 'C', 'D', 'E'],
        correctAnswer: 'C',
        markScheme: {
          criteria: ['Letter C identifies the penis (containing the urethra).'],
          guidance: 'Letter C identifies the erectile tissue / penis.'
        }
      },
      {
        id: 'q1-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText: 'State the letter in Figure 1.1 that identifies the part that produces a fluid for sperm to swim in.',
        marks: 1,
        type: 'choice',
        options: ['A', 'B', 'C', 'D', 'E'],
        correctAnswer: 'A',
        markScheme: {
          criteria: ['Letter A identifies the prostate gland / seminal vesicle.'],
          guidance: 'Produces seminal fluid for sperm nourishment and mobility.'
        }
      },
      {
        id: 'q1-b',
        partLabel: '(b)',
        questionText: 'Complete the sentences about reproduction in humans. Choose words from the list:\n[cells, cytoplasm, ovary, oviduct, nuclei, uterus, vagina]\nEach word may be used once, more than once or not at all.',
        marks: 3,
        type: 'cloze',
        correctAnswer: ['vagina', 'oviduct', 'nuclei'],
        clozeParts: [
          {
            prefix: 'The male releases sperm into the',
            suffix: 'of the female.',
            correct: 'vagina',
            options: ['cells', 'cytoplasm', 'ovary', 'oviduct', 'nuclei', 'uterus', 'vagina']
          },
          {
            prefix: 'A sperm fertilises an egg cell in the',
            suffix: '.',
            correct: 'oviduct',
            options: ['cells', 'cytoplasm', 'ovary', 'oviduct', 'nuclei', 'uterus', 'vagina']
          },
          {
            prefix: 'Fertilisation is the fusion of the',
            suffix: 'from a male gamete and a female gamete.',
            correct: 'nuclei',
            options: ['cells', 'cytoplasm', 'ovary', 'oviduct', 'nuclei', 'uterus', 'vagina']
          }
        ],
        markScheme: {
          criteria: [
            '1. vagina',
            '2. oviduct (fallopian tube)',
            '3. nuclei'
          ],
          guidance: 'Award 1 mark for each correct word in the exact sentence position.'
        }
      },
      {
        id: 'q1-c',
        partLabel: '(c)',
        questionText: 'Reproduction is one of the characteristics of living organisms. State two other characteristics of living organisms.',
        marks: 2,
        type: 'text',
        correctAnswer: 'Movement, Respiration, Sensitivity, Growth, Excretion, Nutrition',
        acceptableAnswers: [
          'movement', 'respiration', 'sensitivity', 'growth', 'excretion', 'nutrition', 'irritability'
        ],
        markScheme: {
          criteria: [
            'Any two from:',
            '• movement',
            '• respiration',
            '• sensitivity (allow irritability)',
            '• growth',
            '• excretion',
            '• nutrition'
          ],
          guidance: 'Ignore reproduction (given in question stem). Allow irritability instead of sensitivity. Ignore egestion and eating.',
          allow: ['irritability'],
          ignore: ['reproduction', 'egestion', 'eating'],
          reject: []
        }
      },
      {
        id: 'q1-d',
        partLabel: '(d)',
        questionText: 'Sexually transmitted infections are caused by pathogens transmitted in bodily fluids. Figure 1.2 is a graph showing the percentage of a population with one type of STI across age groups (<20: 1.5%, 20–24: 2.5%, 25–29: 1.7%, 30–39: 0.9%, 40+: 0.1%). Describe the data in Figure 1.2.',
        marks: 2,
        type: 'text',
        correctAnswer: 'Highest percentage in age group 20–24 (2.5%), lowest percentage in age group 40+ (0.1%). Infection rates increase to a peak at 20–24 and then steadily decrease with age.',
        acceptableAnswers: [
          'highest percentage in age group 20-24',
          'lowest percentage in age group 40+',
          'increases then decreases with age',
          'peak at 2.5% and minimum 0.1%'
        ],
        markScheme: {
          criteria: [
            'Any two from:',
            '• highest percentage in age group 20–24 (years)',
            '• lowest percentage in age group 40+ (years)',
            '• idea that percentage numbers increase then decrease with age',
            '• quotes maximum (2.5%) and minimum (0.1%) percentages'
          ],
          guidance: 'Allow: In age groups <20 and 20–24 the percentage is higher. Allow 1 mark for saying after the peak the rate of infection decreases with age if the highest percentage (20–24 age group) is identified.'
        }
      }
    ]
  },

  // ==================== QUESTION 2: Cells & Blood Circulation (10 marks) ====================
  {
    questionNumber: 2,
    subject: 'Biology',
    title: 'Red Blood Cells, Diffusion, Heart & Macromolecules',
    contextText: 'This question assesses cell dimensions, magnification calculations, diffusion, components of human blood, coronary circulation, and biochemical building blocks.',
    figureId: 'fig2_1',
    figureCaption: 'Figure 2.1: Microscopic image of a red blood cell. Figure 2.2: Drawing of the human heart.',
    totalMarks: 10,
    parts: [
      {
        id: 'q2-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'The diameter of the red blood cell image in Figure 2.1 is 40 mm. The actual diameter of the red blood cell is 0.008 mm. Calculate the magnification of the image.',
        marks: 2,
        type: 'number',
        correctAnswer: '5000',
        unit: '×',
        markScheme: {
          criteria: [
            'magnification = image size ÷ actual size (40 ÷ 0.008) [1 mark]',
            '5000 (×) [1 mark]'
          ],
          guidance: 'Correct answer 5000 gains 2 marks. Do not accept incorrect substitution (e.g. 0.008 ÷ 40).'
        }
      },
      {
        id: 'q2-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText: 'Oxygen moves into a red blood cell by diffusion. Complete the definition of diffusion:\n"Diffusion is the ________ movement of particles from a region of their ________ concentration to a region of their ________ concentration as a result of their random movement."',
        marks: 2,
        type: 'cloze',
        correctAnswer: ['net', 'higher', 'lower'],
        clozeParts: [
          { prefix: 'Diffusion is the', suffix: 'movement of particles', correct: 'net', options: ['net', 'random', 'fast', 'total'] },
          { prefix: 'from a region of their', suffix: 'concentration', correct: 'higher', options: ['higher', 'lower', 'equal'] },
          { prefix: 'to a region of their', suffix: 'concentration.', correct: 'lower', options: ['higher', 'lower', 'equal'] }
        ],
        markScheme: {
          criteria: [
            '1. net (allow overall)',
            '2. higher AND lower (in correct order)'
          ],
          guidance: 'Mark 1 for "net". Mark 2 for "higher" then "lower" in correct order.'
        }
      },
      {
        id: 'q2-b',
        partLabel: '(b)',
        questionText: 'Blood contains red blood cells. State two other components of blood.',
        marks: 2,
        type: 'text',
        correctAnswer: 'Plasma and White blood cells (or Platelets)',
        acceptableAnswers: ['plasma', 'white blood cells', 'wbc', 'platelets'],
        markScheme: {
          criteria: [
            'Any two from:',
            '• plasma',
            '• white blood cells (allow WBC)',
            '• platelets'
          ],
          guidance: 'Ignore red blood cells (given in stem). Allow WBC. Ignore lymphocytes / phagocytes (as sub-types of WBC).'
        }
      },
      {
        id: 'q2-c-i',
        partLabel: '(c)',
        subLabel: 'i',
        questionText: 'Figure 2.2 is a drawing of the human heart. Identify the coronary artery on Figure 2.2 (which branches across the outer muscular surface of the heart to supply heart muscle tissue with blood).',
        marks: 1,
        type: 'choice',
        options: ['Aorta', 'Vena Cava', 'Pulmonary Artery', 'Coronary Artery on heart surface'],
        correctAnswer: 'Coronary Artery on heart surface',
        markScheme: {
          criteria: ['Any coronary artery branching over the cardiac muscle labelled C [1 mark]'],
          guidance: 'Identifies the network of vessels supplying oxygenated blood directly to the myocardium.'
        }
      },
      {
        id: 'q2-c-ii',
        partLabel: '(c)',
        subLabel: 'ii',
        questionText: 'Blood flows through the hollow centre of an artery. Circle the name of this hollow centre.',
        marks: 1,
        type: 'choice',
        options: ['lumen', 'septum', 'vacuole', 'valve'],
        correctAnswer: 'lumen',
        markScheme: {
          criteria: ['lumen [1 mark]'],
          guidance: 'The internal central cavity through which blood circulates is the lumen.'
        }
      },
      {
        id: 'q2-d-i',
        partLabel: '(d)',
        subLabel: 'i',
        questionText: 'Blood transports amino acids and glucose around the body. State the name of the large molecules made from amino acids.',
        marks: 1,
        type: 'text',
        correctAnswer: 'proteins',
        acceptableAnswers: ['protein', 'proteins', 'polypeptide', 'polypeptides'],
        markScheme: {
          criteria: ['proteins / protein / polypeptide [1 mark]'],
          guidance: 'Allow (poly)peptide. Ignore enzymes.'
        }
      },
      {
        id: 'q2-d-ii',
        partLabel: '(d)',
        subLabel: 'ii',
        questionText: 'State the three chemical elements that are present in all glucose molecules.',
        marks: 1,
        type: 'text',
        correctAnswer: 'carbon, hydrogen, oxygen',
        acceptableAnswers: ['carbon, hydrogen, oxygen', 'carbon hydrogen oxygen', 'C, H, O', 'C H O'],
        markScheme: {
          criteria: ['carbon AND hydrogen AND oxygen [1 mark]'],
          guidance: 'Any order. Allow chemical symbols C, H, O. Do not accept diatomic molecules H2 or O2 alone. List rule applies.'
        }
      }
    ]
  },

  // ==================== QUESTION 3: Plant Transport & Photosynthesis (8 marks) ====================
  {
    questionNumber: 3,
    subject: 'Biology',
    title: 'Plant Transport (Xylem) & Rate of Photosynthesis',
    contextText: 'This question investigates root anatomy, the xylem pathway, raw materials of photosynthesis, gas collection, and light energy conversion.',
    figureId: 'fig3_1',
    figureCaption: 'Figure 3.1: Diagram of a root section showing xylem T. Figure 3.2: Apparatus measuring rate of photosynthesis.',
    totalMarks: 8,
    parts: [
      {
        id: 'q3-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'The part labelled T in Figure 3.1 (xylem) transports water from the root to the stem. State two other functions of the part labelled T.',
        marks: 2,
        type: 'text',
        correctAnswer: '1. Transport mineral ions / minerals / nutrients\n2. Support / provides mechanical strength / keeps plant upright',
        acceptableAnswers: [
          'transport mineral ions', 'transport minerals', 'transport nutrients',
          'support', 'structural support', 'mechanical support', 'strength', 'stability', 'keeps plant upright'
        ],
        markScheme: {
          criteria: [
            '1. transport mineral ions (allow minerals / nutrients) [1 mark]',
            '2. support (allow strength / stability / keeps the plant upright) [1 mark]'
          ],
          guidance: 'Do not accept downward transport or transport towards root. Ignore structure / shape alone.'
        }
      },
      {
        id: 'q3-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText: 'Water enters root hair cells. Complete the flow chart to show the pathway of water through the plant:\nroot hair cells ➔ [ Box 1 ] ➔ part T ➔ [ Box 2 ]',
        marks: 2,
        type: 'cloze',
        correctAnswer: ['root cortex cells', 'mesophyll cells'],
        clozeParts: [
          { prefix: 'root hair cells ➔', suffix: '➔ part T ➔', correct: 'root cortex cells', options: ['root cortex cells', 'phloem cells', 'stomata'] },
          { prefix: '', suffix: 'in leaf', correct: 'mesophyll cells', options: ['mesophyll cells', 'guard cells', 'epidermal cells'] }
        ],
        markScheme: {
          criteria: [
            'Box 1: (root) cortex (cells) [1 mark]',
            'Box 2: mesophyll (cells) [1 mark]'
          ],
          guidance: 'Ignore spongy / palisade.'
        }
      },
      {
        id: 'q3-b-i',
        partLabel: '(b)',
        subLabel: 'i',
        questionText: 'Name the gas collected in the test-tube in Figure 3.2 that is produced during photosynthesis.',
        marks: 1,
        type: 'text',
        correctAnswer: 'oxygen',
        acceptableAnswers: ['oxygen', 'O2', 'oxygen gas'],
        markScheme: {
          criteria: ['oxygen / O2 [1 mark]'],
          guidance: 'Allow formula O2.'
        }
      },
      {
        id: 'q3-b-ii',
        partLabel: '(b)',
        subLabel: 'ii',
        questionText: 'The rate of photosynthesis is measured by counting bubbles per minute. The lamp is switched off. Describe and explain the change in the rate of bubbling.',
        marks: 2,
        type: 'text',
        correctAnswer: 'The rate of bubbling decreases / slows down because light energy is needed for photosynthesis.',
        acceptableAnswers: [
          'rate decreases because light is needed',
          'decreases because light energy is required',
          'slows down because no light for photosynthesis'
        ],
        markScheme: {
          criteria: [
            'Description: decreases / slows / lowers [1 mark]',
            'Explanation: light (energy) is needed / required for photosynthesis [1 mark]'
          ],
          guidance: 'Do not accept sunlight / solar (the apparatus uses an electrical lamp).'
        }
      },
      {
        id: 'q3-c',
        partLabel: '(c)',
        questionText: 'Name the green substance in plant cells that transfers light energy into chemical energy during photosynthesis.',
        marks: 1,
        type: 'text',
        correctAnswer: 'chlorophyll',
        acceptableAnswers: ['chlorophyll'],
        markScheme: {
          criteria: ['chlorophyll [1 mark]'],
          guidance: 'Do not accept chloroplast (the question asks for the substance/pigment, not the organelle).'
        }
      }
    ]
  },

  // ==================== QUESTION 4: Group I Elements & Alloys (9 marks) ====================
  {
    questionNumber: 4,
    subject: 'Chemistry',
    title: 'Group I Elements (Alkali Metals), Trends & Alloys',
    contextText: 'This question covers atomic structures of lithium, sodium and potassium, periodic trends of alkali metals, and the definition and advantages of alloys.',
    figureId: 'tab4_1',
    figureCaption: 'Table 4.1: Atomic structure data for lithium, sodium, and potassium.',
    totalMarks: 9,
    parts: [
      {
        id: 'q4-a',
        partLabel: '(a)',
        questionText: 'Table 4.1 shows information about atoms of some Group I elements. Complete Table 4.1 using the Periodic Table:\n• Li (p=3, n=4) ➔ electrons: ?\n• [Symbol ?] (p=11, n=12, e=11)\n• [Symbol ?] (p=19, n=?, e=?)',
        marks: 4,
        type: 'cloze',
        correctAnswer: ['3', 'Na', 'K', '20', '19'],
        clozeParts: [
          { prefix: 'Li (Protons=3, Neutrons=4) has electrons:', suffix: '', correct: '3', options: ['1', '2', '3', '4'] },
          { prefix: 'Element with 11 protons is symbol:', suffix: '', correct: 'Na', options: ['Na', 'Mg', 'Ne', 'K'] },
          { prefix: 'Element with 19 protons is symbol:', suffix: '', correct: 'K', options: ['K', 'Ca', 'Ar', 'Na'] },
          { prefix: 'Potassium (mass 39, protons 19) has neutrons:', suffix: '', correct: '20', options: ['19', '20', '39', '21'] },
          { prefix: 'Potassium has electrons:', suffix: '', correct: '19', options: ['18', '19', '20', '1'] }
        ],
        markScheme: {
          criteria: [
            '• Li electrons = 3 [1 mark]',
            '• Na symbol [1 mark]',
            '• K symbol [1 mark]',
            '• K neutrons = 20 AND electrons = 19 [1 mark]'
          ],
          guidance: 'Neutral atoms have number of electrons = number of protons. Mass number 39 - 19 = 20 neutrons.'
        }
      },
      {
        id: 'q4-b',
        partLabel: '(b)',
        questionText: 'Complete the sentences about Group I elements. Choose words from the list:\n[acidic, basic, decreases, diatomic, increases, metallic, non-metallic, remains constant]',
        marks: 3,
        type: 'cloze',
        correctAnswer: ['metallic', 'basic', 'decreases', 'increases'],
        clozeParts: [
          { prefix: 'The elements in Group I are', suffix: '.', correct: 'metallic', options: ['metallic', 'non-metallic', 'acidic', 'basic'] },
          { prefix: 'The oxides of Group I elements are', suffix: '.', correct: 'basic', options: ['basic', 'acidic', 'neutral', 'amphoteric'] },
          { prefix: 'Down Group I, the melting point', suffix: '.', correct: 'decreases', options: ['decreases', 'increases', 'remains constant'] },
          { prefix: 'Down Group I, the density', suffix: '.', correct: 'increases', options: ['increases', 'decreases', 'remains constant'] }
        ],
        markScheme: {
          criteria: [
            '• metallic',
            '• basic',
            '• decreases',
            '• increases'
          ],
          guidance: 'All 4 correct = 3 marks; 2 or 3 correct = 2 marks; 1 correct = 1 mark. Allow basic for metallic.'
        }
      },
      {
        id: 'q4-c-i',
        partLabel: '(c)',
        subLabel: 'i',
        questionText: 'Lithium and aluminium are used in alloys. Define the term alloy.',
        marks: 1,
        type: 'text',
        correctAnswer: 'A mixture of a metal with other elements',
        acceptableAnswers: [
          'a mixture of a metal with other elements',
          'mixture of metals',
          'mixture of a metal with a non-metal',
          'mixture of elements containing at least one metal'
        ],
        markScheme: {
          criteria: ['A mixture of a metal with other elements [1 mark]'],
          guidance: 'Allow a mixture of metals / mixture of a metal with a non-metal. Ignore "a mixture of metal". Do NOT accept compound / bonded / chemically combined.'
        }
      },
      {
        id: 'q4-c-ii',
        partLabel: '(c)',
        subLabel: 'ii',
        questionText: 'State one advantage of using an alloy of aluminium rather than pure aluminium to manufacture aircraft.',
        marks: 1,
        type: 'text',
        correctAnswer: 'Stronger and harder (or lighter / improved strength-to-weight ratio)',
        acceptableAnswers: [
          'stronger', 'harder', 'improved strength', 'lighter', 'less dense', 'more rigid', 'higher tensile strength'
        ],
        markScheme: {
          criteria: ['stronger / harder / lighter / less dense / improved properties [1 mark]'],
          guidance: 'Allow stronger / harder / lighter / less dense. Ignore cheaper / more durable. Do NOT accept references to rusting (aluminium does not rust, only iron rusts).'
        }
      }
    ]
  },

  // ==================== QUESTION 5: Methane & Combustion (8 marks) ====================
  {
    questionNumber: 5,
    subject: 'Chemistry',
    title: 'Methane Bonding, Combustion & Environmental Impact',
    contextText: 'This question covers the covalent bonding diagram of methane, boiling point, word & chemical combustion equations, greenhouse warming, and saturated hydrocarbon chemistry.',
    figureId: 'fig5_1',
    figureCaption: 'Figure 5.1: Outer-shell electron dot-and-cross diagram template for methane (CH₄).',
    totalMarks: 8,
    parts: [
      {
        id: 'q5-a',
        partLabel: '(a)',
        questionText: 'Complete the dot-and-cross diagram in Figure 5.1 to show the electronic configuration of a molecule of methane, CH₄. Show only outer-shell electrons.',
        marks: 1,
        type: 'interactive-label',
        options: ['4 shared pairs (8 electrons total around C, 2 shared with each H)'],
        correctAnswer: '4 shared pairs (8 electrons total around C, 2 shared with each H)',
        markScheme: {
          criteria: ['Four shared pairs of electrons, one pair between C and each H atom [1 mark]'],
          guidance: 'Allow all dots, all crosses, or dot-and-cross combinations. Do not accept additional electrons or extra atoms.'
        }
      },
      {
        id: 'q5-b',
        partLabel: '(b)',
        questionText: 'Methane is a gas at 20 °C. Circle the boiling point of methane.',
        marks: 1,
        type: 'choice',
        options: ['–162 °C', '25 °C', '100 °C', '162 °C'],
        correctAnswer: '–162 °C',
        markScheme: {
          criteria: ['–162 °C [1 mark]'],
          guidance: 'Methane has weak intermolecular forces and boils at –162 °C (gas at room temperature).'
        }
      },
      {
        id: 'q5-c',
        partLabel: '(c)',
        questionText: 'Methane is used as a fuel. Complete the word equation and symbol equation for the complete combustion of methane:\nWord equation: methane + [Gas 1] ➔ [Gas 2] + [Liquid 3]\nSymbol equation: CH₄ + 2O₂ ➔ [Formula 1] + 2[Formula 2]',
        marks: 3,
        type: 'cloze',
        correctAnswer: ['oxygen', 'carbon dioxide', 'water', 'CO₂', 'H₂O'],
        clozeParts: [
          { prefix: 'Word: methane +', suffix: '➔', correct: 'oxygen', options: ['oxygen', 'hydrogen', 'air'] },
          { prefix: '', suffix: '+', correct: 'carbon dioxide', options: ['carbon dioxide', 'carbon monoxide', 'carbon'] },
          { prefix: '', suffix: '.', correct: 'water', options: ['water', 'hydrogen peroxide', 'steam'] },
          { prefix: 'Symbol: CH₄ + 2O₂ ➔', suffix: '+ 2', correct: 'CO₂', options: ['CO₂', 'CO', 'C'] },
          { prefix: '', suffix: '', correct: 'H₂O', options: ['H₂O', 'H₂', 'OH'] }
        ],
        markScheme: {
          criteria: [
            'Word: oxygen [1 mark]',
            'Word: carbon dioxide AND water [1 mark]',
            'Symbol: CO₂ AND H₂O in correct locations (allow CO2 / H2O) [1 mark]'
          ],
          guidance: 'In correct places. Allow CO₂ and H₂O (or CO2 and H2O). Do not accept 2CO₂ or CO₂/H₂O reversed.'
        }
      },
      {
        id: 'q5-d',
        partLabel: '(d)',
        questionText: 'Methane is released into the atmosphere from agriculture and landfill sites. State two environmental effects of excess methane in the atmosphere.',
        marks: 2,
        type: 'text',
        correctAnswer: '1. Causes increased global warming (greenhouse effect)\n2. Leads to climate change / melting ice caps / sea level rise / extreme weather',
        acceptableAnswers: [
          'global warming', 'enhanced greenhouse effect', 'climate change', 'sea level rise', 'melting ice caps', 'extreme weather'
        ],
        markScheme: {
          criteria: [
            'Any two from:',
            '• causes (increased) global warming (allow enhanced greenhouse effect / less thermal energy lost to space)',
            '• leads to climate change',
            '• sea level rise, melting ice caps, extreme weather events, flooding, crop failure'
          ],
          guidance: 'Do not accept natural disasters like tsunamis. Do not accept incorrect impacts like ozone layer depletion, acid rain, or toxicity.'
        }
      },
      {
        id: 'q5-e',
        partLabel: '(e)',
        questionText: 'Explain why methane does not react with aqueous bromine.',
        marks: 1,
        type: 'text',
        correctAnswer: 'Methane is saturated / not an alkene / only contains single covalent bonds (no C=C double bond).',
        acceptableAnswers: [
          'methane is saturated',
          'not an alkene',
          'contains only single bonds',
          'does not contain a carbon-carbon double bond',
          'no C=C bond'
        ],
        markScheme: {
          criteria: ['Methane is saturated / not an alkene / does not contain a carbon-carbon double bond (C=C) / only contains single bonds [1 mark]'],
          guidance: 'Ignore "does not contain a double bond" alone. Ignore "unreactive".'
        }
      }
    ]
  },

  // ==================== QUESTION 6: Water Treatment & Chemical Tests (9 marks) ====================
  {
    questionNumber: 6,
    subject: 'Chemistry',
    title: 'Water Treatment, Purity, Chemical Tests & Catalysts',
    contextText: 'This question covers domestic water purification processes, pure water definitions, cobalt(II) chloride test, chloride ion tests, and desulfurisation of fuels.',
    figureId: 'tab6_1',
    figureCaption: 'Table 6.1: Domestic water supply treatment stages and purposes.',
    totalMarks: 9,
    parts: [
      {
        id: 'q6-a',
        partLabel: '(a)',
        questionText: 'Complete Table 6.1 to identify the water treatment processes. Choose words from the list:\n[chlorination, chromatography, filtration, neutralisation, sedimentation, adding carbon]\n• remove solids: [Process 1] and [Process 2]\n• remove taste and odour: [Process 3]\n• kill microbes: [Process 4]',
        marks: 3,
        type: 'cloze',
        correctAnswer: ['sedimentation', 'filtration', 'adding carbon', 'chlorination'],
        clozeParts: [
          { prefix: 'Remove solids: Process 1 =', suffix: '', correct: 'sedimentation', options: ['sedimentation', 'filtration', 'chlorination', 'adding carbon'] },
          { prefix: 'and Process 2 =', suffix: '', correct: 'filtration', options: ['filtration', 'sedimentation', 'neutralisation', 'chromatography'] },
          { prefix: 'Remove taste and odour:', suffix: '', correct: 'adding carbon', options: ['adding carbon', 'chlorination', 'filtration', 'sedimentation'] },
          { prefix: 'Kill microbes:', suffix: '', correct: 'chlorination', options: ['chlorination', 'neutralisation', 'adding carbon', 'filtration'] }
        ],
        markScheme: {
          criteria: [
            'sedimentation and filtration (either order) [1 mark]',
            'adding carbon [1 mark]',
            'chlorination [1 mark]'
          ],
          guidance: 'Award 1 mark for sedimentation and filtration in either order. 1 mark for adding carbon. 1 mark for chlorination.'
        }
      },
      {
        id: 'q6-b',
        partLabel: '(b)',
        questionText: 'Distilled water is used in practical chemistry rather than tap water. Explain why distilled water is used.',
        marks: 1,
        type: 'text',
        correctAnswer: 'Distilled water is pure / contains no dissolved impurities or minerals.',
        acceptableAnswers: [
          'distilled water is pure',
          'contains no dissolved impurities',
          'contains only water',
          'contains no other substances',
          'tap water contains dissolved minerals/salts'
        ],
        markScheme: {
          criteria: ['Distilled water is pure / contains no (dissolved) impurities / contains only water / contains no other substances [1 mark]'],
          guidance: 'Allow reverse argument in terms of tap water containing impurities. Ignore "clean" / "not contaminated" / references to microbes.'
        }
      },
      {
        id: 'q6-c-i',
        partLabel: '(c)',
        subLabel: 'i',
        questionText: 'Samples of liquids H and J are tested with dry blue cobalt(II) chloride paper. Paper in H remains blue. Paper in J turns pink. State the conclusion about liquids H and J.',
        marks: 1,
        type: 'text',
        correctAnswer: 'H does not contain water and J contains water (only J contains water).',
        acceptableAnswers: [
          'H does not contain water and J contains water',
          'only J contains water',
          'H is not water and J is water',
          'J has water and H does not'
        ],
        markScheme: {
          criteria: ['H does not contain water and J contains water / only J contains water [1 mark]'],
          guidance: 'Allow H is not water and J is water. Ignore references to aqueous / non-aqueous alone.'
        }
      },
      {
        id: 'q6-c-ii',
        partLabel: '(c)',
        subLabel: 'ii',
        questionText: 'A sample of water is tested for chloride ions. State the reagent added to test for chloride ions.',
        marks: 1,
        type: 'text',
        correctAnswer: 'silver nitrate',
        acceptableAnswers: ['silver nitrate', 'acidified silver nitrate', 'AgNO3'],
        markScheme: {
          criteria: ['silver nitrate / acidified silver nitrate / AgNO3 [1 mark]'],
          guidance: 'Nitric acid followed by aqueous silver nitrate produces a white precipitate of AgCl.'
        }
      },
      {
        id: 'q6-d-i',
        partLabel: '(d)',
        subLabel: 'i',
        questionText: 'Cobalt is used in the process of removing sulfur from petrol. Explain why sulfur is removed from petrol before petrol is used as fuel in cars.',
        marks: 2,
        type: 'text',
        correctAnswer: 'When petrol burns, sulfur dioxide is produced, which causes acid rain and respiratory problems.',
        acceptableAnswers: [
          'sulfur dioxide is produced',
          'causes acid rain',
          'causes respiratory difficulties',
          'prevents SO2 formation'
        ],
        markScheme: {
          criteria: [
            '1. sulfur dioxide (SO2) is produced when petrol burns [1 mark]',
            '2. which causes acid rain / respiratory difficulties / irritation / damage to limestone buildings [1 mark]'
          ],
          guidance: 'Mark independently. Do not accept other pollutant gases named. Ignore irritation alone. Ignore climate change / ozone layer.'
        }
      },
      {
        id: 'q6-d-ii',
        partLabel: '(d)',
        subLabel: 'ii',
        questionText: 'State the role of cobalt in this process.',
        marks: 1,
        type: 'text',
        correctAnswer: 'catalyst',
        acceptableAnswers: ['catalyst', 'acts as a catalyst'],
        markScheme: {
          criteria: ['catalyst / acts as a catalyst [1 mark]'],
          guidance: 'Cobalt speeds up the desulfurisation chemical reaction without being used up.'
        }
      }
    ]
  },

  // ==================== QUESTION 7: Motion, Forces & Speed (8 marks) ====================
  {
    questionNumber: 7,
    subject: 'Physics',
    title: 'Distance–Time Graphs, Speed Calculation & Balanced Forces',
    contextText: 'A student walks along a straight level road from house X to house Y, then pushes a bicycle.',
    figureId: 'fig7_1',
    figureCaption: 'Figure 7.1: Distance–time graph for the journey. Figure 7.2: Student pushing a bicycle.',
    totalMarks: 8,
    parts: [
      {
        id: 'q7-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'Figure 7.1 shows the distance–time graph. Complete the sentence to describe the motion of the student:\nBetween 10 min and 15 min, the student is ________________________ .',
        marks: 1,
        type: 'text',
        correctAnswer: 'stationary / at rest / not moving',
        acceptableAnswers: ['at rest', 'stationary', 'not moving', 'stopped', 'resting', 'still'],
        markScheme: {
          criteria: ['at rest / stationary [1 mark]'],
          guidance: 'Allow not moving / stopped / resting / still. The distance remains constant at 1100 m.'
        }
      },
      {
        id: 'q7-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText: 'Determine the speed of the student between 15 min and 30 min. Give your answer in m/s.\nShow your working clearly:\n• Time = 15 min = ? seconds\n• Distance = 2400 m – 1100 m = ? m\n• Speed = distance ÷ time',
        marks: 4,
        type: 'number',
        correctAnswer: '1.4',
        unit: 'm/s',
        markScheme: {
          criteria: [
            '1. Unit conversion for time: 15 × 60 = 900 (s) [1 mark]',
            '2. Distance = 2400 – 1100 = 1300 (m) [1 mark]',
            '3. Evidence of speed = distance ÷ time (1300 ÷ 900) [1 mark]',
            '4. 1.4 (m/s) [1 mark]'
          ],
          guidance: 'Correct answer 1.4 gains 4 marks. Allow ECF from omitted unit conversion (1300 ÷ 15 = 87 / 86.7 gains 3 marks). Allow 1.44.'
        }
      },
      {
        id: 'q7-b-i',
        partLabel: '(b)',
        subLabel: 'i',
        questionText: 'Figure 7.2 shows the student pushing a bicycle along a road. A force acting between the road and the bicycle resists the forward motion of the bicycle. State the name of this force.',
        marks: 1,
        type: 'text',
        correctAnswer: 'friction',
        acceptableAnswers: ['friction'],
        markScheme: {
          criteria: ['friction [1 mark]'],
          guidance: 'Do not accept air resistance / drag / air friction (question specifies force between road and bicycle).'
        }
      },
      {
        id: 'q7-b-ii',
        partLabel: '(b)',
        subLabel: 'ii',
        questionText: 'There is no resultant force on the bicycle. Circle two words or phrases that describe the motion of the bicycle:\n[accelerating, decelerating, moving at constant speed, moving at variable speed, moving in a circle, moving in a straight line]',
        marks: 2,
        type: 'multi-choice',
        options: [
          'accelerating',
          'decelerating',
          'moving at constant speed',
          'moving at variable speed',
          'moving in a circle',
          'moving in a straight line'
        ],
        correctAnswer: ['moving at constant speed', 'moving in a straight line'],
        markScheme: {
          criteria: [
            '1. moving at constant speed [1 mark]',
            '2. moving in a straight line [1 mark]'
          ],
          guidance: 'Newton’s first law: an object with zero resultant force continues at constant speed in a straight line. List rule applies.'
        }
      }
    ]
  },

  // ==================== QUESTION 8: States of Matter & Astrophysics (10 marks) ====================
  {
    questionNumber: 8,
    subject: 'Physics',
    title: 'States of Matter, Particle Kinetics & Solar Radiation',
    contextText: 'This question investigates phase changes, kinetic particle theory of solids and gases, composition of the Sun, the electromagnetic spectrum, and light travel time across the Milky Way.',
    totalMarks: 10,
    parts: [
      {
        id: 'q8-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'A teacher heats a solid substance. The substance turns into a liquid. State the term for the change in state from a solid to a liquid.',
        marks: 1,
        type: 'text',
        correctAnswer: 'melting',
        acceptableAnswers: ['melting', 'fusion'],
        markScheme: {
          criteria: ['melting [1 mark]'],
          guidance: 'Change of state from solid to liquid is melting.'
        }
      },
      {
        id: 'q8-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText: 'Describe the arrangement and separation of the particles in the substance when it is a solid:\n• arrangement:\n• separation:',
        marks: 2,
        type: 'text',
        correctAnswer: 'Arrangement: regular / in a regular lattice pattern. Separation: close together / touching / tightly packed.',
        acceptableAnswers: [
          'regular arrangement', 'lattice', 'close together', 'touching', 'tightly packed'
        ],
        markScheme: {
          criteria: [
            'Arrangement: particles are regularly arranged / in a regular lattice [1 mark]',
            'Separation: particles are close together / touching / tightly packed [1 mark]'
          ],
          guidance: 'Ignore references to particle movement/vibration on these lines. Ignore "in fixed positions" for arrangement.'
        }
      },
      {
        id: 'q8-a-iii',
        partLabel: '(a)',
        subLabel: 'iii',
        questionText: 'Describe how the motion of the particles in a solid is different from the motion of the particles in a gas.',
        marks: 2,
        type: 'text',
        correctAnswer: 'In a solid, particles vibrate about fixed positions. In a gas, particles move freely at high speed in random directions.',
        acceptableAnswers: [
          'particles in solid vibrate in fixed positions',
          'particles in gas move fast and randomly',
          'solid vibrates, gas moves freely'
        ],
        markScheme: {
          criteria: [
            '1. In a solid: particles vibrate / remain in fixed positions [1 mark]',
            '2. In a gas: particles move at (high) speed / move randomly / freely / erratically [1 mark]'
          ],
          guidance: 'Answer must mention particles. Allow 1 mark if stated: particles in a solid do not move around whereas particles in a gas move around.'
        }
      },
      {
        id: 'q8-b-i',
        partLabel: '(b)',
        subLabel: 'i',
        questionText: 'The Sun is a star in the Milky Way galaxy. It consists mostly of two gases. Name these two gases.',
        marks: 2,
        type: 'text',
        correctAnswer: 'Hydrogen and Helium',
        acceptableAnswers: ['hydrogen and helium', 'helium and hydrogen', 'H2 and He', 'H and He'],
        markScheme: {
          criteria: [
            '1. hydrogen (H / H2) [1 mark]',
            '2. helium (He) [1 mark]'
          ],
          guidance: 'Either order. Allow correct chemical symbols H2 and He.'
        }
      },
      {
        id: 'q8-b-ii',
        partLabel: '(b)',
        subLabel: 'ii',
        questionText: 'The Sun radiates most of its energy in three regions of the electromagnetic spectrum. Circle these three regions:\n[radio, microwave, infrared, visible, ultraviolet, X-ray, gamma]',
        marks: 2,
        type: 'multi-choice',
        options: ['radio', 'microwave', 'infrared', 'visible', 'ultraviolet', 'X-ray', 'gamma'],
        correctAnswer: ['infrared', 'visible', 'ultraviolet'],
        markScheme: {
          criteria: [
            'infrared, visible, and ultraviolet [2 marks]'
          ],
          guidance: '1–2 correct = 1 mark; all 3 correct = 2 marks. List rule applies.'
        }
      },
      {
        id: 'q8-b-iii',
        partLabel: '(b)',
        subLabel: 'iii',
        questionText: 'A star is situated near the centre of the Milky Way galaxy (approximate diameter 100 000 light-years). Show that it takes light from this star approximately 50 000 years to reach the outer edge of the Milky Way.',
        marks: 1,
        type: 'text',
        correctAnswer: 'Radius = Diameter ÷ 2 = 100 000 ÷ 2 = 50 000 light-years (50 000 years).',
        acceptableAnswers: ['100000 / 2', '100 000 ÷ 2', '100000 ÷ 2 = 50000', 'radius is half diameter: 100000/2 = 50000'],
        markScheme: {
          criteria: ['Evidence of 100 000 ÷ 2 = 50 000 (years) [1 mark]'],
          guidance: 'Shows division of galactic diameter 100 000 light-years by 2 to obtain the radius distance.'
        }
      }
    ]
  },

  // ==================== QUESTION 9: Optics & Electrical Energy (9 marks) ====================
  {
    questionNumber: 9,
    subject: 'Physics',
    title: 'Thin Converging Lenses, Electrical Energy & Power',
    contextText: 'A student investigates thin converging lenses, focal points, electricity costs, power formulas, and real image characteristics.',
    figureId: 'fig9_1',
    figureCaption: 'Figure 9.1: Action of a thin converging lens on parallel rays. Figure 9.2: Real inverted image formation.',
    totalMarks: 9,
    parts: [
      {
        id: 'q9-a-i',
        partLabel: '(a)',
        subLabel: 'i',
        questionText: 'Figure 9.1 shows the action of a thin converging lens on a parallel beam of light from a lamp. Complete the labels on Figure 9.1:\n• Horizontal line passing through the centre: [Label 1]\n• Point where the parallel rays converge: [Label 2]\n• Distance from the centre of the lens to the focal point: [Label 3]',
        marks: 3,
        type: 'cloze',
        correctAnswer: ['principal axis', 'principal focus', 'focal length'],
        clozeParts: [
          { prefix: 'Central horizontal axis line:', suffix: '', correct: 'principal axis', options: ['principal axis', 'normal', 'incident ray'] },
          { prefix: 'Convergence point:', suffix: '', correct: 'principal focus', options: ['principal focus', 'focal length', 'optical center'] },
          { prefix: 'Distance from lens to focus:', suffix: '', correct: 'focal length', options: ['focal length', 'principal focus', 'wavelength'] }
        ],
        markScheme: {
          criteria: [
            '1. principal axis [1 mark]',
            '2. principal focus / focal point / focus [1 mark]',
            '3. focal length [1 mark]'
          ],
          guidance: 'Ignore normal. Allow focus. Allow 1 mark if RHS box labels (principal focus and focal length) are reversed.'
        }
      },
      {
        id: 'q9-a-ii',
        partLabel: '(a)',
        subLabel: 'ii',
        questionText: 'The cost of the electricity used in this investigation is $0.04. The cost of 1 kW h of electricity is $0.25. Calculate the energy used in this investigation in kW h.',
        marks: 2,
        type: 'number',
        correctAnswer: '0.16',
        unit: 'kW h',
        markScheme: {
          criteria: [
            '1. 0.04 ÷ 0.25 [1 mark]',
            '2. 0.16 (kW h) [1 mark]'
          ],
          guidance: 'Correct answer 0.16 gains 2 marks.'
        }
      },
      {
        id: 'q9-a-iii',
        partLabel: '(a)',
        subLabel: 'iii',
        questionText: 'The current in the lamp is 2.4 A. The voltage across the lamp is 15 V. Calculate the power of the lamp.',
        marks: 2,
        type: 'number',
        correctAnswer: '36',
        unit: 'W',
        markScheme: {
          criteria: [
            '1. Evidence of P = IV / 2.4 × 15 [1 mark]',
            '2. 36 (W) [1 mark]'
          ],
          guidance: 'Correct answer 36 gains 2 marks. Allow equation in any form. Do not accept incorrect substitution.'
        }
      },
      {
        id: 'q9-b',
        partLabel: '(b)',
        questionText: 'Figure 9.2 shows the image of an object formed by a thin converging lens when the object is placed beyond 2F. Tick (✓) two boxes which describe the characteristics of the image formed:\n[diminished, enlarged, inverted, same size, upright]',
        marks: 2,
        type: 'multi-choice',
        options: ['diminished', 'enlarged', 'inverted', 'same size', 'upright'],
        correctAnswer: ['diminished', 'inverted'],
        markScheme: {
          criteria: [
            '1. diminished [1 mark]',
            '2. inverted [1 mark]'
          ],
          guidance: 'When object distance is greater than 2F, the real image is diminished and inverted. List rule applies.'
        }
      }
    ]
  }
];
