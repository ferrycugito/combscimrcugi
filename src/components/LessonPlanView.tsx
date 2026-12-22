import React, { useState } from 'react';
import { LessonPlan } from '../types';
import { BookOpen, Clock, Target, Key, Sparkles, FlaskConical, ShieldAlert, CheckCircle2, Play, Eye } from 'lucide-react';
import { HalogenDisplacementLabSimulator } from './HalogenDisplacementLabSimulator';

interface Props {
  plan: LessonPlan;
}

export const LessonPlanView: React.FC<Props> = ({ plan }) => {
  const [showSimulator, setShowSimulator] = useState<boolean>(true);
  const isHalogenPractical = plan.practicalActivity?.title.toLowerCase().includes('halogen') || plan.syllabusCode?.includes('C8');
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header card */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-blue-800/40 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30 text-xs font-mono font-bold">
            Cambridge IGCSE {plan.syllabusCode}
          </span>
          <div className="flex items-center space-x-1.5 text-xs text-blue-200 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>Duration: {plan.durationMinutes} minutes</span>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
          {plan.topicTitle} - Lesson Plan
        </h2>
        <p className="text-sm text-blue-100 max-w-3xl">
          Comprehensive teacher lesson structure aligned with Cambridge Assessment International Education (0653) Assessment Objectives (AO1, AO2, AO3).
        </p>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Objectives */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center space-x-2.5 mb-3 text-blue-600 dark:text-blue-400 font-bold text-base">
            <Target className="w-5 h-5" />
            <h3>Learning Objectives</h3>
          </div>
          <ul className="space-y-2.5">
            {plan.objectives.map((obj, i) => (
              <li key={i} className="flex items-start space-x-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Key Vocabulary */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center space-x-2.5 mb-3 text-indigo-600 dark:text-indigo-400 font-bold text-base">
            <Key className="w-5 h-5" />
            <h3>Key Scientific Terms & Command Words</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {plan.keyVocabulary.map((vocab, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold"
              >
                {vocab}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Lesson Sequence */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          <span>Teaching Sequence & Classroom Delivery</span>
        </h3>

        {/* Starter Hook */}
        <div className="bg-amber-50 dark:bg-amber-950/40 rounded-xl p-4 border border-amber-200 dark:border-amber-800/60">
          <div className="flex items-center space-x-2 text-amber-800 dark:text-amber-300 font-bold text-sm mb-1.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <h4>Starter Engagement Hook (5-10 mins)</h4>
          </div>
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
            {plan.starterHook}
          </p>
        </div>

        {/* Main Activities */}
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Main Learning Activities (25-30 mins)</h4>
          <div className="space-y-3">
            {plan.mainActivities.map((act, i) => (
              <div key={i} className="flex items-start space-x-3 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  {i + 1}
                </span>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{act}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Practical Activity if available */}
        {plan.practicalActivity && (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-xl p-5 border border-emerald-200 dark:border-emerald-800/60 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
              <div className="flex items-center space-x-2">
                <FlaskConical className="w-5 h-5 text-emerald-600" />
                <h4>Practical Lab Work (AO3 Practical Skills): {plan.practicalActivity.title}</h4>
              </div>

              {isHalogenPractical && (
                <button
                  onClick={() => setShowSimulator(!showSimulator)}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition flex items-center space-x-1.5 cursor-pointer shrink-0"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>{showSimulator ? 'Hide Virtual Simulator' : '🔬 Launch Virtual Experiment'}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5">Apparatus & Reagents</h5>
                <ul className="list-disc list-inside text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
                  {plan.practicalActivity.apparatus.map((app, idx) => (
                    <li key={idx}>{app}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1.5 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Safety Precautions</span>
                </h5>
                <ul className="list-disc list-inside text-xs text-amber-900 dark:text-amber-200 space-y-1">
                  {plan.practicalActivity.safetyPrecautions.map((safe, idx) => (
                    <li key={idx}>{safe}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800/50">
              <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5">Method Steps</h5>
              <ol className="list-decimal list-inside text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
                {plan.practicalActivity.procedure.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>

            {/* Embedded Halogen Virtual Experiment Simulator */}
            {isHalogenPractical && showSimulator && (
              <div className="pt-4 border-t border-emerald-200 dark:border-emerald-800/60">
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                      Interactive Virtual Lab Experiment
                    </span>
                  </div>
                  <span className="text-3xs text-emerald-700 dark:text-emerald-400 font-mono">
                    Cambridge AO3 Simulation
                  </span>
                </div>
                <HalogenDisplacementLabSimulator />
              </div>
            )}
          </div>
        )}

        {/* Plenary Formative Check */}
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Plenary & Formative Assessment Questions</h4>
          <ul className="space-y-1.5 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
            {plan.plenaryCheck.map((check, i) => (
              <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>{check}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};
