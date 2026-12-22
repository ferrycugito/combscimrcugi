import React, { useState } from 'react';
import { TopicSummary } from '../types';
import { BookOpen, Lightbulb, Calculator, CheckCircle, FileText, MonitorPlay, Sparkles, FlaskConical } from 'lucide-react';
import { SlidesPresentationModal } from './SlidesPresentationModal';
import { HalogenDisplacementLabSimulator } from './HalogenDisplacementLabSimulator';

interface Props {
  summary: TopicSummary;
}

export const TopicSummaryView: React.FC<Props> = ({ summary }) => {
  const [isSlidesOpen, setIsSlidesOpen] = useState(false);
  const [showLabSimulator, setShowLabSimulator] = useState(false);
  const isHalogenTopic = summary.syllabusCode?.includes('C8') || summary.title.toLowerCase().includes('periodic');

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Presentation Deck Banner Callout */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 border border-indigo-500/40 rounded-2xl p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-indigo-600/80 border border-indigo-400/30 flex items-center justify-center shrink-0 shadow-md">
            <MonitorPlay className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-2xs font-bold font-mono border border-amber-500/30 flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>PowerPoint / Slides Mode</span>
              </span>
            </div>
            <h3 className="text-base font-bold text-white mt-0.5">
              {summary.title} Slide Deck
            </h3>
            <p className="text-xs text-indigo-200 mt-0.5">
              Interactive classroom presentation slides with speaker notes, equations, and exam tips.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsSlidesOpen(true)}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
        >
          <MonitorPlay className="w-4 h-4" />
          <span>Present Fullscreen Slides</span>
        </button>
      </div>

      {/* C8 Halogen Virtual Lab Interactive Banner */}
      {isHalogenTopic && (
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/40 rounded-2xl p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600/80 border border-emerald-400/30 flex items-center justify-center shrink-0 shadow-md">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-2xs font-bold font-mono border border-emerald-500/30 flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" />
                  <span>AO3 Practical Lab Skills</span>
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                Halogen Displacement Virtual Experiment (Cl₂, Br₂, I₂)
              </h3>
              <p className="text-xs text-emerald-200 mt-0.5">
                Test 9 halogen-halide reactions, electron transfer redox equations, and cyclohexane extraction layers.
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowLabSimulator(!showLabSimulator)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
          >
            <FlaskConical className="w-4 h-4" />
            <span>{showLabSimulator ? 'Hide Virtual Lab' : 'Launch Virtual Lab Simulator'}</span>
          </button>
        </div>
      )}

      {/* Embedded Lab Simulator in Topic Summary */}
      {isHalogenTopic && showLabSimulator && (
        <div className="animate-in fade-in zoom-in-95 duration-300">
          <HalogenDisplacementLabSimulator />
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm border border-slate-800 relative overflow-hidden">
        <div className="flex items-center justify-between gap-4 mb-2">
          <span className="px-2.5 py-0.5 rounded bg-indigo-900/60 text-indigo-300 text-[10px] font-mono font-bold tracking-wider border border-indigo-700/50">
            {summary.syllabusCode} • {summary.subject}
          </span>
          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-slate-800 text-slate-300">
            Grade {summary.grade} Revision Guide
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">{summary.title}</h2>
        <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">{summary.overview}</p>
      </div>

      {/* Main Key Points */}
      <div className="space-y-4">
        {summary.keyPoints.map((section, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center space-x-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>{section.heading}</span>
            </h3>
            <ul className="space-y-2">
              {section.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 mt-2 shrink-0" />
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Formulas & Equations Section if available */}
      {summary.formulasAndEquations && summary.formulasAndEquations.length > 0 && (
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-blue-400 flex items-center space-x-2">
            <Calculator className="w-5 h-5" />
            <span>Key Formulas & Mathematical Relationships</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {summary.formulasAndEquations.map((eq, i) => (
              <div key={i} className="bg-slate-800/80 rounded-xl p-4 border border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">{eq.name}</span>
                  <span className="text-xs text-blue-400 font-mono">{eq.units}</span>
                </div>
                <div className="bg-slate-950 px-3 py-2 rounded-lg font-mono text-center text-emerald-400 font-bold text-lg border border-slate-800">
                  {eq.formula}
                </div>
                <p className="text-xs text-slate-400 leading-normal">{eq.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cambridge Exam Tips */}
      <div className="bg-amber-50 dark:bg-amber-950/30 rounded-2xl p-5 border border-amber-200 dark:border-amber-800/60 space-y-3">
        <h3 className="text-base font-bold text-amber-900 dark:text-amber-300 flex items-center space-x-2">
          <Lightbulb className="w-5 h-5 text-amber-600" />
          <span>Mr Ferry's Cambridge Exam Tips</span>
        </h3>
        <ul className="space-y-2">
          {summary.examTips.map((tip, i) => (
            <li key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
              <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Presentation Modal */}
      <SlidesPresentationModal
        isOpen={isSlidesOpen}
        onClose={() => setIsSlidesOpen(false)}
        summary={summary}
      />

    </div>
  );
};

