import React, { useState } from 'react';
import { 
  FlaskConical, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Info, 
  ShieldAlert, 
  Sparkles, 
  Eye, 
  Droplet, 
  Atom, 
  Check, 
  Layers, 
  HelpCircle,
  Wind
} from 'lucide-react';
import confetti from 'canvas-confetti';

type HalogenType = 'Cl2' | 'Br2' | 'I2';
type HalideType = 'KCl' | 'KBr' | 'KI';
type SimulatorTab = 'bench' | 'matrix' | 'organic' | 'quiz';

interface ReactionResult {
  hasReacted: boolean;
  halogenLiberated: HalogenType | null;
  aqueousColor: string;
  aqueousTailwind: string;
  aqueousBorder: string;
  organicColor?: string;
  organicTailwind?: string;
  observation: string;
  molecularEq: string;
  ionicEq: string;
  oxidationHalf: string;
  reductionHalf: string;
  explanation: string;
}

export const HalogenDisplacementLabSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SimulatorTab>('bench');
  
  // Bench state
  const [selectedHalide, setSelectedHalide] = useState<HalideType>('KBr');
  const [selectedHalogen, setSelectedHalogen] = useState<HalogenType>('Cl2');
  const [isHalogenAdded, setIsHalogenAdded] = useState<boolean>(true);
  const [isOrganicAdded, setIsOrganicAdded] = useState<boolean>(false);
  const [isSwirled, setIsSwirled] = useState<boolean>(false);
  const [isDropping, setIsDropping] = useState<boolean>(false);
  const [fumeCupboardOn, setFumeCupboardOn] = useState<boolean>(true);
  const [safetyGogglesOn, setSafetyGogglesOn] = useState<boolean>(true);
  
  // Logged results history in session
  const [labNotebook, setLabNotebook] = useState<Array<{
    id: number;
    halogen: HalogenType;
    halide: HalideType;
    outcome: string;
    colorObs: string;
    hasOrganic: boolean;
  }>>([
    {
      id: 1,
      halogen: 'Cl2',
      halide: 'KBr',
      outcome: 'Displacement (Br₂ liberated)',
      colorObs: 'Colorless → Orange / Yellow-Brown',
      hasOrganic: false
    }
  ]);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Reaction Logic
  const getReaction = (halogen: HalogenType, halide: HalideType, hasOrganic: boolean): ReactionResult => {
    // Halogen reactivity rank: Cl2 (3) > Br2 (2) > I2 (1)
    // Halide target rank: KCl (3) > KBr (2) > KI (1)
    
    if (halogen === 'Cl2' && halide === 'KBr') {
      return {
        hasReacted: true,
        halogenLiberated: 'Br2',
        aqueousColor: 'Orange / Yellow-Brown',
        aqueousTailwind: 'bg-gradient-to-t from-orange-600 to-amber-500',
        aqueousBorder: 'border-orange-500',
        organicColor: hasOrganic ? 'Vibrant Orange-Red' : undefined,
        organicTailwind: hasOrganic ? 'bg-gradient-to-t from-orange-500 to-red-500' : undefined,
        observation: 'Colorless potassium bromide solution turns orange-brown as aqueous bromine (Br₂) is liberated.',
        molecularEq: 'Cl₂(aq) + 2KBr(aq) → 2KCl(aq) + Br₂(aq)',
        ionicEq: 'Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)',
        oxidationHalf: '2Br⁻(aq) → Br₂(aq) + 2e⁻  (Oxidation / Electron Loss)',
        reductionHalf: 'Cl₂(aq) + 2e⁻ → 2Cl⁻(aq)  (Reduction / Electron Gain)',
        explanation: 'Chlorine has fewer electron shells than bromine, so its nucleus attracts incoming electrons with higher electronegativity, successfully displacing bromide ions.'
      };
    }

    if (halogen === 'Cl2' && halide === 'KI') {
      return {
        hasReacted: true,
        halogenLiberated: 'I2',
        aqueousColor: 'Dark Reddish-Brown (Yellow-Brown if dilute)',
        aqueousTailwind: 'bg-gradient-to-t from-amber-950 to-yellow-900',
        aqueousBorder: 'border-amber-700',
        organicColor: hasOrganic ? 'Bright Violet / Purple' : undefined,
        organicTailwind: hasOrganic ? 'bg-gradient-to-t from-purple-700 to-fuchsia-600' : undefined,
        observation: 'Colorless potassium iodide solution turns dark brown as elemental iodine (I₂) is produced.',
        molecularEq: 'Cl₂(aq) + 2KI(aq) → 2KCl(aq) + I₂(aq)',
        ionicEq: 'Cl₂(aq) + 2I⁻(aq) → 2Cl⁻(aq) + I₂(aq)',
        oxidationHalf: '2I⁻(aq) → I₂(aq) + 2e⁻  (Oxidation / Electron Loss)',
        reductionHalf: 'Cl₂(aq) + 2e⁻ → 2Cl⁻(aq)  (Reduction / Electron Gain)',
        explanation: 'Chlorine is significantly more reactive than iodine. In cyclohexane, iodine dissolves to produce an unmistakeable deep purple upper layer.'
      };
    }

    if (halogen === 'Br2' && halide === 'KI') {
      return {
        hasReacted: true,
        halogenLiberated: 'I2',
        aqueousColor: 'Dark Brown',
        aqueousTailwind: 'bg-gradient-to-t from-amber-950 to-stone-900',
        aqueousBorder: 'border-amber-800',
        organicColor: hasOrganic ? 'Bright Violet / Purple' : undefined,
        organicTailwind: hasOrganic ? 'bg-gradient-to-t from-purple-700 to-fuchsia-600' : undefined,
        observation: 'Orange bromine water reacts with colorless KI solution, turning into a darker brown iodine solution.',
        molecularEq: 'Br₂(aq) + 2KI(aq) → 2KBr(aq) + I₂(aq)',
        ionicEq: 'Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)',
        oxidationHalf: '2I⁻(aq) → I₂(aq) + 2e⁻  (Oxidation / Electron Loss)',
        reductionHalf: 'Br₂(aq) + 2e⁻ → 2Br⁻(aq)  (Reduction / Electron Gain)',
        explanation: 'Bromine is higher in Group 7 than iodine and has greater attraction for electrons, displacing iodide ions (I⁻) into elemental iodine (I₂).'
      };
    }

    // No Reaction cases
    let defaultAqueous = 'bg-slate-300/30';
    let defaultBorder = 'border-slate-400';
    let defaultAqueousDesc = 'Colorless / Pale Solution';
    let defaultOrganic = hasOrganic ? 'Clear / Colorless' : undefined;
    let defaultOrganicTailwind = hasOrganic ? 'bg-indigo-200/40' : undefined;

    if (halogen === 'Br2') {
      defaultAqueous = 'bg-gradient-to-t from-orange-400/40 to-yellow-300/30';
      defaultBorder = 'border-orange-400';
      defaultAqueousDesc = 'Remains Orange (unreacted Br₂ diluted)';
      defaultOrganic = hasOrganic ? 'Orange / Red-Orange' : undefined;
      defaultOrganicTailwind = hasOrganic ? 'bg-orange-500/80' : undefined;
    } else if (halogen === 'I2') {
      defaultAqueous = 'bg-gradient-to-t from-amber-900/40 to-amber-700/30';
      defaultBorder = 'border-amber-600';
      defaultAqueousDesc = 'Remains Brown (unreacted I₂ diluted)';
      defaultOrganic = hasOrganic ? 'Purple / Violet' : undefined;
      defaultOrganicTailwind = hasOrganic ? 'bg-purple-600/80' : undefined;
    } else if (halogen === 'Cl2') {
      defaultAqueous = 'bg-gradient-to-t from-emerald-400/20 to-teal-200/20';
      defaultBorder = 'border-emerald-400';
      defaultAqueousDesc = 'Remains Pale Green / Almost Colorless';
      defaultOrganic = hasOrganic ? 'Pale Green-Yellow' : undefined;
      defaultOrganicTailwind = hasOrganic ? 'bg-emerald-300/60' : undefined;
    }

    return {
      hasReacted: false,
      halogenLiberated: null,
      aqueousColor: defaultAqueousDesc,
      aqueousTailwind: defaultAqueous,
      aqueousBorder: defaultBorder,
      organicColor: defaultOrganic,
      organicTailwind: defaultOrganicTailwind,
      observation: `No displacement occurs. ${halogen === 'Cl2' ? 'Chlorine' : halogen === 'Br2' ? 'Bromine' : 'Iodine'} cannot displace the halide ion from ${halide}.`,
      molecularEq: `${halogen === 'Cl2' ? 'Cl₂' : halogen === 'Br2' ? 'Br₂' : 'I₂'}(aq) + ${halide}(aq) → NO REACTION`,
      ionicEq: 'No Electron Transfer (Spectator Ions Only)',
      oxidationHalf: 'No species oxidized',
      reductionHalf: 'No species reduced',
      explanation: `${halogen === 'Cl2' ? 'Chlorine' : halogen === 'Br2' ? 'Bromine' : 'Iodine'} is less reactive than (or identical to) the halide already in solution. Halogens cannot displace more reactive halogens above them in Group 7.`
    };
  };

  const currentResult = getReaction(selectedHalogen, selectedHalide, isOrganicAdded);

  const handleAddHalogen = () => {
    setIsDropping(true);
    setTimeout(() => {
      setIsDropping(false);
      setIsHalogenAdded(true);
    }, 600);
  };

  const handleSwirl = () => {
    setIsSwirled(true);
    setTimeout(() => setIsSwirled(false), 800);
  };

  const handleRecordNotebook = () => {
    const newEntry = {
      id: Date.now(),
      halogen: selectedHalogen,
      halide: selectedHalide,
      outcome: currentResult.hasReacted ? `Displacement (${currentResult.halogenLiberated} formed)` : 'No Reaction',
      colorObs: currentResult.aqueousColor + (isOrganicAdded ? ` [Cyclohexane: ${currentResult.organicColor}]` : ''),
      hasOrganic: isOrganicAdded
    };
    setLabNotebook(prev => [newEntry, ...prev.slice(0, 8)]);
  };

  const handleResetTube = () => {
    setIsHalogenAdded(false);
    setIsOrganicAdded(false);
    setIsSwirled(false);
  };

  // 4 Interactive AO3 Assessment Questions
  const questions = [
    {
      id: 1,
      question: 'Why must halogen displacement investigations be carried out in a fume cupboard with eye protection?',
      options: [
        'Halogens react violently with glass test tubes.',
        'Halogen vapors (especially Cl₂ and Br₂) are toxic, suffocating, and corrosive to eyes and lungs.',
        'To prevent sunlight from converting the halogens into noble gases.',
        'Because halide solutions catch fire upon exposure to air.'
      ],
      correct: 1,
      explanation: 'Chlorine, bromine, and iodine vapors are toxic and irritating. Performing experiments in a fume cupboard extracts these hazardous vapors away from the student.'
    },
    {
      id: 2,
      question: 'When chlorine water is added to potassium bromide solution, what is the net ionic equation for the displacement?',
      options: [
        'Cl2(aq) + 2KBr(aq) -> 2KCl(aq) + Br2(aq)',
        'Cl-(aq) + Br2(aq) -> Cl2(aq) + Br-(aq)',
        'Cl2(aq) + 2Br-(aq) -> 2Cl-(aq) + Br2(aq)',
        '2K+(aq) + 2Cl-(aq) -> 2KCl(aq)'
      ],
      correct: 2,
      explanation: 'Net ionic equations omit spectator ions (K+). Chlorine molecule (Cl2) gains 2 electrons to form 2Cl-, while 2 bromide ions (2Br-) lose 2 electrons to form Br2.'
    },
    {
      id: 3,
      question: 'Why is an organic solvent (e.g. cyclohexane) often added and shaken with the reaction mixture in Cambridge Paper 6?',
      options: [
        'To neutralize any alkaline potassium hydroxide formed.',
        'Halogens dissolve better in non-polar organic solvent, producing distinct vibrant colors (especially purple for I2 and orange for Br2).',
        'To speed up the rate of displacement by acting as a catalyst.',
        'To precipitate all potassium ions out of the water.'
      ],
      correct: 1,
      explanation: 'Aqueous iodine and bromine solutions can both appear orange/brown in water. Shaking with cyclohexane extracts the non-polar halogen: iodine turns vivid purple and bromine turns bright orange-red, eliminating ambiguity!'
    },
    {
      id: 4,
      question: 'Predict what would happen if aqueous iodine (I2) is added to a test tube containing potassium chloride (KCl).',
      options: [
        'Chlorine gas is immediately evolved with bubbling.',
        'No reaction occurs because iodine is less reactive (lower in Group 7) than chlorine.',
        'A white precipitate of potassium iodate is formed.',
        'The solution turns colorless as chlorine is displaced.'
      ],
      correct: 1,
      explanation: 'Iodine is below chlorine in Group 7 and has a larger atomic radius with more shielding, making it a weaker electron attractor (weaker oxidizing agent). It cannot displace chloride ions.'
    }
  ];

  const handleQuizSelect = (qIndex: number, optionIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qIndex]: optionIdx }));
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct) correctCount++;
    });
    if (correctCount === questions.length) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-4 sm:p-6 text-white shadow-xl space-y-6">
      
      {/* Top Banner & Title */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-2xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
              <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />
              <span>AO3 Practical Lab Skills</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-2xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Cambridge 0653 C8.3
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center space-x-2">
            <span>Investigating Halogen Displacement Reactions</span>
            <Sparkles className="w-5 h-5 text-amber-400" />
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl">
            Simulate test-tube reactions between aqueous halogens (Cl₂, Br₂, I₂) and halide salts (KCl, KBr, KI), analyze color changes, electron transfer redox, and cyclohexane layer separation.
          </p>
        </div>

        {/* Lab Safety & Ventilation Controls */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setFumeCupboardOn(!fumeCupboardOn)}
            className={`px-3 py-1.5 rounded-lg text-2xs font-bold border transition flex items-center space-x-1.5 cursor-pointer ${
              fumeCupboardOn
                ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50'
                : 'bg-red-950/40 text-red-400 border-red-500/40'
            }`}
            title="Toggle Fume Cupboard Ventilation"
          >
            <Wind className={`w-3.5 h-3.5 ${fumeCupboardOn ? 'animate-spin text-emerald-400' : 'text-red-400'}`} style={{ animationDuration: '3s' }} />
            <span>Fume Cupboard: {fumeCupboardOn ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => setSafetyGogglesOn(!safetyGogglesOn)}
            className={`px-3 py-1.5 rounded-lg text-2xs font-bold border transition flex items-center space-x-1.5 cursor-pointer ${
              safetyGogglesOn
                ? 'bg-blue-600/30 text-blue-300 border-blue-500/50'
                : 'bg-amber-950/40 text-amber-400 border-amber-500/40'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            <span>PPE Goggles: {safetyGogglesOn ? 'Equipped' : 'Missing!'}</span>
          </button>
        </div>
      </div>

      {/* Mode Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('bench')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
            activeTab === 'bench'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>Interactive Lab Bench</span>
        </button>

        <button
          onClick={() => setActiveTab('matrix')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
            activeTab === 'matrix'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Atom className="w-4 h-4" />
          <span>3×3 Reaction Matrix</span>
        </button>

        <button
          onClick={() => setActiveTab('organic')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
            activeTab === 'organic'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Organic Layer Extraction (Paper 6)</span>
        </button>

        <button
          onClick={() => setActiveTab('quiz')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
            activeTab === 'quiz'
              ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>AO3 Practical Exam Check</span>
        </button>
      </div>

      {/* Safety Alert if Fume Cupboard or Goggles are off */}
      {(!fumeCupboardOn || !safetyGogglesOn) && (
        <div className="bg-amber-950/60 border border-amber-500/50 p-3 rounded-xl flex items-center space-x-3 text-amber-200 text-xs animate-pulse">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
          <span>
            <strong>Safety Precaution Warning:</strong> Cambridge AO3 safety rules mandate eye protection and a fume cupboard when handling volatile toxic halogens (Cl₂, Br₂). Please switch both ON.
          </span>
        </div>
      )}

      {/* TAB 1: INTERACTIVE LAB BENCH */}
      {activeTab === 'bench' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Control Station (Reagent Shelf) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Step 1: Halide in Tube */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-2xs font-bold uppercase tracking-wider text-indigo-400 flex items-center space-x-1">
                  <span className="w-4 h-4 rounded-full bg-indigo-600 text-white inline-flex items-center justify-center text-[10px]">1</span>
                  <span>Select Halide Salt Solution:</span>
                </span>
                <span className="text-3xs text-slate-400 font-mono">In Test Tube</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'KCl' as HalideType, name: 'Potassium Chloride', formula: 'KCl(aq)', color: 'Colorless' },
                  { key: 'KBr' as HalideType, name: 'Potassium Bromide', formula: 'KBr(aq)', color: 'Colorless' },
                  { key: 'KI' as HalideType, name: 'Potassium Iodide', formula: 'KI(aq)', color: 'Colorless' },
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => {
                      setSelectedHalide(item.key);
                      setIsOrganicAdded(false);
                    }}
                    className={`p-2 rounded-xl text-left border transition cursor-pointer ${
                      selectedHalide === item.key
                        ? 'bg-indigo-600/30 text-white border-indigo-500 ring-1 ring-indigo-500'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-xs">{item.key}</div>
                    <div className="text-[10px] text-slate-400">{item.formula}</div>
                    <div className="text-3xs text-indigo-300 mt-1">{item.color}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Added Halogen Dropper */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-2xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1">
                  <span className="w-4 h-4 rounded-full bg-amber-600 text-white inline-flex items-center justify-center text-[10px]">2</span>
                  <span>Select Added Halogen Water:</span>
                </span>
                <span className="text-3xs text-amber-400/80 font-mono">Reagent Dropper</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'Cl2' as HalogenType, name: 'Chlorine Water', formula: 'Cl₂(aq)', badge: 'Pale Green', bg: 'hover:border-emerald-500' },
                  { key: 'Br2' as HalogenType, name: 'Bromine Water', formula: 'Br₂(aq)', badge: 'Orange', bg: 'hover:border-orange-500' },
                  { key: 'I2' as HalogenType, name: 'Iodine Solution', formula: 'I₂(aq)', badge: 'Dark Brown', bg: 'hover:border-amber-500' },
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => {
                      setSelectedHalogen(item.key);
                      setIsOrganicAdded(false);
                    }}
                    className={`p-2 rounded-xl text-left border transition cursor-pointer ${
                      selectedHalogen === item.key
                        ? 'bg-amber-600/30 text-white border-amber-500 ring-1 ring-amber-500'
                        : `bg-slate-900 text-slate-300 border-slate-800 ${item.bg}`
                    }`}
                  >
                    <div className="font-bold text-xs">{item.key}</div>
                    <div className="text-[10px] text-slate-400">{item.name}</div>
                    <div className="text-3xs text-amber-300 mt-1">{item.badge}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Bench Buttons */}
            <div className="space-y-2">
              <button
                onClick={handleAddHalogen}
                disabled={isDropping}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                <Droplet className={`w-4 h-4 ${isDropping ? 'animate-bounce' : ''}`} />
                <span>{isHalogenAdded ? 'Add More Drops of Halogen' : 'Add Halogen Drops to Tube'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleSwirl}
                  className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Swirl Tube</span>
                </button>

                <button
                  onClick={() => setIsOrganicAdded(!isOrganicAdded)}
                  className={`py-2 px-3 rounded-xl font-bold text-xs border transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                    isOrganicAdded
                      ? 'bg-purple-600 text-white border-purple-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-purple-300 border-purple-500/40'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-purple-300" />
                  <span>{isOrganicAdded ? 'Remove Cyclohexane' : '+ Add Cyclohexane'}</span>
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleRecordNotebook}
                  className="flex-1 py-2 px-3 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-300 font-bold text-xs border border-indigo-500/40 transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Record in Lab Notebook</span>
                </button>

                <button
                  onClick={handleResetTube}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition cursor-pointer"
                  title="Empty & Clean Test Tube"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Center Stage: Test Tube Visualizer */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center bg-slate-950 p-6 rounded-2xl border border-slate-800 relative overflow-hidden min-h-[380px]">
            
            {/* Background Lab Environment Lighting */}
            <div className="absolute inset-0 bg-radial from-slate-900 to-slate-950 pointer-events-none" />

            {/* Dropper Pipette (when animated) */}
            <div className={`transition-all duration-500 flex flex-col items-center mb-1 ${
              isDropping ? 'opacity-100 translate-y-2' : 'opacity-70 -translate-y-1'
            }`}>
              <div className="w-4 h-12 bg-amber-500/30 border border-amber-400/60 rounded-t-sm relative flex flex-col items-center">
                <div className="w-6 h-4 bg-amber-600 rounded-t-full -top-3 absolute" />
                <div className="w-1.5 h-6 bg-amber-400/80 rounded-b absolute bottom-0" />
              </div>
              {/* Droplet animation */}
              <div className={`w-2 h-3 rounded-full bg-amber-400 mt-1 transition-all duration-300 ${
                isDropping ? 'opacity-100 translate-y-6 scale-110' : 'opacity-0 translate-y-0'
              }`} />
            </div>

            {/* Test Tube Graphic */}
            <div className={`relative w-24 h-56 rounded-b-3xl border-3 border-slate-400/80 bg-slate-900/40 backdrop-blur-xs overflow-hidden shadow-2xl flex flex-col justify-end p-1 transition-transform duration-300 ${
              isSwirled ? 'rotate-6 scale-105' : ''
            }`}>
              
              {/* Graduation markings */}
              <div className="absolute left-1 top-6 bottom-6 w-3 flex flex-col justify-between pointer-events-none opacity-40">
                <div className="w-2 h-0.5 bg-slate-300" />
                <div className="w-3 h-0.5 bg-slate-300" />
                <div className="w-2 h-0.5 bg-slate-300" />
                <div className="w-3 h-0.5 bg-slate-300" />
                <div className="w-2 h-0.5 bg-slate-300" />
              </div>

              {/* Liquid Column */}
              <div className="w-full flex flex-col justify-end">
                
                {/* Upper Layer: Organic Cyclohexane Layer if added */}
                {isOrganicAdded && (
                  <div className={`w-full h-12 transition-all duration-500 border-b border-white/20 flex items-center justify-center text-center ${
                    currentResult.organicTailwind || 'bg-indigo-300/40'
                  }`}>
                    <span className="text-[8px] font-bold text-white px-1 bg-black/40 rounded">
                      Organic Layer
                    </span>
                  </div>
                )}

                {/* Lower Layer: Aqueous Solution */}
                <div className={`w-full h-28 rounded-b-2xl transition-all duration-500 flex flex-col items-center justify-center p-2 text-center relative border-t ${
                  isHalogenAdded ? currentResult.aqueousTailwind : 'bg-slate-300/20'
                } ${isHalogenAdded ? currentResult.aqueousBorder : 'border-slate-500'}`}>
                  
                  {/* Swirling wave overlay */}
                  {isSwirled && (
                    <div className="absolute inset-0 bg-white/20 animate-pulse rounded-b-2xl" />
                  )}

                  <span className="text-[10px] font-black text-white drop-shadow-md">
                    {isHalogenAdded
                      ? (currentResult.hasReacted ? `✓ ${currentResult.halogenLiberated} Liberated` : 'No Reaction')
                      : `${selectedHalide}(aq)`
                    }
                  </span>
                  <span className="text-[8px] text-white/90 font-mono mt-0.5">
                    {isHalogenAdded ? currentResult.aqueousColor : 'Colorless solution'}
                  </span>
                </div>

              </div>

              {/* Glass Rim Top highlight */}
              <div className="absolute top-0 inset-x-0 h-2 border-t-2 border-slate-300/60 rounded-t-sm" />
            </div>

            {/* Test Tube Stand & Label */}
            <div className="w-32 h-3 bg-slate-800 rounded-full mt-3 border border-slate-700 shadow-lg" />
            <div className="text-center mt-2">
              <span className="text-xs font-mono font-bold text-slate-200">
                {selectedHalogen} + {selectedHalide}
              </span>
              <div className="text-3xs text-slate-400 mt-0.5">
                {isOrganicAdded ? 'Aqueous + Cyclohexane 2-Phase' : 'Single Aqueous Phase'}
              </div>
            </div>

          </div>

          {/* Right Reaction & Redox Analysis Panel */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Outcome Badge */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xs font-bold uppercase tracking-wider text-slate-400">Reaction Outcome:</span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center space-x-1.5 ${
                  currentResult.hasReacted
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}>
                  {currentResult.hasReacted ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Displacement Occurred</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5 text-slate-400" />
                      <span>No Displacement</span>
                    </>
                  )}
                </span>
              </div>

              {/* Chemical Equations */}
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                <div>
                  <span className="text-3xs uppercase font-bold text-slate-400">Full Molecular Equation:</span>
                  <div className="font-mono text-xs font-bold text-emerald-400 mt-0.5">
                    {currentResult.molecularEq}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-3xs uppercase font-bold text-indigo-400">Net Ionic Equation (AO2/AO3):</span>
                  <div className="font-mono text-xs font-bold text-indigo-300 mt-0.5">
                    {currentResult.ionicEq}
                  </div>
                </div>
              </div>

              {/* Redox Half Equations */}
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1.5 text-2xs">
                <div className="font-bold text-amber-300 flex items-center space-x-1">
                  <Atom className="w-3.5 h-3.5 text-amber-400" />
                  <span>Redox Electron Transfer (OIL RIG)</span>
                </div>
                <div className="font-mono text-3xs text-slate-300 space-y-1 bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                  <div className="text-red-300">• {currentResult.oxidationHalf}</div>
                  <div className="text-emerald-300">• {currentResult.reductionHalf}</div>
                </div>
              </div>

              {/* Observations description */}
              <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1 text-2xs">
                <span className="font-bold text-white flex items-center space-x-1">
                  <Eye className="w-3.5 h-3.5 text-blue-400" />
                  <span>Cambridge Mark Scheme Observation:</span>
                </span>
                <p className="text-slate-300 text-3xs leading-relaxed">
                  {currentResult.observation}
                </p>
                {isOrganicAdded && currentResult.organicColor && (
                  <p className="text-purple-300 text-3xs pt-1 border-t border-slate-800">
                    <strong>Cyclohexane layer:</strong> {currentResult.organicColor}
                  </p>
                )}
              </div>

            </div>

            {/* Atomic Theory Callout */}
            <div className="bg-gradient-to-br from-indigo-950/60 to-slate-950 p-3.5 rounded-xl border border-indigo-500/30 text-2xs text-indigo-200 space-y-1">
              <strong className="text-amber-300 flex items-center space-x-1">
                <Info className="w-3.5 h-3.5 text-amber-400" />
                <span>Why this occurs (Group 7 Reactivity):</span>
              </strong>
              <p className="text-3xs text-slate-300 leading-relaxed">
                {currentResult.explanation}
              </p>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: 3x3 COMPREHENSIVE REACTION MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-xs font-bold text-emerald-300 flex items-center space-x-2">
              <Atom className="w-4 h-4 text-emerald-400" />
              <span>Complete 9-Test Halogen vs Halide Matrix (Click any cell to inspect)</span>
            </span>
            <span className="text-2xs text-slate-400 font-mono">Group 7 Hierarchy: Cl₂ &gt; Br₂ &gt; I₂</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-slate-300 border-b border-slate-800">
                  <th className="p-3 font-bold text-amber-400">Added Halogen \ Halide Solution</th>
                  <th className="p-3 font-bold text-blue-300">Potassium Chloride, KCl(aq)</th>
                  <th className="p-3 font-bold text-orange-300">Potassium Bromide, KBr(aq)</th>
                  <th className="p-3 font-bold text-purple-300">Potassium Iodide, KI(aq)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {/* Row Cl2 */}
                <tr className="bg-slate-900/60 hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-emerald-300 bg-slate-950/80">
                    <div>Chlorine Water, Cl₂(aq)</div>
                    <div className="text-3xs text-emerald-400/80">Pale Green Solution</div>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('Cl2'); setSelectedHalide('KCl'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-slate-800 transition"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                      ✗ No Reaction
                    </span>
                    <p className="text-3xs text-slate-400 mt-1">Solution stays pale green / colorless</p>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('Cl2'); setSelectedHalide('KBr'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-orange-950/40 transition bg-orange-950/20"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      ✓ Displacement
                    </span>
                    <p className="text-3xs text-orange-300 font-bold mt-1">Turns ORANGE / Red-Brown (Br₂ formed)</p>
                    <div className="text-3xs text-slate-400 font-mono">Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂</div>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('Cl2'); setSelectedHalide('KI'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-amber-950/40 transition bg-amber-950/20"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      ✓ Displacement
                    </span>
                    <p className="text-3xs text-amber-300 font-bold mt-1">Turns DARK BROWN (I₂ formed)</p>
                    <div className="text-3xs text-slate-400 font-mono">Cl₂ + 2I⁻ → 2Cl⁻ + I₂</div>
                  </td>
                </tr>

                {/* Row Br2 */}
                <tr className="bg-slate-900/40 hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-orange-300 bg-slate-950/80">
                    <div>Bromine Water, Br₂(aq)</div>
                    <div className="text-3xs text-orange-400/80">Orange Solution</div>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('Br2'); setSelectedHalide('KCl'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-slate-800 transition"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                      ✗ No Reaction
                    </span>
                    <p className="text-3xs text-slate-400 mt-1">Br₂ is less reactive than Cl₂</p>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('Br2'); setSelectedHalide('KBr'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-slate-800 transition"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                      ✗ No Reaction
                    </span>
                    <p className="text-3xs text-slate-400 mt-1">Identical halogen (no change)</p>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('Br2'); setSelectedHalide('KI'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-amber-950/40 transition bg-amber-950/20"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      ✓ Displacement
                    </span>
                    <p className="text-3xs text-amber-300 font-bold mt-1">Turns DARK BROWN (I₂ formed)</p>
                    <div className="text-3xs text-slate-400 font-mono">Br₂ + 2I⁻ → 2Br⁻ + I₂</div>
                  </td>
                </tr>

                {/* Row I2 */}
                <tr className="bg-slate-900/60 hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-purple-300 bg-slate-950/80">
                    <div>Iodine Solution, I₂(aq)</div>
                    <div className="text-3xs text-purple-400/80">Dark Brown Solution</div>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('I2'); setSelectedHalide('KCl'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-slate-800 transition"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                      ✗ No Reaction
                    </span>
                    <p className="text-3xs text-slate-400 mt-1">I₂ is least reactive</p>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('I2'); setSelectedHalide('KBr'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-slate-800 transition"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                      ✗ No Reaction
                    </span>
                    <p className="text-3xs text-slate-400 mt-1">I₂ is less reactive than Br₂</p>
                  </td>
                  <td 
                    onClick={() => { setSelectedHalogen('I2'); setSelectedHalide('KI'); setActiveTab('bench'); }}
                    className="p-3 cursor-pointer hover:bg-slate-800 transition"
                  >
                    <span className="px-2 py-0.5 rounded text-3xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                      ✗ No Reaction
                    </span>
                    <p className="text-3xs text-slate-400 mt-1">Identical halogen (no change)</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-2xs text-slate-300 flex items-center justify-between">
            <span><strong>Deduction:</strong> Chlorine (Cl₂) displaces 2 halides, Bromine (Br₂) displaces 1 halide, Iodine (I₂) displaces 0 halides.</span>
            <span className="font-mono text-emerald-400 font-bold">Trend: Cl₂ &gt; Br₂ &gt; I₂</span>
          </div>
        </div>
      )}

      {/* TAB 3: ORGANIC LAYER EXTRACTION (PAPER 6 PRACTICAL) */}
      {activeTab === 'organic' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/40 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-emerald-300">Chlorine (Cl₂) in Cyclohexane</span>
              <span className="text-3xs text-slate-400 font-mono">Upper Layer</span>
            </div>
            <div className="w-full h-24 rounded-lg bg-emerald-400/30 border border-emerald-500 flex items-center justify-center text-center p-2">
              <span className="text-2xs font-bold text-emerald-200">Very Pale Yellow-Green / Almost Colorless</span>
            </div>
            <p className="text-3xs text-slate-300">
              Chlorine dissolves slightly in organic solvent, keeping a subtle pale green hue.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-orange-500/40 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-orange-300">Bromine (Br₂) in Cyclohexane</span>
              <span className="text-3xs text-slate-400 font-mono">Upper Layer</span>
            </div>
            <div className="w-full h-24 rounded-lg bg-gradient-to-t from-orange-600 to-red-500 border border-orange-500 flex items-center justify-center text-center p-2 shadow-inner">
              <span className="text-2xs font-bold text-white">Vibrant Orange-Red</span>
            </div>
            <p className="text-3xs text-slate-300">
              Bromine dissolves exceptionally well in non-polar organic solvents, forming a bright orange-red upper layer.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-purple-500/40 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-purple-300">Iodine (I₂) in Cyclohexane</span>
              <span className="text-3xs text-slate-400 font-mono">Upper Layer</span>
            </div>
            <div className="w-full h-24 rounded-lg bg-gradient-to-t from-purple-700 to-fuchsia-600 border border-purple-500 flex items-center justify-center text-center p-2 shadow-inner">
              <span className="text-2xs font-bold text-white">Deep Purple / Violet</span>
            </div>
            <p className="text-3xs text-slate-300">
              <strong>High-Yield Cambridge Paper 6 Key:</strong> In water, I₂ looks brown. In cyclohexane, I₂ forms a gorgeous, unmistakable violet/purple band!
            </p>
          </div>

          <div className="md:col-span-3 bg-purple-950/30 border border-purple-500/30 p-4 rounded-xl text-2xs text-purple-200 space-y-1.5">
            <strong className="text-purple-300 flex items-center space-x-1.5">
              <Layers className="w-4 h-4" />
              <span>Why do halogens dissolve in cyclohexane?</span>
            </strong>
            <p className="text-3xs text-slate-300 leading-relaxed">
              Halogen molecules (Cl₂, Br₂, I₂) are <strong>non-polar covalent</strong>. Cyclohexane is also a non-polar solvent. By the chemistry rule <em>"like dissolves like"</em>, non-polar halogens are much more soluble in non-polar organic solvents than in polar water. Because cyclohexane is less dense than water, it floats as an upper organic layer.
            </p>
          </div>
        </div>
      )}

      {/* TAB 4: AO3 PRACTICAL EXAM CHECK */}
      {activeTab === 'quiz' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-xs font-bold text-amber-300 flex items-center space-x-2">
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span>AO3 Practical Skills & Paper 6 Formative Assessment</span>
            </span>
            <span className="text-2xs text-slate-400">4 Cambridge Exam Questions</span>
          </div>

          <div className="space-y-4">
            {questions.map((q, qIdx) => (
              <div key={q.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <div className="text-xs font-bold text-white flex items-start space-x-2">
                  <span className="w-5 h-5 rounded-full bg-amber-600 text-white inline-flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                    {qIdx + 1}
                  </span>
                  <span>{q.question}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = quizAnswers[qIdx] === optIdx;
                    const isCorrect = q.correct === optIdx;
                    
                    let btnClass = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700';
                    if (quizSubmitted) {
                      if (isCorrect) {
                        btnClass = 'bg-emerald-950/80 border-emerald-500 text-emerald-200';
                      } else if (isSelected && !isCorrect) {
                        btnClass = 'bg-red-950/80 border-red-500 text-red-200';
                      }
                    } else if (isSelected) {
                      btnClass = 'bg-indigo-600/40 border-indigo-500 text-white ring-1 ring-indigo-500';
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleQuizSelect(qIdx, optIdx)}
                        className={`p-2.5 rounded-xl text-left text-2xs border transition cursor-pointer flex items-start space-x-2 ${btnClass}`}
                      >
                        <span className="font-bold text-amber-400 shrink-0">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className={`p-2.5 rounded-lg text-3xs border ${
                    quizAnswers[qIdx] === q.correct
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                      : 'bg-red-950/40 border-red-500/40 text-red-200'
                  }`}>
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            {quizSubmitted ? (
              <button
                onClick={() => {
                  setQuizSubmitted(false);
                  setQuizAnswers({});
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition cursor-pointer"
              >
                Reset Questions
              </button>
            ) : (
              <button
                onClick={handleQuizSubmit}
                disabled={Object.keys(quizAnswers).length < questions.length}
                className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-md transition cursor-pointer disabled:opacity-50"
              >
                Submit Answers & Check Score
              </button>
            )}
          </div>
        </div>
      )}

      {/* Lab Notebook History Table (Active for all tabs) */}
      {labNotebook.length > 0 && (
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-2xs font-bold text-slate-300">
            <span className="flex items-center space-x-1.5">
              <FlaskConical className="w-3.5 h-3.5 text-indigo-400" />
              <span>Student Lab Notebook & Session Observation Log:</span>
            </span>
            <span className="text-3xs text-slate-500">{labNotebook.length} entries recorded</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-3xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-1 px-2">Halogen Dropped</th>
                  <th className="py-1 px-2">Halide in Tube</th>
                  <th className="py-1 px-2">Displacement Status</th>
                  <th className="py-1 px-2">Color Observation Recorded</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {labNotebook.map(entry => (
                  <tr key={entry.id} className="hover:bg-slate-900/40">
                    <td className="py-1.5 px-2 font-mono font-bold text-amber-300">{entry.halogen}</td>
                    <td className="py-1.5 px-2 font-mono text-indigo-300">{entry.halide}</td>
                    <td className="py-1.5 px-2">
                      <span className={`px-1.5 py-0.5 rounded text-4xs font-bold ${
                        entry.outcome.includes('Displacement')
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {entry.outcome}
                      </span>
                    </td>
                    <td className="py-1.5 px-2 text-slate-300 font-mono">{entry.colorObs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
