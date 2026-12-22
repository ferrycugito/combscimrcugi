import React from 'react';
import { Atom, ShieldCheck, Lock, Unlock, Users, GraduationCap, Printer, Sparkles, Award, FileSpreadsheet, ClipboardCheck } from 'lucide-react';
import { GradeLevel } from '../types';

interface Props {
  activeGrade: GradeLevel;
  onGradeChange: (grade: GradeLevel) => void;
  activeTab: 'lessons' | 'summary' | 'worksheets' | 'paper2mock' | 'dashboard';
  onTabChange: (tab: 'lessons' | 'summary' | 'worksheets' | 'paper2mock' | 'dashboard') => void;
  isTeacherUnlocked: boolean;
  isC10TestUnlocked?: boolean;
  onOpenTeacherAuth: () => void;
  onLockTeacher: () => void;
  onTriggerPrint: () => void;
  onOpenC10Test?: () => void;
  onOpenP3WavesTest?: () => void;
  onOpenPaper4Review?: () => void;
  onOpenPaper4Mock?: () => void;
}

export const Header: React.FC<Props> = ({
  activeGrade,
  onGradeChange,
  activeTab,
  onTabChange,
  isTeacherUnlocked,
  isC10TestUnlocked = false,
  onOpenTeacherAuth,
  onLockTeacher,
  onTriggerPrint,
  onOpenC10Test,
  onOpenP3WavesTest,
  onOpenPaper4Review,
  onOpenPaper4Mock
}) => {
  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-4">
          
          {/* Logo & Main Title */}
          <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-100 shrink-0">
                F
              </div>
              <div>
                <h1 className="font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-2">
                  <span>Mr. Ferry's IGCSE Science</span>
                  <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    Syllabus 0653
                  </span>
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Combined Science Syllabus &bull; Grade 9-10
                </p>
              </div>
            </div>

            {/* Mobile Quick Launch Buttons */}
            <div className="md:hidden flex items-center space-x-1.5 flex-wrap gap-y-1">
              <button
                onClick={() => onTabChange('paper2mock')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-bold flex items-center space-x-1 ${
                  activeTab === 'paper2mock'
                    ? 'bg-cyan-600 text-white ring-2 ring-cyan-300'
                    : 'bg-cyan-600 text-white'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-200" />
                <span>paper 2 MYE mock test</span>
              </button>

              <button
                onClick={onOpenPaper4Review}
                className="px-2.5 py-1.5 rounded-md bg-purple-600 text-white text-xs font-bold flex items-center space-x-1"
              >
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>Paper 4 MYE review 1</span>
              </button>

              <button
                onClick={onOpenPaper4Mock}
                className="px-2.5 py-1.5 rounded-md bg-rose-600 text-white text-xs font-bold flex items-center space-x-1"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-amber-200" />
                <span>paper 4 MYE mock test</span>
              </button>

              {isTeacherUnlocked ? (
                <button
                  onClick={onLockTeacher}
                  className="px-3 py-1.5 rounded-md bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center space-x-1"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span>Teacher</span>
                </button>
              ) : (
                <button
                  onClick={onOpenTeacherAuth}
                  className="px-3 py-1.5 rounded-md bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center space-x-1"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Teacher Access</span>
                </button>
              )}
            </div>
          </div>

          {/* Grade & Navigation Controls */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-3 w-full md:w-auto justify-center md:justify-end">
            
            {/* paper 2 MYE mock test Button */}
            <button
              onClick={() => onTabChange('paper2mock')}
              className={`px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white font-bold text-xs shadow-md shadow-cyan-200 dark:shadow-none hover:opacity-95 transition-all flex items-center space-x-1.5 border cursor-pointer ${
                activeTab === 'paper2mock'
                  ? 'border-white ring-2 ring-cyan-400'
                  : 'border-cyan-300 dark:border-cyan-500'
              }`}
              title="Open paper 2 MYE mock test (40 MCQs with Mark Scheme Explanations)"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-200" />
              <span>paper 2 MYE mock test</span>
              <span className="bg-slate-950/75 text-cyan-200 text-[9px] font-black px-1.5 py-0.5 rounded uppercase border border-cyan-400/40">
                40 MCQs
              </span>
            </button>

            {/* Paper 4 MYE review 1 Button */}
            <button
              onClick={onOpenPaper4Review}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 text-white font-bold text-xs shadow-md shadow-indigo-200 dark:shadow-none hover:opacity-95 transition-all flex items-center space-x-1.5 border border-indigo-300 dark:border-indigo-500 cursor-pointer"
              title="Open Paper 4 MYE review 1 (Cambridge 0653 Extended Theory with Official Mark Scheme)"
            >
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Paper 4 MYE review 1</span>
              <span className="bg-indigo-950/80 text-amber-300 text-[9px] font-black px-1.5 py-0.5 rounded uppercase border border-indigo-400/40">
                80 Marks
              </span>
            </button>

            {/* paper 4 MYE mock test Button */}
            <button
              onClick={onOpenPaper4Mock}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-rose-600 via-orange-600 to-amber-600 text-white font-bold text-xs shadow-md shadow-rose-200 dark:shadow-none hover:opacity-95 transition-all flex items-center space-x-1.5 border border-rose-300 dark:border-rose-500 cursor-pointer"
              title="Open paper 4 MYE mock test (80 Marks Extended Theory with Official Mark Scheme & Explanations)"
            >
              <ClipboardCheck className="w-3.5 h-3.5 text-amber-200" />
              <span>paper 4 MYE mock test</span>
              <span className="bg-rose-950/80 text-amber-200 text-[9px] font-black px-1.5 py-0.5 rounded uppercase border border-rose-400/40">
                80 Marks
              </span>
            </button>

            {/* Special C10 Chemistry of the Environment Topical Test Button */}
            <button
              onClick={onOpenC10Test || onOpenP3WavesTest}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white font-bold text-xs shadow-md shadow-emerald-200 dark:shadow-none hover:opacity-95 transition-all flex items-center space-x-1.5 border border-emerald-300 dark:border-emerald-600 cursor-pointer"
              title={
                isC10TestUnlocked || isTeacherUnlocked
                  ? "Launch C10 Chemistry of the Environment Test (10 MCQs + 15 Marks Structured)"
                  : "Protected Test - Click to enter password and launch C10 Environment Test"
              }
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
              <span>🧪 C10 Environment Test</span>
              {!(isC10TestUnlocked || isTeacherUnlocked) ? (
                <Lock className="w-3 h-3 text-emerald-200" />
              ) : (
                <Unlock className="w-3 h-3 text-emerald-200" />
              )}
              <span className="bg-emerald-950/80 text-emerald-200 text-[9px] font-black px-1.5 py-0.5 rounded uppercase border border-emerald-400/40">
                {isC10TestUnlocked || isTeacherUnlocked ? 'Unlocked' : 'Protected'}
              </span>
            </button>

            {/* Grade Switcher */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => {
                  onGradeChange('9');
                  if (activeTab === 'dashboard') onTabChange('summary');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                  activeGrade === '9' && activeTab !== 'dashboard'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${activeGrade === '9' && activeTab !== 'dashboard' ? 'bg-white' : 'bg-indigo-500'}`} />
                <span>Grade 9</span>
              </button>
              <button
                onClick={() => {
                  onGradeChange('10');
                  if (activeTab === 'dashboard') onTabChange('summary');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                  activeGrade === '10' && activeTab !== 'dashboard'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${activeGrade === '10' && activeTab !== 'dashboard' ? 'bg-white' : 'bg-slate-400'}`} />
                <span>Grade 10</span>
              </button>
            </div>

            {/* Student / Teacher Toggle Buttons */}
            <button
              onClick={() => {
                if (activeTab === 'dashboard') {
                  onTabChange('summary');
                }
              }}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeTab !== 'dashboard'
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Student Portal
            </button>

            {/* Teacher Dashboard Button */}
            <button
              onClick={() => onTabChange('dashboard')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Teacher Dashboard</span>
            </button>

            {/* Desktop Teacher Password Lock/Unlock status */}
            <div className="hidden md:block">
              {isTeacherUnlocked ? (
                <button
                  onClick={onLockTeacher}
                  title="Click to lock Teacher Mode"
                  className="px-3 py-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold flex items-center space-x-1.5 hover:bg-emerald-100 transition"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Teacher Unlocked</span>
                  <Lock className="w-3.5 h-3.5 ml-1 opacity-60" />
                </button>
              ) : (
                <button
                  onClick={onOpenTeacherAuth}
                  title="Unlock answer reveals & mark schemes"
                  className="px-3 py-1.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-semibold flex items-center space-x-1.5 hover:bg-amber-100 transition"
                >
                  <Lock className="w-3.5 h-3.5 text-amber-600" />
                  <span>Reveal Answers Mode</span>
                </button>
              )}
            </div>

            {/* Quick Print Button */}
            <button
              onClick={() => {
                if (isTeacherUnlocked) {
                  onTriggerPrint();
                } else {
                  onOpenTeacherAuth();
                }
              }}
              title={isTeacherUnlocked ? "Print current page/worksheet" : "Unlock Teacher Password to print"}
              className="px-3 py-1.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center space-x-1 transition"
            >
              <Printer className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Print</span>
              {!isTeacherUnlocked && <Lock className="w-3 h-3 text-amber-600 ml-0.5" />}
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

