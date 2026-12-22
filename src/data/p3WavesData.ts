import { TopicModule } from '../types';

export const P3_WAVES_TOPIC: TopicModule = {
  id: 'p3-waves',
  code: 'P3',
  title: 'P3: Waves (Properties, Light & Sound)',
  subject: 'Physics',
  grade: '10',
  description: 'Wave properties (v = fλ), Reflection, Refraction, EM Spectrum, Lenses, and Sound Waves extracted from Cambridge IGCSE 0653 Past Papers.',
  lessonPlan: {
    id: 'lp-p3-waves',
    topicTitle: 'P3: Waves, Light & Sound',
    syllabusCode: '0653 P3.1 - P3.4',
    durationMinutes: 60,
    objectives: [
      'Define transverse and longitudinal waves using vibration direction relative to energy propagation.',
      'Recall and apply the wave equation v = f * λ and f = 1 / T.',
      'Describe reflection (i = r) and refraction (bending towards/away from normal).',
      'Identify regions of the Electromagnetic (EM) Spectrum in order of frequency/wavelength and their practical uses.',
      'Describe the nature and speed of sound in air, liquids, and solids, and explain why sound requires a medium.'
    ],
    keyVocabulary: [
      'Transverse', 'Longitudinal', 'Amplitude', 'Wavelength', 'Frequency', 
      'Hertz', 'Refraction', 'Normal', 'Electromagnetic Spectrum', 'Compression', 'Rarefaction'
    ],
    starterHook: 'Demonstrate a Slinky spring: push-pull (longitudinal sound wave) vs side-to-side shake (transverse light/water wave). Ask: "In which wave do coils move in the direction of energy transfer?"',
    mainActivities: [
      'Ripple Tank Simulation: Measure wavefront spacing (wavelength) and count crests per 10 seconds to calculate frequency and speed using v = fλ.',
      'Ray Box Optics Lab: Trace incident ray, normal, reflected ray (i = r), and refracted ray passing through a glass block.'
    ],
    practicalActivity: {
      title: 'Determining the Speed of Sound in Air using Dual Microphones or Timer',
      apparatus: ['Two sound detectors / microphones', 'Digital timer / oscilloscope', 'Wooden blocks or drum', 'Tape measure'],
      procedure: [
        'Place detector 1 and detector 2 separated by a measured distance d = 2.00 meters.',
        'Produce a sharp sound (clap/drum hit) aligned with detector 1.',
        'Timer starts when sound triggers detector 1 and stops at detector 2.',
        'Calculate speed of sound v = distance d / time t. Repeat and average.'
      ],
      safetyPrecautions: ['Maintain safe hearing distance when producing sharp loud claps.']
    },
    plenaryCheck: [
      'What happens to sound speed when moving from air (330 m/s) to liquid water (1500 m/s) and solid rock (3000 m/s)?',
      'State the law of reflection.'
    ]
  },
  topicSummary: {
    id: 'ts-p3-waves',
    title: 'P3 Waves, Light & Sound Summary (0653 P3)',
    syllabusCode: '0653 P3.1 - P3.4',
    subject: 'Physics',
    grade: '10',
    overview: 'Waves transfer energy without transferring matter. Waves are categorised into transverse (vibrations perpendicular to direction of energy transfer) and longitudinal (vibrations parallel).',
    keyPoints: [
      {
        heading: '1. Wave Equations & Characteristics',
        bullets: [
          'Wave Equation: v = f * λ  [Speed v (m/s), Frequency f (Hz), Wavelength λ (m)]',
          'Frequency f = Number of complete waves / Time (seconds). Unit: Hertz (Hz).',
          'Amplitude: Maximum displacement of a particle from its undisturbed/rest position (Half of peak-to-trough vertical distance).',
          'Wavelength (λ): Distance between two consecutive identical points on a wave (e.g. crest-to-crest or trough-to-trough).'
        ]
      },
      {
        heading: '2. Transverse vs Longitudinal Waves',
        bullets: [
          'Transverse Waves: Oscillations are PERPENDICULAR to the direction of wave travel. Examples: Light, EM waves, Water waves, S-waves.',
          'Longitudinal Waves: Oscillations are PARALLEL to the direction of wave travel (forming compressions & rarefactions). Examples: Sound waves, Ultrasound, P-waves.'
        ]
      },
      {
        heading: '3. Light, Reflection & Refraction',
        bullets: [
          'Law of Reflection: Angle of incidence (i) = Angle of reflection (r). Both measured relative to the Normal (perpendicular to surface).',
          'Refraction: When light enters a denser medium (air -> glass), it SLOWS DOWN and bends TOWARDS the normal.',
          'When light leaves glass into air, it SPEEDS UP and bends AWAY from the normal.'
        ]
      },
      {
        heading: '4. Electromagnetic (EM) Spectrum',
        bullets: [
          'Order from LOWEST frequency (longest λ) to HIGHEST frequency (shortest λ): Radio waves -> Microwaves -> Infrared -> Visible light -> Ultraviolet -> X-rays -> Gamma rays.',
          'All EM waves travel at the speed of light in a vacuum (3.0 x 10^8 m/s).',
          'Uses: Radio (broadcasting), Microwaves (cooking/satellite), Infrared (thermal imaging, remotes), UV (sunbeds, fake banknote detection), X-rays (medical imaging).'
        ]
      },
      {
        heading: '5. Sound Waves',
        bullets: [
          'Sound is a longitudinal mechanical wave caused by vibrating sources.',
          'Sound CANNOT travel through a vacuum because there are no particles to vibrate!',
          'Speed of sound: Air (~330-340 m/s) < Water (~1500 m/s) < Solids/Rock (~3000-5000 m/s).'
        ]
      }
    ],
    formulasAndEquations: [
      {
        name: 'Wave Speed Equation',
        formula: 'v = f * λ',
        units: 'v (m/s), f (Hz), λ (m)',
        explanation: 'Speed = Frequency x Wavelength. Always convert cm to m and kHz/GHz to Hz!'
      },
      {
        name: 'Frequency Calculation',
        formula: 'f = Number of waves / Time (s)',
        units: 'Hertz (Hz)',
        explanation: '1 Hz = 1 complete cycle per second.'
      }
    ],
    examTips: [
      'Beware of peak-to-trough vertical height in diagrams! Amplitude is ONLY half of that vertical distance.',
      'Sound travels FASTEST in solids (like steel and rock) and SLOWEST in gases (air). Sound cannot travel in a vacuum at all!',
      'Remember the EM spectrum mnemonic: "Red Monkeys In Vans Use X-ray Glasses" or ROYGBIV for visible spectrum.'
    ]
  },
  mcqWorksheet: [
    {
      id: 'p3-mcq1',
      question: 'There are four complete wavelengths between points X and Y. In 2.0 s, all four wavelengths pass point Y. What is the frequency of the wave?',
      options: [
        '0.50 Hz',
        '2.0 Hz',
        '4.0 Hz',
        '8.0 Hz'
      ],
      correctAnswer: 1,
      explanation: 'Frequency f = (number of complete waves) / time in seconds = 4 / 2.0 s = 2.0 Hz.',
      pastPaperRef: 'Cambridge IGCSE 0653/11 May/June 2025 Q34'
    },
    {
      id: 'p3-mcq2',
      question: 'A ray of light is reflected by a plane mirror. Angle x is between the incident ray and normal line P; angle y is between normal line P and the reflected ray. Which row correctly identifies the angles and the normal?',
      options: [
        'Angle of incidence: w | Angle of reflection: z | Normal: P',
        'Angle of incidence: w | Angle of reflection: z | Normal: Q',
        'Angle of incidence: x | Angle of reflection: y | Normal: P',
        'Angle of incidence: x | Angle of reflection: y | Normal: Q'
      ],
      correctAnswer: 2,
      explanation: 'The angle of incidence (x) and angle of reflection (y) are measured between the light rays and the normal line P (which is perpendicular to the mirror surface).',
      pastPaperRef: 'Cambridge IGCSE 0653/11 May/June 2025 Q35'
    },
    {
      id: 'p3-mcq3',
      question: 'An astronaut outside a space station in the vacuum of space wears a spacesuit. A second astronaut inside knocks against the metal wall. Why does the astronaut outside NOT hear the sound?',
      options: [
        'Sound cannot travel through the air inside the space station.',
        'Sound cannot travel through the metal walls of the space station.',
        'Sound cannot travel through the spacesuit of the astronaut.',
        'Sound cannot travel through the vacuum outside the space station.'
      ],
      correctAnswer: 3,
      explanation: 'Sound is a mechanical wave requiring a medium (particles) to vibrate and transmit energy. It cannot travel through a vacuum.',
      pastPaperRef: 'Cambridge IGCSE 0653/11 May/June 2025 Q36'
    },
    {
      id: 'p3-mcq4',
      question: 'Which electromagnetic radiation region has the lowest frequency?',
      options: [
        'gamma rays',
        'infrared',
        'radio waves',
        'ultraviolet'
      ],
      correctAnswer: 2,
      explanation: 'Radio waves have the longest wavelength and therefore the lowest frequency in the electromagnetic spectrum.',
      pastPaperRef: 'Cambridge IGCSE 0653/12 May/June 2025 Q34'
    },
    {
      id: 'p3-mcq5',
      question: 'A man hits a post with a hammer 170 m away from a student. If the speed of sound in air is 340 m/s, how long does it take for the sound to travel to the student?',
      options: [
        '0 s',
        '0.50 s',
        '1.0 s',
        '2.0 s'
      ],
      correctAnswer: 1,
      explanation: 'Time t = distance / speed = 170 m / 340 m/s = 0.50 s.',
      pastPaperRef: 'Cambridge IGCSE 0653/12 May/June 2025 Q35'
    },
    {
      id: 'p3-mcq6',
      question: 'A stone dropped into a pond produces 20 circular wave crests in 1.0 minute. What is the frequency of the wave?',
      options: [
        '0.050 Hz',
        '0.33 Hz',
        '3.0 Hz',
        '20 Hz'
      ],
      correctAnswer: 1,
      explanation: '1.0 minute = 60 seconds. Frequency f = 20 crests / 60 s = 0.333... Hz = 0.33 Hz.',
      pastPaperRef: 'Cambridge IGCSE 0653/12 May/June 2025 Q36'
    },
    {
      id: 'p3-mcq7',
      question: 'A wave has a total height from crest to trough of 6.0 cm and a distance across two complete wave cycles of 8.0 cm. What is the wavelength of the wave?',
      options: [
        '3.0 cm',
        '4.0 cm',
        '6.0 cm',
        '8.0 cm'
      ],
      correctAnswer: 1,
      explanation: 'Wavelength is the horizontal distance for ONE complete wave cycle = 8.0 cm / 2 = 4.0 cm.',
      pastPaperRef: 'Cambridge IGCSE 0653/13 May/June 2025 Q34'
    },
    {
      id: 'p3-mcq8',
      question: 'A student uses electronic equipment to determine the speed of sound in air. Drum -> Detector 1 -> Detector 2. When sound reaches Detector 1, the timer starts; when it reaches Detector 2, the timer stops. Which distance is needed to calculate the speed of sound?',
      options: [
        'The distance from detector 1 to detector 2',
        'The distance from detector 1 to the timer',
        'The distance from the drum to detector 2',
        'The distance from the drum to the timer'
      ],
      correctAnswer: 0,
      explanation: 'The timer records the time interval for the sound wave to travel from detector 1 to detector 2. Thus, speed = (distance between detector 1 and 2) / measured time.',
      pastPaperRef: 'Cambridge IGCSE 0653/13 May/June 2025 Q36'
    },
    {
      id: 'p3-mcq9',
      question: 'A cork moves up and down on a wave in a water tank. A student measures the distance moved up and down by the cork. Which quantity can be determined using ONLY this measurement?',
      options: [
        'Amplitude',
        'Frequency',
        'Speed',
        'Wavelength'
      ],
      correctAnswer: 0,
      explanation: 'The total vertical distance moved by the cork equals peak-to-trough displacement, which is twice the amplitude. Half this height gives the amplitude.',
      pastPaperRef: 'Cambridge IGCSE 0653/11 Oct/Nov 2025 Q34'
    },
    {
      id: 'p3-mcq10',
      question: 'A ray of light passes from air into a glass block. As it enters the glass, the light changes direction. Which row shows the change in direction and the name of this process?',
      options: [
        'Away from the normal | dispersion',
        'Away from the normal | refraction',
        'Towards the normal | dispersion',
        'Towards the normal | refraction'
      ],
      correctAnswer: 3,
      explanation: 'Light travelling from a less dense medium (air) into a denser medium (glass) slows down and bends TOWARDS the normal. This process is called refraction.',
      pastPaperRef: 'Cambridge IGCSE 0653/11 Oct/Nov 2025 Q35'
    },
    {
      id: 'p3-mcq11',
      question: 'Which row shows the region of the electromagnetic spectrum with the smallest wavelength AND the region with the greatest frequency?',
      options: [
        'Smallest wavelength: radio waves | Greatest frequency: gamma rays',
        'Smallest wavelength: microwaves | Greatest frequency: microwaves',
        'Smallest wavelength: gamma rays | Greatest frequency: gamma rays',
        'Smallest wavelength: microwaves | Greatest frequency: radio waves'
      ],
      correctAnswer: 2,
      explanation: 'Gamma rays have both the shortest wavelength (~10^-12 m) and the highest frequency (>10^19 Hz) in the electromagnetic spectrum.',
      pastPaperRef: 'Cambridge IGCSE 0653/11 Oct/Nov 2025 Q36'
    },
    {
      id: 'p3-mcq12',
      question: 'Which row describes what happens to sound waves as they travel from air into water, and from water into solid rock?',
      options: [
        'Air into water: slows down | Water into rock: slows down',
        'Air into water: slows down | Water into rock: speeds up',
        'Air into water: speeds up | Water into rock: slows down',
        'Air into water: speeds up | Water into rock: speeds up'
      ],
      correctAnswer: 3,
      explanation: 'Sound is a mechanical vibration that travels faster in denser media with strongly bound particles. Speed in air (~330 m/s) < water (~1500 m/s) < solid rock (~3000-5000 m/s).',
      pastPaperRef: 'Cambridge IGCSE 0653/13 Oct/Nov 2025 Q36'
    },
    {
      id: 'p3-mcq13',
      question: 'Visible light has a wavelength range of 4.0 x 10^-7 m to 7.0 x 10^-7 m. Taking the speed of light c = 3.0 x 10^8 m/s, what is the frequency range of visible light?',
      options: [
        '1.3 x 10^-15 Hz to 2.3 x 10^-15 Hz',
        '1.3 x 10^-14 Hz to 2.3 x 10^-14 Hz',
        '4.3 x 10^14 Hz to 7.5 x 10^14 Hz',
        '4.3 x 10^15 Hz to 7.5 x 10^15 Hz'
      ],
      correctAnswer: 2,
      explanation: 'f = c / λ. Minimum frequency = 3.0x10^8 / 7.0x10^-7 = 4.29x10^14 Hz (~4.3x10^14 Hz). Maximum frequency = 3.0x10^8 / 4.0x10^-7 = 7.5x10^14 Hz.',
      pastPaperRef: 'Cambridge IGCSE 0653/21 Oct/Nov 2025 Q35'
    },
    {
      id: 'p3-mcq14',
      question: 'A water wave has a peak-to-trough vertical height of 6.0 cm and a horizontal distance of 8.0 cm across two complete wave cycles. Which row gives the amplitude and wavelength?',
      options: [
        'Amplitude: 3.0 cm | Wavelength: 4.0 cm',
        'Amplitude: 3.0 cm | Wavelength: 8.0 cm',
        'Amplitude: 6.0 cm | Wavelength: 4.0 cm',
        'Amplitude: 6.0 cm | Wavelength: 8.0 cm'
      ],
      correctAnswer: 0,
      explanation: 'Amplitude = peak-to-trough / 2 = 6.0 cm / 2 = 3.0 cm. Wavelength = distance for 1 complete wave = 8.0 cm / 2 = 4.0 cm.',
      pastPaperRef: 'Cambridge IGCSE 0653/13 Oct/Nov 2025 Q34'
    }
  ],
  fillBlankWorksheet: [
    {
      id: 'p3-fb1',
      sentence: 'The equation connecting wave speed v, frequency f, and wavelength λ is v = _____ x λ.',
      answers: ['f', 'frequency'],
      hints: ['Symbol or word for waves per second']
    },
    {
      id: 'p3-fb2',
      sentence: 'In a _____ wave, oscillations are perpendicular to the direction of energy propagation.',
      answers: ['transverse'],
      hints: ['Example: light and water waves']
    },
    {
      id: 'p3-fb3',
      sentence: 'In a _____ wave, oscillations are parallel to the direction of energy propagation.',
      answers: ['longitudinal'],
      hints: ['Example: sound waves in air']
    },
    {
      id: 'p3-fb4',
      sentence: 'The maximum displacement of a wave particle from its rest position is called the _____.',
      answers: ['amplitude'],
      hints: ['Half of peak-to-trough vertical height']
    },
    {
      id: 'p3-fb5',
      sentence: 'The SI unit for wave frequency, representing cycles per second, is the _____.',
      answers: ['Hertz', 'Hz', 'hertz'],
      hints: ['Symbol Hz']
    },
    {
      id: 'p3-fb6',
      sentence: 'When light passes from air into glass, it slows down and bends _____ the normal line.',
      answers: ['towards', 'toward'],
      hints: ['Opposite of away']
    }
  ],
  structuredWorksheet: {
    id: 'p3-struct1',
    questionNumber: 'Question 1',
    totalMarks: 9,
    context: 'A student analyzes wave properties, sound transmission, and light reflection from Cambridge IGCSE 0653 Past Papers.',
    subQuestions: [
      {
        subId: 'p3-sq1',
        partLabel: '(a)(i)',
        prompt: 'Figure 9.1 represents a wave where 3 complete wave cycles span a horizontal distance of 6.0 m. Determine the wavelength of the wave.',
        marks: 1,
        sampleAnswer: 'Wavelength = total distance / number of waves = 6.0 m / 3 = 2.0 m.',
        markSchemePoints: ['2.0 (m) / 2 (m)']
      },
      {
        subId: 'p3-sq2',
        partLabel: '(a)(ii)',
        prompt: 'The speed of a sound wave in air is 330 m/s. The sound wave has a wavelength of 0.15 m. Calculate the frequency of this sound wave and state the unit.',
        marks: 3,
        sampleAnswer: '1. Equation: f = v / λ = 330 / 0.15. 2. Calculation: f = 2200. 3. Unit: Hz (Hertz).',
        markSchemePoints: ['v = fλ or 330 / 0.15', '2200', 'Hz / Hertz']
      },
      {
        subId: 'p3-sq3',
        partLabel: '(a)(iii)',
        prompt: 'Explain why sound waves cannot travel through the vacuum of space.',
        marks: 1,
        sampleAnswer: 'Sound is a mechanical wave that requires a medium (particles) to vibrate and transmit energy; in a vacuum, no particles are present.',
        markSchemePoints: ['Sound requires a medium / particles to transmit energy (no particles in space)']
      },
      {
        subId: 'p3-sq4',
        partLabel: '(b)(i)',
        prompt: 'Angle W between an incident light ray and a plane mirror is 30°. Calculate the angle of incidence and the angle of reflection.',
        marks: 2,
        sampleAnswer: '1. Angle of incidence = 90° - 30° = 60°. 2. Angle of reflection = 60° (law of reflection i = r).',
        markSchemePoints: ['Angle of incidence = 60°', 'Angle of reflection = 60°']
      },
      {
        subId: 'p3-sq5',
        partLabel: '(b)(ii)',
        prompt: 'The Moon reflects sunlight to Earth over a distance of 380,000 km. Calculate the time in seconds taken for light to travel from the Moon to the Earth (speed of light c = 3.0 x 10^5 km/s).',
        marks: 2,
        sampleAnswer: 'Time t = distance / speed = 380,000 km / 300,000 km/s = 1.266... s ≈ 1.27 s (or 1.3 s).',
        markSchemePoints: ['t = d / v or 380,000 / 300,000', '1.27 s / 1.3 s']
      }
    ]
  },
  crosswordPuzzle: {
    id: 'cw-p3-waves',
    title: 'P3: Waves & Optics Crossword',
    gridSize: { rows: 22, cols: 10 },
    clues: [
      { number: 1, direction: 'across', clue: 'Maximum height of a wave from rest position', answer: 'AMPLITUDE', row: 0, col: 0 },
      { number: 2, direction: 'down', clue: 'Wave where particle vibrations are parallel to energy flow', answer: 'LONGITUDINAL', row: 0, col: 3 },
      { number: 3, direction: 'across', clue: 'Number of complete wave cycles per second in Hertz', answer: 'FREQUENCY', row: 13, col: 0 },
      { number: 4, direction: 'down', clue: 'Bending of light as it changes speed entering a new medium', answer: 'REFRACTION', row: 11, col: 0 }
    ]
  },
  wordSearchPuzzle: {
      id: 'ws-p3-waves',
      title: 'P3: Waves & EM Spectrum Word Search',
      gridSize: { rows: 12, cols: 12 },
      words: [
        { word: 'AMPLITUDE', clue: 'Maximum displacement from equilibrium' },
        { word: 'WAVELENGTH', clue: 'Distance between two identical wave crests' },
        { word: 'FREQUENCY', clue: 'Number of wave cycles per second' },
        { word: 'REFRACTION', clue: 'Bending of light entering glass' }
      ],
      grid: [
        ['Q', 'J', 'F', 'C', 'X', 'Z', 'O', 'R', 'Y', 'T', 'O', 'P'],
        ['Y', 'B', 'V', 'D', 'I', 'U', 'S', 'P', 'L', 'B', 'J', 'X'],
        ['R', 'C', 'H', 'T', 'G', 'N', 'E', 'L', 'E', 'V', 'A', 'W'],
        ['K', 'E', 'Y', 'S', 'L', 'B', 'J', 'Z', 'Y', 'H', 'G', 'A'],
        ['X', 'H', 'F', 'C', 'Z', 'T', 'I', 'F', 'R', 'J', 'M', 'J'],
        ['W', 'G', 'C', 'R', 'N', 'E', 'C', 'L', 'Z', 'P', 'E', 'K'],
        ['Z', 'A', 'K', 'I', 'A', 'E', 'T', 'V', 'L', 'M', 'A', 'Q'],
        ['S', 'T', 'Z', 'I', 'B', 'C', 'U', 'I', 'K', 'B', 'S', 'L'],
        ['Z', 'K', 'E', 'A', 'A', 'P', 'T', 'Q', 'T', 'N', 'I', 'K'],
        ['K', 'S', 'R', 'H', 'Z', 'U', 'H', 'I', 'E', 'O', 'X', 'D'],
        ['V', 'C', 'D', 'J', 'D', 'Q', 'K', 'W', 'O', 'R', 'C', 'I'],
        ['S', 'D', 'J', 'E', 'Q', 'G', 'Q', 'B', 'H', 'N', 'F', 'R']
      ],
      wordLocations: [
        { word: 'WAVELENGTH', startRow: 2, startCol: 11, endRow: 2, endCol: 2 },
        { word: 'REFRACTION', startRow: 2, startCol: 0, endRow: 11, endCol: 9 },
        { word: 'AMPLITUDE', startRow: 3, startCol: 11, endRow: 11, endCol: 3 },
        { word: 'FREQUENCY', startRow: 11, startCol: 10, endRow: 3, endCol: 2 }
      ]
    }
};
