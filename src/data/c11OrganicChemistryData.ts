import { TopicModule } from '../types';

export const C11_ORGANIC_CHEMISTRY_TOPIC: TopicModule = {
  id: 'c11-organic-chemistry',
  code: 'C11',
  title: 'Organic Chemistry, Hydrocarbons & Polymers',
  subject: 'Chemistry',
  grade: '10',
  description: 'Nomenclature (meth-, eth-, prop-, but-), Alkanes (saturated C-C), Alkenes (unsaturated C=C), Fractional distillation of petroleum, Catalytic cracking, Addition polymerisation (ethene to poly(ethene)), and Air pollutants from Cambridge 0653 Past Papers (June 2026, March 2026, and 2025 Series).',
  lessonPlan: {
    id: 'lp-c11',
    topicTitle: 'C11: Hydrocarbons, Fractional Distillation, Cracking & Polymers',
    syllabusCode: '0653 C11.1 - C11.5',
    durationMinutes: 60,
    objectives: [
      'Define a hydrocarbon as a compound that contains carbon and hydrogen only.',
      'Name and draw displayed structures for unbranched alkanes (methane, ethane, propane, butane) and alkenes (ethene, propene).',
      'State the general formula for alkanes (CₙH₂ₙ₊₂) and alkenes (CₙH₂ₙ), and define homologous series.',
      'Describe fractional distillation of petroleum into fractions: refinery gas, gasoline, naphtha, kerosene, diesel oil, fuel oil, and bitumen.',
      'Describe catalytic cracking of long-chain alkanes to produce high-demand short alkanes and alkenes (conditions: 450–700 °C and catalyst / zeolite).',
      'Distinguish between saturated and unsaturated hydrocarbons using aqueous bromine water (alkenes decolourise orange-brown bromine water to colourless).',
      'Describe addition reactions: hydrogenation of ethene with hydrogen and nickel catalyst to produce ethane; hydration with steam to produce ethanol.',
      'Define polymer as a large molecule built up from many smaller molecules (monomers).',
      'Describe addition polymerisation of ethene to poly(ethene), drawing repeat units and explaining why poly(ethene) is saturated and does not decolourise bromine water.',
      'Identify air pollutants from combustion of hydrocarbon fuels (CO₂, CO, SO₂, NOₓ, particulates) and describe their adverse effects.'
    ],
    keyVocabulary: [
      'Hydrocarbon', 'Saturated', 'Unsaturated', 'Alkane', 'Alkene', 'Homologous series',
      'Fractional distillation', 'Cracking', 'Catalyst', 'Bromine water', 'Addition reaction',
      'Hydrogenation', 'Polymer', 'Monomer', 'Addition polymerisation', 'Poly(ethene)'
    ],
    starterHook: 'Demonstrate bromine water test: drop orange-brown aqueous bromine into cyclohexane (alkane) - no colour change. Drop it into cyclohexene (alkene) - instant decolourisation to colourless! Why does the double bond trigger this rapid reaction, and what happens when millions of these molecules join to make plastics?',
    mainActivities: [
      'Fractional distillation ordering activity: arranging refinery gas, naphtha, kerosene, diesel oil, and bitumen by boiling temperature and molecular chain length.',
      'Cracking equation workshop: balancing decane (C₁₀H₂₂ -> C₈H₁₈ + C₂H₄) and drawing the structural displayed formula of ethene showing the C=C double bond.',
      'Addition polymerisation modelling: linking ethene monomers into poly(ethene) polymer chains, identifying repeat units -[CH₂-CH₂]-.',
      'Cambridge past paper structured theory practice: analyzing air pollutants from diesel combustion and environmental mitigation actions.'
    ],
    practicalActivity: {
      title: 'Testing Unsaturation with Aqueous Bromine and Modelling Addition Polymerisation',
      apparatus: ['Test tubes & rack', 'Bromine water (aqueous Br₂)', 'Hexane (alkane)', 'Hex-1-ene (alkene)', 'Molymod molecular model kits'],
      procedure: [
        'Place 2 cm³ of hexane into test tube 1 and 2 cm³ of hex-1-ene into test tube 2.',
        'Add 5 drops of aqueous bromine water to each tube and stopper.',
        'Shake gently: tube 1 remains orange-brown (saturated alkane); tube 2 decolourises rapidly to colourless (unsaturated alkene).',
        'Use molecular model kits to construct 4 ethene molecules, break the double bond in each, and link them together end-to-end to form a segment of poly(ethene).'
      ],
      safetyPrecautions: [
        'Bromine water is corrosive and emits toxic, irritating vapors; always use in a well-ventilated fume cupboard wearing safety goggles and nitrile gloves.',
        'Organic hydrocarbons are highly flammable; keep away from open flames.'
      ]
    },
    plenaryCheck: [
      'What word is strictly required in the definition of a hydrocarbon? ("ONLY")',
      'What are the two essential conditions for catalytic cracking?',
      'Why does poly(ethene) not decolourise aqueous bromine water even though it is made from ethene?'
    ]
  },
  topicSummary: {
    id: 'ts-c11',
    title: 'C11: Organic Chemistry & Polymers Summary (Cambridge 0653)',
    syllabusCode: '0653 C11.1 - C11.5',
    subject: 'Chemistry',
    grade: '10',
    overview: 'Organic chemistry encompasses carbon-based compounds. Petroleum (crude oil) is refined by fractional distillation into fractions with different boiling ranges. Long-chain alkanes are cracked into valuable short alkanes and alkenes. Alkenes undergo addition reactions including polymerisation to produce plastics like poly(ethene).',
    keyPoints: [
      {
        heading: '1. Hydrocarbons & Homologous Series',
        bullets: [
          'Hydrocarbon: A compound containing carbon and hydrogen atoms ONLY.',
          'Homologous Series: A family of organic compounds sharing the same general formula, same functional group, similar chemical properties, and a graduation in physical properties (e.g., increasing boiling point and viscosity with increasing chain length). Successive members differ by a -CH₂- unit.',
          'Alkanes (CₙH₂ₙ₊₂): Saturated hydrocarbons (all C-C bonds are single covalent bonds). Generally unreactive except for combustion. Methane (CH₄), Ethane (C₂H₆), Propane (C₃H₈), Butane (C₄H₁₀), Pentane (C₅H₁₂), Decane (C₁₀H₂₂).',
          'Alkenes (CₙH₂ₙ): Unsaturated hydrocarbons containing at least one reactive carbon-carbon double bond (C=C). Ethene (C₂H₄), Propene (C₃H₆).'
        ]
      },
      {
        heading: '2. Petroleum Refining & Fractional Distillation',
        bullets: [
          'Petroleum is heated and vaporised; the fractionating column has a temperature gradient (hot at the bottom, cool at the top).',
          'Fractions condense at different levels based on boiling point differences.',
          'Trend from top to bottom of column: Increasing carbon chain length, increasing boiling point, increasing viscosity, and decreasing volatility/flammability.',
          'Order of fractions (shortest chain / lowest b.p. to longest chain / highest b.p.):',
          '  • Refinery gas (<30 °C, C₁–C₄): Bottled gas for domestic heating and cooking.',
          '  • Gasoline / Petrol (30-115 °C, C₅–C₁₀): Fuel for cars.',
          '  • Naphtha (90-220 °C, C₈–C₁₂): Chemical feedstock for making plastics and petrochemicals.',
          '  • Kerosene / Paraffin (170-250 °C, C₁₀–C₁₆): Aviation jet fuel and home heating.',
          '  • Diesel oil (260-340 °C, C₁₄–C₂₀): Fuel for diesel engines in trucks, buses, trains.',
          '  • Fuel oil (300-380 °C, C₂₀–C₅₀): Fuel for container ships and power stations.',
          '  • Bitumen (>350 °C, residue >C₅₀): Surfacing roads and waterproofing roofs.'
        ]
      },
      {
        heading: '3. Cracking of Alkanes',
        bullets: [
          'Thermal decomposition breaking large, less useful alkane molecules into shorter, high-demand alkanes (petrol) and unsaturated alkenes (for making polymers).',
          'Reaction conditions: High temperature (approx. 450–700 °C) AND a catalyst (aluminium oxide, silica, porous pot, or zeolite) [or high pressure with catalyst].',
          'Typical cracking equation: Decane -> Octane + Ethene (C₁₀H₂₂ -> C₈H₁₈ + C₂H₄).'
        ]
      },
      {
        heading: '4. Chemical Reactions of Alkenes & Addition Polymerisation',
        bullets: [
          'Test for Unsaturation: Aqueous bromine water (orange-brown) is rapidly decolourised to colourless by alkenes via addition of Br₂ across the C=C double bond (forming 1,2-dibromoethane). Saturated alkanes produce no reaction in the dark.',
          'Hydrogenation: Ethene + Hydrogen -> Ethane (conditions: Nickel catalyst, ~150–200 °C).',
          'Hydration: Ethene + Steam -> Ethanol (conditions: phosphoric acid catalyst, high temperature and pressure).',
          'Polymer: A large molecule (macromolecule) built up from many smaller molecules (monomers).',
          'Addition Polymerisation: Many alkene monomers (e.g., ethene) join end-to-end as the double bonds open up to form a single long saturated chain (poly(ethene)).',
          'Equation: n CH₂=CH₂ -> -[CH₂-CH₂]-ₙ.',
          'Poly(ethene) is saturated (contains single C-C bonds only) and therefore does NOT decolourise bromine water.'
        ]
      },
      {
        heading: '5. Combustion & Environmental Air Pollutants',
        bullets: [
          'Complete Combustion: Hydrocarbon + Excess O₂ -> CO₂ + H₂O (exothermic).',
          'Incomplete Combustion (limited oxygen supply): Produces Carbon Monoxide (CO) and Particulates (carbon soot).',
          'Carbon Monoxide (CO): Toxic gas; binds irreversibly with haemoglobin in red blood cells, starving tissues of oxygen.',
          'Particulates (soot): Cause respiratory illnesses (asthma, bronchitis) and contribute to smog.',
          'Carbon Dioxide (CO₂): Greenhouse gas; traps thermal infrared radiation, causing enhanced greenhouse effect and global climate change.',
          'Sulfur Dioxide (SO₂): Formed from sulfur impurities in fuels (e.g., diesel/coal); reacts with atmospheric water to form acid rain, damaging limestone and killing aquatic life.',
          'Oxides of Nitrogen (NOₓ): Formed at high temperatures in car engines; cause acid rain, respiratory irritation, and photochemical smog.'
        ]
      }
    ],
    formulasAndEquations: [
      {
        name: 'Alkane General Formula',
        formula: 'CₙH₂ₙ₊₂',
        units: 'dimensionless',
        explanation: 'Saturated hydrocarbons where every carbon is bonded to 2n+2 hydrogens with single C-C bonds.'
      },
      {
        name: 'Alkene General Formula',
        formula: 'CₙH₂ₙ',
        units: 'dimensionless',
        explanation: 'Unsaturated hydrocarbons containing one carbon-carbon double bond (C=C).'
      },
      {
        name: 'Catalytic Cracking Equation',
        formula: 'C₁₀H₂₂ -> C₈H₁₈ + C₂H₄',
        units: 'stoichiometric',
        explanation: 'Decane decomposes over hot zeolite catalyst into octane (fuel) and ethene (monomer).'
      },
      {
        name: 'Complete Combustion of Methane',
        formula: 'CH₄(g) + 2O₂(g) -> CO₂(g) + 2H₂O(l)',
        units: 'stoichiometric',
        explanation: 'Methane burns in excess oxygen to produce carbon dioxide and water.'
      },
      {
        name: 'Addition Polymerisation of Ethene',
        formula: 'n C₂H₄ -> -[CH₂-CH₂]-ₙ',
        units: 'macromolecule',
        explanation: 'Ethene monomers undergo addition polymerisation to form saturated poly(ethene).'
      }
    ],
    examTips: [
      'In defining a hydrocarbon, ALWAYS include the word "ONLY" (compound containing hydrogen and carbon ONLY). "Contains hydrogen and carbon" will lose marks!',
      'When testing with bromine water, write that it turns "COLOURLESS", never "clear" or "white"!',
      'Remember that poly(ethene) is SATURATED; it contains no double bonds, so it does NOT decolourise bromine water!',
      'When stating cracking conditions, state both "HIGH TEMPERATURE" (approx. 500–700 °C) AND "CATALYST" (such as aluminium oxide, silica, or zeolite).',
      'Refinery gas is for heating and cooking (bottled gas / LPG); bitumen is for surfacing roads.'
    ]
  },
  mcqWorksheet: [
    {
      id: 'c11-mcq1',
      question: 'Which substance turns aqueous bromine water from orange-brown to colourless?',
      options: [
        'An alkane',
        'A saturated hydrocarbon',
        'An alkene',
        'Poly(ethene)'
      ],
      correctAnswer: 2, // C
      explanation: 'Alkenes are unsaturated hydrocarbons containing a C=C double bond that reacts with aqueous bromine in an addition reaction, turning the orange-brown solution colourless. Alkanes and poly(ethene) are saturated and do not react.',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 21 Q25'
    },
    {
      id: 'c11-mcq2',
      question: 'Which reaction conditions and catalyst are used in industry for the catalytic cracking of long-chain alkanes?',
      options: [
        'High temperature (450–700 °C) and a catalyst (aluminium oxide or zeolite)',
        'Room temperature and ultraviolet (UV) light',
        'High pressure and dilute sulfuric acid',
        'Low temperature and an iron catalyst'
      ],
      correctAnswer: 0, // A
      explanation: 'Cracking requires high temperatures (approx. 450–700 °C) and a catalyst such as porous pot, aluminium oxide, silica, or zeolite to decompose large alkanes into smaller alkanes and alkenes.',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 23 Q24 / Paper 43 Q6'
    },
    {
      id: 'c11-mcq3',
      question: 'Petroleum is separated into fractions. Refinery gas boils at <30 °C, gasoline at 30–115 °C, naphtha at 90–220 °C, and diesel oil at 260–340 °C. Tricosane is a hydrocarbon with a boiling point of 380 °C. In which fraction is tricosane found?',
      options: [
        'Refinery gas',
        'Gasoline',
        'Naphtha',
        'Bitumen'
      ],
      correctAnswer: 3, // D
      explanation: 'Tricosane has a boiling point of 380 °C, which is above 340 °C (the upper limit of diesel oil). It does not vaporise in the column and is collected in the residue at the bottom of the fractionating column as bitumen.',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 21 Q26'
    },
    {
      id: 'c11-mcq4',
      question: 'The structure of ethene is H₂C=CH₂. Which statement about ethene is correct?',
      options: [
        'It is an unreactive saturated alkane',
        'It forms an addition polymer called poly(ethene)',
        'It has the molecular formula C₂H₆',
        'It turns aqueous bromine solution orange'
      ],
      correctAnswer: 1, // B
      explanation: 'Ethene is an unsaturated alkene containing a C=C double bond. During addition polymerisation, these double bonds open up to link thousands of monomers together to form the addition polymer poly(ethene).',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 23 Q25'
    },
    {
      id: 'c11-mcq5',
      question: 'Which statement regarding the fractional distillation of petroleum in a fractionating column is correct?',
      options: [
        'The boiling point of the fractions increases when the molecules in the fractions get larger',
        'Fractions collected at the top of the column have the longest carbon chains and highest viscosity',
        'All hydrocarbon molecules within a single fraction possess identical molecular formulas',
        'The fraction collected at the bottom of the column contains oxygen-containing molecules only'
      ],
      correctAnswer: 0, // A
      explanation: 'As hydrocarbon molecules increase in chain length and molecular size, the intermolecular forces of attraction become stronger, so more thermal energy is needed to vaporise them, resulting in higher boiling points.',
      pastPaperRef: 'Cambridge 0653 March 2026 Paper 22 Q24'
    },
    {
      id: 'c11-mcq6',
      question: 'Consider the reaction sequence:\n1. C₄H₁₀ -> C₂H₄ + C₂H₆ (cracking)\n2. C₂H₄ + H₂O -> C₂H₅OH (hydration)\n3. C₂H₅OH + 3O₂ -> 2CO₂ + 3H₂O (combustion)\nHow many different homologous series are represented by the organic compounds in these equations?',
      options: [
        '1',
        '2',
        '3',
        '4'
      ],
      correctAnswer: 2, // C
      explanation: 'Three homologous series are present: alkanes (butane C₄H₁₀ and ethane C₂H₆), alkenes (ethene C₂H₄), and alcohols (ethanol C₂H₅OH). CO₂ and H₂O are inorganic compounds.',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 21 Q21'
    },
    {
      id: 'c11-mcq7',
      question: 'Which statement provides the official Cambridge definition of the term "polymer"?',
      options: [
        'A single small hydrocarbon molecule containing double covalent bonds',
        'A large molecule (macromolecule) built up from many smaller molecules (monomers)',
        'An insoluble ionic precipitate formed during neutralisation reactions',
        'A transition metal catalyst that accelerates thermal cracking'
      ],
      correctAnswer: 1, // B
      explanation: 'Under Cambridge 0653 syllabus specifications, a polymer is defined as a large molecule built up from many smaller molecules or monomers.',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 31 Q4(e)'
    },
    {
      id: 'c11-mcq8',
      question: 'Which statement about hydrocarbons is correct?',
      options: [
        'Alkanes are produced by the thermal cracking of alkenes',
        'Alkanes decolourise bromine water rapidly in the dark',
        'Alkenes are saturated hydrocarbons containing only single bonds',
        'Alkenes contain a reactive carbon-carbon double bond (C=C)'
      ],
      correctAnswer: 3, // D
      explanation: 'Alkenes are unsaturated hydrocarbons containing at least one carbon-carbon double covalent bond (C=C). Alkanes have only single C-C bonds and are saturated.',
      pastPaperRef: 'Cambridge 0653 March 2026 Paper 22 Q25'
    },
    {
      id: 'c11-mcq9',
      question: 'Ethene reacts with hydrogen gas in the presence of a nickel catalyst. What is the name of the product formed?',
      options: [
        'Methane (CH₄)',
        'Ethane (C₂H₆)',
        'Ethanol (C₂H₅OH)',
        'Poly(ethene)'
      ],
      correctAnswer: 1, // B
      explanation: 'Hydrogenation of ethene involves hydrogen adding across the C=C double bond in the presence of a nickel catalyst to form the saturated alkane ethane (C₂H₆): C₂H₄ + H₂ -> C₂H₆.',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 41 Q6(c)'
    },
    {
      id: 'c11-mcq10',
      question: 'Why does poly(ethene) NOT decolourise aqueous bromine water, whereas its monomer ethene does?',
      options: [
        'Poly(ethene) is saturated and contains only single C-C bonds, whereas ethene has a C=C double bond',
        'Poly(ethene) is an acidic oxide that neutralises bromine without a colour change',
        'Poly(ethene) is an ionic salt that prevents bromine molecules from colliding',
        'Poly(ethene) contains triple covalent bonds that resist chemical attack'
      ],
      correctAnswer: 0, // A
      explanation: 'During addition polymerisation, the C=C double bond in each ethene monomer breaks open to form single C-C bonds. The resulting poly(ethene) polymer is a saturated macromolecule with no double bonds, so it does not add bromine.',
      pastPaperRef: 'Cambridge 0653 Topic C11 Polymer Examination'
    },
    {
      id: 'c11-mcq11',
      question: 'Which list arranges four petroleum fractions in order of INCREASING boiling point and carbon chain length (from lowest to highest)?',
      options: [
        'Bitumen -> Diesel oil -> Naphtha -> Refinery gas',
        'Refinery gas -> Diesel oil -> Naphtha -> Bitumen',
        'Refinery gas -> Naphtha -> Diesel oil -> Bitumen',
        'Naphtha -> Refinery gas -> Bitumen -> Diesel oil'
      ],
      correctAnswer: 2, // C
      explanation: 'Refinery gas has the shortest carbon chains (C₁–C₄) and lowest boiling points (<30 °C), followed by naphtha (C₈–C₁₂), diesel oil (C₁₄–C₂₀), and bitumen with the longest chains (>C₅₀) and highest boiling points (>350 °C).',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 43 Q6(a)'
    },
    {
      id: 'c11-mcq12',
      question: 'Which of the following chemical equations represents an addition reaction?',
      options: [
        'C₄H₁₀ -> C₂H₄ + C₂H₆',
        'C₂H₄ + H₂O -> C₂H₅OH',
        'CH₄ + 2O₂ -> CO₂ + 2H₂O',
        'C₂H₆ -> C₂H₄ + H₂'
      ],
      correctAnswer: 1, // B
      explanation: 'In reaction B (hydration of ethene), water molecules add across the C=C double bond of ethene to form a single product, ethanol. Reaction A is cracking (thermal decomposition), C is combustion, and D is dehydrogenation.',
      pastPaperRef: 'Cambridge 0653 March 2026 Paper 22 Q26'
    },
    {
      id: 'c11-mcq13',
      question: 'What is the primary chemical compound that forms the main constituent of natural gas?',
      options: [
        'Carbon monoxide (CO)',
        'Propane (C₃H₈)',
        'Hydrogen gas (H₂)',
        'Methane (CH₄)'
      ],
      correctAnswer: 3, // D
      explanation: 'Methane (CH₄) is the primary constituent of natural gas, typically making up 85% to 95% of the fuel gas mixture.',
      pastPaperRef: 'Cambridge 0653 June 2025 Paper 3 Q6 / March 2026 Paper 32 Q6'
    },
    {
      id: 'c11-mcq14',
      question: 'Why is carbon monoxide (CO), formed during the incomplete combustion of hydrocarbon fuels, dangerous to human health?',
      options: [
        'It dissolves in lung moisture to form concentrated nitric acid',
        'It binds irreversibly to haemoglobin in red blood cells, reducing oxygen transport',
        'It destroys the stratospheric ozone layer protecting against UV radiation',
        'It causes immediate nuclear mutation of white blood cells'
      ],
      correctAnswer: 1, // B
      explanation: 'Carbon monoxide binds strongly and preferentially to haemoglobin in red blood cells, forming carboxyhaemoglobin. This prevents haemoglobin from carrying oxygen to body tissues, leading to cellular suffocation.',
      pastPaperRef: 'Cambridge 0653 March 2026 Paper 32 Q6(c) / Paper 41 Q6(d)'
    },
    {
      id: 'c11-mcq15',
      question: 'Combustion of diesel fuel in engines emits sulfur dioxide (SO₂) because diesel contains sulfur impurities. What adverse environmental effect is directly caused by sulfur dioxide?',
      options: [
        'Acid rain which damages forests, corrodes limestone buildings, and acidifies lakes',
        'Rapid depletion of the ozone layer above polar ice caps',
        'Thermal expansion of oceanic water causing rising sea levels directly',
        'Formation of radioactive fallout in agricultural soil'
      ],
      correctAnswer: 0, // A
      explanation: 'Sulfur dioxide dissolves in atmospheric water vapor to form sulfurous and sulfuric acids, producing acid rain that harms aquatic ecosystems, damages trees, and corrodes stone buildings.',
      pastPaperRef: 'Cambridge 0653 June 2026 Paper 41 Q6(d) / Paper 43 Q6(c)'
    },
    {
      id: 'c11-mcq16',
      question: 'What is the general formula for the alkane homologous series, and what is the molecular formula of butane?',
      options: [
        'General formula CₙH₂ₙ; butane is C₄H₈',
        'General formula CₙH₂ₙ₋₂; butane is C₄H₆',
        'General formula CₙH₂ₙ₊₁OH; butane is C₄H₉OH',
        'General formula CₙH₂ₙ₊₂; butane is C₄H₁₀'
      ],
      correctAnswer: 3, // D
      explanation: 'Alkanes have the general formula CₙH₂ₙ₊₂. For butane with 4 carbon atoms (n=4), the molecular formula is C₄H₍₂ₓ₄₊₂₎ = C₄H₁₀.',
      pastPaperRef: 'Cambridge 0653 Topic C11 Core Syllabus'
    }
  ],
  fillBlankWorksheet: [
    {
      id: 'c11-fb1',
      sentence: 'Hydrocarbons that contain only single carbon-carbon covalent bonds are described as _____.',
      answers: ['saturated'],
      hints: ['Opposite of unsaturated; maximum hydrogen atoms']
    },
    {
      id: 'c11-fb2',
      sentence: 'The process of thermally decomposing long-chain alkane molecules into shorter, more useful alkanes and alkenes using a catalyst is called _____.',
      answers: ['cracking', 'catalytic cracking'],
      hints: ['Thermal breakdown process']
    },
    {
      id: 'c11-fb3',
      sentence: 'The main chemical constituent of natural gas is _____.',
      answers: ['methane', 'CH₄', 'CH4'],
      hints: ['One-carbon alkane']
    },
    {
      id: 'c11-fb4',
      sentence: 'A hydrocarbon is strictly defined as a compound that contains carbon and hydrogen atoms _____.',
      answers: ['only', 'exclusively'],
      hints: ['Essential Cambridge keyword; no other elements present']
    },
    {
      id: 'c11-fb5',
      sentence: 'In a fractionating column, petroleum is separated into useful fractions based on differences in their _____ points.',
      answers: ['boiling'],
      hints: ['Temperature at which liquid vaporises into gas']
    },
    {
      id: 'c11-fb6',
      sentence: 'When an unsaturated alkene is shaken with orange-brown aqueous bromine water, the solution turns _____.',
      answers: ['colourless', 'colorless'],
      hints: ['Do NOT write "clear" or "white"']
    },
    {
      id: 'c11-fb7',
      sentence: 'The petroleum fraction used as aviation fuel for jet aircraft engines is _____.',
      answers: ['kerosene', 'paraffin'],
      hints: ['Also known as paraffin']
    },
    {
      id: 'c11-fb8',
      sentence: 'The general formula for the saturated alkane homologous series is _____.',
      answers: ['CₙH₂ₙ₊₂', 'CnH2n+2', 'CnH2n + 2'],
      hints: ['Expressed in terms of n']
    },
    {
      id: 'c11-fb9',
      sentence: 'Complete combustion of a hydrocarbon fuel in an excess supply of oxygen produces carbon dioxide and _____.',
      answers: ['water', 'H₂O', 'H2O'],
      hints: ['H₂O']
    },
    {
      id: 'c11-fb10',
      sentence: 'The thick, black petroleum fraction left as residue at the bottom of the column used for surfacing roads is _____.',
      answers: ['bitumen', 'asphalt'],
      hints: ['Heavy residue fraction']
    },
    {
      id: 'c11-fb11',
      sentence: 'Hydrocarbons containing at least one reactive carbon-carbon double bond (C=C) are described as _____.',
      answers: ['unsaturated'],
      hints: ['Alkenes with double bonds']
    },
    {
      id: 'c11-fb12',
      sentence: 'When many ethene molecules join together in an addition polymerisation reaction, the polymer formed is called _____.',
      answers: ['poly(ethene)', 'polyethene', 'polythene'],
      hints: ['Polymer name derived from ethene monomer']
    },
    {
      id: 'c11-fb13',
      sentence: 'A small molecule that can join together with many other identical molecules to form a polymer is called a _____.',
      answers: ['monomer'],
      hints: ['Building block of a polymer']
    },
    {
      id: 'c11-fb14',
      sentence: 'When ethene reacts with hydrogen in the presence of a nickel catalyst, the reaction type is an _____ reaction.',
      answers: ['addition', 'hydrogenation'],
      hints: ['Molecules add across the C=C double bond']
    }
  ],
  structuredWorksheet: {
    id: 'c11-struct1',
    questionNumber: 'Cambridge 0653 C11 Organic Chemistry & Polymers Theory Exam',
    totalMarks: 42,
    context: 'Official Cambridge IGCSE Combined Science 0653 Past Paper Series (June 2026 Papers 41 & 43, March 2026 Papers 32 & 42, June 2026 Paper 31, and 2025/2026 Example Candidate Responses). Answer all questions showing full scientific explanations, chemical formulas, and equations.',
    subQuestions: [
      // QUESTION 1: JUNE 2026 PAPER 41 Q6 (Extended Theory)
      {
        subId: 'c11-sq1-1',
        partLabel: 'Question 1(a) [June 2026 Paper 41 Q6(a)]',
        prompt: 'Alkenes are members of a homologous series. State two general characteristics of a homologous series.',
        marks: 2,
        sampleAnswer: '1. They have the same general formula (and same functional group). 2. They show a trend / graduation in physical properties (such as increasing boiling point) and have similar chemical properties.',
        markSchemePoints: [
          'Same general formula OR difference of -CH₂- between consecutive members OR same functional group [1 mark]',
          'Graduation / trend in physical properties (e.g. melting point, boiling point, viscosity) OR similar chemical properties [1 mark]',
          'Guidance: Do NOT allow "same chemical formula" or "same chemical properties" without the qualifier "similar".'
        ]
      },
      {
        subId: 'c11-sq1-2',
        partLabel: 'Question 1(b) [June 2026 Paper 41 Q6(b)]',
        prompt: 'Ethene is an alkene. Name the type of chemical reaction that takes place when ethene reacts with aqueous bromine.',
        marks: 1,
        sampleAnswer: 'Addition reaction.',
        markSchemePoints: [
          'Addition [1 mark]',
          'Guidance: ACCEPT "additional". Do NOT accept substitution or condensation.'
        ]
      },
      {
        subId: 'c11-sq1-3',
        partLabel: 'Question 1(c)(i) [June 2026 Paper 41 Q6(c)(i)]',
        prompt: 'Ethene reacts with hydrogen. Name the catalyst used in this reaction.',
        marks: 1,
        sampleAnswer: 'Nickel (Ni).',
        markSchemePoints: [
          'Nickel / Ni [1 mark]',
          'Guidance: Also allow Pt / Pd / Rh / Ru. Do NOT allow iron / Fe. Ignore unqualified "transition metal".'
        ]
      },
      {
        subId: 'c11-sq1-4',
        partLabel: 'Question 1(c)(ii) [June 2026 Paper 41 Q6(c)(ii)]',
        prompt: 'Name the product formed in the catalytic reaction between ethene and hydrogen.',
        marks: 1,
        sampleAnswer: 'Ethane (C₂H₆).',
        markSchemePoints: [
          'Ethane [1 mark]',
          'Guidance: ALLOW C₂H₆. IGNORE "alkane".'
        ]
      },
      {
        subId: 'c11-sq1-5',
        partLabel: 'Question 1(d) [June 2026 Paper 41 Q6(d)]',
        prompt: 'Diesel oil is obtained from petroleum and contains a mixture of alkanes, alkenes, and sulfur compounds. Combustion of diesel oil produces air pollutants. Name two of these air pollutants and state one adverse effect for each.',
        marks: 4,
        sampleAnswer: 'Pollutant 1: Carbon dioxide (CO₂). Effect: Contributes to enhanced greenhouse effect / causes global warming and climate change.\nPollutant 2: Sulfur dioxide (SO₂). Effect: Reacts with moisture in the atmosphere to form acid rain, which damages vegetation, acidifies lakes, and corrodes limestone buildings.',
        markSchemePoints: [
          'Award max [4] for any two pollutant + effect pairs:',
          '• Carbon dioxide (CO₂) [1 mark] -> Causes global warming / climate change / enhanced greenhouse effect [1 mark]',
          '• Sulfur dioxide (SO₂) [1 mark] -> Causes acid rain [1 mark]',
          '• Carbon monoxide (CO) [1 mark] -> Toxic / binds to haemoglobin reducing oxygen capacity of blood [1 mark]',
          '• Oxides of nitrogen (NOₓ) [1 mark] -> Causes acid rain / respiratory problems / photochemical smog [1 mark]',
          '• Particulates / carbon soot [1 mark] -> Respiratory problems (asthma) / smog / cancer [1 mark]',
          'Guidance: Effect is strictly dependent on correct named pollutant. IGNORE "suffocation" for CO.'
        ]
      },

      // QUESTION 2: JUNE 2026 PAPER 43 Q6 (Extended Theory)
      {
        subId: 'c11-sq2-1',
        partLabel: 'Question 2(a) [June 2026 Paper 43 Q6(a)]',
        prompt: 'Petroleum is separated into fractions: naphtha, refinery gas, bitumen, diesel oil. Each fraction contains molecules of different chain length. Place these four fractions in order of increasing chain length (from shortest to longest chain length).',
        marks: 2,
        sampleAnswer: 'refinery gas -> naphtha -> diesel oil -> bitumen.',
        markSchemePoints: [
          'Refinery gas at left end (shortest) AND bitumen at right end (longest) [1 mark]',
          'Correct intermediate order for naphtha and diesel oil: refinery gas -> naphtha -> diesel oil -> bitumen [1 mark]',
          'Guidance: Allow 1 mark if correct order is completely reversed or if any two intermediate fractions are correct.'
        ]
      },
      {
        subId: 'c11-sq2-2',
        partLabel: 'Question 2(b)(i) [June 2026 Paper 43 Q6(b)(i)]',
        prompt: 'A hydrocarbon obtained from petroleum consists of an unbranched chain of 10 carbon atoms with single covalent bonds and 22 hydrogen atoms (Figure 6.1). Deduce the molecular formula for this hydrocarbon.',
        marks: 1,
        sampleAnswer: 'C₁₀H₂₂.',
        markSchemePoints: [
          'C₁₀H₂₂ / C10H22 [1 mark]',
          'Guidance: ALLOW H₂₂C₁₀ / H22C10.'
        ]
      },
      {
        subId: 'c11-sq2-3',
        partLabel: 'Question 2(b)(ii) [June 2026 Paper 43 Q6(b)(ii)]',
        prompt: 'Name the homologous series to which the hydrocarbon C₁₀H₂₂ belongs.',
        marks: 1,
        sampleAnswer: 'Alkane.',
        markSchemePoints: [
          'Alkane [1 mark]',
          'Guidance: Saturated hydrocarbons fitting general formula CₙH₂ₙ₊₂.'
        ]
      },
      {
        subId: 'c11-sq2-4',
        partLabel: 'Question 2(b)(iii) [June 2026 Paper 43 Q6(b)(iii)]',
        prompt: 'The hydrocarbon C₁₀H₂₂ is used to make smaller hydrocarbons by catalytic cracking: C₁₀H₂₂ -> C₈H₁₈ + second product. State the conditions required for cracking, deduce the formula of the second product, and describe its bonding and structure.',
        marks: 3,
        sampleAnswer: 'Conditions: High temperature (approx. 450–700 °C) and a catalyst (such as aluminium oxide, silica, porous pot, or zeolite) [or high pressure with catalyst].\nSecond product: Ethene with molecular formula C₂H₄. Its structure contains a reactive carbon-carbon double covalent bond (C=C), with two hydrogen atoms bonded to each carbon atom (H₂C=CH₂).',
        markSchemePoints: [
          'Conditions: High temperature (ALLOW 450–700 °C) AND catalyst (ALLOW zeolite, aluminium oxide, silica, porous pot) [1 mark]',
          'Formula/Name of second product: C₂H₄ / C2H4 / ethene [1 mark]',
          'Structure: Contains a double bond (C=C) with 4 single C-H bonds correctly shown (alkene) [1 mark]'
        ]
      },
      {
        subId: 'c11-sq2-5',
        partLabel: 'Question 2(c) [June 2026 Paper 43 Q6(c)]',
        prompt: 'Diesel oil contains sulfur impurities. The complete combustion of diesel oil forms carbon dioxide. (i) Name one other air pollutant formed by the complete combustion of diesel oil. (ii) Suggest two actions humans can take to decrease atmospheric carbon dioxide levels.',
        marks: 3,
        sampleAnswer: '(i) Sulfur dioxide (SO₂).\n(ii) 1. Planting trees / reforestation to absorb CO₂ through photosynthesis. 2. Decreasing the use of fossil fuels and switching to renewable energy sources such as wind, solar, or hydroelectric power.',
        markSchemePoints: [
          '(i) Sulfur dioxide / SO₂ [1 mark]',
          '(ii) Any two actions from: planting trees / afforestation; decreasing use of fossil fuels; increasing use of renewable energy (solar, wind, hydro); using public transport / electric vehicles; carbon capture and storage [2 marks]',
          'Guidance: IGNORE reduction in livestock farming for CO₂.'
        ]
      },

      // QUESTION 3: JUNE 2026 PAPER 31 Q4(e) & POLYMERS EXTENSION
      {
        subId: 'c11-sq3-1',
        partLabel: 'Question 3(a) [June 2026 Paper 31 Q4(e)]',
        prompt: 'Some organic and inorganic materials form polymers. Define the term "polymer".',
        marks: 1,
        sampleAnswer: 'A large molecule (macromolecule) built up from many smaller molecules called monomers.',
        markSchemePoints: [
          'Large molecule built up from many smaller molecules or monomers [1 mark]',
          'Guidance: ALLOW "long-chain molecule made from many small repeating units".'
        ]
      },
      {
        subId: 'c11-sq3-2',
        partLabel: 'Question 3(b) [Polymers & Addition Polymerisation Theory]',
        prompt: 'Ethene molecules undergo addition polymerisation to form the synthetic plastic poly(ethene). (i) State the name and molecular formula of the monomer used. (ii) Describe what happens to the bonding during addition polymerisation.',
        marks: 2,
        sampleAnswer: '(i) Monomer: Ethene, molecular formula C₂H₄.\n(ii) The carbon-carbon double bonds (C=C) in the ethene monomers break open to form single C-C bonds, allowing thousands of monomer molecules to join together end-to-end into a continuous polymer chain.',
        markSchemePoints: [
          'Monomer identified as ethene AND formula C₂H₄ / C2H4 [1 mark]',
          'Double bonds (C=C) break / open up to form single covalent bonds linking monomers together into a long chain [1 mark]'
        ]
      },
      {
        subId: 'c11-sq3-3',
        partLabel: 'Question 3(c) [Polymer Structure & Repeat Unit]',
        prompt: 'Draw or describe the displayed repeat unit of poly(ethene). State whether poly(ethene) is classified as a saturated or unsaturated compound, and justify your answer.',
        marks: 2,
        sampleAnswer: 'Repeat unit: -[CH₂-CH₂]- with single covalent C-C bonds and two C-H bonds per carbon, with continuation bonds extending outside the brackets.\nClassification: Saturated, because all the carbon-carbon bonds in the polymer chain are single covalent bonds (there are no C=C double bonds remaining).',
        markSchemePoints: [
          'Correct repeat unit: -[CH₂-CH₂]- showing single C-C bond with 2 hydrogens per carbon and continuation bonds [1 mark]',
          'Saturated AND reason: contains only single carbon-carbon bonds / no C=C double bonds present [1 mark]'
        ]
      },
      {
        subId: 'c11-sq3-4',
        partLabel: 'Question 3(d) [Bromine Test Comparison: Monomer vs Polymer]',
        prompt: 'Compare what happens when aqueous bromine water is added separately to samples of (i) ethene monomer, and (ii) poly(ethene) polymer. Explain the observation for each substance.',
        marks: 2,
        sampleAnswer: '(i) Ethene: The orange-brown bromine water rapidly decolourises to colourless because ethene is an unsaturated alkene with a C=C double bond that undergoes an addition reaction with bromine.\n(ii) Poly(ethene): The bromine water remains orange-brown (no reaction occurs) because poly(ethene) is a saturated macromolecule with only single C-C bonds and cannot undergo addition.',
        markSchemePoints: [
          'Ethene decolourises bromine water (orange-brown to colourless) because it is unsaturated / has a C=C double bond [1 mark]',
          'Poly(ethene) produces no colour change / remains orange-brown because it is saturated / contains only single C-C bonds [1 mark]'
        ]
      },

      // QUESTION 4: MARCH 2026 PAPER 32 Q6 (Core Theory)
      {
        subId: 'c11-sq4-1',
        partLabel: 'Question 4(a)(i) [March 2026 Paper 32 Q6(a)(i)]',
        prompt: 'Ethane is an alkane consisting of two carbon atoms single-bonded to each other and six hydrogen atoms. Deduce the molecular formula for ethane.',
        marks: 1,
        sampleAnswer: 'C₂H₆.',
        markSchemePoints: [
          'C₂H₆ / C2H6 [1 mark]',
          'Guidance: ALLOW H₆C₂ / H6C2.'
        ]
      },
      {
        subId: 'c11-sq4-2',
        partLabel: 'Question 4(a)(ii) [March 2026 Paper 32 Q6(a)(ii)]',
        prompt: 'The boiling point of ethane is –89 °C. State the correct physical state symbol for ethane at room temperature (20 °C): (aq), (g), (l), or (s).',
        marks: 1,
        sampleAnswer: '(g) (gas).',
        markSchemePoints: [
          '(g) / gas [1 mark]',
          'Guidance: 20 °C is above -89 °C, so ethane exists as a gas.'
        ]
      },
      {
        subId: 'c11-sq4-3',
        partLabel: 'Question 4(a)(iii) [March 2026 Paper 32 Q6(a)(iii)]',
        prompt: 'Evaluate each of the following four statements for ethane and state whether it is TRUE or FALSE:\n1. It is the main constituent of natural gas.\n2. It contains covalent bonds.\n3. It is saturated.\n4. It reacts rapidly with aqueous bromine in the dark.',
        marks: 2,
        sampleAnswer: '1. False (methane is the main constituent of natural gas).\n2. True (atoms share pairs of electrons).\n3. True (all carbon-carbon bonds are single).\n4. False (does not react with bromine water without UV light).',
        markSchemePoints: [
          'Identifies Statement 2 (covalent bonds) AND Statement 3 (saturated) as TRUE [1 mark]',
          'Identifies Statement 1 (natural gas) AND Statement 4 (reacts with bromine) as FALSE [1 mark]'
        ]
      },
      {
        subId: 'c11-sq4-4',
        partLabel: 'Question 4(b) [March 2026 Paper 32 Q6(b)]',
        prompt: 'Methane is another alkane. During complete combustion, methane burns in excess oxygen to form carbon dioxide and water. Balance the symbol equation for this reaction: CH₄ + ... O₂ -> ... CO₂ + ... H₂O.',
        marks: 1,
        sampleAnswer: 'CH₄ + 2O₂ -> CO₂ + 2H₂O.',
        markSchemePoints: [
          'CH₄ + 2O₂ -> CO₂ + 2H₂O (coefficients: 1, 2, 1, 2) [1 mark]'
        ]
      },
      {
        subId: 'c11-sq4-5',
        partLabel: 'Question 4(c) [March 2026 Paper 32 Q6(c)]',
        prompt: 'When methane burns in a limited supply of oxygen, incomplete combustion occurs to form carbon monoxide and particulates. Describe one adverse effect of carbon monoxide and one adverse effect of particulates on human health.',
        marks: 2,
        sampleAnswer: 'Carbon monoxide: Toxic gas that binds irreversibly to haemoglobin in red blood cells, preventing oxygen transport and causing oxygen starvation / suffocation.\nParticulates: Microscopic soot particles penetrate the respiratory tract, causing lung irritation, asthma attacks, bronchitis, and respiratory disease.',
        markSchemePoints: [
          'Carbon monoxide: Toxic / poisonous / reduces oxygen-carrying capacity of blood / binds to haemoglobin [1 mark]',
          'Particulates: Causes respiratory illness / asthma / lung damage / cancer [1 mark]'
        ]
      },

      // QUESTION 5: MARCH 2026 PAPER 42 Q6 (Extended Theory)
      {
        subId: 'c11-sq5-1',
        partLabel: 'Question 5(a) [March 2026 Paper 42 Q6(a)]',
        prompt: 'Pentane is an unbranched alkane containing 5 carbon atoms. (i) Deduce its molecular formula. (ii) Name the homologous series to which pentane belongs. (iii) Explain why pentane is described as a "saturated hydrocarbon".',
        marks: 3,
        sampleAnswer: '(i) Molecular formula: C₅H₁₂.\n(ii) Homologous series: Alkane.\n(iii) It is a hydrocarbon because it contains carbon and hydrogen atoms ONLY. It is saturated because all the chemical bonds between carbon atoms are single covalent bonds.',
        markSchemePoints: [
          '(i) C₅H₁₂ / C5H12 [1 mark]',
          '(ii) Alkane [1 mark]',
          '(iii) Contains carbon and hydrogen ONLY [1 mark] AND all carbon-carbon bonds are single covalent bonds [1 mark]'
        ]
      },
      {
        subId: 'c11-sq5-2',
        partLabel: 'Question 5(b) [March 2026 Paper 42 Q6(b)]',
        prompt: 'Pentane is used to make smaller hydrocarbons in the petrochemical industry. Name this industrial process and describe two specific conditions required.',
        marks: 2,
        sampleAnswer: 'Process: Catalytic cracking (or cracking).\nCondition 1: High temperature (approx. 500–700 °C).\nCondition 2: Catalyst such as aluminium oxide, silica, porous pot, or zeolite.',
        markSchemePoints: [
          'Process: Cracking / catalytic cracking [1 mark]',
          'Conditions: High temperature (450–700 °C) AND catalyst (zeolite / aluminium oxide / silica / porous pot) [1 mark]'
        ]
      },

      // QUESTION 6: JUNE 2025/2026 EXAMPLE CANDIDATE RESPONSES PAPER 3 Q6
      {
        subId: 'c11-sq6-1',
        partLabel: 'Question 6(a) [June 2025 ECR Paper 3 Q6(a)]',
        prompt: 'A student is provided with the formulas of five chemical compounds: C₂H₄, CaCO₃, CH₄, CO, CO₂. Each formula may be used once, more than once, or not at all. Identify the formula of the compound that:\n(i) Decolourises aqueous bromine rapidly.\n(ii) Is the main constituent of natural gas.\n(iii) Undergoes addition polymerisation to form poly(ethene).\n(iv) Is a complete combustion product contributing to global warming.\n(v) Is a toxic gas formed during incomplete combustion.',
        marks: 5,
        sampleAnswer: '(i) C₂H₄ (ethene).\n(ii) CH₄ (methane).\n(iii) C₂H₄ (ethene).\n(iv) CO₂ (carbon dioxide).\n(v) CO (carbon monoxide).',
        markSchemePoints: [
          '(i) C₂H₄ [1 mark]',
          '(ii) CH₄ [1 mark]',
          '(iii) C₂H₄ [1 mark]',
          '(iv) CO₂ [1 mark]',
          '(v) CO [1 mark]',
          'Guidance: Cambridge Examiner Report note: The main error in (i) was CaCO₃; the main error in (iii) was CH₄; for (v) some candidates confused CO with CO₂.'
        ]
      },
      {
        subId: 'c11-sq6-2',
        partLabel: 'Question 6(b) [June 2025 ECR Paper 3 Q6(b)]',
        prompt: 'Define the term "hydrocarbon". Explain what essential keyword must be included according to Cambridge Examiner Reports.',
        marks: 2,
        sampleAnswer: 'A hydrocarbon is a compound containing carbon and hydrogen atoms ONLY. The word "ONLY" is essential because hydrocarbons contain exclusively carbon and hydrogen with no other chemical elements present.',
        markSchemePoints: [
          'Compound containing carbon and hydrogen [1 mark]',
          'The word "ONLY" / exclusively included (no other elements) [1 mark]',
          'Guidance: Cambridge Examiner Report emphasizes that omitting "only" will not gain full credit.'
        ]
      },
      {
        subId: 'c11-sq6-3',
        partLabel: 'Question 6(c) [June 2025 ECR Paper 3 Q6(c)]',
        prompt: 'State the primary everyday or industrial use of: (i) Bitumen, and (ii) Refinery gas.',
        marks: 2,
        sampleAnswer: '(i) Bitumen: Surfacing roads and highways (or waterproofing roofing material).\n(ii) Refinery gas: Heating or domestic cooking (bottled LPG).',
        markSchemePoints: [
          '(i) Bitumen: Road surfaces / road making / roofing [1 mark]',
          '(ii) Refinery gas: Heating OR cooking / bottled gas [1 mark]',
          'Guidance: Examiner note: "as a fuel" alone for refinery gas is not sufficiently specific and is not credited.'
        ]
      }
    ]
  },
  crosswordPuzzle: {
    id: 'cw-c11',
    title: 'C11: Organic Chemistry & Polymers Crossword',
    gridSize: { rows: 16, cols: 18 },
    clues: [
      { number: 1, direction: 'across', clue: 'Compound containing only carbon and hydrogen atoms', answer: 'HYDROCARBON', row: 1, col: 1 },
      { number: 2, direction: 'down', clue: 'Series of organic compounds with same functional group and similar chemical properties', answer: 'HOMOLOGOUS', row: 1, col: 1 },
      { number: 3, direction: 'down', clue: 'Saturated hydrocarbon homologous series with general formula CₙH₂ₙ₊₂', answer: 'ALKANE', row: 1, col: 7 },
      { number: 4, direction: 'down', clue: 'Force of attraction holding carbon and hydrogen atoms together covalently', answer: 'BOND', row: 1, col: 9 },
      { number: 5, direction: 'across', clue: 'Thermal decomposition of long-chain alkanes into smaller alkanes and alkenes', answer: 'CRACKING', row: 3, col: 3 },
      { number: 6, direction: 'down', clue: 'Substance such as aluminium oxide that speeds up cracking without being used up', answer: 'CATALYST', row: 3, col: 3 },
      { number: 7, direction: 'down', clue: 'Unsaturated hydrocarbon family containing at least one C=C double bond', answer: 'ALKENE', row: 3, col: 5 },
      { number: 8, direction: 'across', clue: 'Simplest alkene with two carbon atoms and formula C₂H₄', answer: 'ETHENE', row: 6, col: 7 },
      { number: 9, direction: 'down', clue: 'Petroleum fraction used as chemical feedstock for making plastics and chemicals', answer: 'NAPHTHA', row: 6, col: 11 },
      { number: 10, direction: 'across', clue: 'Two-carbon saturated alkane gas with molecular formula C₂H₆', answer: 'ETHANE', row: 8, col: 5 },
      { number: 11, direction: 'across', clue: 'Three-carbon unsaturated alkene with molecular formula C₃H₆', answer: 'PROPENE', row: 8, col: 11 },
      { number: 12, direction: 'down', clue: 'Alcohol produced by the addition of steam to ethene using an acid catalyst', answer: 'ETHANOL', row: 8, col: 15 },
      { number: 13, direction: 'across', clue: 'Large macromolecule built up from many small monomer units such as poly(ethene)', answer: 'POLYMER', row: 13, col: 1 }
    ]
  },
  wordSearchPuzzle: {
    id: 'ws-c11',
    title: 'C11: Organic Chemistry & Polymers Word Search',
    gridSize: { rows: 14, cols: 14 },
    words: [
      { word: 'HYDROCARBON', clue: 'Compound containing only carbon and hydrogen atoms' },
      { word: 'METHANE', clue: 'Main constituent of natural gas with formula CH₄' },
      { word: 'ETHANE', clue: 'Two-carbon alkane with formula C₂H₆' },
      { word: 'PROPANE', clue: 'Three-carbon alkane with formula C₃H₈' },
      { word: 'BUTANE', clue: 'Four-carbon alkane used in lighter fuel (C₄H₁₀)' },
      { word: 'ETHENE', clue: 'Simplest alkene; monomer of poly(ethene) (C₂H₄)' },
      { word: 'PROPENE', clue: 'Three-carbon alkene with formula C₃H₆' },
      { word: 'CRACKING', clue: 'Thermal decomposition of long alkanes using catalyst' },
      { word: 'KEROSENE', clue: 'Aviation fuel fraction for jet engines' },
      { word: 'BITUMEN', clue: 'Heavy petroleum fraction used for surfacing roads' },
      { word: 'PETROLEUM', clue: 'Crude oil mixture separated by fractional distillation' },
      { word: 'POLYMER', clue: 'Macromolecule formed by addition of alkene monomers' }
    ],
    grid: [
      ['A', 'H', 'Y', 'D', 'R', 'O', 'C', 'A', 'R', 'B', 'O', 'N', 'G', 'S'],
      ['W', 'F', 'R', 'A', 'K', 'W', 'F', 'R', 'A', 'K', 'W', 'F', 'R', 'A'],
      ['M', 'E', 'T', 'H', 'A', 'N', 'E', 'P', 'O', 'L', 'Y', 'M', 'E', 'R'],
      ['W', 'F', 'R', 'A', 'K', 'W', 'F', 'R', 'A', 'K', 'W', 'F', 'R', 'A'],
      ['E', 'T', 'H', 'A', 'N', 'E', 'G', 'P', 'R', 'O', 'P', 'A', 'N', 'E'],
      ['X', 'G', 'S', 'B', 'L', 'X', 'G', 'S', 'B', 'L', 'X', 'G', 'S', 'B'],
      ['F', 'B', 'U', 'T', 'A', 'N', 'E', 'T', 'E', 'T', 'H', 'E', 'N', 'E'],
      ['Z', 'J', 'V', 'D', 'Q', 'Z', 'J', 'V', 'D', 'Q', 'Z', 'J', 'V', 'D'],
      ['P', 'R', 'O', 'P', 'E', 'N', 'E', 'B', 'I', 'T', 'U', 'M', 'E', 'N'],
      ['Z', 'J', 'V', 'D', 'Q', 'Z', 'J', 'V', 'D', 'Q', 'Z', 'J', 'V', 'D'],
      ['H', 'C', 'R', 'A', 'C', 'K', 'I', 'N', 'G', 'N', 'Y', 'H', 'T', 'C'],
      ['G', 'S', 'B', 'L', 'X', 'G', 'S', 'B', 'L', 'X', 'G', 'S', 'B', 'L'],
      ['K', 'E', 'R', 'O', 'S', 'E', 'N', 'E', 'K', 'W', 'F', 'R', 'A', 'K'],
      ['Q', 'Z', 'J', 'V', 'P', 'E', 'T', 'R', 'O', 'L', 'E', 'U', 'M', 'H']
    ],
    wordLocations: [
      { word: 'HYDROCARBON', startRow: 0, startCol: 1, endRow: 0, endCol: 11 },
      { word: 'METHANE', startRow: 2, startCol: 0, endRow: 2, endCol: 6 },
      { word: 'POLYMER', startRow: 2, startCol: 7, endRow: 2, endCol: 13 },
      { word: 'ETHANE', startRow: 4, startCol: 0, endRow: 4, endCol: 5 },
      { word: 'PROPANE', startRow: 4, startCol: 7, endRow: 4, endCol: 13 },
      { word: 'BUTANE', startRow: 6, startCol: 1, endRow: 6, endCol: 6 },
      { word: 'ETHENE', startRow: 6, startCol: 8, endRow: 6, endCol: 13 },
      { word: 'PROPENE', startRow: 8, startCol: 0, endRow: 8, endCol: 6 },
      { word: 'BITUMEN', startRow: 8, startCol: 7, endRow: 8, endCol: 13 },
      { word: 'CRACKING', startRow: 10, startCol: 1, endRow: 10, endCol: 8 },
      { word: 'KEROSENE', startRow: 12, startCol: 0, endRow: 12, endCol: 7 },
      { word: 'PETROLEUM', startRow: 13, startCol: 4, endRow: 13, endCol: 12 }
    ]
  }
};
