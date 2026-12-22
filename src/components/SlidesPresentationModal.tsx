import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TopicSummary } from '../types';
import { 
  X, ChevronLeft, ChevronRight, Maximize2, Minimize2, 
  Printer, Copy, Check, MessageSquare, Sparkles, BookOpen, 
  Lightbulb, Calculator, Zap, MonitorPlay, Play, Pause, RotateCcw, Image as ImageIcon, Video, Sliders, FlaskConical,
  Droplet, Flame, Volume2, ShieldAlert, CheckCircle2, RefreshCw, Eye, ShieldCheck, Layers, Factory, ArrowRight, CheckCircle
} from 'lucide-react';
import { HalogenDisplacementLabSimulator } from './HalogenDisplacementLabSimulator';

import waveDiagramImg from '../assets/images/wave_properties_diagram_1785940984607.jpg';
import refractionDiagramImg from '../assets/images/light_optics_refraction_1785940998502.jpg';
import emSpectrumImg from '../assets/images/em_spectrum_chart_1785941014592.jpg';

import phScaleChartImg from '../assets/images/ph_scale_chart_1786024714765.jpg';
import saltPrepDiagramImg from '../assets/images/salt_prep_diagram_1786024729885.jpg';
import acidReactionsDiagramImg from '../assets/images/acid_reactions_diagram_1786024743542.jpg';

import periodicTableTrendsImg from '../assets/images/periodic_table_trends_1787197452124.jpg';
import alkaliWaterReactionImg from '../assets/images/alkali_water_reaction_1787197467952.jpg';
import halogenDisplacementDemoImg from '../assets/images/halogen_displacement_demo_1787197485650.jpg';

import blastFurnaceDiagramImg from '../assets/images/blast_furnace_diagram_1788447999647.jpg';
import ironRustingExperimentImg from '../assets/images/iron_rusting_experiment_1788448046523.jpg';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  summary: TopicSummary;
}

interface SlideItem {
  id: number;
  badge: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  speakerNotes: string;
}

/* =========================================================================
   INTERACTIVE VIDEO / ANIMATED SIMULATION MODELS FOR SLIDES
   ========================================================================= */

// 1. Transverse Wave Interactive Animated Model
const TransverseWaveAnimatedModel: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [frequency, setFrequency] = useState(2); // Hz
  const [amplitude, setAmplitude] = useState(35); // px
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setPhase(prev => (prev + 0.1 * frequency) % (2 * Math.PI));
    }, 30);
    return () => clearInterval(interval);
  }, [isPlaying, frequency]);

  const width = 500;
  const height = 140;
  const centerY = height / 2;
  const wavelength = 140;

  // Generate sine points
  const points: { x: number; y: number }[] = [];
  for (let x = 0; x <= width; x += 4) {
    const y = centerY - amplitude * Math.sin((2 * Math.PI * x) / wavelength - phase);
    points.push({ x, y });
  }

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/30 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-indigo-300">
        <span className="flex items-center space-x-1.5">
          <Video className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>Interactive Wave Motion Video Model</span>
        </span>
        <span className="font-mono text-emerald-400">v = f × λ ({ (frequency * 0.4).toFixed(1) } m/s)</span>
      </div>

      <div className="relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-32">
          {/* Grid lines */}
          <line x1="0" y1={centerY} x2={width} y2={centerY} stroke="#334155" strokeDasharray="4 4" strokeWidth="1" />
          
          {/* Wave Path */}
          <path d={pathD} fill="none" stroke="#38bdf8" strokeWidth="3.5" />

          {/* Crest & Trough Indicators */}
          <circle cx={wavelength * 0.25} cy={centerY - amplitude} r="5" fill="#f59e0b" />
          <text x={wavelength * 0.25} y={centerY - amplitude - 8} fill="#f59e0b" fontSize="10" textAnchor="middle" fontWeight="bold">Crest</text>

          <circle cx={wavelength * 0.75} cy={centerY + amplitude} r="5" fill="#ef4444" />
          <text x={wavelength * 0.75} y={centerY + amplitude + 16} fill="#ef4444" fontSize="10" textAnchor="middle" fontWeight="bold">Trough</text>

          {/* Wavelength Arrow */}
          <line x1="50" y1={centerY - 25} x2={50 + wavelength} y2={centerY - 25} stroke="#a855f7" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x={50 + wavelength / 2} y={centerY - 32} fill="#c084fc" fontSize="10" textAnchor="middle" fontStyle="italic" fontWeight="bold">Wavelength (λ)</text>
        </svg>
      </div>

      {/* Animation Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center bg-slate-900/80 p-2.5 rounded-xl text-xs text-slate-300">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center justify-center space-x-1.5 transition"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isPlaying ? 'Pause Model' : 'Play Motion'}</span>
        </button>

        <div className="flex flex-col">
          <div className="flex justify-between text-2xs font-mono">
            <span>Frequency (f):</span>
            <span className="text-indigo-400 font-bold">{frequency} Hz</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            step="0.5"
            value={frequency}
            onChange={e => setFrequency(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 h-1.5 rounded-lg cursor-pointer"
          />
        </div>

        <div className="flex flex-col">
          <div className="flex justify-between text-2xs font-mono">
            <span>Amplitude (A):</span>
            <span className="text-indigo-400 font-bold">{amplitude} px</span>
          </div>
          <input
            type="range"
            min="10"
            max="50"
            step="5"
            value={amplitude}
            onChange={e => setAmplitude(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-500 h-1.5 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

// 2. Light Refraction Ray Model
const RefractionInteractiveModel: React.FC = () => {
  const [incidentAngle, setIncidentAngle] = useState(45); // degrees
  const glassRefractiveIndex = 1.5;

  // Snell's Law: sin(r) = sin(i) / n
  const radI = (incidentAngle * Math.PI) / 180;
  const radR = Math.asin(Math.sin(radI) / glassRefractiveIndex);
  const refractedAngle = Math.round((radR * 180) / Math.PI);

  return (
    <div className="bg-slate-950 p-4 rounded-2xl border border-blue-500/30 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-blue-300">
        <span className="flex items-center space-x-1.5">
          <Video className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>Interactive Optical Refraction Model</span>
        </span>
        <span className="font-mono text-amber-300">Snell's Law: n = sin(i) / sin(r)</span>
      </div>

      <div className="relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-2">
        <svg viewBox="0 0 400 160" className="w-full h-36">
          {/* Glass Block */}
          <rect x="0" y="80" width="400" height="80" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" opacity="0.8" />
          <text x="350" y="120" fill="#60a5fa" fontSize="10" fontStyle="italic" fontWeight="bold">Glass (n=1.5)</text>
          <text x="350" y="40" fill="#94a3b8" fontSize="10" fontStyle="italic">Air (n=1.0)</text>

          {/* Normal Line */}
          <line x1="200" y1="10" x2="200" y2="150" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="205" y="25" fill="#94a3b8" fontSize="9" fontWeight="bold">Normal</text>

          {/* Incident Ray */}
          <line
            x1={200 - 100 * Math.sin(radI)}
            y1={80 - 100 * Math.cos(radI)}
            x2="200"
            y2="80"
            stroke="#f59e0b"
            strokeWidth="3"
          />

          {/* Refracted Ray */}
          <line
            x1="200"
            y1="80"
            x2={200 + 100 * Math.sin(radR)}
            y2={80 + 100 * Math.cos(radR)}
            stroke="#10b981"
            strokeWidth="3"
          />

          {/* Angle Indicators */}
          <text x="175" y="60" fill="#f59e0b" fontSize="11" fontWeight="bold">i = {incidentAngle}°</text>
          <text x="210" y="110" fill="#10b981" fontSize="11" fontWeight="bold">r = {refractedAngle}°</text>
        </svg>
      </div>

      <div className="flex items-center justify-between bg-slate-900/80 p-2.5 rounded-xl text-xs text-slate-300">
        <span className="font-bold">Adjust Angle of Incidence (i):</span>
        <div className="flex items-center space-x-3 w-1/2">
          <input
            type="range"
            min="10"
            max="75"
            value={incidentAngle}
            onChange={e => setIncidentAngle(parseInt(e.target.value, 10))}
            className="w-full accent-blue-500 h-1.5 rounded-lg cursor-pointer"
          />
          <span className="font-mono text-blue-400 font-bold">{incidentAngle}°</span>
        </div>
      </div>
    </div>
  );
};

// 3. Sound Wave Pitch & Loudness Interactive Model
const SoundOscilloscopeModel: React.FC = () => {
  const [pitch, setPitch] = useState<'low' | 'high'>('low');
  const [loudness, setLoudness] = useState<'soft' | 'loud'>('loud');

  const freqMult = pitch === 'high' ? 4 : 2;
  const amp = loudness === 'loud' ? 40 : 18;

  const points: string[] = [];
  for (let x = 0; x <= 400; x += 4) {
    const y = 70 - amp * Math.sin((2 * Math.PI * freqMult * x) / 400);
    points.push(`${x === 0 ? 'M' : 'L'} ${x} ${y}`);
  }

  return (
    <div className="bg-slate-950 p-4 rounded-2xl border border-purple-500/30 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-purple-300">
        <span className="flex items-center space-x-1.5">
          <Video className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>Interactive Oscilloscope Sound Model</span>
        </span>
        <span className="font-mono text-emerald-400">Human Range: 20Hz – 20kHz</span>
      </div>

      <div className="relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-2">
        <svg viewBox="0 0 400 140" className="w-full h-32">
          {/* Oscilloscope Grid */}
          <line x1="0" y1="70" x2="400" y2="70" stroke="#334155" strokeDasharray="3 3" />
          <path d={points.join(' ')} fill="none" stroke="#a855f7" strokeWidth="3" />
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3 bg-slate-900/80 p-2.5 rounded-xl text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-300 font-bold">Pitch (Frequency):</span>
          <button
            onClick={() => setPitch(pitch === 'low' ? 'high' : 'low')}
            className={`px-3 py-1 rounded-lg font-bold text-2xs transition ${
              pitch === 'high' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {pitch === 'high' ? 'High Pitch (High f)' : 'Low Pitch (Low f)'}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-300 font-bold">Loudness (Amplitude):</span>
          <button
            onClick={() => setLoudness(loudness === 'soft' ? 'loud' : 'soft')}
            className={`px-3 py-1 rounded-lg font-bold text-2xs transition ${
              loudness === 'loud' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {loudness === 'loud' ? 'Loud (High A)' : 'Soft (Low A)'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* 4. Interactive pH Scale & Indicator Spectrum Simulator */
const PhScaleSimulatorModel: React.FC = () => {
  const [ph, setPh] = useState<number>(2.5); // Default lemon juice

  const solutions = [
    { name: 'Battery Acid (HCl)', ph: 0.5 },
    { name: 'Gastric Juice (Stomach)', ph: 1.5 },
    { name: 'Lemon Juice / Vinegar', ph: 2.5 },
    { name: 'Black Coffee', ph: 5.0 },
    { name: 'Pure Water (Neutral)', ph: 7.0 },
    { name: 'Baking Soda Solution', ph: 8.5 },
    { name: 'Milk of Magnesia (Antacid)', ph: 10.5 },
    { name: 'Concentrated NaOH / Bleach', ph: 13.5 },
  ];

  const getIndicatorLabel = (val: number) => {
    if (val < 3) return { label: 'Strong Acid', color: 'text-red-400', bg: 'bg-red-950/60 border-red-500/40' };
    if (val < 7) return { label: 'Weak Acid', color: 'text-amber-400', bg: 'bg-amber-950/60 border-amber-500/40' };
    if (val === 7) return { label: 'Neutral Solution', color: 'text-emerald-400', bg: 'bg-emerald-950/60 border-emerald-500/40' };
    if (val < 11) return { label: 'Weak Alkali', color: 'text-blue-400', bg: 'bg-blue-950/60 border-blue-500/40' };
    return { label: 'Strong Alkali', color: 'text-purple-400', bg: 'bg-purple-950/60 border-purple-500/40' };
  };

  const status = getIndicatorLabel(ph);

  return (
    <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/30 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-indigo-300">
        <span className="flex items-center space-x-1.5">
          <Sliders className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>Interactive pH & Universal Indicator Simulator</span>
        </span>
        <span className="font-mono text-emerald-400">0653 C7.1 Ion Model</span>
      </div>

      <div className="relative bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-3">
        <div className="flex justify-between text-[10px] font-mono font-bold text-slate-400">
          <span className="text-red-400">0 (Acidic, H⁺)</span>
          <span className="text-emerald-400">7 (Neutral, H₂O)</span>
          <span className="text-purple-400">14 (Alkaline, OH⁻)</span>
        </div>

        <div className="relative h-6 rounded-lg overflow-hidden border border-slate-700 bg-gradient-to-r from-red-600 via-yellow-400 via-green-500 via-blue-500 to-purple-600 flex items-center px-1">
          <div
            className="absolute top-0 bottom-0 w-3.5 bg-white border-2 border-slate-950 rounded-full shadow-lg transition-all duration-150 transform -translate-x-1/2 cursor-grab"
            style={{ left: `${(ph / 14) * 100}%` }}
          />
        </div>

        <input
          type="range"
          min="0"
          max="14"
          step="0.1"
          value={ph}
          onChange={(e) => setPh(parseFloat(e.target.value))}
          className="w-full accent-amber-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
        />

        <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
          <div className={`p-2.5 rounded-lg border ${status.bg} flex items-center justify-between`}>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase">pH Reading</span>
              <span className={`text-lg font-black font-mono ${status.color}`}>{ph.toFixed(1)}</span>
            </div>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${status.color} border border-current`}>
              {status.label}
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-2xs space-y-1 text-slate-300">
            <div className="flex justify-between font-mono">
              <span>H⁺ Concentration:</span>
              <span className="text-red-400 font-bold">{ph < 7 ? 'HIGH' : ph === 7 ? 'EQUAL' : 'LOW'}</span>
            </div>
            <div className="flex justify-between font-mono">
              <span>OH⁻ Concentration:</span>
              <span className="text-purple-400 font-bold">{ph > 7 ? 'HIGH' : ph === 7 ? 'EQUAL' : 'LOW'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-2xs">
        {solutions.map((s) => (
          <button
            key={s.name}
            onClick={() => setPh(s.ph)}
            className={`p-1.5 rounded-lg border text-left transition ${
              Math.abs(ph - s.ph) < 0.8
                ? 'bg-indigo-600 text-white border-indigo-400 font-bold'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <div className="truncate text-[10px]">{s.name}</div>
            <div className="text-[9px] font-mono text-amber-300">pH {s.ph}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

/* 5. Interactive Chemistry Reaction & Gas Test Simulator */
const AcidReactionSimulationModel: React.FC = () => {
  const [reactionType, setReactionType] = useState<'neutralisation' | 'metal' | 'carbonate'>('metal');
  const [isReacting, setIsReacting] = useState(true);

  const rxnData = {
    metal: {
      title: 'Acid + Reactive Metal',
      equation: 'Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)↑',
      gas: 'Hydrogen Gas (H₂)',
      test: 'Squeaky Pop Test (lighted splint burns with a pop sound)',
      color: 'from-amber-500/20 to-emerald-500/20',
      borderColor: 'border-amber-500/40',
    },
    neutralisation: {
      title: 'Acid + Base / Alkali (Neutralisation)',
      equation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)  [H⁺ + OH⁻ → H₂O]',
      gas: 'No Gas Evolved (Exothermic Temp Rise)',
      test: 'pH changes to 7 (Universal Indicator turns Green)',
      color: 'from-blue-500/20 to-purple-500/20',
      borderColor: 'border-blue-500/40',
    },
    carbonate: {
      title: 'Acid + Carbonate',
      equation: 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑',
      gas: 'Carbon Dioxide Gas (CO₂)',
      test: 'Limewater Test (bubbled through limewater turns cloudy / milky)',
      color: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-500/40',
    },
  };

  const current = rxnData[reactionType];

  return (
    <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/30 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-indigo-300">
        <span className="flex items-center space-x-1.5">
          <Video className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>Interactive Reaction & Gas Test Simulator</span>
        </span>
        <span className="font-mono text-amber-400">Cambridge Practical 0653 C7</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => setReactionType('metal')}
          className={`px-2 py-1.5 rounded-xl text-2xs font-bold border transition ${
            reactionType === 'metal'
              ? 'bg-amber-600 text-white border-amber-400'
              : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
          }`}
        >
          Acid + Metal
        </button>
        <button
          onClick={() => setReactionType('neutralisation')}
          className={`px-2 py-1.5 rounded-xl text-2xs font-bold border transition ${
            reactionType === 'neutralisation'
              ? 'bg-blue-600 text-white border-blue-400'
              : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
          }`}
        >
          Acid + Base
        </button>
        <button
          onClick={() => setReactionType('carbonate')}
          className={`px-2 py-1.5 rounded-xl text-2xs font-bold border transition ${
            reactionType === 'carbonate'
              ? 'bg-purple-600 text-white border-purple-400'
              : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
          }`}
        >
          Acid + Carbonate
        </button>
      </div>

      <div className={`relative bg-gradient-to-br ${current.color} p-3.5 rounded-xl border ${current.borderColor} space-y-3`}>
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-xs font-black text-white">{current.title}</h4>
            <div className="font-mono text-emerald-300 font-bold text-2xs mt-0.5">{current.equation}</div>
          </div>
          <button
            onClick={() => setIsReacting(!isReacting)}
            className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-amber-300 font-bold text-[10px] flex items-center space-x-1 border border-amber-400/30"
          >
            {isReacting ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isReacting ? 'Pause Effervescence' : 'Start Reaction'}</span>
          </button>
        </div>

        <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="relative w-10 h-20 border-2 border-slate-400 rounded-b-xl overflow-hidden bg-slate-900 flex flex-col justify-end p-1">
              <div className="w-full bg-cyan-500/40 h-12 rounded-b-lg relative">
                {isReacting && reactionType !== 'neutralisation' && (
                  <>
                    <div className="absolute bottom-1 left-2 w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                    <div className="absolute bottom-3 right-2 w-2 h-2 bg-white rounded-full animate-bounce" />
                    <div className="absolute bottom-5 left-3 w-1 h-1 bg-white rounded-full animate-ping" />
                  </>
                )}
              </div>
            </div>
            <div className="text-2xs space-y-1">
              <div className="text-slate-300 font-bold">Gas Evolved: <span className="text-amber-300">{current.gas}</span></div>
              <div className="text-slate-400 text-[10px]">Observation: {isReacting && reactionType !== 'neutralisation' ? 'Rapid effervescence observed' : 'Exothermic solution heating'}</div>
            </div>
          </div>

          <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-700 text-2xs text-left max-w-[180px] space-y-1">
            <div className="font-bold text-amber-400 text-[10px] uppercase">Gas / Chemical Test</div>
            <p className="text-slate-300 text-[10px] leading-snug">{current.test}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 6. Interactive Periodic Table & Group Trends Visualizer Model */
const PeriodicTableInteractiveModel: React.FC = () => {
  const [selectedFocus, setSelectedFocus] = useState<'all' | 'group1' | 'group7' | 'group8' | 'transition'>('group1');
  const [selectedElement, setSelectedElement] = useState<string>('Na');

  const elementCatalog: Record<string, {
    name: string;
    symbol: string;
    number: number;
    group: string;
    period: number;
    config: string;
    state: string;
    groupType: 'group1' | 'group7' | 'group8' | 'transition' | 'other';
    color: string;
    fact: string;
    trendNote: string;
  }> = {
    H: { name: 'Hydrogen', symbol: 'H', number: 1, group: 'Group I (special)', period: 1, config: '1', state: 'Gas', groupType: 'other', color: 'border-slate-500', fact: '1 valence electron, non-metal diatomic gas (H₂).', trendNote: 'Smallest element.' },
    He: { name: 'Helium', symbol: 'He', number: 2, group: 'Group VIII / 0', period: 1, config: '2 (Duplet)', state: 'Gas', groupType: 'group8', color: 'border-purple-500 text-purple-300', fact: 'Inert noble gas used in airships and party balloons.', trendNote: 'Full valence duplet shell.' },
    Li: { name: 'Lithium', symbol: 'Li', number: 3, group: 'Group I', period: 2, config: '2, 1', state: 'Solid (soft)', groupType: 'group1', color: 'border-amber-500 text-amber-300', fact: 'Floats on water; gentle effervescence of H₂ gas.', trendNote: 'Least reactive Group 1 metal (outer electron closest to nucleus).' },
    Be: { name: 'Beryllium', symbol: 'Be', number: 4, group: 'Group II', period: 2, config: '2, 2', state: 'Solid', groupType: 'other', color: 'border-slate-600', fact: 'Forms 2+ ions in alkaline earth family.', trendNote: '2 valence electrons.' },
    B: { name: 'Boron', symbol: 'B', number: 5, group: 'Group III', period: 2, config: '2, 3', state: 'Solid', groupType: 'other', color: 'border-slate-600', fact: 'Metalloid forming covalent macromolecular lattices.', trendNote: '3 valence electrons.' },
    C: { name: 'Carbon', symbol: 'C', number: 6, group: 'Group IV', period: 2, config: '2, 4', state: 'Solid', groupType: 'other', color: 'border-slate-600', fact: 'Allotropes include diamond and graphite (conducts electricity).', trendNote: '4 valence electrons.' },
    N: { name: 'Nitrogen', symbol: 'N', number: 7, group: 'Group V', period: 2, config: '2, 5', state: 'Gas', groupType: 'other', color: 'border-slate-600', fact: '78% of air, inert N≡N triple bond.', trendNote: '5 valence electrons.' },
    O: { name: 'Oxygen', symbol: 'O', number: 8, group: 'Group VI', period: 2, config: '2, 6', state: 'Gas', groupType: 'other', color: 'border-slate-600', fact: '21% of air, essential for respiration and combustion.', trendNote: '6 valence electrons.' },
    F: { name: 'Fluorine', symbol: 'F', number: 9, group: 'Group VII', period: 2, config: '2, 7', state: 'Gas (pale yellow)', groupType: 'group7', color: 'border-emerald-500 text-emerald-300', fact: 'Most reactive halogen; violently oxidizes and displaces all halides.', trendNote: 'Highest electronegativity; strongest pull on incoming electron.' },
    Ne: { name: 'Neon', symbol: 'Ne', number: 10, group: 'Group VIII / 0', period: 2, config: '2, 8 (Octet)', state: 'Gas', groupType: 'group8', color: 'border-purple-500 text-purple-300', fact: 'Unreactive noble gas used in high-voltage glowing signs.', trendNote: 'Stable full octet.' },
    Na: { name: 'Sodium', symbol: 'Na', number: 11, group: 'Group I', period: 3, config: '2, 8, 1', state: 'Solid (soft metal)', groupType: 'group1', color: 'border-amber-500 text-amber-300', fact: 'Melts into a silvery sphere, dashes rapidly on water surface.', trendNote: 'More reactive than Li (greater atomic radius).' },
    Mg: { name: 'Magnesium', symbol: 'Mg', number: 12, group: 'Group II', period: 3, config: '2, 8, 2', state: 'Solid', groupType: 'other', color: 'border-slate-600', fact: 'Burns with brilliant bright white flame producing basic MgO.', trendNote: '2 valence electrons.' },
    Al: { name: 'Aluminium', symbol: 'Al', number: 13, group: 'Group III', period: 3, config: '2, 8, 3', state: 'Solid', groupType: 'other', color: 'border-slate-600', fact: 'Low density, protective oxide layer, amphoteric Al₂O₃.', trendNote: '3 valence electrons.' },
    Si: { name: 'Silicon', symbol: 'Si', number: 14, group: 'Group IV', period: 3, config: '2, 8, 4', state: 'Solid', groupType: 'other', color: 'border-slate-600', fact: 'Giant covalent semiconductor used in microchips.', trendNote: '4 valence electrons.' },
    P: { name: 'Phosphorus', symbol: 'P', number: 15, group: 'Group V', period: 3, config: '2, 8, 5', state: 'Solid', groupType: 'other', color: 'border-slate-600', fact: 'Non-metal forming acidic oxides P₄O₁₀.', trendNote: '5 valence electrons.' },
    S: { name: 'Sulfur', symbol: 'S', number: 16, group: 'Group VI', period: 3, config: '2, 8, 6', state: 'Solid (yellow)', groupType: 'other', color: 'border-slate-600', fact: 'Burns with blue flame to form acidic SO₂ gas.', trendNote: '6 valence electrons.' },
    Cl: { name: 'Chlorine', symbol: 'Cl', number: 17, group: 'Group VII', period: 3, config: '2, 8, 7', state: 'Gas (pale green-yellow)', groupType: 'group7', color: 'border-emerald-500 text-emerald-300', fact: 'Displaces Br⁻ and I⁻ from solution. Bleaches damp litmus paper.', trendNote: 'Reactivity: F₂ > Cl₂ > Br₂ > I₂.' },
    Ar: { name: 'Argon', symbol: 'Ar', number: 18, group: 'Group VIII / 0', period: 3, config: '2, 8, 8 (Octet)', state: 'Gas', groupType: 'group8', color: 'border-purple-500 text-purple-300', fact: 'Inert atmosphere for welding and incandescent filament bulbs.', trendNote: 'Stable full octet.' },
    K: { name: 'Potassium', symbol: 'K', number: 19, group: 'Group I', period: 4, config: '2, 8, 8, 1', state: 'Solid (very soft)', groupType: 'group1', color: 'border-amber-500 text-amber-300', fact: 'Ignites spontaneously with water; burns with lilac flame!', trendNote: 'Reactivity > Na > Li. 4 electron shells.' },
    Ca: { name: 'Calcium', symbol: 'Ca', number: 20, group: 'Group II', period: 4, config: '2, 8, 8, 2', state: 'Solid', groupType: 'other', color: 'border-slate-600', fact: 'Reacts with cold water to form alkaline Ca(OH)₂.', trendNote: '2 valence electrons.' },
    Fe: { name: 'Iron', symbol: 'Fe', number: 26, group: 'Transition Block', period: 4, config: '[Ar] 3d⁶ 4s²', state: 'Solid', groupType: 'transition', color: 'border-blue-500 text-blue-300', fact: 'Variable oxidation states (Fe²⁺/Fe³⁺). Catalyst in Haber process.', trendNote: 'High density, high melting point (1538°C).' },
    Cu: { name: 'Copper', symbol: 'Cu', number: 29, group: 'Transition Block', period: 4, config: '[Ar] 3d¹⁰ 4s¹', state: 'Solid (reddish)', groupType: 'transition', color: 'border-blue-500 text-blue-300', fact: 'High electrical conductivity. Forms vibrant blue hydrated Cu²⁺ salts.', trendNote: 'Unreactive with dilute non-oxidizing acids.' },
    Br: { name: 'Bromine', symbol: 'Br', number: 35, group: 'Group VII', period: 4, config: '2, 8, 18, 7', state: 'Liquid (red-brown)', groupType: 'group7', color: 'border-emerald-500 text-emerald-300', fact: 'Volatile red-brown liquid; displaces I⁻ from KI solution.', trendNote: 'Lower reactivity than Cl₂ due to larger electron shell distance.' },
    I: { name: 'Iodine', symbol: 'I', number: 53, group: 'Group VII', period: 5, config: '2, 8, 18, 18, 7', state: 'Solid (dark grey)', groupType: 'group7', color: 'border-emerald-500 text-emerald-300', fact: 'Sublimes to purple vapor on heating. Cannot displace Cl⁻ or Br⁻.', trendNote: 'Least reactive halogen in 0653 syllabus.' },
  };

  const currentEl = elementCatalog[selectedElement] || elementCatalog['Na'];

  // Mini grid layout
  const gridRows = [
    [
      { s: 'H', empty: false },
      { s: '', empty: true, span: 6 },
      { s: 'He', empty: false },
    ],
    [
      { s: 'Li', empty: false },
      { s: 'Be', empty: false },
      { s: 'B', empty: false },
      { s: 'C', empty: false },
      { s: 'N', empty: false },
      { s: 'O', empty: false },
      { s: 'F', empty: false },
      { s: 'Ne', empty: false },
    ],
    [
      { s: 'Na', empty: false },
      { s: 'Mg', empty: false },
      { s: 'Al', empty: false },
      { s: 'Si', empty: false },
      { s: 'P', empty: false },
      { s: 'S', empty: false },
      { s: 'Cl', empty: false },
      { s: 'Ar', empty: false },
    ],
    [
      { s: 'K', empty: false },
      { s: 'Ca', empty: false },
      { s: 'Fe', empty: false, label: 'Fe (Trans)' },
      { s: 'Cu', empty: false, label: 'Cu (Trans)' },
      { s: '', empty: true, span: 2 },
      { s: 'Br', empty: false },
      { s: '', empty: true },
    ],
    [
      { s: '', empty: true, span: 6 },
      { s: 'I', empty: false },
      { s: '', empty: true },
    ]
  ];

  return (
    <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/30 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-indigo-300">
        <span className="flex items-center space-x-1.5">
          <Sliders className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>Interactive Periodic Table & Trend Visualizer</span>
        </span>
        <span className="font-mono text-emerald-400">0653 C8.1 - C8.4</span>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 text-2xs">
        <button
          onClick={() => setSelectedFocus('group1')}
          className={`px-2.5 py-1 rounded-lg font-bold transition border ${
            selectedFocus === 'group1'
              ? 'bg-amber-600 text-white border-amber-400 shadow-xs'
              : 'bg-slate-900 text-amber-300/80 border-slate-800 hover:bg-slate-800'
          }`}
        >
          Group I: Alkali Metals (↑ Reactivity Down)
        </button>
        <button
          onClick={() => setSelectedFocus('group7')}
          className={`px-2.5 py-1 rounded-lg font-bold transition border ${
            selectedFocus === 'group7'
              ? 'bg-emerald-600 text-white border-emerald-400 shadow-xs'
              : 'bg-slate-900 text-emerald-300/80 border-slate-800 hover:bg-slate-800'
          }`}
        >
          Group VII: Halogens (↓ Reactivity Down)
        </button>
        <button
          onClick={() => setSelectedFocus('group8')}
          className={`px-2.5 py-1 rounded-lg font-bold transition border ${
            selectedFocus === 'group8'
              ? 'bg-purple-600 text-white border-purple-400 shadow-xs'
              : 'bg-slate-900 text-purple-300/80 border-slate-800 hover:bg-slate-800'
          }`}
        >
          Group VIII / 0: Noble Gases (Inert)
        </button>
        <button
          onClick={() => setSelectedFocus('transition')}
          className={`px-2.5 py-1 rounded-lg font-bold transition border ${
            selectedFocus === 'transition'
              ? 'bg-blue-600 text-white border-blue-400 shadow-xs'
              : 'bg-slate-900 text-blue-300/80 border-slate-800 hover:bg-slate-800'
          }`}
        >
          Transition Metals (Catalysts & Colors)
        </button>
        <button
          onClick={() => setSelectedFocus('all')}
          className={`px-2.5 py-1 rounded-lg font-bold transition border ${
            selectedFocus === 'all'
              ? 'bg-slate-700 text-white border-slate-500'
              : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'
          }`}
        >
          All Elements
        </button>
      </div>

      {/* Grid Display */}
      <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 overflow-x-auto">
        <div className="min-w-[420px] space-y-1">
          {gridRows.map((row, rIdx) => (
            <div key={rIdx} className="flex gap-1">
              {row.map((cell, cIdx) => {
                if (cell.empty) {
                  return (
                    <div
                      key={cIdx}
                      className="h-8 rounded opacity-0 pointer-events-none"
                      style={{ flex: cell.span || 1 }}
                    />
                  );
                }

                const data = elementCatalog[cell.s];
                if (!data) return null;

                const isHighlighted =
                  selectedFocus === 'all' ||
                  data.groupType === selectedFocus;

                const isSelected = selectedElement === cell.s;

                let btnBg = 'bg-slate-950 border-slate-800 text-slate-400 opacity-40';
                if (isHighlighted) {
                  if (data.groupType === 'group1') btnBg = 'bg-amber-950/60 border-amber-500/70 text-amber-200 font-bold opacity-100';
                  else if (data.groupType === 'group7') btnBg = 'bg-emerald-950/60 border-emerald-500/70 text-emerald-200 font-bold opacity-100';
                  else if (data.groupType === 'group8') btnBg = 'bg-purple-950/60 border-purple-500/70 text-purple-200 font-bold opacity-100';
                  else if (data.groupType === 'transition') btnBg = 'bg-blue-950/60 border-blue-500/70 text-blue-200 font-bold opacity-100';
                  else btnBg = 'bg-slate-800 border-slate-700 text-slate-200 font-medium opacity-90';
                }

                if (isSelected) {
                  btnBg += ' ring-2 ring-white scale-105 z-10 shadow-lg';
                }

                return (
                  <button
                    key={cell.s}
                    onClick={() => setSelectedElement(cell.s)}
                    className={`flex-1 h-8 rounded-lg border text-[11px] flex flex-col items-center justify-center transition-all cursor-pointer ${btnBg}`}
                  >
                    <span className="text-[8px] font-mono leading-none opacity-70">{data.number}</span>
                    <span className="font-black leading-none">{cell.s}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Element Inspector Card */}
      <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-700 text-2xs grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-4 flex items-center space-x-3 border-b sm:border-b-0 sm:border-r border-slate-800 pb-2 sm:pb-0 sm:pr-3">
          <div className="w-12 h-12 rounded-xl bg-slate-950 border-2 border-indigo-500/50 flex flex-col items-center justify-center text-center shrink-0">
            <span className="text-[9px] text-slate-400 font-mono leading-none">{currentEl.number}</span>
            <span className="text-base font-black text-amber-300 leading-none">{currentEl.symbol}</span>
          </div>
          <div>
            <div className="font-bold text-white text-xs">{currentEl.name}</div>
            <div className="text-slate-400 text-[10px]">{currentEl.group} • Period {currentEl.period}</div>
            <div className="font-mono text-emerald-400 font-bold text-[10px]">e⁻: {currentEl.config}</div>
          </div>
        </div>

        <div className="sm:col-span-8 space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-indigo-300 uppercase">State at RTP: <span className="text-white">{currentEl.state}</span></span>
            <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-500/30">
              {currentEl.trendNote}
            </span>
          </div>
          <p className="text-slate-300 text-[11px] leading-snug">
            💡 {currentEl.fact}
          </p>
        </div>
      </div>
    </div>
  );
};

/* 7. Interactive Group 1 Alkali Metals Water Reaction Simulator */
const AlkaliMetalWaterSimulationModel: React.FC = () => {
  const [metal, setMetal] = useState<'Li' | 'Na' | 'K' | 'Rb' | 'Cs'>('K');
  const [simulationState, setSimulationState] = useState<'idle' | 'dropping' | 'reacting' | 'finished'>('reacting');
  const [universalIndicator, setUniversalIndicator] = useState<boolean>(true);
  const [testedPop, setTestedPop] = useState<boolean>(false);
  const [speed, setSpeed] = useState<'normal' | 'slow'>('normal');

  const metalsInfo = {
    Li: {
      name: 'Lithium (Li)',
      number: 3,
      shells: '2, 1',
      reactivity: 'Moderate / Gentle',
      flame: 'No flame (Effervesces steadily, red in flame test)',
      observation: 'Floats on water surface, fizzes steadily releasing H₂ gas, does not melt, dissolves gradually leaving clear alkaline LiOH solution.',
      equation: '2Li(s) + 2H₂O(l) → 2LiOH(aq) + H₂(g)',
      ionic: '2Li(s) + 2H₂O(l) → 2Li⁺(aq) + 2OH⁻(aq) + H₂(g)',
      color: 'bg-red-500',
      flameEffect: 'text-red-400',
      flameLabel: '💨 Steady Effervescence',
      flameColor: 'from-red-400 to-amber-300',
      dangerLevel: 'Safe Demo (Low Risk)',
    },
    Na: {
      name: 'Sodium (Na)',
      number: 11,
      shells: '2, 8, 1',
      reactivity: 'Vigorous / Rapid',
      flame: 'Yellow-Orange sparks / flame',
      observation: 'Melts into a shiny molten silvery ball, skitters quickly across water surface, vigorous fizzing of H₂ gas, may ignite with yellow flame.',
      equation: '2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)',
      ionic: '2Na(s) + 2H₂O(l) → 2Na⁺(aq) + 2OH⁻(aq) + H₂(g)',
      color: 'bg-amber-400',
      flameEffect: 'text-amber-400',
      flameLabel: '✨ Yellow-Orange Sparks',
      flameColor: 'from-yellow-300 via-amber-400 to-orange-500',
      dangerLevel: 'Vigorous (Safety Screen)',
    },
    K: {
      name: 'Potassium (K)',
      number: 19,
      shells: '2, 8, 8, 1',
      reactivity: 'Violent / Explosive',
      flame: 'Characteristic Lilac Flame',
      observation: 'Ignites instantly with water! Melts to ball, bursts into bright lilac flame, crackles and ends with tiny pop explosion.',
      equation: '2K(s) + 2H₂O(l) → 2KOH(aq) + H₂(g)',
      ionic: '2K(s) + 2H₂O(l) → 2K⁺(aq) + 2OH⁻(aq) + H₂(g)',
      color: 'bg-purple-400',
      flameEffect: 'text-purple-300 animate-pulse font-bold',
      flameLabel: '🔥 LILAC FLAME (K⁺ Ion)',
      flameColor: 'from-purple-300 via-fuchsia-400 to-indigo-500',
      dangerLevel: 'Violent (Fume Cupboard)',
    },
    Rb: {
      name: 'Rubidium (Rb)',
      number: 37,
      shells: '2, 8, 18, 8, 1',
      reactivity: 'Extremely Violent',
      flame: 'Red-Violet explosive flash',
      observation: 'Sinks instantly and explodes rapidly with high shockwave, shattering standard glass beakers.',
      equation: '2Rb(s) + 2H₂O(l) → 2RbOH(aq) + H₂(g)',
      ionic: '2Rb(s) + 2H₂O(l) → 2Rb⁺(aq) + 2OH⁻(aq) + H₂(g)',
      color: 'bg-pink-500',
      flameEffect: 'text-pink-400',
      flameLabel: '💥 Red-Violet Shockwave',
      flameColor: 'from-pink-400 via-rose-500 to-red-600',
      dangerLevel: 'Severe Explosion Hazard',
    },
    Cs: {
      name: 'Caesium (Cs)',
      number: 55,
      shells: '2, 8, 18, 18, 8, 1',
      reactivity: 'Instantaneous Explosion',
      flame: 'Blue-Violet shockwave',
      observation: 'Most reactive alkali metal. Explodes immediately on contact with cold water, obliterating glass container.',
      equation: '2Cs(s) + 2H₂O(l) → 2CsOH(aq) + H₂(g)',
      ionic: '2Cs(s) + 2H₂O(l) → 2Cs⁺(aq) + 2OH⁻(aq) + H₂(g)',
      color: 'bg-blue-400',
      flameEffect: 'text-blue-300',
      flameLabel: '⚡ Instant Shockwave Detonation',
      flameColor: 'from-blue-300 via-cyan-400 to-indigo-600',
      dangerLevel: 'Instant Detonation',
    },
  };

  const curr = metalsInfo[metal];

  const handleStartReaction = () => {
    setTestedPop(false);
    setSimulationState('dropping');
    setTimeout(() => {
      setSimulationState('reacting');
    }, 600);
  };

  const handleResetTrough = () => {
    setTestedPop(false);
    setSimulationState('idle');
  };

  return (
    <div className="bg-slate-950 p-4 rounded-2xl border border-amber-500/30 space-y-3 shadow-xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between text-xs font-bold text-amber-300">
        <span className="flex items-center space-x-1.5">
          <FlaskConical className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>Interactive Group 1 Alkali Metal + Water Simulator</span>
        </span>
        <span className="font-mono text-emerald-400 text-2xs bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
          Reactivity: Li &lt; Na &lt; K &lt; Rb &lt; Cs
        </span>
      </div>

      {/* Select Metal Buttons */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px] text-slate-300 font-medium">
          <span>1. Select Alkali Metal:</span>
          <span className="text-amber-300 font-mono text-2xs">Valence electrons: 1 (s¹)</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {(['Li', 'Na', 'K', 'Rb', 'Cs'] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMetal(m);
                setTestedPop(false);
                setSimulationState('reacting');
              }}
              className={`py-1.5 px-2 rounded-xl text-2xs font-bold border transition text-center cursor-pointer ${
                metal === m
                  ? 'bg-amber-600 text-white border-amber-400 shadow-md scale-105 ring-2 ring-amber-400/40'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="text-[11px] font-black">{m}</div>
              <div className="text-[8px] font-mono opacity-85 truncate">{metalsInfo[m].name.split(' ')[0]}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Action Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 p-2 bg-slate-900 rounded-xl border border-slate-800 text-2xs">
        <div className="flex items-center space-x-1.5">
          <button
            onClick={handleStartReaction}
            className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition flex items-center space-x-1 shadow-sm cursor-pointer"
          >
            <Play className="w-3 h-3" />
            <span>Drop & React {metal}</span>
          </button>
          <button
            onClick={handleResetTrough}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold transition flex items-center space-x-1 border border-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Water</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          {/* Universal Indicator toggle */}
          <button
            onClick={() => setUniversalIndicator(!universalIndicator)}
            className={`px-2.5 py-1 rounded-lg font-bold transition flex items-center space-x-1 border cursor-pointer ${
              universalIndicator
                ? 'bg-purple-900/60 text-purple-200 border-purple-500/50'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <Droplet className="w-3 h-3 text-purple-400" />
            <span>Indicator (pH 14)</span>
          </button>

          {/* Squeaky Pop Test */}
          <button
            onClick={() => setTestedPop(true)}
            className={`px-2.5 py-1 rounded-lg font-bold transition flex items-center space-x-1 border cursor-pointer ${
              testedPop
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-amber-500/30'
            }`}
          >
            <Flame className="w-3 h-3 text-amber-400" />
            <span>H₂ Pop Test</span>
          </button>
        </div>
      </div>

      {/* Visual Animated Reaction Trough */}
      <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
        {/* Animated Water Trough */}
        <div className="sm:col-span-5 flex flex-col items-center">
          <div className="relative w-full h-32 bg-slate-950 rounded-xl border-2 border-slate-700 overflow-hidden flex flex-col justify-end p-2 shadow-inner">
            
            {/* Tweezers holding metal if idle */}
            {simulationState === 'idle' && (
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-pulse">
                <div className="w-1 h-8 bg-slate-400 rounded-t" />
                <div className={`w-5 h-5 rounded shadow-lg border border-white flex items-center justify-center text-[10px] font-black text-slate-950 ${
                  metal === 'K' ? 'bg-purple-300' : metal === 'Na' ? 'bg-amber-300' : 'bg-slate-200'
                }`}>
                  {metal}
                </div>
                <span className="text-[8px] font-mono text-slate-400 mt-1">Ready in tweezers</span>
              </div>
            )}

            {/* Dropping animation state */}
            {simulationState === 'dropping' && (
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
                <div className={`w-5 h-5 rounded-full shadow-lg border border-white flex items-center justify-center text-[10px] font-black text-slate-950 ${
                  metal === 'K' ? 'bg-purple-300' : metal === 'Na' ? 'bg-amber-300' : 'bg-slate-200'
                }`}>
                  {metal}
                </div>
              </div>
            )}

            {/* Water volume with pH Color */}
            <div className={`w-full h-20 rounded-b-lg relative transition-colors duration-700 ${
              simulationState === 'idle'
                ? universalIndicator
                  ? 'bg-gradient-to-t from-emerald-800/60 via-emerald-600/40 to-teal-500/30'
                  : 'bg-gradient-to-t from-blue-900/60 via-blue-700/40 to-blue-500/30'
                : universalIndicator
                ? 'bg-gradient-to-t from-purple-900/90 via-fuchsia-800/60 to-purple-600/50'
                : 'bg-gradient-to-t from-blue-900/80 via-blue-600/60 to-cyan-500/40'
            }`}>
              {/* Universal Indicator pH badge */}
              <span className={`absolute bottom-1 right-2 text-[8px] font-mono px-1.5 py-0.5 rounded border transition-colors ${
                simulationState === 'idle'
                  ? 'text-emerald-200 bg-emerald-950/90 border-emerald-500/40'
                  : 'text-purple-200 bg-purple-950/90 border-purple-500/40'
              }`}>
                {simulationState === 'idle' ? 'pH 7 (Neutral H₂O)' : 'pH 14 (Alkaline OH⁻ formed)'}
              </span>

              {/* Inverted test tube collecting Hydrogen gas */}
              <div className="absolute top-0 right-3 w-7 h-16 border-2 border-slate-400/60 bg-white/5 rounded-t-lg backdrop-blur-xs flex flex-col justify-between items-center p-0.5">
                <span className="text-[7px] text-slate-300 font-mono">H₂ gas</span>
                {testedPop && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-amber-400 text-slate-950 text-[8px] font-black px-1.5 py-0.5 rounded-full shadow-lg border border-white animate-ping whitespace-nowrap">
                    💥 SQUEAKY POP!
                  </div>
                )}
                {testedPop && (
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-amber-400 text-slate-950 text-[8px] font-black px-1.5 py-0.5 rounded-full shadow-lg border border-white whitespace-nowrap z-10">
                    💥 SQUEAKY POP!
                  </div>
                )}
              </div>

              {/* Hydrogen Gas Bubbles */}
              {simulationState === 'reacting' && (
                <>
                  <div className="absolute bottom-2 left-6 w-2 h-2 bg-white/70 rounded-full animate-bounce" />
                  <div className="absolute bottom-5 left-10 w-1.5 h-1.5 bg-white/80 rounded-full animate-ping" />
                  <div className="absolute bottom-3 left-14 w-2.5 h-2.5 bg-white/60 rounded-full animate-bounce" />
                  <div className="absolute bottom-6 left-18 w-1 h-1 bg-white rounded-full animate-ping" />
                  <div className="absolute bottom-2 left-22 w-2 h-2 bg-white/70 rounded-full animate-bounce" />
                </>
              )}

              {/* Floating Reacting Metal Sphere on water surface */}
              {simulationState === 'reacting' && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                  {/* Dynamic Flame / Sparks Label */}
                  <span className={`text-[9px] font-black whitespace-nowrap mb-0.5 animate-bounce ${curr.flameEffect}`}>
                    {curr.flameLabel}
                  </span>

                  {/* Flame Burst Canvas effect */}
                  {(metal === 'K' || metal === 'Na' || metal === 'Rb' || metal === 'Cs') && (
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-t ${curr.flameColor} blur-xs opacity-80 animate-ping absolute -top-1`} />
                  )}

                  {/* Molten Metal Ball */}
                  <div className={`w-6 h-6 rounded-full shadow-lg border-2 border-white flex items-center justify-center text-[10px] font-black text-slate-950 z-10 ${
                    metal === 'K'
                      ? 'bg-purple-300 animate-spin'
                      : metal === 'Na'
                      ? 'bg-amber-300 animate-pulse'
                      : metal === 'Li'
                      ? 'bg-slate-200'
                      : 'bg-rose-300 animate-ping'
                  }`}>
                    {metal}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between w-full mt-1 text-[9px] text-slate-400 font-mono px-1">
            <span>Water Trough</span>
            <span className="text-amber-300 font-semibold">{curr.dangerLevel}</span>
          </div>
        </div>

        {/* Reaction Info & Balanced Equations */}
        <div className="sm:col-span-7 space-y-2 text-2xs">
          <div className="p-2 bg-slate-950 rounded-lg border border-amber-500/30 space-y-1">
            <div className="flex justify-between items-center font-bold">
              <span className="text-amber-300 text-xs">{curr.name}</span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-amber-950 text-amber-200 border border-amber-500/40">
                {curr.reactivity}
              </span>
            </div>
            
            {/* Balanced Full Equation */}
            <div>
              <div className="text-[9px] text-slate-400 font-mono">Balanced Equation:</div>
              <div className="font-mono text-emerald-400 font-bold text-xs bg-slate-900 p-1.5 rounded border border-slate-800">
                {curr.equation}
              </div>
            </div>

            {/* Net Ionic Equation */}
            <div>
              <div className="text-[9px] text-slate-400 font-mono">Net Ionic Equation:</div>
              <div className="font-mono text-indigo-300 text-[10px] bg-slate-900/80 p-1 rounded border border-slate-800/80">
                {curr.ionic}
              </div>
            </div>
          </div>

          <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 space-y-1 text-slate-300">
            <div className="font-bold text-indigo-300 flex items-center justify-between text-[11px]">
              <span>Flame / Energy:</span>
              <span className={curr.flameEffect}>{curr.flame}</span>
            </div>
            <p className="text-[10px] leading-snug text-slate-200">
              <strong>Observations:</strong> {curr.observation}
            </p>
          </div>
        </div>
      </div>

      {/* Cambridge Exam Explanation Box */}
      <div className="p-2.5 bg-indigo-950/40 rounded-xl border border-indigo-500/40 text-2xs text-indigo-200 flex items-start space-x-2">
        <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-300">Why does Reactivity INCREASE down Group 1?</strong>
          <p className="text-[10px] text-indigo-100 mt-0.5 leading-relaxed">
            As you go down Group 1, atoms have <strong>more electron shells</strong>. The single valence electron is <strong>further from the positive nucleus</strong> and shielded by more inner shells, so electrostatic attraction is weaker and the electron is <strong>lost more easily</strong> to form a 1+ ion.
          </p>
        </div>
      </div>
    </div>
  );
};

/* 8. Interactive Halogen Displacement Reaction Simulator */
const HalogenDisplacementInteractiveModel: React.FC = () => {
  const [halogen, setHalogen] = useState<'Cl2' | 'Br2' | 'I2'>('Cl2');
  const [halide, setHalide] = useState<'KCl' | 'KBr' | 'KI'>('KBr');

  // Reactivity: Cl2 (most) > Br2 > I2 (least)
  const reactivityRank = { Cl2: 3, Br2: 2, I2: 1 };
  const halideRank = { KCl: 3, KBr: 2, KI: 1 };

  const isDisplaced = reactivityRank[halogen] > halideRank[halide];

  const getReactionDetails = () => {
    if (halogen === 'Cl2' && halide === 'KBr') {
      return {
        displaced: true,
        wordEq: 'Chlorine + Potassium Bromide → Potassium Chloride + Bromine',
        symbolEq: 'Cl₂(aq) + 2KBr(aq) → 2KCl(aq) + Br₂(aq)',
        ionicEq: 'Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)',
        colorChange: 'Colorless KBr solution turns ORANGE (aqueous Bromine Br₂ formed)',
        liquidColor: 'bg-orange-500/70',
        borderColor: 'border-orange-500',
        textColor: 'text-orange-400',
      };
    }
    if (halogen === 'Cl2' && halide === 'KI') {
      return {
        displaced: true,
        wordEq: 'Chlorine + Potassium Iodide → Potassium Chloride + Iodine',
        symbolEq: 'Cl₂(aq) + 2KI(aq) → 2KCl(aq) + I₂(aq)',
        ionicEq: 'Cl₂(aq) + 2I⁻(aq) → 2Cl⁻(aq) + I₂(aq)',
        colorChange: 'Colorless KI solution turns DARK RED-BROWN (aqueous Iodine I₂ formed)',
        liquidColor: 'bg-amber-900/80',
        borderColor: 'border-amber-700',
        textColor: 'text-amber-300',
      };
    }
    if (halogen === 'Br2' && halide === 'KI') {
      return {
        displaced: true,
        wordEq: 'Bromine + Potassium Iodide → Potassium Bromide + Iodine',
        symbolEq: 'Br₂(aq) + 2KI(aq) → 2KBr(aq) + I₂(aq)',
        ionicEq: 'Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)',
        colorChange: 'Orange Br₂ solution turns DARK BROWN (aqueous Iodine I₂ formed)',
        liquidColor: 'bg-amber-950/90',
        borderColor: 'border-amber-600',
        textColor: 'text-amber-300',
      };
    }

    return {
      displaced: false,
      wordEq: 'No Reaction Occurs',
      symbolEq: `${halogen === 'Cl2' ? 'Cl₂' : halogen === 'Br2' ? 'Br₂' : 'I₂'} + ${halide} → NO REACTION`,
      ionicEq: 'No electron transfer occurs',
      colorChange: `No displacement occurs because ${halogen === 'Cl2' ? 'Chlorine' : halogen === 'Br2' ? 'Bromine' : 'Iodine'} is LESS reactive than or equal to the halide.`,
      liquidColor: halogen === 'I2' ? 'bg-amber-800/50' : halogen === 'Br2' ? 'bg-orange-600/40' : 'bg-emerald-600/20',
      borderColor: 'border-slate-700',
      textColor: 'text-slate-400',
    };
  };

  const rxn = getReactionDetails();

  return (
    <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/30 space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
        <span className="flex items-center space-x-1.5">
          <Video className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>Interactive Halogen Displacement Laboratory Simulator</span>
        </span>
        <span className="font-mono text-amber-400">Reactivity Trend: Cl₂ &gt; Br₂ &gt; I₂</span>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 space-y-1.5">
          <span className="text-[10px] font-bold text-indigo-300 uppercase block">1. Select Added Halogen (Aqueous):</span>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              onClick={() => setHalogen('Cl2')}
              className={`py-1 rounded-lg text-2xs font-bold border transition cursor-pointer ${
                halogen === 'Cl2' ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              Cl₂ (Chlorine)
            </button>
            <button
              onClick={() => setHalogen('Br2')}
              className={`py-1 rounded-lg text-2xs font-bold border transition cursor-pointer ${
                halogen === 'Br2' ? 'bg-orange-600 text-white border-orange-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              Br₂ (Bromine)
            </button>
            <button
              onClick={() => setHalogen('I2')}
              className={`py-1 rounded-lg text-2xs font-bold border transition cursor-pointer ${
                halogen === 'I2' ? 'bg-purple-600 text-white border-purple-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              I₂ (Iodine)
            </button>
          </div>
        </div>

        <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 space-y-1.5">
          <span className="text-[10px] font-bold text-indigo-300 uppercase block">2. Select Halide Solution in Tube:</span>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              onClick={() => setHalide('KCl')}
              className={`py-1 rounded-lg text-2xs font-bold border transition cursor-pointer ${
                halide === 'KCl' ? 'bg-blue-600 text-white border-blue-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              KCl(aq)
            </button>
            <button
              onClick={() => setHalide('KBr')}
              className={`py-1 rounded-lg text-2xs font-bold border transition cursor-pointer ${
                halide === 'KBr' ? 'bg-blue-600 text-white border-blue-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              KBr(aq)
            </button>
            <button
              onClick={() => setHalide('KI')}
              className={`py-1 rounded-lg text-2xs font-bold border transition cursor-pointer ${
                halide === 'KI' ? 'bg-blue-600 text-white border-blue-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              KI(aq)
            </button>
          </div>
        </div>
      </div>

      {/* Test Tube Result Display */}
      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        {/* Visual Test Tube */}
        <div className="sm:col-span-4 flex flex-col items-center">
          <div className="relative w-14 h-32 rounded-b-2xl border-2 border-slate-500 bg-slate-950 overflow-hidden flex flex-col justify-end p-1 shadow-inner">
            <div className={`w-full h-20 rounded-b-xl transition-all duration-300 ${rxn.liquidColor} border-t ${rxn.borderColor}`}>
              {isDisplaced && (
                <div className="w-full text-center text-[9px] font-bold text-white mt-2">
                  Displaced!
                </div>
              )}
            </div>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 font-mono">{halogen} + {halide} Solution</span>
        </div>

        {/* Reaction Status & Equations */}
        <div className="sm:col-span-8 space-y-2 text-2xs">
          <div className="flex justify-between items-center">
            <span className={`px-2.5 py-0.5 rounded font-bold uppercase ${
              isDisplaced ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}>
              {isDisplaced ? '✓ Displacement Occurs' : '✗ No Displacement'}
            </span>
            <span className="text-slate-400 text-[10px]">Cambridge 0653 C8.2</span>
          </div>

          <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
            <div className="font-mono text-emerald-400 font-bold text-xs">
              {rxn.symbolEq}
            </div>
            <div className="font-mono text-indigo-300 text-[10px]">
              Net Ionic: {rxn.ionicEq}
            </div>
          </div>

          <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 text-[10px] text-slate-300">
            <strong className={rxn.textColor}>Color Observation: </strong>
            <span>{rxn.colorChange}</span>
          </div>
        </div>
      </div>

      {/* Cambridge Theory Box */}
      <div className="p-2.5 bg-emerald-950/40 rounded-xl border border-emerald-500/40 text-2xs text-emerald-200 flex items-start space-x-2">
        <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-300">Why does Reactivity DECREASE down Group 7?</strong>
          <p className="text-[10px] text-emerald-100 mt-0.5 leading-relaxed">
            Halogens react by <strong>gaining 1 electron</strong>. Smaller atoms near the top (e.g. F, Cl) have <strong>fewer electron shells</strong>, so incoming electrons are closer to the positive nucleus and experience less shielding, attracting electrons <strong>more strongly</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};

/* 9. Interactive Blast Furnace Simulator for C9 */
const BlastFurnaceInteractiveModel: React.FC = () => {
  const [activeZone, setActiveZone] = useState<'feed' | 'reduction_ore' | 'slag' | 'reduction_co' | 'combustion' | 'hearth'>('combustion');

  const zones = {
    feed: {
      title: '1. Top Feed & Waste Gas Exit',
      temp: '~250°C',
      badgeColor: 'bg-blue-900/60 text-blue-300 border-blue-600/50',
      equations: [
        'Raw Materials: Hematite (Fe₂O₃) + Coke (C) + Limestone (CaCO₃)',
        'Waste Gases Exiting: CO₂, N₂ (unreacted from air blast), CO'
      ],
      description: 'Solid charge is continuously fed into the top hopper through a double-bell cone mechanism to maintain an airtight seal. Ascending hot waste gases preheat incoming ore.',
      examTip: 'Limestone is added specifically to react with rock/sand impurities (silicon dioxide, SiO₂) present in the iron ore!'
    },
    reduction_ore: {
      title: '2. Upper Reduction Zone (Ore Reduction)',
      temp: '400°C – 700°C',
      badgeColor: 'bg-amber-900/60 text-amber-300 border-amber-600/50',
      equations: [
        'Word: Iron(III) oxide + Carbon monoxide → Iron + Carbon dioxide',
        'Balanced: Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)'
      ],
      description: 'Carbon monoxide (CO) acts as the main reducing agent. It strips oxygen from hematite, reducing Fe³⁺ ions to molten iron metal, which trickles down through the porous coke bed.',
      examTip: 'CO is the reducing agent, NOT solid carbon directly in this upper zone! Carbon monoxide is oxidised to carbon dioxide.'
    },
    slag: {
      title: '3. Middle Zone (Limestone Decomposition & Slag Formation)',
      temp: '800°C – 1000°C',
      badgeColor: 'bg-purple-900/60 text-purple-300 border-purple-600/50',
      equations: [
        'Thermal Decomposition: CaCO₃(s) → CaO(s) + CO₂(g)',
        'Neutralisation: CaO(s) + SiO₂(s) → CaSiO₃(l) (Molten Slag)'
      ],
      description: 'Limestone undergoes endothermic thermal decomposition to basic calcium oxide (CaO). CaO neutralises acidic silica/sand impurities (SiO₂) to produce molten calcium silicate (slag).',
      examTip: 'Slag (CaSiO₃) is neutralisation: basic metal oxide (CaO) + acidic non-metal oxide (SiO₂).'
    },
    reduction_co: {
      title: '4. Formation of Reducing Agent (CO)',
      temp: '1000°C – 1200°C',
      badgeColor: 'bg-orange-900/60 text-orange-300 border-orange-600/50',
      equations: [
        'Word: Carbon dioxide + Carbon (coke) → Carbon monoxide',
        'Balanced: CO₂(g) + C(s) → 2CO(g)  (Endothermic, ΔH > 0)'
      ],
      description: 'Carbon dioxide gas rising from the combustion zone below reacts with descending hot coke, becoming reduced to carbon monoxide gas, which ascends to reduce the hematite ore.',
      examTip: 'Carbon acts as a reducing agent here by reducing CO₂ into CO.'
    },
    combustion: {
      title: '5. Combustion Zone at Tuyères (Heat Source)',
      temp: '1800°C – 1900°C',
      badgeColor: 'bg-red-900/60 text-red-300 border-red-600/50',
      equations: [
        'Word: Carbon (coke) + Oxygen (hot air) → Carbon dioxide',
        'Balanced: C(s) + O₂(g) → CO₂(g)  (Exothermic, ΔH = -394 kJ/mol)'
      ],
      description: 'Preheated air blast (~800°C) is injected through water-cooled nozzles called tuyères. Coke combusts vigorously, supplying vital thermal energy to sustain the entire furnace operation.',
      examTip: 'This reaction is strongly exothermic, providing the high temperatures needed to melt the iron and slag.'
    },
    hearth: {
      title: '6. Hearth Base & Liquid Tapping Layers',
      temp: '1400°C – 1500°C',
      badgeColor: 'bg-emerald-900/60 text-emerald-300 border-emerald-600/50',
      equations: [
        'Upper Tap Hole: Molten Slag (CaSiO₃, density ~2.8 g/cm³) tapped off',
        'Lower Tap Hole: Molten Iron (Fe, density ~7.8 g/cm³) tapped off'
      ],
      description: 'Molten slag is less dense than molten iron, so it floats on top of the molten iron. This protective layer prevents hot molten iron from being re-oxidised by the air blast.',
      examTip: 'Remember: Slag is LESS DENSE than iron so it floats on top! Both are tapped out through separate holes.'
    }
  };

  const curr = zones[activeZone];

  return (
    <div className="space-y-3">
      {/* Zone Navigation Tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
        {(Object.keys(zones) as Array<keyof typeof zones>).map((key) => {
          const z = zones[key];
          const isSelected = activeZone === key;
          return (
            <button
              key={key}
              onClick={() => setActiveZone(key)}
              className={`p-1.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center justify-center ${
                isSelected
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-md font-bold'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <span className="text-[9px] font-mono leading-tight">{z.temp}</span>
              <span className="text-[10px] font-semibold truncate w-full mt-0.5">
                {key === 'feed' ? 'Top Feed' : key === 'reduction_ore' ? 'Ore Reduction' : key === 'slag' ? 'Slag Form.' : key === 'reduction_co' ? 'Make CO' : key === 'combustion' ? 'Tuyère Flame' : 'Hearth Taps'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage */}
      <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
          <div className="flex items-center space-x-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${curr.badgeColor}`}>
              {curr.title}
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-xs font-mono font-bold">
              Temp: {curr.temp}
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-500">Cambridge IGCSE 0653 C9.3</span>
        </div>

        {/* Equations Box */}
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">Chemical Transformations:</span>
          {curr.equations.map((eq, i) => (
            <div key={i} className="font-mono text-emerald-400 font-bold text-xs bg-slate-900/80 p-2 rounded-lg border border-slate-800">
              {eq}
            </div>
          ))}
        </div>

        {/* Description and Process */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
          <div className="sm:col-span-8 p-3 bg-slate-800/60 rounded-xl border border-slate-700/80 text-slate-300 space-y-1">
            <span className="font-bold text-slate-200 block text-[11px]">Furnace Chemistry Mechanics:</span>
            <p className="text-2xs text-slate-300 leading-relaxed">{curr.description}</p>
          </div>
          <div className="sm:col-span-4 p-3 bg-indigo-950/40 rounded-xl border border-indigo-500/30 text-indigo-200 space-y-1">
            <span className="font-bold text-indigo-300 flex items-center space-x-1 text-[11px]">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span>Exam Key Point:</span>
            </span>
            <p className="text-2xs leading-relaxed text-indigo-100">{curr.examTip}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 10. Interactive Reactivity Series & Rusting Simulator for C9 */
const ReactivityAndRustingModel: React.FC = () => {
  const [tab, setTab] = useState<'reactivity' | 'rusting'>('reactivity');
  const [selectedMetal, setSelectedMetal] = useState<'K' | 'Na' | 'Ca' | 'Mg' | 'Al' | 'C' | 'Zn' | 'Fe' | 'H' | 'Cu'>('Mg');
  const [selectedTube, setSelectedTube] = useState<1 | 2 | 3 | 4>(1);

  const metalData = {
    K: {
      name: 'Potassium (K)',
      water: 'Violent reaction with cold water; melts into sphere, floats, burns with lilac flame (H₂ produced). 2K + 2H₂O → 2KOH + H₂',
      acid: 'Dangerously explosive with dilute acids (never attempted in school lab).',
      extraction: 'Electrolysis of molten ore (potassium chloride). Too reactive for carbon reduction.',
      speed: 'Extremely Vigorous',
      statusColor: 'text-purple-400 bg-purple-950/80 border-purple-600'
    },
    Na: {
      name: 'Sodium (Na)',
      water: 'Vigorous reaction with cold water; melts into silvery ball, darts on surface, yellow flame. 2Na + 2H₂O → 2NaOH + H₂',
      acid: 'Violent, dangerously explosive with dilute acids.',
      extraction: 'Electrolysis of molten rock salt (NaCl).',
      speed: 'Very Vigorous',
      statusColor: 'text-amber-400 bg-amber-950/80 border-amber-600'
    },
    Ca: {
      name: 'Calcium (Ca)',
      water: 'Steady effervescence in cold water, sinks then floats with bubbles; cloudy alkaline Ca(OH)₂ formed. Ca + 2H₂O → Ca(OH)₂ + H₂',
      acid: 'Vigorous reaction, rapid stream of hydrogen bubbles, warms up quickly.',
      extraction: 'Electrolysis of molten calcium chloride.',
      speed: 'Vigorous',
      statusColor: 'text-blue-400 bg-blue-950/80 border-blue-600'
    },
    Mg: {
      name: 'Magnesium (Mg)',
      water: 'Very slow with cold water (few bubbles after days). Reacts vigorously with STEAM to form white magnesium oxide: Mg + H₂O(g) → MgO + H₂',
      acid: 'Rapid effervescence with dilute HCl; test tube gets hot, hydrogen pops with lighted splint. Mg + 2HCl → MgCl₂ + H₂',
      extraction: 'Electrolysis of molten chloride or oxide. More reactive than carbon.',
      speed: 'Moderate / Fast with Acid',
      statusColor: 'text-emerald-400 bg-emerald-950/80 border-emerald-600'
    },
    Al: {
      name: 'Aluminium (Al)',
      water: 'No reaction with cold water or steam due to an impermeable, unreactive amphoteric aluminium oxide (Al₂O₃) protective coating.',
      acid: 'Slow at first until protective oxide layer dissolves, then effervesces steadily. 2Al + 6HCl → 2AlCl₃ + 3H₂',
      extraction: 'Electrolysis of alumina (Al₂O₃) dissolved in molten cryolite at 950°C.',
      speed: 'Apparent slow (oxide barrier)',
      statusColor: 'text-teal-400 bg-teal-950/80 border-teal-600'
    },
    C: {
      name: 'Carbon [C] (Reference Non-Metal)',
      water: 'No reaction with water under ordinary conditions.',
      acid: 'No reaction with dilute acids.',
      extraction: 'Found native as coal / graphite or industrial coke. Serves as reference dividing line in metallurgy!',
      speed: 'Reactivity Benchmark',
      statusColor: 'text-slate-300 bg-slate-800 border-slate-600'
    },
    Zn: {
      name: 'Zinc (Zn)',
      water: 'No reaction with cold water. Reacts with steam when red hot: Zn + H₂O(g) → ZnO + H₂',
      acid: 'Steady effervescence of hydrogen bubbles with dilute HCl. Zn + 2HCl → ZnCl₂ + H₂',
      extraction: 'Reduction by heating with carbon / coke in a furnace (below Carbon in reactivity).',
      speed: 'Steady Moderate',
      statusColor: 'text-sky-400 bg-sky-950/80 border-sky-600'
    },
    Fe: {
      name: 'Iron (Fe)',
      water: 'No reaction with pure cold water without air (rusts in presence of both O₂ and H₂O over days). Reacts with steam: 3Fe + 4H₂O(g) ⇌ Fe₃O₄ + 4H₂',
      acid: 'Slow bubbling of hydrogen with dilute HCl: Fe + 2HCl → FeCl₂ + H₂',
      extraction: 'Blast Furnace reduction of hematite (Fe₂O₃) with Carbon Monoxide (CO).',
      speed: 'Slow',
      statusColor: 'text-orange-400 bg-orange-950/80 border-orange-600'
    },
    H: {
      name: 'Hydrogen [H] (Reference Non-Metal)',
      water: 'Constituent element of water.',
      acid: 'Ionises as H⁺ in aqueous acids. Metals above H displace it as H₂ gas!',
      extraction: 'Naturally diatomic gas (H₂). Used as chemical benchmark.',
      speed: 'Displacement Boundary',
      statusColor: 'text-slate-300 bg-slate-800 border-slate-600'
    },
    Cu: {
      name: 'Copper (Cu)',
      water: 'No reaction with cold water or steam (used for water plumbing pipes).',
      acid: 'NO REACTION with dilute hydrochloric acid (below hydrogen in series).',
      extraction: 'Heating sulfide ores with air or carbon reduction, or found native.',
      speed: 'Unreactive with Acid/Water',
      statusColor: 'text-amber-500 bg-amber-950/80 border-amber-600'
    }
  };

  const tubes = [
    {
      id: 1 as const,
      name: 'Tube 1: Water + Air',
      rusts: true,
      conditions: 'Water (H₂O) present + Dissolved Oxygen (O₂) present',
      observation: 'Extensive red-brown flaky rust formed on nail after several days.',
      scientificReason: 'Both oxygen and water are required simultaneously for rusting. 4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O (hydrated iron(III) oxide).',
      tubeColor: 'bg-amber-900/60 border-amber-600',
      badge: 'Rusts Heavily'
    },
    {
      id: 2 as const,
      name: 'Tube 2: Boiled Water + Oil Seal',
      rusts: false,
      conditions: 'Water present, but NO Oxygen (boiled to expel gas, oil layer prevents air entry)',
      observation: 'Nail remains completely shiny and silver. No rust formed.',
      scientificReason: 'Boiling water removes all dissolved oxygen. The floating layer of vegetable/mineral oil prevents atmospheric oxygen from dissolving in the water.',
      tubeColor: 'bg-blue-950/60 border-blue-500',
      badge: 'No Rust (No Oxygen)'
    },
    {
      id: 3 as const,
      name: 'Tube 3: Dry Air + Anhydrous CaCl₂',
      rusts: false,
      conditions: 'Oxygen present, but NO Water (calcium chloride absorbs all moisture)',
      observation: 'Nail remains clean and shiny. No rust formed.',
      scientificReason: 'Anhydrous calcium chloride is a drying agent (desiccant) that absorbs all water vapour from the air. Sealed rubber bung keeps external humidity out.',
      tubeColor: 'bg-emerald-950/60 border-emerald-500',
      badge: 'No Rust (No Water)'
    },
    {
      id: 4 as const,
      name: 'Tube 4: Water + Zinc Foil Wrap',
      rusts: false,
      conditions: 'Water and Oxygen present, but nail is in contact with Zinc (Sacrificial Protection)',
      observation: 'Iron nail remains completely protected and shiny. Zinc coating corrodes slowly.',
      scientificReason: 'Zinc is MORE reactive than iron. Zinc atoms lose electrons preferentially (Zn → Zn²⁺ + 2e⁻), sacrificing themselves to supply electrons and prevent iron oxidation.',
      tubeColor: 'bg-indigo-950/60 border-indigo-500',
      badge: 'Sacrificial Protection'
    }
  ];

  const currMetal = metalData[selectedMetal];
  const currTube = tubes.find(t => t.id === selectedTube)!;

  return (
    <div className="space-y-3">
      {/* Mode Switcher */}
      <div className="flex items-center justify-center p-1 bg-slate-900 rounded-xl border border-slate-800 max-w-sm mx-auto">
        <button
          onClick={() => setTab('reactivity')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
            tab === 'reactivity' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Reactivity Series Explorer
        </button>
        <button
          onClick={() => setTab('rusting')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
            tab === 'rusting' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          4-Tube Rusting Experiment
        </button>
      </div>

      {tab === 'reactivity' ? (
        <div className="space-y-3">
          {/* Metal Picker Bar */}
          <div className="flex flex-wrap items-center justify-between gap-1 bg-slate-900 p-2 rounded-xl border border-slate-800">
            {(Object.keys(metalData) as Array<keyof typeof metalData>).map((m) => {
              const isSelected = selectedMetal === m;
              const isRef = m === 'C' || m === 'H';
              return (
                <button
                  key={m}
                  onClick={() => setSelectedMetal(m)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-xs font-bold border transition cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-sm'
                      : isRef
                      ? 'bg-slate-800/60 text-slate-400 border-dashed border-slate-600'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>

          {/* Metal Reaction Details Panel */}
          <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-sm font-bold text-white flex items-center space-x-2">
                <span>{currMetal.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${currMetal.statusColor}`}>
                  {currMetal.speed}
                </span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">Reactivity Trend: Top (Most) → Bottom (Least)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-2xs">
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-sky-400 block uppercase">Reaction with Water / Steam:</span>
                <p className="text-slate-300 leading-relaxed">{currMetal.water}</p>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-amber-400 block uppercase">Reaction with Dilute Acid (HCl):</span>
                <p className="text-slate-300 leading-relaxed">{currMetal.acid}</p>
              </div>
            </div>

            <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 flex items-start space-x-2 text-2xs">
              <Factory className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-300">Method of Industrial Extraction:</strong>
                <p className="text-slate-300 mt-0.5 leading-relaxed">{currMetal.extraction}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Tube Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {tubes.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTube(t.id)}
                className={`p-2 rounded-xl border text-left transition cursor-pointer ${
                  selectedTube === t.id
                    ? 'bg-indigo-600/30 border-indigo-400 text-white shadow-sm'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-[11px] font-bold truncate">{t.name}</div>
                <div className={`text-[9px] mt-0.5 font-semibold ${t.rusts ? 'text-red-400' : 'text-emerald-400'}`}>
                  {t.badge}
                </div>
              </button>
            ))}
          </div>

          {/* Tube Detail Card */}
          <div className={`p-4 rounded-2xl border bg-slate-900/90 ${currTube.tubeColor} space-y-2.5`}>
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white flex items-center space-x-2">
                <span>{currTube.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${currTube.rusts ? 'bg-red-950 text-red-300 border border-red-500/50' : 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'}`}>
                  {currTube.badge}
                </span>
              </span>
              <span className="text-2xs font-mono text-slate-400">Cambridge Test: Iron Rusting</span>
            </div>

            <div className="space-y-1 text-2xs">
              <div>
                <strong className="text-amber-300">Test Conditions: </strong>
                <span className="text-slate-200">{currTube.conditions}</span>
              </div>
              <div>
                <strong className="text-sky-300">Observation: </strong>
                <span className="text-slate-200">{currTube.observation}</span>
              </div>
            </div>

            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-2xs text-slate-300">
              <strong className="text-emerald-400 block mb-0.5">Scientific Deduction & Cambridge Mark Scheme:</strong>
              <p className="leading-relaxed">{currTube.scientificReason}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


/* =========================================================================
   MAIN PRESENTATION SLIDES DECK COMPONENT
   ========================================================================= */

export const SlidesPresentationModal: React.FC<Props> = ({ isOpen, onClose, summary }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [slideViewModes, setSlideViewModes] = useState<Record<string, 'graphic' | 'animated'>>({
    'c8-2': 'graphic',
    'c8-3': 'animated',
    'c8-4': 'graphic',
  });

  const getSlideViewMode = (key: string, fallback: 'graphic' | 'animated' = 'graphic') => {
    return slideViewModes[key] || fallback;
  };

  const setSlideViewMode = (key: string, mode: 'graphic' | 'animated') => {
    setSlideViewModes((prev) => ({ ...prev, [key]: mode }));
  };
  const containerRef = useRef<HTMLDivElement>(null);

  // Fullscreen toggle handler with HTML5 Fullscreen API + state fallback
  const toggleFullScreen = useCallback(() => {
    if (!document.fullscreenElement) {
      if (containerRef.current?.requestFullscreen) {
        containerRef.current.requestFullscreen().catch(() => {
          setIsFullscreen(prev => !prev);
        });
      } else {
        setIsFullscreen(prev => !prev);
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {
          setIsFullscreen(false);
        });
      } else {
        setIsFullscreen(false);
      }
    }
  }, []);

  // Listen to browser fullscreen change events
  useEffect(() => {
    const handleFSChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFSChange);
    document.addEventListener('webkitfullscreenchange', handleFSChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFSChange);
      document.removeEventListener('webkitfullscreenchange', handleFSChange);
    };
  }, []);

  // Generate slides dynamically from topic summary + specialized rich slides for P3 Waves
  const slides: SlideItem[] = React.useMemo(() => {
    const isP3Waves = summary.id === 'ts-p3-waves' || summary.title.toLowerCase().includes('wave');

    if (isP3Waves) {
      return [
        {
          id: 1,
          badge: 'Slide 1 • Cover & Visual Model',
          title: 'Cambridge IGCSE 0653 Physics — P3: Waves, Light & Sound',
          subtitle: 'Comprehensive Revision Deck & Graphic Models',
          speakerNotes: 'Welcome students. Today we will review the fundamental properties of waves, light, electromagnetic spectrum, and sound according to Cambridge 0653 syllabus.',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
              <div className="lg:col-span-6 space-y-4 text-left">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>SYLLABUS CODE: {summary.syllabusCode}</span>
                </div>
                
                <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Wave Properties, Light & Sound
                </h1>
                
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {summary.overview}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                    <div className="text-[10px] font-bold text-indigo-400 uppercase">Topic Code</div>
                    <div className="text-xs font-bold text-white">P3 Waves</div>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                    <div className="text-[10px] font-bold text-indigo-400 uppercase">Key Equation</div>
                    <div className="text-xs font-bold text-emerald-400 font-mono">v = f × λ</div>
                  </div>
                </div>
              </div>

              {/* Graphic Graphic / Diagram Model Banner */}
              <div className="lg:col-span-6 flex flex-col items-center justify-center">
                <div className="relative group rounded-2xl overflow-hidden border border-indigo-500/40 shadow-2xl bg-slate-950">
                  <img
                    src={waveDiagramImg}
                    alt="Wave Properties Model Diagram"
                    referrerPolicy="no-referrer"
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent p-3 flex items-end">
                    <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <ImageIcon className="w-4 h-4 text-amber-400" />
                      <span>Transverse Wave Structure & Energy Vector Model</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 2,
          badge: 'Slide 2 • Core Equations & Video Model',
          title: 'Wave Characteristics & Wave Speed Model',
          subtitle: 'Mathematical relationships and live simulation',
          speakerNotes: 'Emphasize that waves transfer energy WITHOUT transferring matter. Ensure students memorize v = f * lambda with correct standard units.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                
                <div className="lg:col-span-5 space-y-3">
                  <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 space-y-2">
                    <h3 className="text-sm font-bold text-indigo-300 flex items-center space-x-2">
                      <Calculator className="w-4 h-4 text-indigo-400" />
                      <span>Wave Speed Equation</span>
                    </h3>
                    <div className="bg-slate-950 p-3 rounded-lg border border-indigo-500/30 text-center">
                      <span className="text-2xl font-black font-mono text-emerald-400 tracking-wider">v = f × λ</span>
                    </div>
                    <ul className="text-2xs text-slate-300 space-y-1">
                      <li>• <strong>v</strong> = Wave Speed (m/s)</li>
                      <li>• <strong>f</strong> = Frequency (Hz)</li>
                      <li>• <strong>λ</strong> = Wavelength (m)</li>
                    </ul>
                  </div>

                  <div className="bg-emerald-950/40 p-3 rounded-xl border border-emerald-500/40 text-2xs text-emerald-200">
                    <span className="font-bold uppercase tracking-wider text-emerald-400 block mb-0.5">💡 Cambridge Example</span>
                    Water wave with f = 5 Hz, λ = 0.4 m:
                    <div className="font-mono text-emerald-300 font-bold mt-0.5">v = 5 × 0.4 = 2.0 m/s</div>
                  </div>
                </div>

                {/* Animated Wave Model */}
                <div className="lg:col-span-7">
                  <TransverseWaveAnimatedModel />
                </div>

              </div>
            </div>
          )
        },
        {
          id: 3,
          badge: 'Slide 3 • Wave Types & Diagram Model',
          title: 'Transverse vs Longitudinal Waves',
          subtitle: 'Distinguishing wave propagation and vibration directions',
          speakerNotes: 'Use physical demonstrations like a Slinky spring. Transverse is perpendicular; Longitudinal is parallel along length.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Transverse */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-indigo-500/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-indigo-300">Transverse Waves</h3>
                    <span className="px-2 py-0.5 rounded bg-indigo-900/60 text-indigo-200 text-2xs font-bold uppercase">Perpendicular ⊥</span>
                  </div>
                  <p className="text-2xs text-slate-300 leading-relaxed">
                    Vibrations/oscillations are <strong>at right angles (90°)</strong> to the direction of wave travel.
                  </p>
                  <div className="p-2.5 bg-slate-950 rounded-lg font-mono text-2xs text-slate-300 space-y-0.5">
                    <div className="text-indigo-400 font-bold">Features: Crests & Troughs</div>
                    <div>Examples: Light, Water, Radio, Microwaves, Seismic S-waves</div>
                  </div>
                </div>

                {/* Longitudinal */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-purple-500/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-purple-300">Longitudinal Waves</h3>
                    <span className="px-2 py-0.5 rounded bg-purple-900/60 text-purple-200 text-2xs font-bold uppercase">Parallel ∥</span>
                  </div>
                  <p className="text-2xs text-slate-300 leading-relaxed">
                    Vibrations/oscillations are <strong>parallel (along same line)</strong> as wave travel.
                  </p>
                  <div className="p-2.5 bg-slate-950 rounded-lg font-mono text-2xs text-slate-300 space-y-0.5">
                    <div className="text-purple-400 font-bold">Features: Compressions & Rarefactions</div>
                    <div>Examples: Sound, Ultrasound, Seismic P-waves</div>
                  </div>
                </div>

              </div>

              {/* Graphic Graphic Banner */}
              <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950 flex items-center justify-between p-3 gap-4">
                <img src={waveDiagramImg} alt="Wave Diagram" className="w-32 h-16 object-cover rounded-lg border border-slate-800" />
                <div className="text-2xs text-slate-300">
                  <strong className="text-amber-300 block">Vacuum Propagation:</strong>
                  Light and all EM transverse waves travel through a vacuum at 3.0×10⁸ m/s. Sound requires a material medium to compress!
                </div>
              </div>
            </div>
          )
        },
        {
          id: 4,
          badge: 'Slide 4 • Optics & Ray Model',
          title: 'Reflection & Refraction of Light',
          subtitle: 'Ray optics and optical bending simulation model',
          speakerNotes: 'Always emphasize that angles i and r are measured relative to the NORMAL line, NOT the surface itself!',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                
                <div className="lg:col-span-5 space-y-3">
                  <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-2">
                    <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Law of Reflection</h3>
                    <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center font-mono font-bold text-sm text-emerald-400">
                      Angle i = Angle r
                    </div>
                  </div>

                  <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-2">
                    <h3 className="text-xs font-bold text-blue-300 uppercase tracking-wider">Refraction (Bending)</h3>
                    <p className="text-2xs text-slate-300">
                      Air → Glass (Denser): Slows down, bends <strong>TOWARDS Normal</strong> line.
                    </p>
                  </div>
                </div>

                {/* Animated Refraction Model */}
                <div className="lg:col-span-7">
                  <RefractionInteractiveModel />
                </div>

              </div>
            </div>
          )
        },
        {
          id: 5,
          badge: 'Slide 5 • EM Spectrum Infographic',
          title: 'The Electromagnetic (EM) Spectrum',
          subtitle: 'Complete 7-region spectrum graphic model',
          speakerNotes: 'Check that students can name all 7 EM regions in order of wavelength or frequency, and state one practical application for each.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="relative rounded-2xl overflow-hidden border border-indigo-500/40 bg-slate-950">
                <img
                  src={emSpectrumImg}
                  alt="EM Spectrum Graphic Model Chart"
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-cover"
                />
                <div className="absolute top-2 right-2 px-3 py-1 rounded-full bg-slate-900/90 text-emerald-400 font-mono font-bold text-2xs border border-emerald-500/40">
                  c = 3.0 × 10⁸ m/s
                </div>
              </div>

              {/* 7 EM Regions Quick Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 text-2xs text-center">
                <div className="bg-slate-800 p-2 rounded-lg border border-slate-700">
                  <div className="font-bold text-indigo-300">1. Radio</div>
                  <div className="text-slate-400 text-[9px]">Broadcasting</div>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg border border-slate-700">
                  <div className="font-bold text-blue-300">2. Microwave</div>
                  <div className="text-slate-400 text-[9px]">Satellites</div>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg border border-slate-700">
                  <div className="font-bold text-emerald-300">3. Infrared</div>
                  <div className="text-slate-400 text-[9px]">Thermal Imaging</div>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg border border-slate-700">
                  <div className="font-bold text-amber-300">4. Visible</div>
                  <div className="text-slate-400 text-[9px]">Vision/Optics</div>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg border border-slate-700">
                  <div className="font-bold text-purple-300">5. UV</div>
                  <div className="text-slate-400 text-[9px]">Disinfection</div>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg border border-slate-700">
                  <div className="font-bold text-pink-300">6. X-Rays</div>
                  <div className="text-slate-400 text-[9px]">Medical Imaging</div>
                </div>
                <div className="bg-slate-800 p-2 rounded-lg border border-slate-700">
                  <div className="font-bold text-red-300">7. Gamma</div>
                  <div className="text-slate-400 text-[9px]">Radiotherapy</div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 6,
          badge: 'Slide 6 • Sound & Oscilloscope Video Model',
          title: 'Sound Waves & Oscilloscope Visualizer',
          subtitle: 'Pitch, loudness, and medium vibration speed model',
          speakerNotes: 'Recall speed of sound in air is ~330 m/s. Pitch is directly proportional to frequency. Loudness is directly proportional to amplitude.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                
                <div className="lg:col-span-5 space-y-3">
                  <div className="bg-slate-800 p-3.5 rounded-xl border border-slate-700 space-y-1.5 text-2xs">
                    <h4 className="font-bold text-indigo-300 text-xs">Pitch vs Frequency</h4>
                    <p className="text-slate-300">High Frequency (f) = <strong>Higher Pitch</strong> sound.</p>
                  </div>

                  <div className="bg-slate-800 p-3.5 rounded-xl border border-slate-700 space-y-1.5 text-2xs">
                    <h4 className="font-bold text-purple-300 text-xs">Loudness vs Amplitude</h4>
                    <p className="text-slate-300">High Amplitude (A) = <strong>Louder Sound</strong> carrying greater energy.</p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <SoundOscilloscopeModel />
                </div>

              </div>
            </div>
          )
        },
        {
          id: 7,
          badge: 'Slide 7 • Exam Masterclass',
          title: 'Mr Ferry’s Exam Tips & Strategy',
          subtitle: 'Top mark scheme secrets for Cambridge 0653 P3',
          speakerNotes: 'Remind students to always show working out, include units (m/s, Hz, m), and double check ray diagram arrows.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="bg-amber-950/40 border border-amber-500/50 p-5 rounded-2xl space-y-3">
                <h3 className="text-sm font-bold text-amber-300 flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Essential Exam Strategies for 0653 P3</span>
                </h3>

                <ul className="space-y-2 text-2xs text-amber-100">
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">1.</span>
                    <span><strong>Angles from Normal:</strong> Never calculate angle of incidence or reflection from the mirror surface!</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">2.</span>
                    <span><strong>Speed of Light:</strong> All EM waves move at <code className="bg-amber-900/60 px-1 rounded font-mono">3.0 × 10⁸ m/s</code> in vacuum.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">3.</span>
                    <span><strong>Unit Conversions:</strong> Convert cm or mm to meters (m) before using <code className="bg-amber-900/60 px-1 rounded font-mono">v = fλ</code>.</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 text-center text-2xs text-slate-300">
                🎉 End of P3 Waves Summary Deck. Good luck with your revision!
              </div>
            </div>
          )
        }
      ];
    }

    const isC7 = summary.id === 'ts-c7' || summary.title.toLowerCase().includes('acid') || summary.title.toLowerCase().includes('salt') || summary.syllabusCode?.includes('C7');

    if (isC7) {
      return [
        {
          id: 1,
          badge: 'Slide 1 • Cover & Visual Overview',
          title: 'Cambridge IGCSE Chemistry — C7: Acids, Bases & Salts',
          subtitle: 'Complete Revision Deck, Reaction Models & Practical Laboratory Guide',
          speakerNotes: 'Welcome students. Today we explore C7 Acids, Bases and Salts, including pH indicators, characteristic acid reactions, oxides classification, and practical salt preparation by crystallisation.',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full">
              <div className="lg:col-span-6 space-y-4 text-left">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>SYLLABUS CODE: {summary.syllabusCode || '0653 C7.1 - C7.3'}</span>
                </div>
                
                <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Acids, Bases, Alkalis & Salt Preparation
                </h1>
                
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {summary.overview || 'Acids produce H+ ions in aqueous solution; alkalis produce OH- ions. Their reactions produce neutral salts, water, and gases.'}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                    <div className="text-[10px] font-bold text-amber-400 uppercase">Net Ionic Neutralisation</div>
                    <div className="text-xs font-bold text-emerald-400 font-mono">H⁺(aq) + OH⁻(aq) → H₂O(l)</div>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                    <div className="text-[10px] font-bold text-indigo-400 uppercase">Core Method</div>
                    <div className="text-xs font-bold text-white">Insoluble Base + Warm Acid</div>
                  </div>
                </div>
              </div>

              {/* Graphic Banner */}
              <div className="lg:col-span-6 flex flex-col items-center justify-center">
                <div className="relative group rounded-2xl overflow-hidden border border-emerald-500/40 shadow-2xl bg-slate-950">
                  <img
                    src={phScaleChartImg}
                    alt="pH Scale Chart Graphic Model"
                    referrerPolicy="no-referrer"
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent p-3 flex items-end">
                    <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <ImageIcon className="w-4 h-4 text-amber-400" />
                      <span>Universal Indicator pH Spectrum & Ion Balance Diagram</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 2,
          badge: 'Slide 2 • pH Scale & Simulator Model',
          title: 'The pH Scale & Universal Indicators',
          subtitle: 'Understanding H⁺ vs OH⁻ ion balance and indicator color spectrums',
          speakerNotes: 'Emphasize that acidic solutions have pH < 7 with high H+ concentration. Alkalis have pH > 7 with high OH- concentration. Universal indicator gives a continuous color spectrum.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                
                {/* Left side: Chemical Indicator Table */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="bg-slate-800/90 p-3.5 rounded-xl border border-slate-700 space-y-2 text-2xs">
                    <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center space-x-1.5">
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      <span>Indicator Color Summary</span>
                    </h3>

                    <div className="space-y-1.5 text-slate-200">
                      <div className="p-2 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-800">
                        <span className="font-bold text-indigo-300">Litmus Paper:</span>
                        <span className="text-slate-300">Red in Acid • Blue in Alkali</span>
                      </div>

                      <div className="p-2 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-800">
                        <span className="font-bold text-amber-300">Methyl Orange:</span>
                        <span className="text-slate-300">Red in Acid • Yellow in Alkali</span>
                      </div>

                      <div className="p-2 bg-slate-900 rounded-lg flex justify-between items-center border border-slate-800">
                        <span className="font-bold text-pink-300">Thymolphthalein:</span>
                        <span className="text-slate-300">Colorless in Acid • Blue in Alkali</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-950/40 p-3 rounded-xl border border-emerald-500/40 text-2xs text-emerald-200">
                    <span className="font-bold uppercase tracking-wider text-emerald-400 block mb-0.5">💡 Ion Definition</span>
                    Acids are <strong>proton donors (H⁺)</strong> in water. Alkalis are <strong>proton acceptors (OH⁻)</strong>.
                  </div>
                </div>

                {/* Right side: Interactive pH Simulator */}
                <div className="lg:col-span-7">
                  <PhScaleSimulatorModel />
                </div>

              </div>
            </div>
          )
        },
        {
          id: 3,
          badge: 'Slide 3 • Core Reaction Types & Diagram',
          title: 'Three General Reactions of Acids',
          subtitle: 'Reactions with Metals, Bases/Alkalis, and Metal Carbonates',
          speakerNotes: 'Ensure students memorize all three general word equations. Notice that Acid + Base forms Salt + Water only, while Acid + Carbonate forms Salt + Water + Carbon Dioxide gas.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              {/* Top Diagram Banner */}
              <div className="relative rounded-xl overflow-hidden border border-emerald-500/40 bg-slate-950">
                <img
                  src={acidReactionsDiagramImg}
                  alt="Three General Reactions of Acids Infographic"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover"
                />
                <div className="absolute top-2 right-2 px-3 py-1 rounded-full bg-slate-900/90 text-amber-300 font-mono font-bold text-2xs border border-amber-500/40">
                  Cambridge 0653 C7.1 Core
                </div>
              </div>

              {/* 3 Reaction Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-2xs">
                <div className="bg-slate-800/90 p-3 rounded-xl border border-amber-500/30 space-y-1">
                  <div className="font-bold text-amber-300 text-xs">1. Acid + Metal</div>
                  <div className="font-mono text-emerald-400 font-bold text-[10px]">→ Salt + Hydrogen Gas (H₂)</div>
                  <p className="text-slate-300 text-[10px]">Effervescence observed; gas burns with a <strong>squeaky pop sound</strong>.</p>
                </div>

                <div className="bg-slate-800/90 p-3 rounded-xl border border-blue-500/30 space-y-1">
                  <div className="font-bold text-blue-300 text-xs">2. Acid + Base / Alkali</div>
                  <div className="font-mono text-emerald-400 font-bold text-[10px]">→ Salt + Water (H₂O)</div>
                  <p className="text-slate-300 text-[10px]">Neutralisation reaction. Net ionic: <code className="text-emerald-300">H⁺ + OH⁻ → H₂O</code>.</p>
                </div>

                <div className="bg-slate-800/90 p-3 rounded-xl border border-purple-500/30 space-y-1">
                  <div className="font-bold text-purple-300 text-xs">3. Acid + Carbonate</div>
                  <div className="font-mono text-emerald-400 font-bold text-[10px]">→ Salt + Water + CO₂</div>
                  <p className="text-slate-300 text-[10px]">Bubbles of CO₂ turn <strong>limewater milky / cloudy</strong>.</p>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 4,
          badge: 'Slide 4 • Oxides Classification',
          title: 'Classification of Oxides: Basic, Acidic & Neutral',
          subtitle: 'Chemical behavior of metal oxides versus non-metal oxides',
          speakerNotes: 'Metal oxides are basic; non-metal oxides are acidic. Basic oxides react with acids to form salt + water. Acidic oxides react with alkalis.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Basic Oxides */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-blue-500/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-blue-300 uppercase">Basic Oxides</h3>
                    <span className="px-2 py-0.5 rounded bg-blue-900/60 text-blue-200 text-2xs font-bold">Metal Oxides</span>
                  </div>
                  <p className="text-2xs text-slate-300 leading-relaxed">
                    Oxides of <strong>metals</strong> (e.g. Copper(II) oxide CuO, Magnesium oxide MgO, Calcium oxide CaO).
                  </p>
                  <div className="p-2.5 bg-slate-950 rounded-lg font-mono text-2xs text-slate-300 space-y-1 border border-slate-800">
                    <div className="text-blue-400 font-bold">Reaction with Acid:</div>
                    <div className="text-emerald-400 font-bold">CuO + H₂SO₄ → CuSO₄ + H₂O</div>
                  </div>
                </div>

                {/* Acidic Oxides */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-amber-500/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-amber-300 uppercase">Acidic Oxides</h3>
                    <span className="px-2 py-0.5 rounded bg-amber-900/60 text-amber-200 text-2xs font-bold">Non-Metal Oxides</span>
                  </div>
                  <p className="text-2xs text-slate-300 leading-relaxed">
                    Oxides of <strong>non-metals</strong> (e.g. Carbon dioxide CO₂, Sulfur dioxide SO₂, Nitrogen dioxide NO₂).
                  </p>
                  <div className="p-2.5 bg-slate-950 rounded-lg font-mono text-2xs text-slate-300 space-y-1 border border-slate-800">
                    <div className="text-amber-400 font-bold">Dissolves in Water:</div>
                    <div className="text-emerald-400 font-bold">SO₂ + H₂O → H₂SO₃ (Acid Rain)</div>
                  </div>
                </div>

                {/* Neutral & Amphoteric Oxides */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-purple-500/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-purple-300 uppercase">Amphoteric / Neutral</h3>
                    <span className="px-2 py-0.5 rounded bg-purple-900/60 text-purple-200 text-2xs font-bold">Special Oxides</span>
                  </div>
                  <p className="text-2xs text-slate-300 leading-relaxed">
                    <strong>Neutral:</strong> H₂O, CO, NO (neither acidic nor basic).<br />
                    <strong>Amphoteric:</strong> Al₂O₃, ZnO (react with both acids & alkalis).
                  </p>
                  <div className="p-2 bg-slate-950 rounded-lg font-mono text-[10px] text-purple-300 border border-slate-800">
                    Key Example: Aluminum oxide Al₂O₃ acts as both acid and base.
                  </div>
                </div>

              </div>
            </div>
          )
        },
        {
          id: 5,
          badge: 'Slide 5 • Practical Salt Prep Masterclass',
          title: 'Preparing Soluble Salts (Insoluble Base Method)',
          subtitle: '4-Step core experiment: Reaction, Filtration, Evaporation & Crystallisation',
          speakerNotes: 'Always specify adding base IN EXCESS when preparing soluble salts so all acid is completely reacted! Filter excess solid, heat to crystallisation point, and cool.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                
                {/* Left Side: 4 Steps List */}
                <div className="lg:col-span-6 space-y-2 text-2xs">
                  <div className="bg-slate-800/90 p-3 rounded-xl border border-slate-700 space-y-1.5">
                    <div className="font-bold text-amber-300 flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-black text-2xs">1</span>
                      <span>Warm Acid & Add Insoluble Base IN EXCESS</span>
                    </div>
                    <p className="text-slate-300 pl-7 text-[10px]">Warm dilute H₂SO₄ gently. Stir in CuO powder until black solid remains at the bottom (guarantees all acid is reacted).</p>
                  </div>

                  <div className="bg-slate-800/90 p-3 rounded-xl border border-slate-700 space-y-1.5">
                    <div className="font-bold text-blue-300 flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center font-black text-2xs">2</span>
                      <span>Filter Off Excess Solid Base</span>
                    </div>
                    <p className="text-slate-300 pl-7 text-[10px]">Filter the mixture through filter paper and funnel. Unreacted CuO stays in paper; clear blue CuSO₄ filtrate collected in beaker.</p>
                  </div>

                  <div className="bg-slate-800/90 p-3 rounded-xl border border-slate-700 space-y-1.5">
                    <div className="font-bold text-purple-300 flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-purple-500 text-white flex items-center justify-center font-black text-2xs">3</span>
                      <span>Evaporate to Crystallisation Point</span>
                    </div>
                    <p className="text-slate-300 pl-7 text-[10px]">Heat filtrate in an evaporating basin over Bunsen burner until half the water evaporates or crystals form on glass rod.</p>
                  </div>

                  <div className="bg-slate-800/90 p-3 rounded-xl border border-slate-700 space-y-1.5">
                    <div className="font-bold text-emerald-300 flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-black text-2xs">4</span>
                      <span>Cool, Filter & Dry Crystals</span>
                    </div>
                    <p className="text-slate-300 pl-7 text-[10px]">Leave saturated solution to cool slowly. Filter off pure blue copper(II) sulfate crystals and dry between filter paper.</p>
                  </div>
                </div>

                {/* Right Side: Generated Graphic Diagram Banner */}
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <div className="relative rounded-2xl overflow-hidden border border-amber-500/40 shadow-xl bg-slate-950">
                    <img
                      src={saltPrepDiagramImg}
                      alt="Salt Preparation Crystallisation Diagram"
                      referrerPolicy="no-referrer"
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-slate-950/90 p-2 text-center text-[10px] font-bold text-amber-300 border-t border-amber-500/30">
                      Preparation of Pure, Dry Copper(II) Sulfate Crystals (CuSO₄·5H₂O)
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )
        },
        {
          id: 6,
          badge: 'Slide 6 • Interactive Laboratory Simulator',
          title: 'Interactive Reaction & Gas Identification Simulator',
          subtitle: 'Simulating effervescence, gas evolution and chemical test reactions',
          speakerNotes: 'Students can select reaction types to observe simulated effervescence, temperature rise, and test procedures.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <AcidReactionSimulationModel />
            </div>
          )
        },
        {
          id: 7,
          badge: 'Slide 7 • Exam Masterclass',
          title: 'Mr Ferry’s C7 Chemistry Exam Masterclass',
          subtitle: 'Top mark scheme rules for Cambridge 0653 C7',
          speakerNotes: 'Remind students to always specify adding base IN EXCESS, write correct state symbols, and remember net ionic equations.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center">
              <div className="bg-amber-950/40 border border-amber-500/50 p-5 rounded-2xl space-y-3">
                <h3 className="text-sm font-bold text-amber-300 flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Essential Exam Strategies for 0653 C7</span>
                </h3>

                <ul className="space-y-2 text-2xs text-amber-100">
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">1.</span>
                    <span><strong>Always specify "IN EXCESS":</strong> When explaining salt preparation from insoluble base/carbonate, write "add solid in excess" to earn full marks.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">2.</span>
                    <span><strong>Net Ionic Neutralisation:</strong> Cambridge frequently asks for net ionic equation for acid-alkali neutralisation: <code className="bg-amber-900/60 px-1 rounded font-mono text-emerald-300">H⁺(aq) + OH⁻(aq) → H₂O(l)</code>.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">3.</span>
                    <span><strong>Gas Tests:</strong> Hydrogen = lighted splint squeaky pop. Carbon dioxide = bubbles through limewater turning milky/cloudy.</span>
                  </li>
                </ul>
              </div>

              <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 text-center text-2xs text-slate-300">
                🎉 End of C7 Acids, Bases & Salts Summary Deck. Good luck with your chemistry revision!
              </div>
            </div>
          )
        }
      ];
    }

    const isC8 = summary.id === 'ts-c8' || summary.title.toLowerCase().includes('periodic') || summary.syllabusCode?.includes('C8') || summary.title.toLowerCase().includes('group trend');

    if (isC8) {
      return [
        {
          id: 1,
          badge: 'Slide 1 • Topic Title & Overview',
          title: 'C8: The Periodic Table & Group Trends',
          subtitle: 'Cambridge IGCSE Combined Science (0653 C8.1 - C8.4)',
          speakerNotes: 'Welcome to Chapter C8 on the Periodic Table. In this unit, we explore how atomic structure determines element properties, the trends of Group 1 alkali metals, Group 7 halogens, Group 8 noble gases, and transition elements.',
          content: (
            <div className="space-y-6 h-full flex flex-col justify-center text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full text-xs font-bold uppercase tracking-wider">
                  Chemistry Core & Extended
                </span>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full text-xs font-mono">
                  Syllabus 0653 C8
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                  The Periodic Table & Group Trends
                </h1>
                <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                  The Periodic Table organizes all chemical elements in order of increasing <strong>atomic (proton) number</strong>. Vertical Groups share identical numbers of outer valence electrons with recurring chemical behaviors, while horizontal Periods indicate the number of electron shells.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <div className="text-xs font-bold text-amber-400">1. Architecture</div>
                  <div className="text-2xs text-slate-300 mt-1">Periods, Groups & metallic character trends across the table.</div>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <div className="text-xs font-bold text-amber-400">2. Group I Alkali Metals</div>
                  <div className="text-2xs text-slate-300 mt-1">Soft, low m.p., water reactions & increasing reactivity down group.</div>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <div className="text-xs font-bold text-emerald-400">3. Group VII Halogens</div>
                  <div className="text-2xs text-slate-300 mt-1">Diatomic non-metals, displacement & decreasing reactivity down group.</div>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <div className="text-xs font-bold text-purple-400">4. Group VIII & Transition</div>
                  <div className="text-2xs text-slate-300 mt-1">Inert noble gas octets & transition metal catalysts and colorful ions.</div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 2,
          badge: 'Slide 2 • Periodic Architecture & Trends',
          title: 'Periodic Table Architecture & Group Patterns',
          subtitle: 'Groups (valence electrons), Periods (shells), and Metallic Character (0653 C8.1)',
          speakerNotes: 'Explain the distinction between Groups and Periods. Emphasize that elements in the same group have the same number of outer shell electrons, giving them similar chemical properties. Point out the metallic to non-metallic transition across periods.',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full items-center">
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-indigo-400 flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>Fundamental Architectural Rules</span>
                  </h3>
                  <ul className="space-y-2 text-2xs text-slate-300">
                    <li className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700">
                      <strong className="text-amber-300">Atomic Number Order:</strong> Elements are arranged horizontally in increasing proton (atomic) number order.
                    </li>
                    <li className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700">
                      <strong className="text-indigo-300">Groups (Columns I to VIII/0):</strong> Group number equals the <strong>number of outer valence electrons</strong> (e.g. Group I has 1 valence e⁻, Group VII has 7 valence e⁻).
                    </li>
                    <li className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700">
                      <strong className="text-emerald-300">Periods (Rows 1 to 7):</strong> Period number indicates the <strong>total number of occupied electron shells</strong> (e.g. Period 3 has 3 occupied shells: 2,8,x).
                    </li>
                    <li className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700">
                      <strong className="text-purple-300">Metallic to Non-Metallic:</strong> Metallic character <strong>decreases across a period</strong> (left to right) and <strong>increases down a group</strong>. The staircase line separates metals from non-metals.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2 flex flex-col justify-center">
                <div className="flex items-center justify-between bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                  <span className="text-2xs font-bold text-slate-300 flex items-center space-x-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Visual View Mode:</span>
                  </span>
                  <div className="flex space-x-1 text-2xs">
                    <button
                      onClick={() => setSlideViewMode('c8-2', 'graphic')}
                      className={`px-2.5 py-0.5 rounded-md font-bold transition cursor-pointer ${
                        getSlideViewMode('c8-2', 'graphic') === 'graphic' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Illustrated Diagram
                    </button>
                    <button
                      onClick={() => setSlideViewMode('c8-2', 'animated')}
                      className={`px-2.5 py-0.5 rounded-md font-bold transition cursor-pointer ${
                        getSlideViewMode('c8-2', 'graphic') === 'animated' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Interactive Table
                    </button>
                  </div>
                </div>

                {getSlideViewMode('c8-2', 'graphic') === 'graphic' ? (
                  <div className="space-y-1.5">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group max-h-[260px] flex items-center justify-center p-1">
                      <img
                        src={periodicTableTrendsImg}
                        alt="Periodic Table Trends and Groups"
                        className="w-full max-h-[250px] object-contain rounded-xl"
                      />
                    </div>
                    <div className="bg-slate-900/90 px-3 py-1.5 rounded-xl text-2xs text-slate-300 border border-slate-800 flex items-center space-x-2">
                      <span className="shrink-0 text-indigo-400 font-bold">📊 Note:</span>
                      <span className="leading-tight">Visual periodic layout showcasing Groups 1, 7, 8, and the central transition metal block.</span>
                    </div>
                  </div>
                ) : (
                  <PeriodicTableInteractiveModel />
                )}
              </div>
            </div>
          )
        },
        {
          id: 3,
          badge: 'Slide 3 • Group I Alkali Metals',
          title: 'Group I: Alkali Metals & Reactivity Trends',
          subtitle: 'Li, Na, K, Rb, Cs — Physical Properties & Water Reactions (0653 C8.2)',
          speakerNotes: 'Explain the physical properties of Group 1 metals: soft, low density (Li, Na, K float), low melting points. Detail why reactivity increases down the group with the electron shielding concept.',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full items-center">
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-amber-400 flex items-center space-x-1.5">
                    <Zap className="w-4 h-4" />
                    <span>Group 1 Core Properties & Trends</span>
                  </h3>
                  <div className="space-y-2 text-2xs text-slate-300">
                    <div className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
                      <div className="font-bold text-white flex justify-between">
                        <span>Physical Properties</span>
                        <span className="text-amber-300">Soft & Low Density</span>
                      </div>
                      <p className="text-slate-300 leading-snug">
                        Soft metals easily cut with a scalpel; relatively low melting points and low densities (Lithium, Sodium, and Potassium float on water).
                      </p>
                    </div>

                    <div className="p-2.5 bg-slate-800/80 rounded-xl border border-amber-500/40 space-y-1">
                      <div className="font-bold text-amber-300 flex justify-between">
                        <span>Reactivity Trend</span>
                        <span className="text-emerald-400 font-mono">INCREASES Down Group (Li &lt; Na &lt; K &lt; Rb &lt; Cs)</span>
                      </div>
                      <p className="text-slate-200 leading-snug">
                        <strong>Reason:</strong> Atoms get larger down the group with more electron shells. The single outer valence electron is further from the positive nucleus and shielded by inner shells, so it is held less tightly and <strong>lost more easily</strong> to form a 1+ ion.
                      </p>
                    </div>

                    <div className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
                      <div className="font-bold text-indigo-300">Reaction with Cold Water</div>
                      <div className="font-mono text-emerald-300 font-bold bg-slate-900 p-1.5 rounded">
                        2M(s) + 2H₂O(l) → 2MOH(aq) + H₂(g)
                      </div>
                      <p className="text-slate-300 text-[11px]">
                        Produces alkaline metal hydroxide (turns Universal Indicator <strong>purple</strong>, pH ~14) and effervesces <strong>hydrogen gas</strong> (squeaky pop test).
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2 flex flex-col justify-center">
                <div className="flex items-center justify-between bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                  <span className="text-2xs font-bold text-slate-300 flex items-center space-x-1.5">
                    <Video className="w-3.5 h-3.5 text-amber-400" />
                    <span>Reaction Visualizer:</span>
                  </span>
                  <div className="flex space-x-1 text-2xs">
                    <button
                      onClick={() => setSlideViewMode('c8-3', 'graphic')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition flex items-center space-x-1 cursor-pointer ${
                        getSlideViewMode('c8-3', 'animated') === 'graphic' ? 'bg-amber-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>Reaction Diagram</span>
                    </button>
                    <button
                      onClick={() => setSlideViewMode('c8-3', 'animated')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition flex items-center space-x-1 cursor-pointer ${
                        getSlideViewMode('c8-3', 'animated') === 'animated' ? 'bg-indigo-600 text-white shadow ring-2 ring-indigo-400/40' : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <FlaskConical className="w-3 h-3 text-emerald-300" />
                      <span>Water Simulator</span>
                    </button>
                  </div>
                </div>

                {getSlideViewMode('c8-3', 'animated') === 'graphic' ? (
                  <div className="space-y-1.5">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group max-h-[260px] flex items-center justify-center p-1">
                      <img
                        src={alkaliWaterReactionImg}
                        alt="Group 1 Alkali Metal Water Reaction"
                        className="w-full max-h-[250px] object-contain rounded-xl"
                      />
                    </div>
                    <div className="bg-slate-900/90 px-3 py-1.5 rounded-xl text-2xs text-slate-300 border border-slate-800 flex items-center space-x-2">
                      <span className="shrink-0 text-amber-400 font-bold">⚗️ Note:</span>
                      <span className="leading-tight">Lithium, sodium, and potassium reacting with cold water with universal indicator turning deep purple.</span>
                    </div>
                  </div>
                ) : (
                  <AlkaliMetalWaterSimulationModel />
                )}
              </div>
            </div>
          )
        },
        {
          id: 4,
          badge: 'Slide 4 • Group VII Halogens',
          title: 'Group VII: Halogens & Gradation of Properties',
          subtitle: 'Diatomic Non-Metals, Physical States, Colors & Reactivity Trend (0653 C8.3)',
          speakerNotes: 'Present the halogens: F2, Cl2, Br2, I2. Highlight the color and state gradation from gas to liquid to solid down the group. Explain why reactivity decreases down the group (the opposite of Group 1).',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full items-center">
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-emerald-400 flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>Physical Gradation & Diatomic Molecules</span>
                  </h3>
                  <div className="space-y-2 text-2xs text-slate-300">
                    <div className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1.5">
                      <div className="font-bold text-white">Halogen Physical States & Colors at RTP:</div>
                      <div className="grid grid-cols-2 gap-1.5 text-2xs">
                        <div className="p-1.5 bg-slate-900 rounded border border-yellow-500/30">
                          <strong className="text-yellow-300">F₂ (Fluorine):</strong> Pale yellow gas
                        </div>
                        <div className="p-1.5 bg-slate-900 rounded border border-emerald-500/30">
                          <strong className="text-emerald-300">Cl₂ (Chlorine):</strong> Pale green-yellow gas
                        </div>
                        <div className="p-1.5 bg-slate-900 rounded border border-orange-500/30">
                          <strong className="text-orange-300">Br₂ (Bromine):</strong> Red-brown volatile liquid
                        </div>
                        <div className="p-1.5 bg-slate-900 rounded border border-purple-500/30">
                          <strong className="text-purple-300">I₂ (Iodine):</strong> Dark grey solid (purple vapor)
                        </div>
                      </div>
                    </div>

                    <div className="p-2.5 bg-slate-800/80 rounded-xl border border-emerald-500/40 space-y-1">
                      <div className="font-bold text-emerald-300 flex justify-between">
                        <span>Reactivity Trend</span>
                        <span className="text-amber-400 font-mono">DECREASES Down Group (F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂)</span>
                      </div>
                      <p className="text-slate-200 leading-snug">
                        <strong>Reason:</strong> Halogens react by <strong>gaining 1 electron</strong> into their valence shell to form 1- halide ions. Smaller atoms near the top have fewer electron shells; the positive nucleus is closer to incoming electrons with less shielding, attracting electrons <strong>more strongly</strong>.
                      </p>
                    </div>

                    <div className="p-2 bg-slate-900 rounded-xl border border-slate-700 text-2xs">
                      <strong className="text-indigo-300">Diatomic Rule:</strong> Halogens exist naturally as diatomic molecules covalently bonded in pairs (<code className="text-emerald-300 font-mono">F₂, Cl₂, Br₂, I₂</code>).
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2 flex flex-col justify-center">
                <div className="flex items-center justify-between bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                  <span className="text-2xs font-bold text-slate-300 flex items-center space-x-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Halogen Lab View:</span>
                  </span>
                  <div className="flex space-x-1 text-2xs">
                    <button
                      onClick={() => setSlideViewMode('c8-4', 'graphic')}
                      className={`px-2.5 py-0.5 rounded-md font-bold transition cursor-pointer ${
                        getSlideViewMode('c8-4', 'graphic') === 'graphic' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Lab Apparatus Diagram
                    </button>
                    <button
                      onClick={() => setSlideViewMode('c8-4', 'animated')}
                      className={`px-2.5 py-0.5 rounded-md font-bold transition cursor-pointer ${
                        getSlideViewMode('c8-4', 'graphic') === 'animated' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Interactive Model
                    </button>
                  </div>
                </div>

                {getSlideViewMode('c8-4', 'graphic') === 'graphic' ? (
                  <div className="space-y-1.5">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group max-h-[260px] flex items-center justify-center p-1">
                      <img
                        src={halogenDisplacementDemoImg}
                        alt="Halogen Displacement Reactions Laboratory Setup"
                        className="w-full max-h-[250px] object-contain rounded-xl"
                      />
                    </div>
                    <div className="bg-slate-900/90 px-3 py-1.5 rounded-xl text-2xs text-slate-300 border border-slate-800 flex items-center space-x-2">
                      <span className="shrink-0 text-emerald-400 font-bold">🧪 Note:</span>
                      <span className="leading-tight">Halogen displacement test tubes showcasing distinctive color changes from chlorine, bromine, and iodine liberation.</span>
                    </div>
                  </div>
                ) : (
                  <HalogenDisplacementInteractiveModel />
                )}
              </div>
            </div>
          )
        },
        {
          id: 5,
          badge: 'Slide 5 • Halogen Displacement Reactions',
          title: 'Halogen Displacement Reactions & Net Ionic Equations',
          subtitle: 'Reactivity Hierarchy & Color Changes (0653 C8.3)',
          speakerNotes: 'Walk students through the displacement rule: a MORE reactive halogen displaces a LESS reactive halogen from an aqueous solution of its halide salt. Practice writing full and ionic equations.',
          content: (
            <div className="space-y-4 text-left">
              <HalogenDisplacementLabSimulator />
            </div>
          )
        },
        {
          id: 6,
          badge: 'Slide 6 • Group VIII & Transition Metals',
          title: 'Group VIII / 0 Noble Gases & Transition Elements',
          subtitle: 'Inert Monatomic Gases & Catalytic Transition Metals (0653 C8.4)',
          speakerNotes: 'Contrast the unreactive nature of Group 8 noble gases with the diverse, catalytic properties and colorful compounds of the transition elements.',
          content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-full items-center text-left">
              {/* Group 8 Noble Gases */}
              <div className="bg-slate-900/90 border border-purple-500/40 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-2xs font-bold bg-purple-950 text-purple-300 border border-purple-500/40">
                    Group VIII / 0: Noble Gases
                  </span>
                  <span className="font-mono text-2xs text-slate-400">He, Ne, Ar, Kr, Xe</span>
                </div>

                <div className="space-y-2 text-2xs text-slate-300">
                  <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-purple-300">Electronic Structure & Inertness:</strong>
                    <p className="text-slate-200">
                      All noble gases possess a <strong>full outer shell</strong> of valence electrons (Helium has a full duplet of 2; Neon, Argon, etc. have stable full octets of 8). They do not readily gain, lose, or share electrons.
                    </p>
                  </div>

                  <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-purple-300">Monatomic Gases:</strong>
                    <p className="text-slate-200">
                      Exist as single, unbonded atoms (<code className="text-purple-300 font-mono">He, Ne, Ar</code>), not diatomic molecules.
                    </p>
                  </div>

                  <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-purple-300">Practical Cambridge Uses:</strong>
                    <ul className="list-disc list-inside text-[11px] text-slate-300 space-y-0.5">
                      <li><strong>Helium (He):</strong> Weather balloons & party balloons (low density, non-flammable).</li>
                      <li><strong>Argon (Ar):</strong> Shielding gas in welding & inert atmosphere in filament bulbs.</li>
                      <li><strong>Neon (Ne):</strong> Advertising signs (glows bright orange-red when energized).</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Transition Elements */}
              <div className="bg-slate-900/90 border border-blue-500/40 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-2xs font-bold bg-blue-950 text-blue-300 border border-blue-500/40">
                    Transition Elements Block
                  </span>
                  <span className="font-mono text-2xs text-slate-400">Fe, Cu, Ni, Co, Mn</span>
                </div>

                <div className="space-y-2 text-2xs text-slate-300">
                  <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-blue-300">Physical Characteristics:</strong>
                    <p className="text-slate-200">
                      Unlike Group 1 alkali metals, transition metals have <strong>high densities</strong>, <strong>high melting points</strong>, and are hard and strong.
                    </p>
                  </div>

                  <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-blue-300">Variable Oxidation States:</strong>
                    <p className="text-slate-200">
                      Can form ions with different charges (e.g. Iron forms both <code className="text-emerald-300 font-mono">Fe²⁺</code> and <code className="text-amber-300 font-mono">Fe³⁺</code>).
                    </p>
                  </div>

                  <div className="p-2 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <strong className="text-blue-300">Colored Compounds & Catalysis:</strong>
                    <ul className="list-disc list-inside text-[11px] text-slate-300 space-y-0.5">
                      <li><strong>Colored Compounds:</strong> <code className="text-cyan-300 font-mono">Cu²⁺</code> is bright blue; <code className="text-amber-400 font-mono">Fe³⁺</code> is reddish-brown.</li>
                      <li><strong>Catalytic Uses:</strong> Iron (<code className="text-slate-300 font-mono">Fe</code>) is the catalyst in the Haber process; Nickel (<code className="text-slate-300 font-mono">Ni</code>) in margarine hydrogenation.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 7,
          badge: 'Slide 7 • Cambridge Exam Masterclass',
          title: 'Mr Ferry’s C8 Chemistry Exam Masterclass',
          subtitle: 'High-Yield Mark Scheme Rules for Cambridge 0653 C8',
          speakerNotes: 'Wrap up with common Cambridge pitfalls: never confuse Group 1 and Group 7 reactivity trends, always mention electron shielding, and include correct state symbols in displacement reactions.',
          content: (
            <div className="space-y-4 h-full flex flex-col justify-center text-left">
              <div className="bg-amber-950/40 border border-amber-500/50 p-5 rounded-2xl space-y-3">
                <h3 className="text-sm font-bold text-amber-300 flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Essential Exam Tips & Common Pitfalls for 0653 C8</span>
                </h3>

                <ul className="space-y-2 text-2xs text-amber-100">
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">1.</span>
                    <span>
                      <strong>Opposite Trends Trap:</strong> Group 1 reactivity <strong>INCREASES</strong> down the group (easier to lose 1 outer electron), whereas Group 7 reactivity <strong>DECREASES</strong> down the group (harder to attract 1 outer electron)! Never mix these up.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">2.</span>
                    <span>
                      <strong>Alkali Metal + Water Observations:</strong> For Potassium, remember the 4 exam mark points: floats, fizzes rapidly/effervesces, melts into a shiny ball, burns with a <strong>lilac flame</strong>, and indicator turns purple/alkaline.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">3.</span>
                    <span>
                      <strong>Halogen Displacement Color Changes:</strong> Displaced Bromine (<code className="bg-amber-900/60 px-1 rounded font-mono text-orange-300">Br₂</code>) turns solution orange; displaced Iodine (<code className="bg-amber-900/60 px-1 rounded font-mono text-amber-200">I₂</code>) turns solution dark brown.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">4.</span>
                    <span>
                      <strong>Noble Gases are Monatomic:</strong> Noble gases are written as single atoms (<code className="bg-amber-900/60 px-1 rounded font-mono text-purple-300">He, Ne, Ar</code>), NEVER diatomic like halogens!
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 text-center text-2xs text-slate-300">
                🎉 End of C8 The Periodic Table & Group Trends Summary Deck. Good luck with your revision!
              </div>
            </div>
          )
        }
      ];
    }

    const isC9 = summary.id === 'ts-c9' || summary.title.toLowerCase().includes('metal') || summary.syllabusCode?.includes('C9') || summary.title.toLowerCase().includes('extraction');

    if (isC9) {
      return [
        {
          id: 1,
          badge: 'Slide 1 • Topic Title & Overview',
          title: 'C9: Metals & Extraction',
          subtitle: 'Cambridge IGCSE Combined Science (0653 C9.1 - C9.4)',
          speakerNotes: 'Welcome to Chapter C9 on Metals and Extraction. In this unit, we explore the giant metallic lattice structure, why alloys are harder and stronger than pure metals, the reactivity series ranking with water and acids, the industrial blast furnace extraction of iron from hematite, aluminium electrolysis with molten cryolite, and the science of iron corrosion and anti-rust protection.',
          content: (
            <div className="space-y-6 h-full flex flex-col justify-center text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full text-xs font-bold uppercase tracking-wider">
                  Chemistry Core & Extended
                </span>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full text-xs font-mono">
                  Syllabus 0653 C9
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                  Metals & Metallurgy Extraction
                </h1>
                <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                  Metals are characterized by their giant metallic lattice with delocalised electrons. Their relative chemical reactivity dictates their laboratory behavior with water and acids, their method of industrial extraction (<strong>Electrolysis</strong> vs <strong>Blast Furnace Reduction</strong>), and the mechanisms required to prevent corrosion.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <div className="text-xs font-bold text-amber-400">1. Properties & Alloys</div>
                  <div className="text-2xs text-slate-300 mt-1">Giant lattice, mobile electrons, and why different atom sizes make alloys harder.</div>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <div className="text-xs font-bold text-sky-400">2. Reactivity Series</div>
                  <div className="text-2xs text-slate-300 mt-1">Ranking from K to Cu, displacement in solution & reactions with water and acids.</div>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <div className="text-xs font-bold text-emerald-400">3. Iron Blast Furnace</div>
                  <div className="text-2xs text-slate-300 mt-1">Hematite reduction with CO, exothermic coke combustion & CaSiO₃ slag formation.</div>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                  <div className="text-xs font-bold text-purple-400">4. Rusting & Prevention</div>
                  <div className="text-2xs text-slate-300 mt-1">Water + Oxygen conditions, barrier methods & zinc sacrificial protection.</div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 2,
          badge: 'Slide 2 • Metallic Lattice & Alloys',
          title: 'Metallic Lattice Structure & The Science of Alloys',
          subtitle: 'Delocalised Electrons, Malleability & Why Alloys are Harder (0653 C9.1)',
          speakerNotes: 'Explain the giant metallic lattice of positive ions in a sea of delocalised electrons. This accounts for electrical and thermal conductivity (mobile electrons move freely) and malleability (layers of ions slide over each other without disrupting metallic bonding). Explain that pure metals are soft because layers slide easily. In alloys, different sized atoms distort the lattice layers, preventing them from sliding, making alloys much harder.',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full items-center">
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-indigo-400 flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>The Giant Metallic Lattice</span>
                  </h3>
                  <p className="text-2xs text-slate-300 leading-relaxed">
                    A metal consists of a giant lattice of positive metal ions arranged in regular layers, embedded in a sea of <strong>delocalised electrons</strong>.
                  </p>
                </div>

                <div className="space-y-2 text-2xs">
                  <div className="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700">
                    <strong className="text-amber-300 block mb-0.5">⚡ Electrical & Thermal Conductivity:</strong>
                    <span>Delocalised electrons are free to move throughout the structure carrying electric charge and kinetic thermal energy rapidly.</span>
                  </div>
                  <div className="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700">
                    <strong className="text-sky-300 block mb-0.5">🔨 Malleability & Ductility:</strong>
                    <span>When hammered or drawn into wires, regular layers of identical positive ions can slide past each other without breaking the non-directional metallic bond.</span>
                  </div>
                </div>

                {/* Specific Metal Uses */}
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1.5 text-2xs">
                  <span className="font-bold text-slate-200 block text-xs">Cambridge Required Uses & Linked Properties:</span>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 bg-slate-950 rounded-lg border border-slate-800/80">
                      <strong className="text-teal-300 block">Aluminium (Al):</strong>
                      <span className="text-slate-300">Aircraft bodies (low density, high strength-to-weight ratio, protective unreactive oxide layer).</span>
                    </div>
                    <div className="p-2 bg-slate-950 rounded-lg border border-slate-800/80">
                      <strong className="text-amber-400 block">Copper (Cu):</strong>
                      <span className="text-slate-300">Electrical wiring (excellent conductor, ductile); saucepans (high thermal conductor, malleable, high m.p.).</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alloy Comparison Column */}
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="p-4 bg-gradient-to-br from-indigo-950/70 to-slate-900 rounded-2xl border border-indigo-500/40 space-y-2.5 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <span className="p-1 rounded-lg bg-indigo-600/60 text-indigo-200">
                      <Layers className="w-4 h-4" />
                    </span>
                    <h3 className="text-sm font-bold text-white">Why are Alloys Harder than Pure Metals?</h3>
                  </div>

                  <p className="text-2xs text-slate-300 leading-relaxed">
                    An <strong>alloy</strong> is a mixture of a metal with other elements (e.g. Brass = Copper + Zinc; Steel = Iron + Carbon; Bronze = Copper + Tin).
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 text-2xs pt-1">
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-amber-400 font-bold block text-[11px]">Pure Metal (Soft)</span>
                      <p className="text-slate-300 text-[10px] leading-snug">
                        All atoms have the <strong>same size</strong> and form uniform regular rows. Layers slide easily over each other under force.
                      </p>
                    </div>

                    <div className="p-3 bg-indigo-950/80 rounded-xl border border-indigo-500/40 space-y-1">
                      <span className="text-emerald-300 font-bold block text-[11px]">Alloy (Hard & Strong)</span>
                      <p className="text-slate-200 text-[10px] leading-snug">
                        Different sized foreign atoms <strong>distort the regular lattice layers</strong>, making it much harder for layers to slide past each other.
                      </p>
                    </div>
                  </div>

                  <div className="p-2.5 bg-amber-950/40 rounded-xl border border-amber-500/40 text-2xs text-amber-200 flex items-start space-x-2">
                    <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300">Cambridge Exam Mark Scheme Rule:</strong>
                      <p className="text-[10px] text-amber-100 mt-0.5 leading-relaxed">
                        Never say "the atoms/bonds are stronger". You must write: <em>"The different sized atoms disrupt the regular layers, preventing layers from sliding over each other easily."</em>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 3,
          badge: 'Slide 3 • Reactivity Series & Tests',
          title: 'The Reactivity Series of Metals & Laboratory Trends',
          subtitle: 'Reactions with Cold Water, Steam, and Dilute Hydrochloric Acid (0653 C9.2)',
          speakerNotes: 'Guide students through the reactivity series from potassium down to copper. Point out the crucial reference dividing lines: Carbon and Hydrogen. Explain that metals above Carbon must be extracted by electrolysis, whereas metals below Carbon can be reduced with coke or carbon monoxide.',
          content: (
            <div className="space-y-3 h-full flex flex-col justify-between text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div>
                  <h3 className="text-sm font-bold text-white">Reactivity Hierarchy Mnemonic</h3>
                  <span className="text-2xs text-slate-400 font-mono">
                    <strong className="text-amber-400">P</strong>otassium &gt; <strong className="text-amber-400">S</strong>odium &gt; <strong className="text-amber-400">C</strong>alcium &gt; <strong className="text-amber-400">M</strong>agnesium &gt; <strong className="text-amber-400">A</strong>luminium &gt; [<strong className="text-slate-300">C</strong>arbon] &gt; <strong className="text-amber-400">Z</strong>inc &gt; <strong className="text-amber-400">I</strong>ron &gt; [<strong className="text-slate-300">H</strong>ydrogen] &gt; <strong className="text-amber-400">C</strong>opper
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-900/60 text-indigo-300 text-2xs font-mono border border-indigo-700/50">
                  0653 C9.2
                </span>
              </div>

              {/* Interactive Reactivity Model */}
              <div className="flex-1">
                <ReactivityAndRustingModel />
              </div>

              {/* Bottom Key Principle */}
              <div className="grid grid-cols-2 gap-3 text-2xs">
                <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex items-center space-x-2">
                  <span className="text-xs font-bold text-teal-300 shrink-0">Above Carbon:</span>
                  <span className="text-slate-300 text-[10px]">K, Na, Ca, Mg, Al cannot be reduced by carbon; must be extracted by <strong>Electrolysis</strong>.</span>
                </div>
                <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex items-center space-x-2">
                  <span className="text-xs font-bold text-amber-400 shrink-0">Below Carbon:</span>
                  <span className="text-slate-300 text-[10px]">Zn, Fe can be reduced by heating with <strong>Carbon / Carbon Monoxide</strong> in a blast furnace.</span>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 4,
          badge: 'Slide 4 • Displacement Reactions',
          title: 'Metal Displacement Reactions & Electron Transfer (Redox)',
          subtitle: 'Aqueous Solutions, Oxide Reductions & Half-Equations (0653 C9.2)',
          speakerNotes: 'Show how a more reactive metal displaces a less reactive metal from its salt solution or oxide. Walk through the colour change for magnesium in copper(II) sulfate: blue solution fades to colourless as pink-brown copper precipitates. Explain oxidation as electron loss and reduction as electron gain.',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full items-center">
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-indigo-400 flex items-center space-x-1.5">
                    <FlaskConical className="w-4 h-4" />
                    <span>The Principle of Displacement</span>
                  </h3>
                  <p className="text-2xs text-slate-300 leading-relaxed">
                    A <strong>more reactive metal</strong> has a greater tendency to lose electrons and form positive ions. It will displace a <strong>less reactive metal</strong> from an aqueous solution of its salt or from its solid metal oxide.
                  </p>
                </div>

                <div className="space-y-2 text-2xs">
                  {/* Reaction 1 */}
                  <div className="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700 space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-emerald-400">1. Magnesium in Copper(II) Sulfate</strong>
                      <span className="text-[10px] text-slate-400 font-mono">Displacement Occurs</span>
                    </div>
                    <div className="font-mono text-[11px] text-amber-300 bg-slate-950 p-1.5 rounded border border-slate-800">
                      Mg(s) + CuSO₄(aq) → MgSO₄(aq) + Cu(s)
                    </div>
                    <p className="text-[10px] text-slate-300">
                      <strong>Observation:</strong> Blue solution fades to colourless; pink-brown copper metal deposits on the grey magnesium ribbon; mixture gets hot (exothermic).
                    </p>
                  </div>

                  {/* Reaction 2 */}
                  <div className="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700 space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-sky-400">2. Iron Nail in Copper(II) Sulfate</strong>
                      <span className="text-[10px] text-slate-400 font-mono">Displacement Occurs</span>
                    </div>
                    <div className="font-mono text-[11px] text-amber-300 bg-slate-950 p-1.5 rounded border border-slate-800">
                      Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)
                    </div>
                    <p className="text-[10px] text-slate-300">
                      <strong>Observation:</strong> Blue solution turns pale green (aqueous Fe²⁺ formed); reddish-brown copper coats the nail.
                    </p>
                  </div>
                </div>
              </div>

              {/* Redox Electron Transfer & Thermite */}
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-2.5">
                  <h3 className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Redox in Terms of Electron Transfer (OIL RIG)</span>
                  </h3>

                  <div className="grid grid-cols-2 gap-2 text-2xs">
                    <div className="p-2.5 bg-red-950/40 rounded-xl border border-red-500/40 space-y-1">
                      <span className="font-bold text-red-300 block">Oxidation is LOSS of e⁻:</span>
                      <div className="font-mono text-white text-[11px] bg-slate-950 p-1 rounded">
                        Mg → Mg²⁺ + 2e⁻
                      </div>
                      <p className="text-[10px] text-red-200">Magnesium loses electrons (reducing agent).</p>
                    </div>

                    <div className="p-2.5 bg-blue-950/40 rounded-xl border border-blue-500/40 space-y-1">
                      <span className="font-bold text-blue-300 block">Reduction is GAIN of e⁻:</span>
                      <div className="font-mono text-white text-[11px] bg-slate-950 p-1 rounded">
                        Cu²⁺ + 2e⁻ → Cu
                      </div>
                      <p className="text-[10px] text-blue-200">Copper ions gain electrons (oxidising agent).</p>
                    </div>
                  </div>

                  <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-2xs">
                    <strong className="text-indigo-300 block mb-0.5">Net Ionic Equation:</strong>
                    <div className="font-mono text-emerald-400 font-bold text-xs">
                      Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">Sulfate ions (SO₄²⁻) are spectator ions and do not change.</span>
                  </div>

                  {/* Solid Oxide Thermite */}
                  <div className="p-2.5 bg-amber-950/30 rounded-xl border border-amber-500/40 text-2xs space-y-1">
                    <strong className="text-amber-300 block">Thermite Solid Oxide Reaction:</strong>
                    <div className="font-mono text-[10px] text-amber-200 bg-slate-950 p-1 rounded">
                      2Al(s) + Fe₂O₃(s) → Al₂O₃(s) + 2Fe(l)
                    </div>
                    <p className="text-[10px] text-amber-100">
                      Aluminium is more reactive than iron, displacing it from iron(III) oxide. The reaction is so violently exothermic that iron melts (used to weld railway tracks).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 5,
          badge: 'Slide 5 • Blast Furnace Extraction',
          title: 'The Blast Furnace: Extracting Iron from Hematite',
          subtitle: 'Raw Materials, Chemical Equations, Slag Neutralisation & Tapping (0653 C9.3)',
          speakerNotes: 'This is a cornerstone Cambridge topic. Walk through the 3 raw materials: hematite, coke, and limestone. Emphasize that carbon monoxide is the reducing agent for hematite. Stress that limestone decomposes to calcium oxide, which neutralises acidic silica sand to form molten slag. Point out that slag is less dense than iron, so it floats on top and shields the molten iron.',
          content: (
            <div className="space-y-3 h-full flex flex-col justify-between text-left">
              {/* Header with View Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-white">Blast Furnace Display:</span>
                  <div className="flex items-center p-0.5 bg-slate-800 rounded-lg border border-slate-700 text-2xs">
                    <button
                      onClick={() => setSlideViewMode('c9-5', 'graphic')}
                      className={`px-2 py-1 rounded-md transition cursor-pointer flex items-center space-x-1 ${
                        getSlideViewMode('c9-5', 'graphic') === 'graphic'
                          ? 'bg-indigo-600 text-white font-bold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>Diagram</span>
                    </button>
                    <button
                      onClick={() => setSlideViewMode('c9-5', 'graphic')}
                      className={`px-2 py-1 rounded-md transition cursor-pointer flex items-center space-x-1 ${
                        getSlideViewMode('c9-5', 'graphic') === 'animated'
                          ? 'bg-indigo-600 text-white font-bold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                      onClickCapture={() => setSlideViewMode('c9-5', 'animated')}
                    >
                      <Sliders className="w-3 h-3" />
                      <span>Zone Simulator</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-2xs text-slate-400">
                  <span>Ore: <strong>Hematite (Fe₂O₃)</strong></span>
                  <span>•</span>
                  <span>Flux: <strong>Limestone (CaCO₃)</strong></span>
                  <span>•</span>
                  <span>Fuel: <strong>Coke (C)</strong></span>
                </div>
              </div>

              {/* View Mode Switching */}
              {getSlideViewMode('c9-5', 'graphic') === 'graphic' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-center">
                  <div className="lg:col-span-6 flex flex-col items-center justify-center">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-xl max-h-72 w-full flex items-center justify-center bg-slate-950">
                      <img
                        src={blastFurnaceDiagramImg}
                        alt="Blast Furnace Diagram for Iron Extraction"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain max-h-68"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 font-mono">Figure 9.1 • Industrial Blast Furnace Cross Section</span>
                  </div>

                  <div className="lg:col-span-6 space-y-2 text-2xs">
                    <div className="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700 space-y-1">
                      <strong className="text-red-400 block text-xs">1. Combustion (Heat Source ~1900°C):</strong>
                      <div className="font-mono text-emerald-300 text-2xs">C(s) + O₂(g) → CO₂(g)  (Exothermic)</div>
                      <span className="text-slate-300 text-[10px]">Preheated air blast oxidises coke to provide intense heat.</span>
                    </div>

                    <div className="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700 space-y-1">
                      <strong className="text-orange-400 block text-xs">2. Forming Reducing Agent (~1000°C):</strong>
                      <div className="font-mono text-emerald-300 text-2xs">CO₂(g) + C(s) → 2CO(g)</div>
                      <span className="text-slate-300 text-[10px]">Rising CO₂ is reduced by descending hot coke to form carbon monoxide.</span>
                    </div>

                    <div className="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700 space-y-1">
                      <strong className="text-amber-400 block text-xs">3. Ore Reduction to Molten Iron (~500°C):</strong>
                      <div className="font-mono text-emerald-300 text-2xs">Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)</div>
                      <span className="text-slate-300 text-[10px]">CO reduces iron(III) oxide; dense molten iron trickles to hearth.</span>
                    </div>

                    <div className="p-2.5 bg-indigo-950/60 rounded-xl border border-indigo-500/40 space-y-1">
                      <strong className="text-indigo-300 block text-xs">4. Impurity Removal (Slag Formation):</strong>
                      <div className="font-mono text-emerald-300 text-2xs">CaCO₃ → CaO + CO₂  then  CaO + SiO₂ → CaSiO₃(l)</div>
                      <span className="text-indigo-200 text-[10px]">Basic calcium oxide neutralises acidic sand (SiO₂) into molten slag (CaSiO₃).</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1">
                  <BlastFurnaceInteractiveModel />
                </div>
              )}

              {/* Bottom Density & Tapping Rule */}
              <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-2xs text-slate-300 flex items-center justify-between">
                <span className="text-amber-300 font-bold">Key Density Principle:</span>
                <span>Molten Slag (CaSiO₃, density ~2.8 g/cm³) is <strong>less dense</strong> than molten iron (~7.8 g/cm³), so it <strong>floats on top</strong>, preventing re-oxidation by hot air!</span>
              </div>
            </div>
          )
        },
        {
          id: 6,
          badge: 'Slide 6 • Aluminium Metallurgy',
          title: 'Extraction of Aluminium by Electrolysis',
          subtitle: 'Why Carbon Fails, Role of Molten Cryolite & Anode Replacement (0653 C9.3)',
          speakerNotes: 'Explain why aluminium cannot be extracted with carbon: aluminium is higher than carbon in the reactivity series, meaning carbon cannot reduce aluminium oxide. Alumina (Al2O3) has a very high melting point of 2050°C, so it is dissolved in molten cryolite at 950°C to save massive energy costs and conduct electricity. At the cathode, aluminium ions gain electrons to form molten aluminium. At the anode, oxide ions lose electrons to form oxygen gas. The oxygen reacts with the hot carbon anodes, burning them into CO2, so the anodes must be periodically replaced.',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full items-center">
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-teal-400 flex items-center space-x-1.5">
                    <Factory className="w-4 h-4" />
                    <span>The Reactivity Limitation</span>
                  </h3>
                  <p className="text-2xs text-slate-300 leading-relaxed">
                    Aluminium is extracted from its purified ore <strong>bauxite</strong> (alumina, Al₂O₃). Because aluminium is <strong>above carbon</strong> in the reactivity series, carbon cannot displace oxygen from alumina. It must be extracted by <strong>electrolysis</strong>.
                  </p>
                </div>

                {/* Role of Cryolite */}
                <div className="p-3 bg-teal-950/40 rounded-xl border border-teal-500/40 space-y-1.5 text-2xs">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-bold font-mono text-[10px]">
                      Crucial Reagent
                    </span>
                    <strong className="text-teal-200">The Role of Molten Cryolite (Na₃AlF₆):</strong>
                  </div>
                  <ul className="space-y-1 text-slate-300 text-[10px] list-disc list-inside">
                    <li>Pure Al₂O₃ has an extremely high melting point (~2050°C), requiring prohibitive heating energy.</li>
                    <li>Dissolving alumina in molten cryolite lowers the operating temperature to <strong>~950°C</strong>.</li>
                    <li>Drastically reduces thermal and electrical energy costs and provides mobile ions for electrical conductivity.</li>
                  </ul>
                </div>

                {/* Energy & Cost Note */}
                <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-2xs text-slate-400">
                  <strong className="text-slate-200">Economic Consideration:</strong> Electrolysis requires enormous electrical current, making aluminium plants dependent on cheap local hydroelectric power and making aluminium recycling highly economical.
                </div>
              </div>

              {/* Electrode Half-Equations & Anode Replacement */}
              <div className="lg:col-span-6 space-y-3 text-left">
                <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-2.5">
                  <h3 className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Electrode Reactions & Anode Consumption</span>
                  </h3>

                  {/* Cathode */}
                  <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1 text-2xs">
                    <span className="font-bold text-sky-400 block">Cathode (Negative Carbon Lining): Reduction</span>
                    <div className="font-mono text-emerald-400 font-bold text-xs bg-slate-900 p-1.5 rounded">
                      Al³⁺(l) + 3e⁻ → Al(l)
                    </div>
                    <p className="text-[10px] text-slate-300">
                      Molten aluminium metal forms at the bottom of the cell and is siphoned off periodically.
                    </p>
                  </div>

                  {/* Anode */}
                  <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1 text-2xs">
                    <span className="font-bold text-red-400 block">Anode (Positive Carbon Blocks): Oxidation</span>
                    <div className="font-mono text-emerald-400 font-bold text-xs bg-slate-900 p-1.5 rounded">
                      2O²⁻(l) → O₂(g) + 4e⁻
                    </div>
                    <p className="text-[10px] text-slate-300">
                      Oxide ions lose electrons to form oxygen gas bubbles at the positive graphite anodes.
                    </p>
                  </div>

                  {/* Why Anodes Burn Away */}
                  <div className="p-2.5 bg-amber-950/40 rounded-xl border border-amber-500/40 text-2xs text-amber-200 space-y-1">
                    <strong className="text-amber-300 flex items-center space-x-1">
                      <Flame className="w-3.5 h-3.5" />
                      <span>Why must Carbon Anodes be Periodically Replaced?</span>
                    </strong>
                    <div className="font-mono text-[10px] text-amber-100 bg-slate-950 p-1 rounded">
                      C(s) + O₂(g) → CO₂(g)
                    </div>
                    <p className="text-[10px] leading-relaxed text-amber-100">
                      At 950°C, the carbon graphite anodes react with the hot oxygen gas produced, gradually burning away into carbon dioxide gas! Thus, carbon anodes must be regularly replaced.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        },
        {
          id: 7,
          badge: 'Slide 7 • Rusting & Prevention',
          title: 'Rusting of Iron: Conditions, Mechanism & Protection',
          subtitle: 'Hydrated Iron(III) Oxide, The 4-Tube Experiment & Galvanising (0653 C9.4)',
          speakerNotes: 'Rusting is the corrosion of iron and steel forming hydrated iron(III) oxide. Both water and oxygen are essential. Walk through the 4-tube experiment: Tube 1 rusts, Tube 2 (boiled water + oil seal) has no oxygen so no rust, Tube 3 (anhydrous CaCl2) has no water so no rust, Tube 4 (zinc wrapped) has sacrificial protection so no rust. Contrast barrier methods (paint, grease, plastic) with sacrificial protection (zinc is more reactive than iron, loses electrons preferentially to protect the iron).',
          content: (
            <div className="space-y-3 h-full flex flex-col justify-between text-left">
              {/* Header with Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-white">Rusting Laboratory View:</span>
                  <div className="flex items-center p-0.5 bg-slate-800 rounded-lg border border-slate-700 text-2xs">
                    <button
                      onClick={() => setSlideViewMode('c9-7', 'graphic')}
                      className={`px-2 py-1 rounded-md transition cursor-pointer flex items-center space-x-1 ${
                        getSlideViewMode('c9-7', 'graphic') === 'graphic'
                          ? 'bg-indigo-600 text-white font-bold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>Diagram</span>
                    </button>
                    <button
                      onClick={() => setSlideViewMode('c9-7', 'graphic')}
                      className={`px-2 py-1 rounded-md transition cursor-pointer flex items-center space-x-1 ${
                        getSlideViewMode('c9-7', 'graphic') === 'animated'
                          ? 'bg-indigo-600 text-white font-bold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                      onClickCapture={() => setSlideViewMode('c9-7', 'animated')}
                    >
                      <Sliders className="w-3 h-3" />
                      <span>4-Tube Test Model</span>
                    </button>
                  </div>
                </div>

                <div className="text-2xs text-amber-300 font-mono font-bold">
                  Formula: 4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O
                </div>
              </div>

              {/* View Switcher Content */}
              {getSlideViewMode('c9-7', 'graphic') === 'graphic' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-center">
                  <div className="lg:col-span-6 flex flex-col items-center justify-center">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-xl max-h-72 w-full flex items-center justify-center bg-slate-950">
                      <img
                        src={ironRustingExperimentImg}
                        alt="Iron Rusting 4-Tube Laboratory Investigation"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain max-h-68"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 font-mono">Figure 9.2 • Investigating Conditions for Iron Rusting</span>
                  </div>

                  <div className="lg:col-span-6 space-y-2.5 text-2xs">
                    <div className="p-3 bg-red-950/40 rounded-xl border border-red-500/40 space-y-1">
                      <strong className="text-red-300 block text-xs">Essential Conditions for Rusting:</strong>
                      <p className="text-slate-200 text-[10px] leading-relaxed">
                        Iron rusts ONLY when <strong>BOTH Oxygen (air) AND Water</strong> are present simultaneously. Rust is reddish-brown hydrated iron(III) oxide (Fe₂O₃·xH₂O).
                      </p>
                    </div>

                    <div className="p-3 bg-slate-800/90 rounded-xl border border-slate-700 space-y-1">
                      <strong className="text-sky-300 block text-xs">1. Barrier Methods:</strong>
                      <p className="text-slate-300 text-[10px] leading-relaxed">
                        Painting (car bodies, bridges), greasing/oiling (bicycle chains, machine tools), plastic coating (wire fences), electroplating with tin (food cans). Prevents both water and oxygen contacting iron. If scratched, rust spreads underneath!
                      </p>
                    </div>

                    <div className="p-3 bg-indigo-950/60 rounded-xl border border-indigo-500/40 space-y-1">
                      <strong className="text-emerald-300 block text-xs">2. Galvanising & Sacrificial Protection:</strong>
                      <p className="text-slate-200 text-[10px] leading-relaxed">
                        <strong>Galvanising:</strong> Coating iron with Zinc. Even if scratched, zinc is more reactive than iron, so zinc loses electrons preferentially (<strong>Zn → Zn²⁺ + 2e⁻</strong>) and sacrifices itself to protect the iron!
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1">
                  <ReactivityAndRustingModel />
                </div>
              )}

              {/* Bottom Examination Insight */}
              <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-2xs text-slate-300 flex items-center justify-between">
                <span className="text-amber-300 font-bold">Cambridge Exam Rule:</span>
                <span>Writing only "water" or only "air" gets ZERO marks! You must state <strong>both water and oxygen</strong>.</span>
              </div>
            </div>
          )
        },
        {
          id: 8,
          badge: 'Slide 8 • Cambridge Masterclass',
          title: 'Mr Ferry’s C9 Metals Exam Masterclass',
          subtitle: 'Official Mark Scheme Rules & High-Frequency Cambridge Pitfalls (0653 C9)',
          speakerNotes: 'Review the top 4 mark scheme rules from recent Cambridge exams. 1. Always state BOTH water and oxygen for rusting. 2. Slag formula is CaSiO3, formed by neutralisation of basic CaO with acidic SiO2, and it floats because it is less dense than iron. 3. Alloys are harder because different sized atoms disrupt regular layers, preventing them from sliding. 4. In sacrificial protection, explain that zinc is more reactive than iron, so zinc loses electrons preferentially.',
          content: (
            <div className="space-y-3 h-full flex flex-col justify-center text-left">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
                <span className="p-1 rounded-lg bg-amber-500/20 text-amber-300">
                  <Lightbulb className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Mastering C9 Cambridge Exam Mark Schemes
                  </h3>
                  <span className="text-2xs text-slate-400 font-mono">
                    Directly aligned with May/June 2023 0653 & 0620 chemistry papers
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-2xs">
                <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-amber-400 font-bold text-xs flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
                    <span>1. Slag Chemistry & Density</span>
                  </span>
                  <p className="text-slate-300 text-[10px] leading-relaxed">
                    Formula of slag is <strong>CaSiO₃</strong> (calcium silicate). Formed when basic <strong>CaO</strong> neutralises acidic <strong>SiO₂</strong> (sand impurity). Remember: slag floats because it is <strong>less dense</strong> than molten iron!
                  </p>
                </div>

                <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-emerald-400 font-bold text-xs flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>2. Why Alloys are Harder</span>
                  </span>
                  <p className="text-slate-300 text-[10px] leading-relaxed">
                    Always use the keyword phrases: <em>"different sized atoms disrupt the regular lattice layers, making it harder for the layers to slide over each other."</em>
                  </p>
                </div>

                <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-sky-400 font-bold text-xs flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5 text-sky-400" />
                    <span>3. Sacrificial Protection Electron Mechanism</span>
                  </span>
                  <p className="text-slate-300 text-[10px] leading-relaxed">
                    Explain that zinc or magnesium is <strong>more reactive than iron</strong>, so it <strong>loses electrons / oxidises preferentially</strong>: <code className="bg-slate-950 px-1 rounded font-mono text-emerald-300">Zn → Zn²⁺ + 2e⁻</code>.
                  </p>
                </div>

                <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-purple-400 font-bold text-xs flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400" />
                    <span>4. Aluminium Extraction Traps</span>
                  </span>
                  <p className="text-slate-300 text-[10px] leading-relaxed">
                    State that cryolite lowers the melting point from ~2050°C to ~950°C to save electrical energy costs. Carbon anodes burn away because <code className="bg-slate-950 px-1 rounded font-mono text-amber-300">C + O₂ → CO₂</code>.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 text-center text-2xs text-slate-300">
                🎉 End of C9 Metals & Extraction Presentation Deck. Ready for classroom delivery and revision!
              </div>
            </div>
          )
        }
      ];
    }
    return [
      {
        id: 1,
        badge: 'Slide 1 • Overview',
        title: summary.title,
        subtitle: `Cambridge IGCSE (${summary.syllabusCode}) • Grade ${summary.grade} ${summary.subject}`,
        speakerNotes: 'General introduction slide outlining topic objectives and overview.',
        content: (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
            <h1 className="text-3xl sm:text-5xl font-black text-white max-w-3xl">{summary.title}</h1>
            <p className="text-base text-slate-300 max-w-2xl">{summary.overview}</p>
          </div>
        )
      }
    ];
  }, [summary]);

  const activeSlide = slides[currentSlideIndex] || slides[0];

  const handleNext = useCallback(() => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  }, [currentSlideIndex, slides.length]);

  const handlePrev = useCallback(() => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  }, [currentSlideIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleNext, handlePrev, onClose]);

  if (!isOpen) return null;

  const handleCopyText = () => {
    const slideText = slides.map(s => `--- ${s.badge}: ${s.title} ---\nSpeaker Notes: ${s.speakerNotes}\n`).join('\n');
    navigator.clipboard.writeText(slideText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintSlides = () => {
    window.print();
  };

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 bg-slate-950 flex flex-col justify-between overflow-hidden animate-in fade-in duration-200"
    >
      
      {/* Top Navigation Bar */}
      <div className="p-3 sm:p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm shrink-0">
            <MonitorPlay className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-bold text-white leading-none">{summary.title}</h2>
            <span className="text-[10px] text-slate-400 font-mono">Graphic & Video Simulation Deck • Slide {currentSlideIndex + 1} of {slides.length}</span>
          </div>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center space-x-2">
          {/* Prominent Present / Fullscreen Button */}
          <button
            onClick={toggleFullScreen}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition shadow-sm cursor-pointer ${
              isFullscreen
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'bg-indigo-600 text-white hover:bg-indigo-500'
            }`}
            title="Toggle Fullscreen Presentation Mode"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? 'Exit Fullscreen' : 'Present Fullscreen'}</span>
          </button>

          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${
              showNotes ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
            title="Toggle Speaker Notes"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Speaker Notes</span>
          </button>

          <button
            onClick={handleCopyText}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition"
            title="Copy Slide Notes"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Text'}</span>
          </button>

          <button
            onClick={handlePrintSlides}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition"
            title="Print Slide Deck"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / PDF</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900 transition ml-2"
            title="Close Presentation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center p-2 sm:p-6 overflow-y-auto">
        
        <div className={`w-full transition-all duration-300 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden text-white ${
          isFullscreen 
            ? 'max-w-7xl h-[calc(100vh-140px)]' 
            : 'max-w-5xl aspect-video'
        }`}>
          
          {/* Top Slide Badge Header */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <span className="px-3 py-1 rounded-full bg-indigo-900/60 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider border border-indigo-700/50">
              {activeSlide.badge}
            </span>
            <span className="text-xs font-mono text-slate-500 font-bold uppercase">
              IGCSE {summary.syllabusCode || '0653'} {summary.subject}
            </span>
          </div>

          {/* Slide Body Content */}
          <div className="flex-1 my-3 overflow-y-auto">
            {activeSlide.content}
          </div>

          {/* Bottom Slide Footer */}
          <div className="flex items-center justify-between text-2xs text-slate-500 font-mono border-t border-slate-800/80 pt-2.5">
            <span>Mr. Ferry's Cambridge Science Presentation Deck</span>
            <span>{currentSlideIndex + 1} / {slides.length}</span>
          </div>

        </div>

      </div>

      {/* Speaker Notes Overlay Drawer */}
      {showNotes && (
        <div className="bg-slate-900 border-t border-indigo-500/30 p-4 max-h-32 overflow-y-auto text-xs text-indigo-200 font-mono space-y-1 animate-in slide-in-from-bottom duration-200">
          <div className="font-bold uppercase tracking-wider text-indigo-400 text-2xs flex items-center space-x-1">
            <MessageSquare className="w-3 h-3" />
            <span>Presenter Speaker Notes (Slide {currentSlideIndex + 1}):</span>
          </div>
          <p className="leading-relaxed text-slate-300">{activeSlide.speakerNotes}</p>
        </div>
      )}

      {/* Bottom Navigation Control Bar */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Progress Dots / Bar */}
        <div className="flex items-center space-x-1.5 overflow-x-auto max-w-xs py-1">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentSlideIndex 
                  ? 'w-8 bg-indigo-500 shadow-sm' 
                  : 'w-2.5 bg-slate-700 hover:bg-slate-600'
              }`}
              title={`Jump to Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Prev / Next Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrev}
            disabled={currentSlideIndex === 0}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white font-bold text-xs flex items-center space-x-2 transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs font-mono font-bold text-slate-400">
            {currentSlideIndex + 1} / {slides.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentSlideIndex === slides.length - 1}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold text-xs flex items-center space-x-2 shadow-md transition cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
