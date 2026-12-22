import { TopicModule } from '../types';
import { C10_ENVIRONMENT_TOPIC } from './c10EnvironmentData';
import { C11_ORGANIC_CHEMISTRY_TOPIC } from './c11OrganicChemistryData';

export const GRADE_10_CHEMISTRY_TOPICS: TopicModule[] = [
  // C7
  {
    id: 'c7-acids-bases',
    code: 'C7',
    title: 'Acids, Bases and Salts',
    subject: 'Chemistry',
    grade: '10',
    description: 'Acid/base properties, pH scale, reactions with metals/bases/carbonates, oxides classification, and preparation of soluble salts from insoluble bases.',
    lessonPlan: {
      id: 'lp-c7',
      topicTitle: 'C7: Reactions of Acids, Bases & Salt Preparation',
      syllabusCode: '0653 C7.1 - C7.3',
      durationMinutes: 60,
      objectives: [
        'Describe characteristic reactions of acids: acid + metal -> salt + hydrogen; acid + base -> salt + water; acid + carbonate -> salt + water + CO2.',
        'Define neutralisation as reaction between H+ and OH- to form H2O.',
        'Classify oxides as acidic (non-metal oxides) or basic (metal oxides).',
        'Describe preparation of soluble salts from insoluble bases or carbonates by filtration and crystallisation.'
      ],
      keyVocabulary: ['Acid', 'Base', 'Alkali', 'Neutralisation', 'pH', 'Acidic oxide', 'Basic oxide', 'Crystallisation', 'Filtration'],
      starterHook: 'Add universal indicator to lemon juice (pH 2), soap (pH 9), and stomach antacid (pH 10). What defines acidity and alkalinity?',
      mainActivities: [
        'Preparing copper(II) sulfate crystals from copper(II) oxide powder and warm dilute sulfuric acid.',
        'Ion reaction equation practice: H+(aq) + OH-(aq) -> H2O(l).'
      ],
      practicalActivity: {
        title: 'Preparation of Pure, Dry Crystals of Copper(II) Sulfate',
        apparatus: ['Warm dilute H2SO4', 'Insoluble CuO powder', 'Beaker', 'Filter funnel & paper', 'Evaporating basin', 'Bunsen burner'],
        procedure: [
          'Warm 25 cm3 H2SO4 gently in beaker.',
          'Add CuO powder in excess until no more dissolves and black powder remains.',
          'Filter excess CuO; pour blue filtrate into evaporating basin.',
          'Heat to crystallization point (evaporate half volume); leave to cool and crystallize.'
        ],
        safetyPrecautions: ['Wear eye protection.', 'Hot acid burns; handle with tongs.']
      },
      plenaryCheck: [
        'What gas is produced when hydrochloric acid reacts with calcium carbonate?',
        'Write the net ionic equation for neutralisation.'
      ]
    },
    topicSummary: {
      id: 'ts-c7',
      title: 'Acids, Bases & Salts Summary (0653 C7)',
      syllabusCode: '0653 C7.1 - C7.3',
      subject: 'Chemistry',
      grade: '10',
      overview: 'Acids produce H+ ions in aqueous solution; alkalis produce OH- ions. Their reactions produce salts.',
      keyPoints: [
        {
          heading: '1. Three General Acid Reactions',
          bullets: [
            'Acid + Metal -> Salt + Hydrogen gas',
            'Acid + Base/Alkali -> Salt + Water (Neutralisation: H+ + OH- -> H2O)',
            'Acid + Carbonate -> Salt + Water + Carbon Dioxide gas'
          ]
        },
        {
          heading: '2. Oxides Classification',
          bullets: [
            'Basic Oxides: Metal oxides (e.g. CuO, MgO, CaO) react with acids to form salt and water.',
            'Acidic Oxides: Non-metal oxides (e.g. CO2, SO2, NO2) react with alkalis to form salt and water.'
          ]
        },
        {
          heading: '3. Salt Preparation (Insoluble Base Method)',
          bullets: [
            '1. Add excess insoluble base/carbonate to warm acid.',
            '2. Filter off excess unreacted solid.',
            '3. Heat filtrate to point of crystallisation.',
            '4. Leave to cool, filter off crystals, and dry with filter paper.'
          ]
        }
      ],
      examTips: [
        'Always specify adding base IN EXCESS when preparing soluble salts so all acid is completely reacted!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c7-mcq1',
        question: 'What is the net ionic equation for the neutralisation reaction between dilute nitric acid and aqueous potassium hydroxide?',
        options: [
          'K+(aq) + NO3-(aq) -> KNO3(aq)',
          'HNO3(aq) + KOH(aq) -> KNO3(aq) + H2O(l)',
          'H+(aq) + OH-(aq) -> H2O(l)',
          '2H+(aq) + O2-(aq) -> H2O(l)'
        ],
        correctAnswer: 2,
        explanation: 'In all aqueous acid-alkali neutralisations, H+ ions from acid react with OH- ions from alkali to produce water H2O.',
        pastPaperRef: 'Cambridge 0653 C7.1 Q1'
      },
      {
        id: 'c7-mcq2',
        question: 'Why is copper(II) oxide added IN EXCESS during the preparation of copper(II) sulfate crystals?',
        options: [
          'To make the final solution turn dark black',
          'To speed up the rate of evaporation during heating',
          'To lower the pH of the salt solution below 2',
          'To ensure all the sulfuric acid is completely reacted and used up'
        ],
        correctAnswer: 3,
        explanation: 'Adding excess base guarantees that no unreacted acid remains in the solution before filtering.',
        pastPaperRef: 'Cambridge 0653 C7.3 Q2'
      },
      {
        id: 'c7-mcq3',
        question: 'Which gas is evolved when dilute hydrochloric acid reacts with calcium carbonate, and what is its confirmatory test?',
        options: [
          'Hydrogen gas; burns with a squeaky pop test using a lighted splint',
          'Carbon dioxide; bubbles through limewater turning it milky/cloudy',
          'Oxygen gas; relights a glowing splint inserted into the test tube',
          'Chlorine gas; bleaches damp litmus paper white'
        ],
        correctAnswer: 1,
        explanation: 'Acid + Carbonate produces Salt + Water + Carbon Dioxide. Carbon dioxide turns limewater milky due to insoluble CaCO3 precipitate formation.',
        pastPaperRef: 'Cambridge 0653 C7.1 Q3'
      },
      {
        id: 'c7-mcq4',
        question: 'Which oxide is classified as a BASIC oxide?',
        options: [
          'Sulfur dioxide (SO2)',
          'Carbon dioxide (CO2)',
          'Calcium oxide (CaO)',
          'Phosphorus(V) oxide (P4O10)'
        ],
        correctAnswer: 2,
        explanation: 'Metal oxides such as CaO and CuO are basic oxides that react with acids to form salts. Non-metal oxides (SO2, CO2, P4O10) are acidic oxides.',
        pastPaperRef: 'Cambridge 0653 C7.2 Q1'
      },
      {
        id: 'c7-mcq5',
        question: 'What is the color of methyl orange indicator when placed into dilute sulfuric acid?',
        options: [
          'Yellow',
          'Blue',
          'Colorless',
          'Red'
        ],
        correctAnswer: 3,
        explanation: 'Methyl orange is red in acidic solutions (pH < 3.1) and yellow in neutral and alkaline solutions (pH > 4.4).',
        pastPaperRef: 'Cambridge 0653 C7.1 Q5'
      },
      {
        id: 'c7-mcq6',
        question: 'Which word equation correctly describes a general neutralisation reaction?',
        options: [
          'Acid + Metal -> Salt + Hydrogen',
          'Acid + Base -> Salt + Water',
          'Metal + Oxygen -> Metal Oxide',
          'Acid + Carbonate -> Salt + Water + Carbon Dioxide'
        ],
        correctAnswer: 1,
        explanation: 'Neutralisation is specifically the reaction between an acid and a base/alkali forming a salt and water.',
        pastPaperRef: 'Cambridge 0653 C7.1 Q6'
      },
      {
        id: 'c7-mcq7',
        question: 'A solution turns Universal Indicator dark purple (pH 13 to 14). Which substance could this solution be?',
        options: [
          'Fresh lemon juice',
          'Concentrated aqueous sodium hydroxide',
          'Pure distilled water',
          'Dilute ethanoic acid (vinegar)'
        ],
        correctAnswer: 1,
        explanation: 'Strong alkalis such as sodium hydroxide produce high concentrations of OH- ions resulting in pH 13-14 and dark purple Universal Indicator color.',
        pastPaperRef: 'Cambridge 0653 C7.1 Q7'
      },
      {
        id: 'c7-mcq8',
        question: 'Which metal will NOT react with dilute hydrochloric acid to produce hydrogen gas?',
        options: [
          'Magnesium',
          'Zinc',
          'Copper',
          'Iron'
        ],
        correctAnswer: 2,
        explanation: 'Copper is below hydrogen in the reactivity series, so it does not react with dilute acids to release hydrogen gas.',
        pastPaperRef: 'Cambridge 0653 C7.1 Q8'
      },
      {
        id: 'c7-mcq9',
        question: 'In the preparation of copper(II) sulfate crystals, which laboratory technique separates the unreacted excess copper(II) oxide solid from the solution?',
        options: [
          'Filtration using a funnel and filter paper',
          'Fractional distillation',
          'Paper chromatography',
          'Simple evaporation to dryness'
        ],
        correctAnswer: 0,
        explanation: 'Filtration removes insoluble excess solid (residue) from the liquid solution (filtrate).',
        pastPaperRef: 'Cambridge 0653 C7.3 Q9'
      },
      {
        id: 'c7-mcq10',
        question: 'Which ion is responsible for causing acidity in aqueous solutions?',
        options: [
          'Hydroxide ions, OH-(aq)',
          'Hydrogen ions, H+(aq)',
          'Sodium ions, Na+(aq)',
          'Sulfate ions, SO4 2-(aq)'
        ],
        correctAnswer: 1,
        explanation: 'Acids produce hydrogen ions H+(aq) in aqueous solution. Alkalis produce hydroxide ions OH-(aq).',
        pastPaperRef: 'Cambridge 0653 C7.1 Q10'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c7-fb1',
        sentence: 'Non-metal oxides such as sulfur dioxide are classified as _____ oxides.',
        answers: ['acidic'],
        hints: ['Acidic or basic?']
      },
      {
        id: 'c7-fb2',
        sentence: 'When dilute acid reacts with a metal carbonate, the gas evolved is carbon _____.',
        answers: ['dioxide'],
        hints: ['Turns limewater milky']
      },
      {
        id: 'c7-fb3',
        sentence: 'Acids produce _____ ions (H+) when dissolved in aqueous solution.',
        answers: ['hydrogen'],
        hints: ['Ion with symbol H+']
      },
      {
        id: 'c7-fb4',
        sentence: 'Alkalis produce _____ ions (OH-) when dissolved in aqueous solution.',
        answers: ['hydroxide'],
        hints: ['Ion with symbol OH-']
      },
      {
        id: 'c7-fb5',
        sentence: 'The chemical reaction between an acid and a base to produce a salt and water is called _____.',
        answers: ['neutralisation', 'neutralization'],
        hints: ['pH becomes 7']
      },
      {
        id: 'c7-fb6',
        sentence: 'When preparing a soluble salt from an insoluble base, the base must be added in _____ so that all acid is completely reacted.',
        answers: ['excess'],
        hints: ['Unreacted solid left over']
      },
      {
        id: 'c7-fb7',
        sentence: 'When an acid reacts with a reactive metal, hydrogen gas is produced which burns with a squeaky _____ sound.',
        answers: ['pop'],
        hints: ['Gas test sound for hydrogen']
      },
      {
        id: 'c7-fb8',
        sentence: 'Metal oxides, such as copper(II) oxide and calcium oxide, are classified as _____ oxides.',
        answers: ['basic'],
        hints: ['Reacts with acid to form salt and water']
      },
      {
        id: 'c7-fb9',
        sentence: 'Universal indicator solution turns _____ in a neutral aqueous solution at pH 7.',
        answers: ['green'],
        hints: ['Color of neutral solution']
      },
      {
        id: 'c7-fb10',
        sentence: 'During salt preparation, the filtered solution is heated gently in an evaporating basin until the point of _____ is reached.',
        answers: ['crystallisation', 'crystallization'],
        hints: ['When crystals begin to form on cooling']
      }
    ],
    structuredWorksheet: {
      id: 'c7-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'A student prepares zinc sulfate crystals (ZnSO4) using dilute sulfuric acid and zinc carbonate powder.',
      subQuestions: [
        {
          subId: 'c7-sq1',
          partLabel: '(a)',
          prompt: 'Write the word equation for the reaction between zinc carbonate and sulfuric acid.',
          marks: 1,
          sampleAnswer: 'zinc carbonate + sulfuric acid -> zinc sulfate + water + carbon dioxide',
          markSchemePoints: ['zinc carbonate + sulfuric acid -> zinc sulfate + water + carbon dioxide']
        },
        {
          subId: 'c7-sq2',
          partLabel: '(b)',
          prompt: 'Describe how the student knows that all the sulfuric acid has reacted.',
          marks: 1,
          sampleAnswer: 'Effervescence (fizzing) stops and unreacted zinc carbonate powder settles at the bottom of the beaker.',
          markSchemePoints: ['Effervescence stops / excess unreacted solid remains at bottom']
        },
        {
          subId: 'c7-sq3',
          partLabel: '(c)',
          prompt: 'Outline the remaining steps to obtain pure, dry zinc sulfate crystals from the mixture.',
          marks: 4,
          sampleAnswer: '1. Filter off the excess unreacted zinc carbonate solid. 2. Heat the filtrate in an evaporating dish to evaporate water to the point of crystallisation. 3. Leave the saturated solution to cool and crystallise. 4. Filter off crystals and dry them between filter papers.',
          markSchemePoints: [
            'Filter off excess solid',
            'Heat filtrate to point of crystallisation / evaporate water',
            'Cool to crystallise',
            'Filter and dry crystals with filter paper'
          ]
        }
      ]
    },
    crosswordPuzzle: {
      id: 'cw-c7',
      title: 'C7: Acids, Bases & Salts Crossword',
      gridSize: { rows: 10, cols: 15 },
      clues: [
        { number: 1, direction: 'across', clue: 'Reaction between H+ and OH- forming water and a salt', answer: 'NEUTRALISATION', row: 0, col: 0 },
        { number: 2, direction: 'down', clue: 'Soluble base yielding hydroxide (OH-) ions in water', answer: 'ALKALI', row: 0, col: 5 },
        { number: 3, direction: 'across', clue: 'Method of separating unreacted excess insoluble solid base', answer: 'FILTRATION', row: 1, col: 3 },
        { number: 4, direction: 'down', clue: 'Substance that donates protons (H+ ions) in aqueous solution', answer: 'ACID', row: 1, col: 8 },
        { number: 5, direction: 'down', clue: 'Compound of oxygen formed when metals or non-metals burn', answer: 'OXIDE', row: 1, col: 11 }
      ]
    },
    wordSearchPuzzle: {
      id: 'ws-c7',
      title: 'C7: Salts & Acids Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'NEUTRAL', clue: 'pH 7 solution' },
        { word: 'ALKALI', clue: 'Soluble base' },
        { word: 'FILTRATION', clue: 'Solid-liquid separation' },
        { word: 'CRYSTAL', clue: 'Pure solid salt structure' }
      ],
      grid: [
        ['Y', 'I', 'P', 'N', 'E', 'U', 'T', 'R', 'A', 'L', 'Z', 'H'],
        ['U', 'O', 'P', 'N', 'J', 'R', 'F', 'H', 'W', 'X', 'W', 'B'],
        ['E', 'N', 'B', 'H', 'W', 'R', 'N', 'B', 'D', 'G', 'B', 'L'],
        ['N', 'G', 'O', 'X', 'J', 'G', 'I', 'L', 'A', 'K', 'L', 'A'],
        ['J', 'W', 'H', 'I', 'J', 'T', 'J', 'Z', 'Z', 'Y', 'C', 'G'],
        ['W', 'H', 'U', 'H', 'T', 'H', 'P', 'R', 'N', 'R', 'F', 'W'],
        ['Z', 'Q', 'X', 'H', 'L', 'A', 'O', 'L', 'Y', 'J', 'A', 'Y'],
        ['W', 'R', 'Q', 'S', 'G', 'O', 'R', 'S', 'X', 'U', 'L', 'X'],
        ['Q', 'E', 'B', 'V', 'E', 'L', 'T', 'T', 'N', 'Q', 'R', 'E'],
        ['P', 'B', 'C', 'H', 'Z', 'A', 'A', 'L', 'L', 'F', 'T', 'V'],
        ['N', 'K', 'G', 'S', 'L', 'Y', 'A', 'M', 'I', 'I', 'Y', 'I'],
        ['K', 'E', 'J', 'A', 'Y', 'C', 'P', 'S', 'P', 'C', 'F', 'S']
      ],
      wordLocations: [
        { word: 'FILTRATION', startRow: 11, startCol: 10, endRow: 2, endCol: 1 },
        { word: 'NEUTRAL', startRow: 0, startCol: 3, endRow: 0, endCol: 9 },
        { word: 'CRYSTAL', startRow: 4, startCol: 10, endRow: 10, endCol: 4 },
        { word: 'ALKALI', startRow: 3, startCol: 11, endRow: 3, endCol: 6 }
      ]
    }
  },

  // C8
  {
    id: 'c8-periodic-table',
    code: 'C8',
    title: 'The Periodic Table & Group Trends',
    subject: 'Chemistry',
    grade: '10',
    description: 'Periodic table arrangement, Group I Alkali metals (reactivity trend down group), Group VII Halogens (displacement reactions), Group VIII Noble Gases, and Transition Elements.',
    lessonPlan: {
      id: 'lp-c8',
      topicTitle: 'C8: Periodic Trends & Main Groups',
      syllabusCode: '0653 C8.1 - C8.4',
      durationMinutes: 60,
      objectives: [
        'Describe Periodic Table arrangement: elements in order of proton number, groups = outer electrons, periods = electron shells.',
        'Describe Group I Alkali Metals (Li, Na, K): soft, low density, reactivity INCREASES down group.',
        'Describe Group VII Halogens (F2, Cl2, Br2, I2): diatomic, reactivity DECREASES down group, displacement reactions.',
        'Describe Group VIII Noble Gases (unreactive octet), and Transition elements (high density/mp, variable oxidation states, colored compounds, catalysts).'
      ],
      keyVocabulary: ['Group', 'Period', 'Alkali metal', 'Halogen', 'Displacement', 'Noble gas', 'Transition element', 'Reactivity trend'],
      starterHook: 'Drop tiny pieces of Lithium, Sodium, and Potassium onto water behind a safety shield. Why does reactivity shoot up dramatically down Group I?',
      mainActivities: [
        'Halogen displacement practical: Chlorine water + Potassium bromide -> Orange bromine solution.',
        'Comparing transition metal compounds (bright green Cu, pink Co, yellow Fe) vs main group colorless salts.'
      ],
      practicalActivity: {
        title: 'Investigating Halogen Displacement Reactions (Cl2, Br2, I2)',
        apparatus: ['Test tubes', 'Chlorine water', 'Bromine water', 'Iodine solution', 'KCl(aq)', 'KBr(aq)', 'KI(aq)'],
        procedure: [
          'Add chlorine water to KBr solution and KI solution in separate tubes; observe color changes.',
          'Add bromine water to KCl and KI solutions; observe.',
          'Deduce reactivity trend: Cl2 > Br2 > I2.'
        ],
        safetyPrecautions: ['Halogen solutions produce toxic fumes; wear eye protection and perform in fume cupboard.']
      },
      plenaryCheck: [
        'Predict the reaction of Rubidium (below K in Group I) with water.',
        'Why are Group VIII Noble Gases chemically unreactive?'
      ]
    },
    topicSummary: {
      id: 'ts-c8',
      title: 'Periodic Table & Group Trends Summary (0653 C8)',
      syllabusCode: '0653 C8.1 - C8.4',
      subject: 'Chemistry',
      grade: '10',
      overview: 'The Periodic Table arranges all known elements in order of atomic (proton) number. Vertical Groups share identical numbers of outer valence electrons and exhibit predictable chemical trends, while horizontal Periods indicate the number of occupied electron shells.',
      keyPoints: [
        {
          heading: '1. Periodic Table Architecture & Trends',
          bullets: [
            'Arrangement: Elements ordered by increasing atomic (proton) number.',
            'Groups (columns 1 to 8/0): Number of valence electrons in outermost shell determines chemical properties.',
            'Periods (rows 1 to 7): Number of occupied electron energy levels/shells.',
            'Metallic vs Non-Metallic: Metallic character decreases across a period (left to right) and increases down a group. Staircase line divides metals from non-metals.'
          ]
        },
        {
          heading: '2. Group I Alkali Metals (Li, Na, K, Rb, Cs)',
          bullets: [
            'Physical Properties: Relatively soft metals (cut with a scalpel), low densities (Li, Na, K float on water), low melting points compared to typical metals.',
            'Reactivity Trend: Reactivity INCREASES down the group (Li < Na < K < Rb < Cs). Down the group, atoms have more electron shells, so the single valence electron is further from the positive nucleus, shielded by inner shells, held less strongly, and lost more readily.',
            'Reaction with Water: 2M(s) + 2H₂O(l) → 2MOH(aq) + H₂(g). Produces alkaline metal hydroxide (turns universal indicator purple, pH ~14) and effervescing hydrogen gas (fizzing, moves on surface, melts to ball, K burns with lilac flame).'
          ]
        },
        {
          heading: '3. Group VII Halogens (F₂, Cl₂, Br₂, I₂)',
          bullets: [
            'Physical Properties: Non-metallic diatomic molecules. Gradation in physical state and color down group: F₂ (pale yellow gas) → Cl₂ (pale green-yellow gas) → Br₂ (red-brown volatile liquid) → I₂ (dark grey crystalline solid, sublimes to purple vapor).',
            'Reactivity Trend: Reactivity DECREASES down the group (F₂ > Cl₂ > Br₂ > I₂). Smaller halogen atoms have fewer shells, placing the incoming electron closer to the positive nucleus with less shielding, attracting it more strongly.',
            'Displacement Reactions: A more reactive halogen will displace a less reactive halogen from an aqueous solution of its halide salt (e.g. Cl₂ + 2KBr → 2KCl + Br₂ turns colorless solution orange).'
          ]
        },
        {
          heading: '4. Group VIII / 0 Noble Gases & Transition Elements',
          bullets: [
            'Group VIII Noble Gases (He, Ne, Ar, Kr, Xe): Monatomic, unreactive/inert gases with full outer electron shells (duplet 2 for He, octet 8 for others). Used in balloons (He) and inert atmosphere light bulbs (Ar).',
            'Transition Metals (e.g. Fe, Cu, Ni, Co): High melting points, high densities, variable oxidation states (e.g. Fe²⁺/Fe³⁺), form brightly colored compounds (Cu²⁺ blue, Fe³⁺ brown/yellow), and act as vital catalysts in industry (Fe in Haber process).'
          ]
        }
      ],
      formulasAndEquations: [
        {
          name: 'Alkali Metal + Water General Equation',
          formula: '2M(s) + 2H₂O(l) → 2MOH(aq) + H₂(g)',
          units: 'Stoichiometry 2:2:2:1',
          explanation: 'Group 1 alkali metals react vigorously with cold water to form alkaline metal hydroxide solutions and effervescing hydrogen gas.'
        },
        {
          name: 'Halogen Displacement (Chlorine + Bromide)',
          formula: 'Cl₂(aq) + 2KBr(aq) → 2KCl(aq) + Br₂(aq)',
          units: 'Net ionic: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂',
          explanation: 'Chlorine is more reactive than bromine, displacing bromide ions (Br⁻) to liberate orange elemental bromine (Br₂).'
        },
        {
          name: 'Halogen Displacement (Chlorine + Iodide)',
          formula: 'Cl₂(aq) + 2KI(aq) → 2KCl(aq) + I₂(aq)',
          units: 'Net ionic: Cl₂ + 2I⁻ → 2Cl⁻ + I₂',
          explanation: 'Chlorine displaces iodide ions (I⁻) to liberate dark brown elemental iodine (I₂).'
        },
        {
          name: 'Halogen Displacement (Bromine + Iodide)',
          formula: 'Br₂(aq) + 2KI(aq) → 2KBr(aq) + I₂(aq)',
          units: 'Net ionic: Br₂ + 2I⁻ → 2Br⁻ + I₂',
          explanation: 'Bromine is more reactive than iodine, displacing iodide ions to form aqueous potassium bromide and elemental iodine.'
        }
      ],
      practicalSkills: [
        'Observing and recording alkali metal reactions in a water trough with safety screen and universal indicator.',
        'Performing halogen displacement test-tube experiments with chlorine water, bromine water, and KI solution in a fume cupboard.',
        'Writing balanced molecular equations and net ionic displacement equations.'
      ],
      examTips: [
        'Group I reactivity INCREASES down the group (easier to lose 1 outer electron), whereas Group VII reactivity DECREASES down the group (harder to attract 1 outer electron)!',
        'State symbols are critical: 2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g).',
        'When potassium reacts with water, note the 3 key observations: floats/fizzes rapidly, melts into a silvery ball, burns with a lilac flame, and indicator turns purple.'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c8-mcq1',
        question: 'Which chlorine gas reaction correctly demonstrates a halogen displacement reaction?',
        options: [
          'Cl2(g) + 2KBr(aq) -> 2KCl(aq) + Br2(aq)',
          'Cl2(g) + 2KF(aq) -> 2KCl(aq) + F2(aq)',
          'Br2(aq) + 2KCl(aq) -> 2KBr(aq) + Cl2(g)',
          'I2(aq) + 2KCl(aq) -> 2KI(aq) + Cl2(g)'
        ],
        correctAnswer: 0,
        explanation: 'Chlorine is more reactive than bromine, so Cl2 displaces bromide ions (Br-) forming red-brown bromine solution (Br2).',
        pastPaperRef: 'Cambridge 0653 C8.3 Q1'
      },
      {
        id: 'c8-mcq2',
        question: 'Which statement correctly contrasts Group I Alkali Metals with Transition Metals?',
        options: [
          'Group I metals have lower densities and lower melting points than transition metals',
          'Group I metals form colored compounds whereas transition metals form white compounds',
          'Group I metals are hard and unreactive whereas transition metals are soft and violent with water',
          'Group I metals act as catalysts in industrial processes whereas transition metals do not'
        ],
        correctAnswer: 0,
        explanation: 'Group I metals are exceptionally soft with low melting points and low densities, while transition metals are hard, dense, and have high melting points.',
        pastPaperRef: 'Cambridge 0653 C8.4 Q2'
      },
      {
        id: 'c8-mcq3',
        question: 'Which statement about Period 2 of the Periodic Table is correct?',
        options: [
          'All the elements are non-metals.',
          'There is a change from metal to non-metal, going from left to right.',
          'There is a change from non-metal to metal, going from left to right.',
          'Most of the elements are metals.'
        ],
        correctAnswer: 1,
        explanation: 'Across any period in the Periodic Table from left to right, the elements transition from metallic (Group I) to non-metallic (Groups VII and VIII).',
        pastPaperRef: 'Cambridge 0653/11/M/J/23 Q23'
      },
      {
        id: 'c8-mcq4',
        question: 'Cobalt is a transition element. What is a property of cobalt?',
        options: [
          'It often acts as a catalyst.',
          'It forms white compounds.',
          'It has a low density.',
          'It is more reactive than Group I metals.'
        ],
        correctAnswer: 0,
        explanation: 'Transition elements and their compounds frequently act as catalysts in industrial processes and have high densities and melting points.',
        pastPaperRef: 'Cambridge 0653/11/M/J/23 Q24'
      },
      {
        id: 'c8-mcq5',
        question: 'Period 3 of the Periodic Table is shown: Na, Mg, Al, Si, P, S, Cl, Ar. Which statement about these elements is correct?',
        options: [
          'All the elements are metals.',
          'All the elements are non-metals.',
          'Metallic character decreases from Na to Ar.',
          'Proton number decreases from Na to Ar.'
        ],
        correctAnswer: 2,
        explanation: 'Metallic character decreases across a period from left to right as elements gain more valence electrons and hold them more tightly.',
        pastPaperRef: 'Cambridge 0653/12/M/J/23 Q23'
      },
      {
        id: 'c8-mcq6',
        question: 'Which statement about noble gases (Group VIII / 0) is correct?',
        options: [
          'Helium is used to fill filament lamps.',
          'They are all diatomic gases.',
          'Argon and helium are found in clean air.',
          'They are all in Group VII of the Periodic Table.'
        ],
        correctAnswer: 2,
        explanation: 'Noble gases are monatomic and unreactive due to full outer electron shells. Argon (~0.9%) and helium trace amounts are present in clean air.',
        pastPaperRef: 'Cambridge 0653/12/M/J/23 Q24'
      },
      {
        id: 'c8-mcq7',
        question: 'Two non-metallic elements, X and Y, are in the same group of the Periodic Table (Group VII). X is higher in the group than Y. Which row shows the group number that includes elements X and Y and which element is lighter in colour?',
        options: [
          'Group I ; X is lighter in colour',
          'Group I ; Y is lighter in colour',
          'Group VII ; X is lighter in colour',
          'Group VII ; Y is lighter in colour'
        ],
        correctAnswer: 2,
        explanation: 'Halogens belong to Group VII. Halogens become darker down the group (F2 pale yellow -> Cl2 pale green -> Br2 red-brown -> I2 dark grey). Thus, element X (higher up) is lighter in colour.',
        pastPaperRef: 'Cambridge 0653/13/M/J/23 Q24'
      },
      {
        id: 'c8-mcq8',
        question: 'The character of the elements changes from metallic to non-metallic across a period of the Periodic Table. Which statement explains this change?',
        options: [
          'Metal atoms need to gain electrons to form metal ions.',
          'It becomes more difficult for elements to lose electrons across a period.',
          'Non-metal atoms lose electrons more easily than metal atoms.',
          'Atoms get bigger across a period.'
        ],
        correctAnswer: 1,
        explanation: 'Across a period from left to right, nuclear charge increases while shielding remains similar, making it harder for atoms to lose electrons and easier to gain electrons.',
        pastPaperRef: 'Cambridge 0653/21/M/J/23 Q23'
      },
      {
        id: 'c8-mcq9',
        question: 'Which electronic structure is that of a metal in the Periodic Table?',
        options: [
          '2, 8, 3',
          '2, 8, 4',
          '2, 8, 6',
          '2, 8, 7'
        ],
        correctAnswer: 0,
        explanation: 'An electronic configuration of 2,8,3 (Aluminium, Group III) has 3 valence electrons and readily loses them to form a 3+ metal cation.',
        pastPaperRef: 'Cambridge 0653/22/M/J/23 Q23'
      },
      {
        id: 'c8-mcq10',
        question: 'A student performs a flame test on a solid fertilizer containing a Group I alkali metal and observes a lilac flame. Which cation is present?',
        options: [
          'Lithium, Li+',
          'Sodium, Na+',
          'Potassium, K+',
          'Copper(II), Cu2+'
        ],
        correctAnswer: 2,
        explanation: 'In Cambridge qualitative analysis, potassium ions (K+) produce a distinctive lilac flame, sodium (Na+) produces yellow, lithium (Li+) red, and copper(II) blue-green.',
        pastPaperRef: 'Cambridge 0653/51/M/J/23 Q2(c)'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c8-fb1',
        sentence: 'Reactivity of Group I alkali metals _____ down the group as outer electron distance from nucleus increases.',
        answers: ['increases'],
        hints: ['Increases or decreases?']
      },
      {
        id: 'c8-fb2',
        sentence: 'Group VIII noble gases are chemically unreactive because their atoms possess a stable full outer shell of _____.',
        answers: ['electrons'],
        hints: ['Subatomic outer particles']
      },
      {
        id: 'c8-fb3',
        sentence: 'When Group I alkali metals (Li, Na, K) react with cold water, the gas produced is _____.',
        answers: ['hydrogen', 'H2'],
        hints: ['Gas that pops with a lighted splint']
      },
      {
        id: 'c8-fb4',
        sentence: 'Group VII halogen elements exist as _____ molecules consisting of two bonded atoms.',
        answers: ['diatomic'],
        hints: ['Term for 2-atom molecules']
      },
      {
        id: 'c8-fb5',
        sentence: 'Down Group VII from chlorine to iodine, the colour of the halogen elements becomes _____ in appearance.',
        answers: ['darker', 'deeper'],
        hints: ['From pale green to red-brown to dark grey']
      },
      {
        id: 'c8-fb6',
        sentence: 'The collection of metals with high densities, high melting points, and coloured compounds are known as _____ metals.',
        answers: ['transition'],
        hints: ['Central block of the Periodic Table']
      },
      {
        id: 'c8-fb7',
        sentence: 'Argon is used in electric filament lamps because it is chemically _____ and will not react with the hot filament.',
        answers: ['unreactive', 'inert'],
        hints: ['Has a full outer shell']
      },
      {
        id: 'c8-fb8',
        sentence: 'Helium is used in balloons and airships because of its very low _____.',
        answers: ['density'],
        hints: ['Mass per volume property']
      },
      {
        id: 'c8-fb9',
        sentence: 'Across any period of the Periodic Table from left to right, _____ character decreases as elements become non-metals.',
        answers: ['metallic'],
        hints: ['Property of metals']
      },
      {
        id: 'c8-fb10',
        sentence: 'When chlorine water is added to potassium bromide solution, chlorine displaces bromide to liberate orange aqueous _____.',
        answers: ['bromine', 'Br2'],
        hints: ['Group VII halogen with symbol Br2']
      }
    ],
    structuredWorksheet: {
      id: 'c8-struct1',
      questionNumber: 'Question 1',
      totalMarks: 10,
      context: 'The Periodic Table contains groups and collections of different elements. Fig. 8.1 lists Group I alkali metals (Li, Na, K), Fig. 8.2 lists Group VII halogens (Cl, Br, I), and transition metals (Fe, Cu).',
      subQuestions: [
        {
          subId: 'c8-sq1',
          partLabel: '(a)(i)',
          prompt: 'The elements in Group I react with cold water to produce a gas. State the name of this gas.',
          marks: 1,
          sampleAnswer: 'Hydrogen gas (H2).',
          markSchemePoints: ['hydrogen / H2']
        },
        {
          subId: 'c8-sq2',
          partLabel: '(a)(ii)',
          prompt: 'State the trend in the reactivity of the elements down Group I.',
          marks: 1,
          sampleAnswer: 'Reactivity increases going down Group I (Li < Na < K < Rb < Cs).',
          markSchemePoints: ['increases (going down)']
        },
        {
          subId: 'c8-sq3',
          partLabel: '(a)(iii)',
          prompt: 'Explain in terms of atomic structure why potassium is more reactive with water than lithium.',
          marks: 2,
          sampleAnswer: 'Potassium atoms have more electron shells than lithium atoms. The single outer valence electron is further from the positive nucleus and more shielded by inner electron shells, so electrostatic attraction is weaker and the electron is lost more easily.',
          markSchemePoints: [
            'More electron shells / outer electron further from nucleus',
            'Weaker attraction / more shielding so electron lost more easily / readily'
          ]
        },
        {
          subId: 'c8-sq4',
          partLabel: '(b)(i)',
          prompt: 'The elements in Group VII exist as diatomic molecules. State what is meant by diatomic.',
          marks: 1,
          sampleAnswer: 'A molecule containing two atoms chemically bonded together.',
          markSchemePoints: ['contains two atoms (chemically) joined or bonded / a molecule containing two atoms']
        },
        {
          subId: 'c8-sq5',
          partLabel: '(b)(ii)',
          prompt: 'State the trend in the colour of the elements down Group VII.',
          marks: 1,
          sampleAnswer: 'The elements become darker / deeper in colour down Group VII.',
          markSchemePoints: ['(become) darker / deeper']
        },
        {
          subId: 'c8-sq6',
          partLabel: '(b)(iii)',
          prompt: 'Chlorine water is added to aqueous potassium bromide. Describe the colour change and write the balanced symbol equation for the reaction.',
          marks: 2,
          sampleAnswer: 'Colour changes from colourless to orange / red-brown. Equation: Cl2(aq) + 2KBr(aq) -> 2KCl(aq) + Br2(aq).',
          markSchemePoints: [
            'Colourless to orange / yellow-orange / red-brown',
            'Cl2 + 2KBr -> 2KCl + Br2 (or ionic: Cl2 + 2Br- -> 2Cl- + Br2)'
          ]
        },
        {
          subId: 'c8-sq7',
          partLabel: '(c)',
          prompt: 'Iron and copper are part of a collection of metals which have high densities and act as catalysts. State the name of this collection of metals.',
          marks: 1,
          sampleAnswer: 'Transition elements (transition metals).',
          markSchemePoints: ['transition (elements / metals)']
        },
        {
          subId: 'c8-sq8',
          partLabel: '(d)',
          prompt: 'Argon is used in filament lamps and helium is used in balloons. Identify one property of each element that makes it suitable for these uses.',
          marks: 1,
          sampleAnswer: 'Argon: unreactive / inert (does not react with the hot filament). Helium: low density (less dense than air).',
          markSchemePoints: [
            'argon: unreactive / inert',
            'helium: low density'
          ]
        }
      ]
    },
    crosswordPuzzle: {
      id: 'cw-c8',
      title: 'C8: The Periodic Table & Group Trends Crossword',
      gridSize: { rows: 12, cols: 17 },
      clues: [
        { number: 1, direction: 'across', clue: 'Horizontal row in the Periodic Table corresponding to the number of occupied electron shells', answer: 'PERIOD', row: 0, col: 2 },
        { number: 2, direction: 'across', clue: 'Reaction in which a more reactive halogen displaces a less reactive halide ion from solution', answer: 'DISPLACEMENT', row: 2, col: 1 },
        { number: 2, direction: 'down', clue: 'Molecules composed of pairs of covalently bonded atoms, such as F2, Cl2, Br2, and I2', answer: 'DIATOMIC', row: 2, col: 1 },
        { number: 3, direction: 'down', clue: 'Group I alkali metal that reacts vigorously with water, melting into a ball and burning with a lilac flame', answer: 'POTASSIUM', row: 2, col: 4 },
        { number: 4, direction: 'down', clue: 'Substance that increases reaction rate without being consumed; iron acts as this in the Haber process', answer: 'CATALYST', row: 2, col: 7 },
        { number: 5, direction: 'down', clue: 'Negatively charged particles in atomic shells; their valence count determines an element’s group number', answer: 'ELECTRONS', row: 2, col: 10 },
        { number: 6, direction: 'down', clue: 'Central block of heavy metals with high melting points, high densities, and colored compounds', answer: 'TRANSITION', row: 2, col: 12 },
        { number: 7, direction: 'across', clue: 'Noble gas in Group VIII / 0 used inside filament light bulbs to provide an inert atmosphere', answer: 'ARGON', row: 4, col: 12 },
        { number: 8, direction: 'across', clue: 'Family name of Group I metals that form alkaline hydroxides (pH > 7) when reacted with cold water', answer: 'ALKALI', row: 5, col: 4 },
        { number: 9, direction: 'across', clue: 'Property of having a completely filled valence electron shell, making noble gases unreactive', answer: 'INERT', row: 7, col: 12 },
        { number: 10, direction: 'across', clue: 'Dark grey Group VII solid halogen that sublimes into a vibrant purple vapor upon heating', answer: 'IODINE', row: 8, col: 1 },
        { number: 11, direction: 'across', clue: 'Class of elements occupying the left side of the staircase line; good electrical and thermal conductors', answer: 'METALS', row: 10, col: 4 },
        { number: 12, direction: 'across', clue: 'Group VIII / 0 gases (He, Ne, Ar, Kr) that exist as unbonded monatomic atoms', answer: 'NOBLE', row: 11, col: 12 }
      ]
    },
    wordSearchPuzzle: {
      id: 'ws-c8',
      title: 'C8: Periodic Groups Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'HALOGEN', clue: 'Group VII element' },
        { word: 'ALKALI', clue: 'Group I metal' },
        { word: 'TRANSITION', clue: 'D-block heavy metals' },
        { word: 'DISPLACE', clue: 'Push out less reactive ion' }
      ],
      grid: [
        ['Q', 'T', 'N', 'V', 'Q', 'I', 'D', 'M', 'C', 'E', 'W', 'M'],
        ['C', 'U', 'J', 'A', 'F', 'O', 'I', 'R', 'Y', 'F', 'D', 'J'],
        ['P', 'Z', 'G', 'L', 'W', 'Y', 'S', 'R', 'I', 'Y', 'B', 'T'],
        ['U', 'G', 'U', 'H', 'G', 'L', 'P', 'Y', 'D', 'U', 'Y', 'J'],
        ['B', 'Z', 'D', 'A', 'M', 'D', 'L', 'V', 'B', 'H', 'X', 'Y'],
        ['W', 'Q', 'E', 'L', 'J', 'A', 'A', 'V', 'R', 'I', 'X', 'J'],
        ['G', 'X', 'K', 'O', 'Q', 'H', 'C', 'A', 'B', 'Q', 'V', 'C'],
        ['O', 'D', 'Z', 'G', 'F', 'W', 'E', 'W', 'U', 'W', 'S', 'P'],
        ['G', 'R', 'Z', 'E', 'S', 'V', 'F', 'M', 'E', 'C', 'R', 'Z'],
        ['D', 'Q', 'G', 'N', 'X', 'L', 'A', 'L', 'K', 'A', 'L', 'I'],
        ['W', 'W', 'T', 'R', 'A', 'N', 'S', 'I', 'T', 'I', 'O', 'N'],
        ['H', 'T', 'T', 'X', 'N', 'W', 'T', 'G', 'N', 'O', 'X', 'Z']
      ],
      wordLocations: [
        { word: 'TRANSITION', startRow: 10, startCol: 2, endRow: 10, endCol: 11 },
        { word: 'DISPLACE', startRow: 0, startCol: 6, endRow: 7, endCol: 6 },
        { word: 'HALOGEN', startRow: 3, startCol: 3, endRow: 9, endCol: 3 },
        { word: 'ALKALI', startRow: 9, startCol: 6, endRow: 9, endCol: 11 }
      ]
    }
  },

  // C9
  {
    id: 'c9-metals',
    code: 'C9',
    title: 'Metals & Extraction',
    subject: 'Chemistry',
    grade: '10',
    description: 'Properties & Uses of metals (Al, Cu, Fe), Reactivity Series (K to Cu), Iron extraction in Blast Furnace (hematite, coke, limestone), and Rusting prevention.',
    lessonPlan: {
      id: 'lp-c9',
      topicTitle: 'C9: Reactivity Series, Blast Furnace & Corrosion',
      syllabusCode: '0653 C9.1 - C9.4',
      durationMinutes: 60,
      objectives: [
        'Describe physical properties and uses of Al (aircraft body - low density/strength), Cu (electrical wiring - ductility/conductor), Fe.',
        'Order Reactivity Series: K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu based on reactions with water/acid.',
        'Describe Blast Furnace extraction of iron from hematite (Fe2O3) using coke (C), limestone (CaCO3), and hot air.',
        'Describe rusting conditions (water + oxygen) and prevention (barrier methods, sacrificial protection, galvanising).'
      ],
      keyVocabulary: ['Reactivity series', 'Hematite', 'Blast furnace', 'Coke', 'Slag', 'Rusting', 'Galvanising', 'Sacrificial protection'],
      starterHook: 'Submerge steel nails in three sealed tubes: Tube 1 (Water + Air), Tube 2 (Boiled water + Oil seal), Tube 3 (Anhydrous CaCl2 dry air). Which nails rust?',
      mainActivities: [
        'Diagram mapping of Blast Furnace equations: C + O2 -> CO2; CO2 + C -> 2CO; Fe2O3 + 3CO -> 2Fe + 3CO2; CaCO3 -> CaO + CO2; CaO + SiO2 -> CaSiO3 (Slag).',
        'Testing reactivity ranking of Mg, Zn, Fe, Cu with 1M HCl.'
      ],
      practicalActivity: {
        title: 'Investigating Conditions Necessary for Iron Rusting and Sacrificial Protection',
        apparatus: ['Test tubes', 'Clean iron nails', 'Boiled water', 'Vegetable oil', 'Anhydrous CaCl2', 'Magnesium ribbon wrapped on nail'],
        procedure: [
          'Set up 4 test tubes to evaluate role of water, oxygen, and sacrificial zinc/magnesium contact.',
          'Record rust formation after 3 days.'
        ],
        safetyPrecautions: ['Handle glass tubes carefully.']
      },
      plenaryCheck: [
        'What reducing agent reduces iron(III) oxide inside the blast furnace?',
        'State the two conditions required simultaneously for iron rusting.'
      ]
    },
    topicSummary: {
      id: 'ts-c9',
      title: 'Metals Summary (0653 C9)',
      syllabusCode: '0653 C9.1 - C9.4',
      subject: 'Chemistry',
      grade: '10',
      overview: 'Metals vary in chemical reactivity, dictating their extraction methods and anti-corrosion protection.',
      keyPoints: [
        {
          heading: '1. Reactivity Series',
          bullets: [
            'Order: Potassium > Sodium > Calcium > Magnesium > Aluminum > [Carbon] > Zinc > Iron > [Hydrogen] > Copper.',
            'Metals ABOVE Carbon in reactivity are extracted by electrolysis (e.g. Al).',
            'Metals BELOW Carbon are extracted by reduction with Carbon / CO in a blast furnace (e.g. Fe).'
          ]
        },
        {
          heading: '2. Iron Blast Furnace Extraction',
          bullets: [
            'Raw Materials: Hematite (Fe2O3), Coke (C), Limestone (CaCO3), Hot air (O2).',
            '1. Coke burns: C + O2 -> CO2 (Exothermic heat source).',
            '2. Reducing agent formed: CO2 + C -> 2CO.',
            '3. Iron oxide reduced: Fe2O3 + 3CO -> 2Fe + 3CO2.',
            '4. Impurity removal: CaCO3 -> CaO + CO2; CaO + SiO2 -> CaSiO3 (Molten Slag floats above molten iron).'
          ]
        },
        {
          heading: '3. Rusting & Prevention',
          bullets: [
            'Rusting requires BOTH Water AND Oxygen.',
            'Barrier Methods: Paint, grease, plastic coating.',
            'Galvanising / Sacrificial Protection: Coating iron with MORE reactive Zinc. Zinc corrodes preferentially, sacrificing itself to protect iron.'
          ]
        }
      ],
      examTips: [
        'Slag (CaSiO3) forms when calcium oxide neutralizes acidic silica impurities (SiO2) in hematite ore!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c9-mcq1',
        question: 'What is the primary reducing agent responsible for converting iron(III) oxide to molten iron in the blast furnace?',
        options: [
          'Carbon monoxide (CO)',
          'Carbon dioxide (CO2)',
          'Calcium silicate (CaSiO3)',
          'Oxygen gas (O2)'
        ],
        correctAnswer: 0,
        explanation: 'Carbon monoxide gas (CO) reduces Fe2O3 according to Fe2O3 + 3CO -> 2Fe + 3CO2.',
        pastPaperRef: 'Cambridge 0653 C9.3 Q1'
      },
      {
        id: 'c9-mcq2',
        question: 'Why does galvanising protect steel ship hulls from rusting even if the outer zinc layer is scratched?',
        options: [
          'Zinc is more reactive than iron and loses electrons preferentially, protecting the underlying iron',
          'Zinc acts as a noble gas barrier preventing all oxygen contact',
          'Zinc reacts with sea water to form an impenetrable layer of pure gold',
          'Iron becomes less reactive than copper when in contact with zinc'
        ],
        correctAnswer: 0,
        explanation: 'Zinc is higher in the reactivity series than iron, so it oxidizes sacrifically instead of iron.',
        pastPaperRef: 'Cambridge 0653 C9.4 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c9-fb1',
        sentence: 'Iron extraction in the blast furnace uses the iron ore called _____.',
        answers: ['hematite', 'haematite'],
        hints: ['Iron oxide ore']
      },
      {
        id: 'c9-fb2',
        sentence: 'Rusting of iron requires the presence of both water and _____ gas.',
        answers: ['oxygen'],
        hints: ['Gas in air']
      }
    ],
    structuredWorksheet: {
      id: 'c9-struct1',
      questionNumber: 'Question 1',
      totalMarks: 6,
      context: 'Figure 4.1 shows the blast furnace used to extract iron from hematite ore.',
      subQuestions: [
        {
          subId: 'c9-sq1',
          partLabel: '(a)',
          prompt: 'State the purpose of adding limestone (calcium carbonate) to the blast furnace.',
          marks: 2,
          sampleAnswer: 'Limestone thermally decomposes to form calcium oxide, which reacts with acidic sand/silica impurities (SiO2) to form slag (CaSiO3).',
          markSchemePoints: [
            'Removes acidic silica / sand impurities',
            'Forms slag / CaSiO3'
          ]
        },
        {
          subId: 'c9-sq2',
          partLabel: '(b)',
          prompt: 'Write the chemical equation for the reduction of hematite (Fe2O3) by carbon monoxide.',
          marks: 2,
          sampleAnswer: 'Fe2O3 + 3CO -> 2Fe + 3CO2',
          markSchemePoints: [
            'Correct formulas Fe2O3, CO, Fe, CO2',
            'Correct balancing 1, 3, 2, 3'
          ]
        },
        {
          subId: 'c9-sq3',
          partLabel: '(c)',
          prompt: 'Explain sacrificial protection when zinc block attachments are bolted to steel oil rigs.',
          marks: 2,
          sampleAnswer: 'Zinc is more reactive than iron, so zinc corrodes and oxidises preferentially, transferring electrons to iron and preventing iron from rusting.',
          markSchemePoints: [
            'Zinc is more reactive than iron',
            'Zinc corrodes / oxidises preferentially'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-c9',
    title: 'C9: Metals Crossword',
    gridSize: { rows: 10, cols: 12 },
    clues: [
      { number: 1, direction: 'across', clue: 'Iron oxide ore used in blast furnace', answer: 'HEMATITE', row: 0, col: 0 },
      { number: 2, direction: 'across', clue: 'Coating iron with zinc for sacrificial protection', answer: 'GALVANISING', row: 2, col: 0 },
      { number: 3, direction: 'down', clue: 'Calcium silicate waste floating on molten iron', answer: 'SLAG', row: 1, col: 2 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-c9',
      title: 'C9: Metals & Metallurgy Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'HEMATITE', clue: 'Iron ore' },
        { word: 'FURNACE', clue: 'High temp reactor' },
        { word: 'REACTIVITY', clue: 'Metal oxidation tendency' },
        { word: 'GALVANISE', clue: 'Zinc anti-rust coating' }
      ],
      grid: [
        ['D', 'X', 'K', 'E', 'V', 'O', 'F', 'D', 'A', 'Y', 'H', 'T'],
        ['C', 'S', 'O', 'E', 'C', 'J', 'W', 'A', 'T', 'Z', 'F', 'V'],
        ['J', 'P', 'B', 'I', 'C', 'M', 'H', 'I', 'V', 'I', 'B', 'M'],
        ['K', 'O', 'M', 'Z', 'N', 'A', 'V', 'B', 'N', 'I', 'V', 'R'],
        ['H', 'A', 'M', 'D', 'L', 'I', 'N', 'E', 'A', 'B', 'T', 'W'],
        ['K', 'Z', 'M', 'B', 'T', 'M', 'J', 'R', 'P', 'C', 'R', 'I'],
        ['C', 'T', 'H', 'C', 'A', 'P', 'P', 'T', 'U', 'A', 'C', 'S'],
        ['X', 'B', 'A', 'W', 'S', 'Q', 'M', 'Q', 'V', 'F', 'Q', 'I'],
        ['G', 'E', 'H', 'E', 'M', 'A', 'T', 'I', 'T', 'E', 'H', 'W'],
        ['R', 'G', 'G', 'Z', 'R', 'O', 'U', 'V', 'M', 'E', 'T', 'B'],
        ['O', 'D', 'E', 'B', 'X', 'Y', 'G', 'P', 'C', 'A', 'Z', 'J'],
        ['G', 'A', 'L', 'V', 'A', 'N', 'I', 'S', 'E', 'G', 'R', 'A']
      ],
      wordLocations: [
        { word: 'REACTIVITY', startRow: 9, startCol: 0, endRow: 0, endCol: 9 },
        { word: 'GALVANISE', startRow: 11, startCol: 0, endRow: 11, endCol: 8 },
        { word: 'HEMATITE', startRow: 8, startCol: 2, endRow: 8, endCol: 9 },
        { word: 'FURNACE', startRow: 7, startCol: 9, endRow: 1, endCol: 3 }
      ]
    }
  },

  // C10
  C10_ENVIRONMENT_TOPIC,

  // C11
  C11_ORGANIC_CHEMISTRY_TOPIC,

  // C12
  {
    id: 'c12-analysis-techniques',
    code: 'C12',
    title: 'Experimental Techniques & Chemical Analysis',
    subject: 'Chemistry',
    grade: '10',
    description: 'Separation techniques (filtration, crystallisation, simple distillation, fractional distillation, paper chromatography & Rf), Acid-base titrations, Ion tests (cations Na+, K+, Ca2+, Cu2+, Fe2+, Fe3+, Zn2+; anions CO3(2-), Cl-, Br-, I-, NO3-, SO4(2-)), and Gas tests (NH3, CO2, Cl2, H2, O2).',
    lessonPlan: {
      id: 'lp-c12',
      topicTitle: 'C12: Qualitative Analysis (Ion & Gas Tests) & Separation',
      syllabusCode: '0653 C12.1 - C12.3',
      durationMinutes: 60,
      objectives: [
        'Select suitable separation techniques: filtration, crystallisation, simple/fractional distillation, paper chromatography (Rf = distance spot / distance solvent).',
        'Identify aqueous cations: Flame tests (Na+ yellow, K+ lilac, Ca2+ orange-red, Cu2+ blue-green) and NaOH/NH3 precipitation (Cu2+ blue, Fe2+ green, Fe3+ red-brown, Zn2+ white soluble in excess).',
        'Identify anions: CO3(2-) (acid -> CO2), Cl-/Br-/I- (acidified AgNO3 -> white/cream/yellow ppt), NO3- (Al + NaOH -> NH3), SO4(2-) (acidified Ba(NO3)2 -> white ppt).',
        'Identify gases: NH3 (damp red litmus blue), CO2 (limewater milky), Cl2 (bleaches litmus white), H2 (lighted splint squeaky pop), O2 (glowing splint relights).'
      ],
      keyVocabulary: ['Chromatography', 'Rf value', 'Flame test', 'Precipitate', 'Silver nitrate', 'Barium nitrate', 'Qualitative analysis'],
      starterHook: 'Perform flame tests using metal chloride splints over Bunsen burner. Observe brilliant Na+ yellow, K+ lilac, Ca2+ orange-red, and Cu2+ blue-green flames!',
      mainActivities: [
        'Qualitative analysis unknown sample identification lab scheme.',
        'Chromatogram analysis calculating Rf values: Rf = distance moved by solute / distance moved by solvent front.'
      ],
      practicalActivity: {
        title: 'Qualitative Analysis of Unknown Chemical Salt Solution',
        apparatus: ['Test tubes', 'Flame test wires', 'Dilute NaOH', 'Aqueous NH3', 'Dilute HNO3', 'AgNO3(aq)', 'Ba(NO3)2(aq)', 'Limewater'],
        procedure: [
          'Perform flame test on solid unknown salt.',
          'Add aqueous NaOH dropwise then in excess to unknown solution; observe precipitate color and solubility.',
          'Perform anion tests with HNO3 + AgNO3 and Ba(NO3)2 to deduce full chemical identity.'
        ],
        safetyPrecautions: ['Wear eye protection.', 'Silver nitrate stains skin.']
      },
      plenaryCheck: [
        'Describe the test and positive result for chloride ions (Cl-).',
        'How do you test for oxygen gas?'
      ]
    },
    topicSummary: {
      id: 'ts-c12',
      title: 'Chemical Analysis Summary (0653 C12)',
      syllabusCode: '0653 C12.1 - C12.3',
      subject: 'Chemistry',
      grade: '10',
      overview: 'Comprehensive laboratory guide for separation methods, flame tests, cation/anion identification, and gas testing.',
      keyPoints: [
        {
          heading: '1. Flame Tests & Cation Precipitation',
          bullets: [
            'Flame Colors: Na+ = Yellow, K+ = Lilac, Ca2+ = Orange-Red, Cu2+ = Blue-Green.',
            'Aqueous NaOH / NH3 Precipitation:',
            '- Cu2+ = Light blue precipitate.',
            '- Fe2+ = Green precipitate.',
            '- Fe3+ = Red-brown precipitate.',
            '- Zn2+ = White precipitate, SOLUBLE in excess NaOH giving colorless solution.'
          ]
        },
        {
          heading: '2. Anion Tests',
          bullets: [
            'Carbonate (CO3 2-): Add dilute acid -> Carbon dioxide gas evolved (turns limewater milky).',
            'Halides (Cl-, Br-, I-): Acidify with dilute HNO3, add aqueous AgNO3:',
            '  * Cl- = White precipitate (AgCl)',
            '  * Br- = Cream precipitate (AgBr)',
            '  * I- = Yellow precipitate (AgI)',
            'Sulfate (SO4 2-): Acidify with dilute HNO3, add aqueous Ba(NO3)2 -> White precipitate (BaSO4).'
          ]
        },
        {
          heading: '3. Gas Tests',
          bullets: [
            'Ammonia (NH3): Damp red litmus paper turns BLUE.',
            'Carbon Dioxide (CO2): Bubbled through limewater -> Turns MILKY / CLOUDY.',
            'Chlorine (Cl2): Damp litmus paper turns red then BLEACHES WHITE.',
            'Hydrogen (H2): Lighted wooden splint -> Burn with a SQUEAKY POP.',
            'Oxygen (O2): Glowing wooden splint -> RELIGHTS.'
          ]
        }
      ],
      examTips: [
        'Always specify ACIDIFYING halide tests with dilute nitric acid (HNO3) first to remove carbonate ion impurities!'
      ]
    },
    mcqWorksheet: [
      {
        id: 'c12-mcq1',
        question: 'Which reagent and positive result correctly identifies chloride ions (Cl-) in aqueous solution?',
        options: [
          'Add dilute nitric acid then aqueous silver nitrate -> White precipitate forms',
          'Add aqueous sodium hydroxide -> Light blue precipitate forms',
          'Add dilute hydrochloric acid then aqueous barium nitrate -> Yellow precipitate forms',
          'Add aluminum foil and heat with sodium hydroxide -> Ammonia gas evolved'
        ],
        correctAnswer: 0,
        explanation: 'Silver ions (Ag+) combine with chloride ions (Cl-) to form insoluble white silver chloride precipitate AgCl.',
        pastPaperRef: 'Cambridge 0653 C12.3 Q1'
      },
      {
        id: 'c12-mcq2',
        question: 'What observation is made when aqueous sodium hydroxide is added dropwise and then IN EXCESS to a solution containing zinc ions (Zn2+)?',
        options: [
          'A white precipitate forms initially, which dissolves in excess to give a colorless solution',
          'A light blue precipitate forms which remains insoluble in excess',
          'A green precipitate forms which turns red-brown on standing',
          'No precipitate forms and gas bubbles turn litmus paper blue'
        ],
        correctAnswer: 0,
        explanation: 'Zn2+ forms white Zn(OH)2 precipitate with NaOH, which acts amphoterically and redissolves in excess alkali.',
        pastPaperRef: 'Cambridge 0653 C12.3 Q2'
      }
    ],
    fillBlankWorksheet: [
      {
        id: 'c12-fb1',
        sentence: 'The gas test for hydrogen involves placing a lighted wooden splint at the tube mouth, producing a squeaky _____.',
        answers: ['pop'],
        hints: ['Sound of hydrogen ignition']
      },
      {
        id: 'c12-fb2',
        sentence: 'Potassium ions produce a characteristic _____ flame in a flame test.',
        answers: ['lilac', 'purple'],
        hints: ['Light purple flame color']
      }
    ],
    structuredWorksheet: {
      id: 'c12-struct1',
      questionNumber: 'Question 1',
      totalMarks: 7,
      context: 'An unknown white crystalline solid X is analyzed in the school laboratory.',
      subQuestions: [
        {
          subId: 'c12-sq1',
          partLabel: '(a)',
          prompt: 'A flame test on solid X produces a lilac flame. Identify the cation in solid X.',
          marks: 1,
          sampleAnswer: 'Potassium ion (K+).',
          markSchemePoints: ['Potassium / K+']
        },
        {
          subId: 'c12-sq2',
          partLabel: '(b)',
          prompt: 'An aqueous solution of X is acidified with dilute nitric acid and aqueous silver nitrate is added. A yellow precipitate forms. Identify the anion in solid X.',
          marks: 1,
          sampleAnswer: 'Iodide ion (I-).',
          markSchemePoints: ['Iodide / I-']
        },
        {
          subId: 'c12-sq3',
          partLabel: '(c)',
          prompt: 'State the complete chemical name and formula of compound X.',
          marks: 2,
          sampleAnswer: 'Potassium iodide, KI.',
          markSchemePoints: ['Potassium iodide', 'KI']
        },
        {
          subId: 'c12-sq4',
          partLabel: '(d)',
          prompt: 'Describe the gas test and positive result used to identify oxygen gas (O2).',
          marks: 3,
          sampleAnswer: 'Insert a glowing wooden splint into the gas sample. Positive result: The glowing splint relights.',
          markSchemePoints: [
            'Glowing wooden splint',
            'Relights'
          ]
        }
      ]
    },
    crosswordPuzzle: {
    id: 'cw-c12',
    title: 'C12: Chemical Analysis Crossword',
    gridSize: { rows: 10, cols: 12 },
    clues: [
      { number: 1, direction: 'across', clue: 'Insoluble solid formed during liquid chemical reaction', answer: 'PRECIPITATE', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Ratio of solute distance to solvent front in paper separation', answer: 'RFVALUE', row: 0, col: 1 },
      { number: 3, direction: 'across', clue: 'Bunsen test identifying Na, K, Ca, Cu metal ions by color', answer: 'FLAMETEST', row: 1, col: 1 }
    ]
  },
    wordSearchPuzzle: {
      id: 'ws-c12',
      title: 'C12: Chemical Analysis Word Search',
      gridSize: { rows: 13, cols: 13 },
      words: [
        { word: 'PRECIPITATE', clue: 'Insoluble reaction solid' },
        { word: 'LIMEWATER', clue: 'CO2 test reagent' },
        { word: 'NITRATE', clue: 'Silver nitrate anion test' },
        { word: 'CHROMATOGRAM', clue: 'Paper dye separation paper' }
      ],
      grid: [
        ['J', 'C', 'G', 'N', 'T', 'L', 'V', 'M', 'S', 'Z', 'Z', 'O', 'Y'],
        ['L', 'E', 'G', 'B', 'R', 'R', 'O', 'N', 'F', 'G', 'X', 'Z', 'L'],
        ['C', 'H', 'R', 'O', 'M', 'A', 'T', 'O', 'G', 'R', 'A', 'M', 'P'],
        ['D', 'E', 'X', 'N', 'V', 'B', 'P', 'D', 'I', 'K', 'R', 'R', 'K'],
        ['Z', 'K', 'T', 'W', 'Y', 'R', 'T', 'V', 'V', 'E', 'E', 'F', 'I'],
        ['C', 'J', 'X', 'A', 'X', 'Q', 'F', 'R', 'T', 'C', 'X', 'B', 'E'],
        ['J', 'X', 'G', 'M', 'R', 'C', 'S', 'A', 'I', 'K', 'Q', 'X', 'T'],
        ['L', 'X', 'Q', 'T', 'B', 'T', 'W', 'P', 'S', 'W', 'T', 'F', 'E'],
        ['K', 'H', 'B', 'I', 'N', 'E', 'I', 'O', 'Y', 'X', 'P', 'B', 'M'],
        ['A', 'E', 'J', 'T', 'M', 'T', 'Z', 'N', 'P', 'D', 'B', 'Q', 'G'],
        ['P', 'K', 'S', 'I', 'A', 'F', 'W', 'S', 'K', 'M', 'V', 'Q', 'N'],
        ['S', 'H', 'L', 'T', 'Q', 'D', 'K', 'C', 'M', 'W', 'L', 'W', 'Z'],
        ['X', 'E', 'E', 'H', 'U', 'O', 'B', 'U', 'W', 'N', 'K', 'W', 'S']
      ],
      wordLocations: [
        { word: 'CHROMATOGRAM', startRow: 2, startCol: 0, endRow: 2, endCol: 11 },
        { word: 'PRECIPITATE', startRow: 2, startCol: 12, endRow: 12, endCol: 2 },
        { word: 'LIMEWATER', startRow: 11, startCol: 2, endRow: 3, endCol: 10 },
        { word: 'NITRATE', startRow: 9, startCol: 7, endRow: 3, endCol: 1 }
      ]
    }
  }
];
