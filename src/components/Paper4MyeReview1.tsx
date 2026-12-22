import React, { useState, useMemo } from 'react';
import {
  X, CheckCircle2, AlertCircle, Eye, EyeOff, Award, BookmarkCheck,
  ChevronRight, ChevronLeft, ArrowRight, RotateCcw, Printer, FileText,
  Lightbulb, Sparkles, Check, HelpCircle, BookOpen, Clock, Target, Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  PAPER_4_MYE_REVIEW_QUESTIONS,
  PaperQuestion,
  QuestionPart
} from '../data/paper4MyeReview1Data';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isTeacherUnlocked?: boolean;
}

const normalizeSubscripts = (str: string) => {
  return str
    .toLowerCase()
    .trim()
    .replace(/₀/g, '0')
    .replace(/₁/g, '1')
    .replace(/₂/g, '2')
    .replace(/₃/g, '3')
    .replace(/₄/g, '4')
    .replace(/₅/g, '5')
    .replace(/₆/g, '6')
    .replace(/₇/g, '7')
    .replace(/₈/g, '8')
    .replace(/₉/g, '9')
    .replace(/ₙ/g, 'n')
    .replace(/₊/g, '+')
    .replace(/₋/g, '-');
};

export const Paper4MyeReview1: React.FC<Props> = ({
  isOpen,
  onClose,
  isTeacherUnlocked = false
}) => {
  // Navigation & Filter state
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number>(0);
  const [selectedSubject, setSelectedSubject] = useState<'all' | 'Biology' | 'Chemistry' | 'Physics'>('all');
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [showFullMarkSchemeModal, setShowFullMarkSchemeModal] = useState<boolean>(false);

  // Student identification
  const [candidateName, setCandidateName] = useState<string>('');
  const [candidateNumber, setCandidateNumber] = useState<string>('');

  // User answers per part ID
  const [userTextAnswers, setUserTextAnswers] = useState<Record<string, string>>({});
  const [userChoiceAnswers, setUserChoiceAnswers] = useState<Record<string, string>>({});
  const [userMultiChoiceAnswers, setUserMultiChoiceAnswers] = useState<Record<string, string[]>>({});
  const [userClozeAnswers, setUserClozeAnswers] = useState<Record<string, string[]>>({});

  // Feedback & Mark Scheme visibility per part ID
  const [checkedParts, setCheckedParts] = useState<Record<string, boolean>>({});
  const [revealedMarksSchemes, setRevealedMarksSchemes] = useState<Record<string, boolean>>({});

  // Student self-awarded marks per part ID
  const [awardedMarks, setAwardedMarks] = useState<Record<string, number>>({});

  // Filtered questions
  const filteredQuestions = useMemo(() => {
    if (selectedSubject === 'all') return PAPER_4_MYE_REVIEW_QUESTIONS;
    return PAPER_4_MYE_REVIEW_QUESTIONS.filter(q => q.subject === selectedSubject);
  }, [selectedSubject]);

  const currentQuestion = filteredQuestions[activeQuestionIdx] || filteredQuestions[0];

  // Calculate total score and progress
  const totalPaperMarks = 80;
  const currentTotalScore = useMemo(() => {
    return Object.values(awardedMarks).reduce<number>((acc, curr) => acc + (Number(curr) || 0), 0);
  }, [awardedMarks]);

  const totalAnsweredCount = useMemo(() => {
    let count = 0;
    PAPER_4_MYE_REVIEW_QUESTIONS.forEach(q => {
      q.parts.forEach(p => {
        if (
          userTextAnswers[p.id] ||
          userChoiceAnswers[p.id] ||
          (userMultiChoiceAnswers[p.id] && userMultiChoiceAnswers[p.id].length > 0) ||
          (userClozeAnswers[p.id] && userClozeAnswers[p.id].some(Boolean))
        ) {
          count++;
        }
      });
    });
    return count;
  }, [userTextAnswers, userChoiceAnswers, userMultiChoiceAnswers, userClozeAnswers]);

  const totalPartsCount = useMemo(() => {
    return PAPER_4_MYE_REVIEW_QUESTIONS.reduce((acc, q) => acc + q.parts.length, 0);
  }, []);

  // Grade threshold calculation based on Cambridge 0653 Standards
  const calculatedGrade = useMemo(() => {
    const s = currentTotalScore;
    if (s >= 65) return { grade: 'A*', label: 'Distinction / Exceptional', color: 'text-purple-600 bg-purple-50 border-purple-200' };
    if (s >= 54) return { grade: 'A', label: 'Excellent', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' };
    if (s >= 44) return { grade: 'B', label: 'Very Good', color: 'text-teal-600 bg-teal-50 border-teal-200' };
    if (s >= 35) return { grade: 'C', label: 'Good (Credit Pass)', color: 'text-blue-600 bg-blue-50 border-blue-200' };
    if (s >= 28) return { grade: 'D', label: 'Satisfactory', color: 'text-amber-600 bg-amber-50 border-amber-200' };
    if (s >= 20) return { grade: 'E', label: 'Marginal Pass', color: 'text-orange-600 bg-orange-50 border-orange-200' };
    return { grade: 'Ungraded', label: 'Requires Revision', color: 'text-rose-600 bg-rose-50 border-rose-200' };
  }, [currentTotalScore]);

  // Handlers for inputs
  const handleTextChange = (partId: string, val: string) => {
    setUserTextAnswers(prev => ({ ...prev, [partId]: val }));
  };

  const handleChoiceChange = (partId: string, val: string) => {
    setUserChoiceAnswers(prev => ({ ...prev, [partId]: val }));
  };

  const handleMultiChoiceToggle = (partId: string, val: string) => {
    setUserMultiChoiceAnswers(prev => {
      const current = prev[partId] || [];
      const updated = current.includes(val) ? current.filter(x => x !== val) : [...current, val];
      return { ...prev, [partId]: updated };
    });
  };

  const handleClozeChange = (partId: string, index: number, val: string) => {
    setUserClozeAnswers(prev => {
      const current = [...(prev[partId] || [])];
      current[index] = val;
      return { ...prev, [partId]: current };
    });
  };

  const handleCheckAnswer = (part: QuestionPart) => {
    setCheckedParts(prev => ({ ...prev, [part.id]: true }));
    setRevealedMarksSchemes(prev => ({ ...prev, [part.id]: true }));

    // Auto-calculate suggested mark
    let autoMark = 0;
    if (part.type === 'choice') {
      if (userChoiceAnswers[part.id] === part.correctAnswer) {
        autoMark = part.marks;
      }
    } else if (part.type === 'number') {
      const trimmed = (userTextAnswers[part.id] || '').trim();
      if (trimmed === part.correctAnswer || (part.acceptableAnswers && part.acceptableAnswers.includes(trimmed))) {
        autoMark = part.marks;
      } else if (trimmed) {
        autoMark = Math.floor(part.marks / 2);
      }
    } else if (part.type === 'multi-choice') {
      const selected = userMultiChoiceAnswers[part.id] || [];
      const correctArr = Array.isArray(part.correctAnswer) ? part.correctAnswer : [part.correctAnswer];
      const correctMatches = selected.filter(s => correctArr.includes(s)).length;
      const incorrectMatches = selected.filter(s => !correctArr.includes(s)).length;
      autoMark = Math.max(0, Math.min(part.marks, correctMatches - incorrectMatches));
    } else if (part.type === 'cloze') {
      const answers = userClozeAnswers[part.id] || [];
      const correctArr = Array.isArray(part.correctAnswer) ? part.correctAnswer : [part.correctAnswer];
      let matches = 0;
      correctArr.forEach((c, i) => {
        if (normalizeSubscripts(answers[i] || '') === normalizeSubscripts(c)) {
          matches++;
        }
      });
      autoMark = Math.min(part.marks, matches);
    } else if (part.type === 'text') {
      const input = normalizeSubscripts(userTextAnswers[part.id] || '');
      if (part.acceptableAnswers && part.acceptableAnswers.some(a => input.includes(normalizeSubscripts(a)))) {
        autoMark = part.marks;
      } else if (input.length > 5) {
        autoMark = 1;
      }
    }

    if (awardedMarks[part.id] === undefined) {
      setAwardedMarks(prev => ({ ...prev, [part.id]: autoMark }));
    }

    if (autoMark === part.marks) {
      try {
        confetti({
          particleCount: 25,
          spread: 45,
          origin: { y: 0.8 }
        });
      } catch {
        // ignore
      }
    }
  };

  const handleToggleMarkScheme = (partId: string) => {
    setRevealedMarksSchemes(prev => ({ ...prev, [partId]: !prev[partId] }));
  };

  const handleSetAwardedMark = (partId: string, mark: number) => {
    setAwardedMarks(prev => ({ ...prev, [partId]: mark }));
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all your answers, checked feedback and self-awarded marks for this paper?')) {
      setUserTextAnswers({});
      setUserChoiceAnswers({});
      setUserMultiChoiceAnswers({});
      setUserClozeAnswers({});
      setCheckedParts({});
      setRevealedMarksSchemes({});
      setAwardedMarks({});
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex flex-col items-center p-2 sm:p-4">
      <div className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[96vh] overflow-hidden">
        
        {/* ================= HEADER BAR ================= */}
        <header className="bg-slate-900 text-white px-4 sm:px-6 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center font-black text-lg text-white shadow-md shadow-indigo-500/20">
              P4
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                  Cambridge IGCSE™ 0653/42 (MYE Review 1)
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  1 Hour 15 Minutes
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2 mt-0.5">
                Paper 4 MYE Review 1 &bull; Theory (Extended)
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Live Score Counter */}
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl px-3 py-1.5 flex items-center space-x-3">
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Score</div>
                <div className="text-sm font-black text-amber-400">
                  {currentTotalScore} <span className="text-xs font-normal text-slate-400">/ {totalPaperMarks}</span>
                </div>
              </div>
              <div className={`px-2 py-0.5 rounded text-xs font-black border ${calculatedGrade.color}`}>
                Grade {calculatedGrade.grade}
              </div>
            </div>

            {/* Full Mark Scheme Toggle Button */}
            <button
              onClick={() => setShowFullMarkSchemeModal(true)}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-sm"
              title="Open the complete official Cambridge mark scheme"
            >
              <BookmarkCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Official Mark Scheme</span>
            </button>

            {/* Print Button */}
            <button
              onClick={() => window.print()}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
              title="Print assessment paper"
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* Close Modal */}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white transition"
              title="Close Paper 4 MYE Review"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* ================= CONTROLS & SUB-HEADER ================= */}
        <div className="bg-slate-50 dark:bg-slate-850 px-4 sm:px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          
          {/* Candidate Info Input */}
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-300">Candidate:</span>
            <input
              type="text"
              placeholder="Your Name"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-36 sm:w-44"
            />
            <input
              type="text"
              placeholder="Candidate #"
              value={candidateNumber}
              onChange={(e) => setCandidateNumber(e.target.value)}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-24"
            />
          </div>

          {/* Subject Filter Pills */}
          <div className="flex items-center space-x-1.5 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-xl">
            {(['all', 'Biology', 'Chemistry', 'Physics'] as const).map(sub => (
              <button
                key={sub}
                onClick={() => {
                  setSelectedSubject(sub);
                  setActiveQuestionIdx(0);
                }}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition ${
                  selectedSubject === sub
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {sub === 'all' ? 'All (Q1–Q9)' : sub}
              </button>
            ))}
          </div>

          {/* View Mode Toggle & Reset */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-0.5">
              <button
                onClick={() => setViewMode('single')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                  viewMode === 'single' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Single Question
              </button>
              <button
                onClick={() => setViewMode('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                  viewMode === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Full Exam View
              </button>
            </div>

            <button
              onClick={handleResetAll}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:border-rose-300 transition"
              title="Reset all questions and responses"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ================= QUESTION SELECTOR TABS (for single view) ================= */}
        {viewMode === 'single' && (
          <div className="bg-slate-100 dark:bg-slate-900/50 px-4 sm:px-6 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 overflow-x-auto shrink-0">
            <div className="flex items-center space-x-1.5 min-w-max">
              {filteredQuestions.map((q, idx) => {
                const isSelected = idx === activeQuestionIdx;
                // Check how many parts answered in this question
                const answeredInQ = q.parts.filter(
                  p => userTextAnswers[p.id] || userChoiceAnswers[p.id] || (userMultiChoiceAnswers[p.id]?.length ?? 0) > 0 || userClozeAnswers[p.id]?.some(Boolean)
                ).length;
                const isComplete = answeredInQ === q.parts.length;

                return (
                  <button
                    key={q.questionNumber}
                    onClick={() => setActiveQuestionIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 ring-2 ring-indigo-400'
                        : isComplete
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>Q{q.questionNumber}</span>
                    <span className="text-[10px] opacity-75">({q.totalMarks}m)</span>
                    {isComplete && <Check className="w-3 h-3 text-emerald-500" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center space-x-1 text-slate-500 text-xs shrink-0">
              <button
                disabled={activeQuestionIdx === 0}
                onClick={() => setActiveQuestionIdx(prev => Math.max(0, prev - 1))}
                className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-1 font-bold">
                {activeQuestionIdx + 1} of {filteredQuestions.length}
              </span>
              <button
                disabled={activeQuestionIdx === filteredQuestions.length - 1}
                onClick={() => setActiveQuestionIdx(prev => Math.min(filteredQuestions.length - 1, prev + 1))}
                className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= MAIN SCROLLABLE CONTENT ================= */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-8 bg-slate-50/50 dark:bg-slate-950/40">
          
          {viewMode === 'single' ? (
            <QuestionBlock
              key={currentQuestion.questionNumber}
              question={currentQuestion}
              userTextAnswers={userTextAnswers}
              userChoiceAnswers={userChoiceAnswers}
              userMultiChoiceAnswers={userMultiChoiceAnswers}
              userClozeAnswers={userClozeAnswers}
              checkedParts={checkedParts}
              revealedMarksSchemes={revealedMarksSchemes}
              awardedMarks={awardedMarks}
              onTextChange={handleTextChange}
              onChoiceChange={handleChoiceChange}
              onMultiChoiceToggle={handleMultiChoiceToggle}
              onClozeChange={handleClozeChange}
              onCheckAnswer={handleCheckAnswer}
              onToggleMarkScheme={handleToggleMarkScheme}
              onSetAwardedMark={handleSetAwardedMark}
              isTeacherUnlocked={isTeacherUnlocked}
            />
          ) : (
            filteredQuestions.map(q => (
              <QuestionBlock
                key={q.questionNumber}
                question={q}
                userTextAnswers={userTextAnswers}
                userChoiceAnswers={userChoiceAnswers}
                userMultiChoiceAnswers={userMultiChoiceAnswers}
                userClozeAnswers={userClozeAnswers}
                checkedParts={checkedParts}
                revealedMarksSchemes={revealedMarksSchemes}
                awardedMarks={awardedMarks}
                onTextChange={handleTextChange}
                onChoiceChange={handleChoiceChange}
                onMultiChoiceToggle={handleMultiChoiceToggle}
                onClozeChange={handleClozeChange}
                onCheckAnswer={handleCheckAnswer}
                onToggleMarkScheme={handleToggleMarkScheme}
                onSetAwardedMark={handleSetAwardedMark}
                isTeacherUnlocked={isTeacherUnlocked}
              />
            ))
          )}

          {/* Bottom Completion Summary Card */}
          <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-indigo-700/50 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <h4 className="font-bold text-lg text-white">Paper 4 Performance Overview</h4>
              </div>
              <p className="text-xs text-slate-300 max-w-xl">
                Answered {totalAnsweredCount} of {totalPartsCount} question sections. Review your answers against the official Cambridge mark scheme criteria, record your self-assessment marks, and target Grade A*.
              </p>
            </div>

            <div className="flex items-center space-x-4 bg-slate-800/80 px-5 py-3 rounded-xl border border-slate-700/70 shrink-0">
              <div className="text-center">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Awarded</div>
                <div className="text-2xl font-black text-amber-400">
                  {currentTotalScore} <span className="text-sm font-semibold text-slate-400">/ 80</span>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-700" />
              <div className="text-center">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Projected Grade</div>
                <div className="text-xl font-black text-emerald-400">
                  {calculatedGrade.grade}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* ================= COMPLETE OFFICIAL MARK SCHEME MODAL ================= */}
        {showFullMarkSchemeModal && (
          <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <div className="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col overflow-hidden">
              <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <BookmarkCheck className="w-6 h-6 text-emerald-400" />
                  <div>
                    <h3 className="font-bold text-base text-white">Cambridge IGCSE™ 0653/32 (M/J 2026) Mark Scheme</h3>
                    <p className="text-xs text-slate-400">Official Examiner Instructions, Mark Breakdown & Guidance Notes (80 Marks)</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowFullMarkSchemeModal(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 text-slate-800 dark:text-slate-100">
                <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-3.5 text-xs text-amber-800 dark:text-amber-300 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    Examiner Guidance & Marking Principles:
                  </div>
                  <ul className="list-disc list-inside space-y-0.5 text-[11px] opacity-90 pl-1">
                    <li>Award marks positively; do not deduct marks for omissions or errors.</li>
                    <li>Whole marks only. Responses with unambiguous meaning are credited.</li>
                    <li>Follow the Cambridge "List Rule": when asked for 2 items, extra incorrect items negate correct ones.</li>
                    <li>Allow error carried forward (ECF) where indicated in multi-step physics calculations.</li>
                  </ul>
                </div>

                {PAPER_4_MYE_REVIEW_QUESTIONS.map(q => (
                  <div key={q.questionNumber} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
                    <div className="bg-slate-100 dark:bg-slate-800/80 px-4 py-2.5 font-bold text-xs flex items-center justify-between border-b border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded bg-indigo-600 text-white text-[10px]">Q{q.questionNumber}</span>
                        <span>{q.title}</span>
                        <span className="text-slate-500 font-normal">({q.subject})</span>
                      </div>
                      <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{q.totalMarks} Marks</span>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {q.parts.map(p => (
                        <div key={p.id} className="p-3.5 text-xs space-y-2 bg-white dark:bg-slate-900">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-indigo-700 dark:text-indigo-300">
                              Part {p.partLabel} {p.subLabel ? `(${p.subLabel})` : ''}
                            </span>
                            <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-black text-[10px] text-slate-700 dark:text-slate-300">
                              [{p.marks} mark{p.marks > 1 ? 's' : ''}]
                            </span>
                          </div>

                          <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 rounded-lg p-2.5 space-y-1">
                            <div className="font-bold text-emerald-900 dark:text-emerald-300 text-[11px]">
                              Mark Criteria / Model Answer:
                            </div>
                            <ul className="list-disc list-inside space-y-0.5 text-emerald-800 dark:text-emerald-200 text-xs">
                              {p.markScheme.criteria.map((c, idx) => (
                                <li key={idx}>{c}</li>
                              ))}
                            </ul>
                          </div>

                          {p.markScheme.guidance && (
                            <div className="text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-2 rounded border border-slate-200 dark:border-slate-700">
                              <span className="font-semibold text-slate-700 dark:text-slate-300">Examiner Notes: </span>
                              {p.markScheme.guidance}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// ==================== SINGLE QUESTION BLOCK COMPONENT ====================
interface QuestionBlockProps {
  question: PaperQuestion;
  userTextAnswers: Record<string, string>;
  userChoiceAnswers: Record<string, string>;
  userMultiChoiceAnswers: Record<string, string[]>;
  userClozeAnswers: Record<string, string[]>;
  checkedParts: Record<string, boolean>;
  revealedMarksSchemes: Record<string, boolean>;
  awardedMarks: Record<string, number>;
  onTextChange: (id: string, val: string) => void;
  onChoiceChange: (id: string, val: string) => void;
  onMultiChoiceToggle: (id: string, val: string) => void;
  onClozeChange: (id: string, idx: number, val: string) => void;
  onCheckAnswer: (part: QuestionPart) => void;
  onToggleMarkScheme: (id: string) => void;
  onSetAwardedMark: (id: string, mark: number) => void;
  isTeacherUnlocked: boolean;
}

const QuestionBlock: React.FC<QuestionBlockProps> = ({
  question,
  userTextAnswers,
  userChoiceAnswers,
  userMultiChoiceAnswers,
  userClozeAnswers,
  checkedParts,
  revealedMarksSchemes,
  awardedMarks,
  onTextChange,
  onChoiceChange,
  onMultiChoiceToggle,
  onClozeChange,
  onCheckAnswer,
  onToggleMarkScheme,
  onSetAwardedMark,
  isTeacherUnlocked
}) => {
  return (
    <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-6">
      
      {/* Question Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-black text-sm flex items-center justify-center shadow-sm">
            Q{question.questionNumber}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                question.subject === 'Biology'
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200'
                  : question.subject === 'Chemistry'
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200'
                  : 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200'
              }`}>
                {question.subject}
              </span>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {question.title}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {question.contextText}
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            [Total: {question.totalMarks} marks]
          </span>
        </div>
      </div>

      {/* Embedded Diagrams matching Paper 4 */}
      {renderDiagramForQuestion(question.questionNumber, userChoiceAnswers, onChoiceChange)}

      {/* Sub-Question Parts */}
      <div className="space-y-6 pt-2">
        {question.parts.map(part => {
          const isChecked = checkedParts[part.id];
          const isMarkSchemeRevealed = revealedMarksSchemes[part.id] || isTeacherUnlocked;
          const currentAwarded = awardedMarks[part.id] ?? 0;

          return (
            <div
              key={part.id}
              className={`rounded-xl p-4 sm:p-5 border transition-all ${
                isChecked
                  ? 'bg-slate-50/70 dark:bg-slate-850/50 border-slate-300 dark:border-slate-700'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              {/* Part Header & Mark allocation */}
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="flex items-start space-x-2">
                  <span className="font-bold text-indigo-700 dark:text-indigo-400 text-sm shrink-0">
                    {part.partLabel} {part.subLabel ? `(${part.subLabel})` : ''}
                  </span>
                  <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                    {part.questionText}
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                  [{part.marks} mark{part.marks > 1 ? 's' : ''}]
                </span>
              </div>

              {/* Input Component based on type */}
              <div className="my-3 pl-6">
                {/* 1. Single Choice Radio / Dropdown */}
                {part.type === 'choice' && part.options && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {part.options.map(opt => {
                      const isSelected = userChoiceAnswers[part.id] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onChoiceChange(part.id, opt)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold border transition text-left flex items-center justify-between ${
                            isSelected
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{opt}</span>
                          <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${isSelected ? 'border-white bg-indigo-500' : 'border-slate-400'}`}>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 2. Multi-Choice Selection */}
                {part.type === 'multi-choice' && part.options && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {part.options.map(opt => {
                      const selectedArr = userMultiChoiceAnswers[part.id] || [];
                      const isSelected = selectedArr.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onMultiChoiceToggle(part.id, opt)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border transition text-left flex items-center justify-between ${
                            isSelected
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{opt}</span>
                          <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${isSelected ? 'border-white bg-indigo-500' : 'border-slate-400'}`}>
                            {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 3. Number Calculation with Unit */}
                {part.type === 'number' && (
                  <div className="flex items-center space-x-2 max-w-xs">
                    <input
                      type="text"
                      placeholder="e.g. 5000"
                      value={userTextAnswers[part.id] || ''}
                      onChange={(e) => onTextChange(part.id, e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    {part.unit && (
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-400 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shrink-0">
                        {part.unit}
                      </span>
                    )}
                  </div>
                )}

                {/* 4. Cloze / Fill in blanks */}
                {part.type === 'cloze' && part.clozeParts && (
                  <div className="space-y-2.5 bg-slate-100/60 dark:bg-slate-800/40 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/60">
                    {part.clozeParts.map((cp, idx) => {
                      const selectedVal = (userClozeAnswers[part.id] || [])[idx] || '';
                      return (
                        <div key={idx} className="flex flex-wrap items-center gap-2 text-xs text-slate-800 dark:text-slate-200">
                          {cp.prefix && <span>{cp.prefix}</span>}
                          <select
                            value={selectedVal}
                            onChange={(e) => onClozeChange(part.id, idx, e.target.value)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-indigo-700 dark:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          >
                            <option value="">-- select --</option>
                            {cp.options.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                          {cp.suffix && <span>{cp.suffix}</span>}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* 5. Free Text Input / Structured explanation */}
                {part.type === 'text' && (
                  <div className="space-y-1.5">
                    <textarea
                      rows={2}
                      placeholder="Write your answer as you would in the Cambridge exam paper..."
                      value={userTextAnswers[part.id] || ''}
                      onChange={(e) => onTextChange(part.id, e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                )}

                {/* 6. Interactive label type (e.g. dot-and-cross diagram) */}
                {part.type === 'interactive-label' && (
                  <div className="bg-slate-100 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                    <p className="text-slate-700 dark:text-slate-300 font-semibold">
                      Click below to confirm your configuration of electron sharing:
                    </p>
                    <button
                      type="button"
                      onClick={() => onChoiceChange(part.id, part.correctAnswer as string)}
                      className={`px-3 py-2 rounded-lg font-bold text-xs border transition ${
                        userChoiceAnswers[part.id]
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300'
                      }`}
                    >
                      {userChoiceAnswers[part.id] ? '✓ 4 Shared Pairs of Outer-Shell Electrons Placed' : 'Place 4 Shared Electron Pairs (● ✕)'}
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons: Check Answer & View Mark Scheme */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 pl-6">
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => onCheckAnswer(part)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Check Answer & Feedback</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleMarkScheme(part.id)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center space-x-1 transition"
                  >
                    {isMarkSchemeRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{isMarkSchemeRevealed ? 'Hide Mark Scheme' : 'View Official Mark Scheme'}</span>
                  </button>
                </div>

                {/* Self-marking score selector */}
                <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">Award Mark:</span>
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: part.marks + 1 }).map((_, mIdx) => (
                      <button
                        key={mIdx}
                        type="button"
                        onClick={() => onSetAwardedMark(part.id, mIdx)}
                        className={`w-6 h-6 rounded-md font-black text-xs transition ${
                          currentAwarded === mIdx
                            ? 'bg-amber-500 text-slate-900 shadow-xs ring-2 ring-amber-300'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {mIdx}
                      </button>
                    ))}
                    <span className="text-[10px] text-slate-400">/ {part.marks}</span>
                  </div>
                </div>
              </div>

              {/* Revealable Official Mark Scheme Card */}
              {isMarkSchemeRevealed && (
                <div className="mt-3.5 p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300/80 dark:border-emerald-800/80 space-y-2 pl-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                      <BookmarkCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Official Cambridge Mark Scheme & Scoring Criteria
                    </span>
                    <span className="text-[10px] font-bold bg-emerald-200/60 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 px-2 py-0.5 rounded">
                      Allocated: {part.marks} Mark{part.marks > 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                      Target Marking Points:
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-emerald-950 dark:text-emerald-100">
                      {part.markScheme.criteria.map((cr, idx) => (
                        <li key={idx} className="leading-relaxed">{cr}</li>
                      ))}
                    </ul>
                  </div>

                  {part.markScheme.guidance && (
                    <div className="text-[11px] text-emerald-850 dark:text-emerald-300 bg-white/70 dark:bg-slate-900/60 p-2.5 rounded-lg border border-emerald-200 dark:border-emerald-800/50 mt-1">
                      <span className="font-bold text-emerald-900 dark:text-emerald-200">Examiner Instructions & Allowances: </span>
                      {part.markScheme.guidance}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
};

// ==================== HIGH-FIDELITY DIAGRAMS FOR PAPER 4 ====================
function renderDiagramForQuestion(
  qNum: number,
  userChoiceAnswers: Record<string, string>,
  onChoiceChange: (id: string, val: string) => void
) {
  switch (qNum) {
    case 1:
      // Figure 1.1: Human male reproductive system & Figure 1.2 STI bar graph
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Figure 1.1 */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 1.1: Human Male Reproductive System
            </div>
            <div className="relative bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-center">
              <svg viewBox="0 0 320 220" className="w-full max-w-xs h-auto select-none">
                {/* Bladder */}
                <ellipse cx="160" cy="50" rx="36" ry="24" fill="#fed7aa" stroke="#c2410c" strokeWidth="2" />
                <text x="160" y="54" textAnchor="middle" fontSize="10" fill="#9a3412" fontWeight="bold">Urinary Bladder</text>

                {/* Part A: Prostate gland / Seminal vesicle */}
                <ellipse cx="160" cy="88" rx="20" ry="14" fill="#fbcfe8" stroke="#be185d" strokeWidth="2" />
                <circle cx="160" cy="88" r="10" fill="#ec4899" />
                <text x="160" y="92" textAnchor="middle" fontSize="11" fill="#ffffff" fontWeight="black">A</text>

                {/* Part B: Sperm duct (vas deferens) */}
                <path d="M 120 170 C 90 120, 110 50, 150 78" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="4,2" />
                <circle cx="105" cy="115" r="10" fill="#3b82f6" />
                <text x="105" y="119" textAnchor="middle" fontSize="11" fill="#ffffff" fontWeight="black">B</text>

                {/* Part C: Penis / Urethra */}
                <path d="M 160 102 L 160 175" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
                <circle cx="185" cy="145" r="10" fill="#ef4444" />
                <text x="185" y="149" textAnchor="middle" fontSize="11" fill="#ffffff" fontWeight="black">C</text>

                {/* Part D: Scrotum */}
                <path d="M 90 150 C 90 200, 150 200, 150 150" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
                <circle cx="85" cy="180" r="10" fill="#eab308" />
                <text x="85" y="184" textAnchor="middle" fontSize="11" fill="#ffffff" fontWeight="black">D</text>

                {/* Part E: Testis */}
                <ellipse cx="120" cy="170" rx="16" ry="12" fill="#a7f3d0" stroke="#059669" strokeWidth="2" />
                <circle cx="120" cy="170" r="10" fill="#10b981" />
                <text x="120" y="174" textAnchor="middle" fontSize="11" fill="#ffffff" fontWeight="black">E</text>
              </svg>
            </div>
            <p className="text-[11px] text-slate-500 italic text-center">
              A: Gland producing seminal fluid &bull; B: Sperm duct &bull; C: Penis/Urethra &bull; D: Scrotum &bull; E: Testis
            </p>
          </div>

          {/* Figure 1.2 */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 1.2: Percentage of population with STI by age group
            </div>
            <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-center">
              <svg viewBox="0 0 320 220" className="w-full max-w-xs h-auto select-none">
                {/* Y-axis grid and labels */}
                <line x1="45" y1="20" x2="45" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
                <line x1="45" y1="180" x2="310" y2="180" stroke="#94a3b8" strokeWidth="1.5" />

                {[0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((val, idx) => {
                  const y = 180 - (val / 3.0) * 155;
                  return (
                    <g key={idx}>
                      <line x1="40" y1={y} x2="310" y2={y} stroke="#f1f5f9" strokeWidth="1" />
                      <text x="36" y={y + 3} textAnchor="end" fontSize="9" fill="#64748b">{val.toFixed(1)}</text>
                    </g>
                  );
                })}
                <text x="15" y="100" textAnchor="middle" fontSize="9" fill="#475569" transform="rotate(-90 15 100)" fontWeight="bold">
                  % of Population
                </text>

                {/* Bars */}
                {/* <20: 1.5% */}
                <rect x="60" y={180 - (1.5 / 3.0) * 155} width="36" height={(1.5 / 3.0) * 155} fill="#6366f1" rx="2" />
                <text x="78" y="195" textAnchor="middle" fontSize="8" fill="#475569">&lt; 20</text>
                <text x="78" y={180 - (1.5 / 3.0) * 155 - 4} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4338ca">1.5%</text>

                {/* 20-24: 2.5% PEAK */}
                <rect x="110" y={180 - (2.5 / 3.0) * 155} width="36" height={(2.5 / 3.0) * 155} fill="#4f46e5" rx="2" />
                <text x="128" y="195" textAnchor="middle" fontSize="8" fill="#475569">20–24</text>
                <text x="128" y={180 - (2.5 / 3.0) * 155 - 4} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3730a3">2.5%</text>

                {/* 25-29: 1.7% */}
                <rect x="160" y={180 - (1.7 / 3.0) * 155} width="36" height={(1.7 / 3.0) * 155} fill="#6366f1" rx="2" />
                <text x="178" y="195" textAnchor="middle" fontSize="8" fill="#475569">25–29</text>
                <text x="178" y={180 - (1.7 / 3.0) * 155 - 4} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4338ca">1.7%</text>

                {/* 30-39: 0.9% */}
                <rect x="210" y={180 - (0.9 / 3.0) * 155} width="36" height={(0.9 / 3.0) * 155} fill="#818cf8" rx="2" />
                <text x="228" y="195" textAnchor="middle" fontSize="8" fill="#475569">30–39</text>
                <text x="228" y={180 - (0.9 / 3.0) * 155 - 4} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4338ca">0.9%</text>

                {/* 40+: 0.1% */}
                <rect x="260" y={180 - (0.1 / 3.0) * 155} width="36" height={(0.1 / 3.0) * 155} fill="#a5b4fc" rx="2" />
                <text x="278" y="195" textAnchor="middle" fontSize="8" fill="#475569">40+</text>
                <text x="278" y={180 - (0.1 / 3.0) * 155 - 4} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4338ca">0.1%</text>

                <text x="180" y="212" textAnchor="middle" fontSize="9" fill="#475569" fontWeight="bold">Age group / years</text>
              </svg>
            </div>
            <p className="text-[11px] text-slate-500 italic text-center">
              Clear peak at 20–24 years (2.5%), lowest at 40+ years (0.1%).
            </p>
          </div>
        </div>
      );

    case 2:
      // Figure 2.1: Red blood cell & Figure 2.2 Heart with coronary artery
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Figure 2.1: Red blood cell */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 2.1: Microscopic image of a red blood cell
            </div>
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center">
              <svg viewBox="0 0 200 180" className="w-48 h-auto select-none">
                {/* Red blood cell disc */}
                <circle cx="100" cy="90" r="60" fill="#ef4444" opacity="0.85" />
                <circle cx="100" cy="90" r="32" fill="#b91c1c" opacity="0.75" />
                {/* Diameter caliper line */}
                <line x1="40" y1="90" x2="160" y2="90" stroke="#ffffff" strokeWidth="2" strokeDasharray="3,3" />
                <circle cx="40" cy="90" r="3" fill="#ffffff" />
                <circle cx="160" cy="90" r="3" fill="#ffffff" />
                <text x="100" y="80" textAnchor="middle" fontSize="12" fill="#ffffff" fontWeight="black">Image: 40 mm</text>
              </svg>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-2 text-center">
                Actual diameter = <strong className="text-indigo-600">0.008 mm</strong>. Image diameter = <strong className="text-indigo-600">40 mm</strong>.
              </div>
            </div>
          </div>

          {/* Figure 2.2: Human Heart with clickable Coronary Artery */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 2.2: Drawing of the Human Heart
            </div>
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center">
              <svg viewBox="0 0 240 200" className="w-56 h-auto select-none">
                {/* Heart muscle outline */}
                <path d="M 80 70 C 50 30, 40 100, 120 180 C 200 100, 190 30, 160 70 Z" fill="#f87171" stroke="#b91c1c" strokeWidth="3" />
                {/* Great vessels */}
                <rect x="95" y="15" width="20" height="40" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2" rx="4" />
                <text x="105" y="32" textAnchor="middle" fontSize="8" fill="#1e3a8a" fontWeight="bold">Vena Cava</text>
                <rect x="125" y="10" width="22" height="48" fill="#f87171" stroke="#b91c1c" strokeWidth="2" rx="4" />
                <text x="136" y="28" textAnchor="middle" fontSize="8" fill="#7f1d1d" fontWeight="bold">Aorta</text>

                {/* Branching Coronary Arteries on heart muscle */}
                <path d="M 125 70 Q 115 110, 95 140 M 115 105 Q 135 125, 130 155" fill="none" stroke="#7f1d1d" strokeWidth="3.5" strokeLinecap="round" />
                
                {/* Label Pin C */}
                <circle cx="112" cy="112" r="12" fill="#dc2626" stroke="#ffffff" strokeWidth="2" className="animate-pulse" />
                <text x="112" y="116" textAnchor="middle" fontSize="12" fill="#ffffff" fontWeight="black">C</text>
              </svg>
              <p className="text-[11px] text-slate-500 text-center mt-1">
                Pin <strong>C</strong> identifies the <strong>coronary artery</strong> supplying cardiac muscle with oxygenated blood.
              </p>
            </div>
          </div>
        </div>
      );

    case 3:
      // Figure 3.1: Root section & Figure 3.2: Photosynthesis bubbling apparatus
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Figure 3.1: Root section */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 3.1: Diagram of a Root Section
            </div>
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center">
              <svg viewBox="0 0 220 180" className="w-52 h-auto select-none">
                {/* Epidermis and root hair cell */}
                <circle cx="110" cy="90" r="70" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
                {/* Root hair extending left */}
                <path d="M 40 90 L 10 90 C 8 85, 8 95, 10 95 L 40 95 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
                <text x="25" y="80" textAnchor="middle" fontSize="9" fill="#334155" fontWeight="bold">Root hair</text>

                {/* Cortex cells */}
                <circle cx="110" cy="90" r="45" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
                <text x="110" y="55" textAnchor="middle" fontSize="9" fill="#64748b">Cortex</text>

                {/* Central vascular bundle and Xylem 'X' cross (T) */}
                <circle cx="110" cy="90" r="22" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
                <path d="M 98 78 L 122 102 M 122 78 L 98 102" stroke="#4338ca" strokeWidth="5" strokeLinecap="round" />
                <circle cx="110" cy="90" r="9" fill="#4f46e5" />
                <text x="110" y="93.5" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="black">T</text>
              </svg>
              <p className="text-[11px] text-slate-500 text-center mt-1">
                Central 'X' bundle labelled <strong>T</strong> is the <strong>xylem</strong> (transports water and mineral ions, provides support).
              </p>
            </div>
          </div>

          {/* Figure 3.2: Photosynthesis gas bubbles apparatus */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 3.2: Apparatus measuring rate of photosynthesis
            </div>
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center">
              <svg viewBox="0 0 240 180" className="w-56 h-auto select-none">
                {/* Beaker with water */}
                <rect x="50" y="40" width="120" height="130" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" rx="4" />
                <line x1="50" y1="55" x2="170" y2="55" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4,2" />
                <text x="65" y="70" fontSize="8" fill="#1e40af">water</text>

                {/* Inverted funnel */}
                <polygon points="75,150 145,150 115,100 105,100" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
                {/* Aquatic plant (Elodea) */}
                <path d="M 100 150 Q 110 120, 110 135 Q 120 120, 115 150" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
                <text x="110" y="165" textAnchor="middle" fontSize="8" fill="#15803d" fontWeight="bold">plant</text>

                {/* Inverted test tube */}
                <rect x="103" y="25" width="14" height="75" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" rx="3" />
                {/* Collected gas */}
                <rect x="104" y="26" width="12" height="20" fill="#fef08a" opacity="0.8" />
                <text x="110" y="38" textAnchor="middle" fontSize="7" fill="#854d0e" fontWeight="bold">O₂ Gas</text>

                {/* Bubbles */}
                <circle cx="110" cy="55" r="2.5" fill="#38bdf8" />
                <circle cx="108" cy="70" r="2" fill="#38bdf8" />
                <circle cx="112" cy="85" r="3" fill="#38bdf8" />
                <text x="128" y="75" fontSize="8" fill="#0284c7">gas bubbles</text>

                {/* Lamp */}
                <circle cx="210" cy="90" r="18" fill="#fef08a" stroke="#eab308" strokeWidth="2" />
                <path d="M 195 90 L 175 90 M 198 80 L 180 70 M 198 100 L 180 110" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="210" y="120" textAnchor="middle" fontSize="8" fill="#b45309" fontWeight="bold">Lamp</text>
              </svg>
              <p className="text-[11px] text-slate-500 text-center mt-1">
                Gas collected is <strong>oxygen</strong>; rate decreases when the lamp is switched off because light energy is required.
              </p>
            </div>
          </div>
        </div>
      );

    case 5:
      // Figure 5.1: Methane dot-and-cross diagram
      return (
        <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
            Figure 5.1: Dot-and-Cross Covalent Bonding Configuration for Methane (CH₄)
          </div>
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center">
            <svg viewBox="0 0 280 220" className="w-64 h-auto select-none">
              {/* Central Carbon outer shell */}
              <circle cx="140" cy="110" r="48" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
              <text x="140" y="115" textAnchor="middle" fontSize="16" fill="#1d4ed8" fontWeight="black">C</text>

              {/* Top Hydrogen shell */}
              <circle cx="140" cy="50" r="30" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="140" y="35" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="black">H</text>
              {/* Top pair: ● ✕ */}
              <circle cx="136" cy="68" r="3" fill="#ef4444" />
              <text x="144" y="71" fontSize="11" fill="#2563eb" fontWeight="black">✕</text>

              {/* Bottom Hydrogen shell */}
              <circle cx="140" cy="170" r="30" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="140" y="195" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="black">H</text>
              {/* Bottom pair: ● ✕ */}
              <circle cx="136" cy="152" r="3" fill="#ef4444" />
              <text x="144" y="155" fontSize="11" fill="#2563eb" fontWeight="black">✕</text>

              {/* Left Hydrogen shell */}
              <circle cx="80" cy="110" r="30" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="65" y="115" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="black">H</text>
              {/* Left pair: ● ✕ */}
              <circle cx="98" cy="106" r="3" fill="#ef4444" />
              <text x="96" y="118" fontSize="11" fill="#2563eb" fontWeight="black">✕</text>

              {/* Right Hydrogen shell */}
              <circle cx="200" cy="110" r="30" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="215" y="115" textAnchor="middle" fontSize="14" fill="#475569" fontWeight="black">H</text>
              {/* Right pair: ● ✕ */}
              <circle cx="182" cy="106" r="3" fill="#ef4444" />
              <text x="180" y="118" fontSize="11" fill="#2563eb" fontWeight="black">✕</text>
            </svg>
            <p className="text-[11px] text-slate-500 text-center mt-1">
              Carbon shares 4 single covalent pairs (one with each hydrogen atom), completing octet (8 outer electrons) and duet (2 for each H).
            </p>
          </div>
        </div>
      );

    case 7:
      // Figure 7.1: Distance-time graph & Figure 7.2 Bicycle push
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Figure 7.1: Distance-time graph */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 7.1: Distance–Time Graph for the Student's Journey
            </div>
            <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-center">
              <svg viewBox="0 0 320 220" className="w-full max-w-xs h-auto select-none">
                {/* Axes */}
                <line x1="45" y1="20" x2="45" y2="180" stroke="#64748b" strokeWidth="1.5" />
                <line x1="45" y1="180" x2="310" y2="180" stroke="#64748b" strokeWidth="1.5" />

                {/* Y-axis (distance / m) */}
                {[0, 500, 1000, 1500, 2000, 2500].map((dVal, idx) => {
                  const y = 180 - (dVal / 2500) * 155;
                  return (
                    <g key={idx}>
                      <line x1="45" y1={y} x2="310" y2={y} stroke="#f1f5f9" strokeWidth="1" />
                      <text x="38" y={y + 3} textAnchor="end" fontSize="8" fill="#64748b">{dVal}</text>
                    </g>
                  );
                })}
                <text x="14" y="90" textAnchor="middle" fontSize="9" fill="#475569" transform="rotate(-90 14 90)" fontWeight="bold">
                  Distance / m
                </text>

                {/* X-axis (time / min) */}
                {[0, 5, 10, 15, 20, 25, 30].map((tVal, idx) => {
                  const x = 45 + (tVal / 30) * 255;
                  return (
                    <g key={idx}>
                      <line x1={x} y1="20" x2={x} y2="180" stroke="#f1f5f9" strokeWidth="1" />
                      <text x={x} y="195" textAnchor="middle" fontSize="8" fill="#64748b">{tVal}</text>
                    </g>
                  );
                })}
                <text x="175" y="210" textAnchor="middle" fontSize="9" fill="#475569" fontWeight="bold">
                  Time / min
                </text>

                {/* Journey Line:
                    0 to 10 min: from (0, 0) to (10 min, 1100 m)
                    10 to 15 min: flat stationary from (10 min, 1100 m) to (15 min, 1100 m)
                    15 to 30 min: climbing from (15 min, 1100 m) to (30 min, 2400 m)
                */}
                {(() => {
                  const x0 = 45;
                  const y0 = 180;
                  const x1 = 45 + (10 / 30) * 255; // 130
                  const y1 = 180 - (1100 / 2500) * 155; // 111.8
                  const x2 = 45 + (15 / 30) * 255; // 172.5
                  const y2 = y1;
                  const x3 = 45 + (30 / 30) * 255; // 300
                  const y3 = 180 - (2400 / 2500) * 155; // 31.2

                  return (
                    <>
                      <polyline
                        points={`${x0},${y0} ${x1},${y1} ${x2},${y2} ${x3},${y3}`}
                        fill="none"
                        stroke="#4f46e5"
                        strokeWidth="2.5"
                      />
                      {/* Highlight stationary section */}
                      <circle cx={x1} cy={y1} r="3" fill="#ef4444" />
                      <circle cx={x2} cy={y2} r="3" fill="#ef4444" />
                      <text x="151" y={y1 - 6} textAnchor="middle" fontSize="8" fill="#dc2626" fontWeight="bold">Stationary (1100 m)</text>
                      <circle cx={x3} cy={y3} r="3" fill="#10b981" />
                      <text x={x3 - 8} y={y3 - 4} textAnchor="end" fontSize="8" fill="#059669" fontWeight="bold">2400 m</text>
                    </>
                  );
                })()}
              </svg>
            </div>
            <p className="text-[11px] text-slate-500 italic text-center">
              Flat line = at rest. Between 15–30 min: d = 2400 - 1100 = 1300 m; t = 15 min = 900 s; speed = 1.4 m/s.
            </p>
          </div>

          {/* Figure 7.2: Bicycle pushed on road */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 7.2: Student Pushing a Bicycle Along a Road
            </div>
            <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center">
              <svg viewBox="0 0 240 180" className="w-56 h-auto select-none">
                {/* Road surface */}
                <line x1="20" y1="150" x2="220" y2="150" stroke="#475569" strokeWidth="3" />
                <line x1="20" y1="156" x2="220" y2="156" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="6,4" />

                {/* Bicycle wheels */}
                <circle cx="65" cy="125" r="24" fill="none" stroke="#2563eb" strokeWidth="2" />
                <circle cx="165" cy="125" r="24" fill="none" stroke="#2563eb" strokeWidth="2" />
                {/* Frame */}
                <polyline points="65,125 105,125 140,85 105,85 65,125 105,85 165,125" fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
                <line x1="140" y1="85" x2="165" y2="125" stroke="#1d4ed8" strokeWidth="2.5" />

                {/* Force arrows: Forward push vs Friction */}
                <line x1="120" y1="65" x2="160" y2="65" stroke="#16a34a" strokeWidth="2.5" markerEnd="url(#arrow-green)" />
                <text x="140" y="58" textAnchor="middle" fontSize="8" fill="#15803d" fontWeight="bold">Forward Force</text>

                <line x1="110" y1="150" x2="60" y2="150" stroke="#dc2626" strokeWidth="2.5" />
                <text x="85" y="165" textAnchor="middle" fontSize="8" fill="#b91c1c" fontWeight="bold">Friction (Resisting Force)</text>
              </svg>
              <p className="text-[11px] text-slate-500 text-center mt-1">
                Zero resultant force means the bicycle moves at <strong>constant speed</strong> in a <strong>straight line</strong>.
              </p>
            </div>
          </div>
        </div>
      );

    case 9:
      // Figure 9.1: Converging lens & Figure 9.2: Inverted image
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Figure 9.1: Thin converging lens */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 9.1: Thin Converging Lens Ray Action
            </div>
            <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-center">
              <svg viewBox="0 0 300 180" className="w-full max-w-xs h-auto select-none">
                {/* Principal axis */}
                <line x1="20" y1="90" x2="280" y2="90" stroke="#334155" strokeWidth="1.5" strokeDasharray="4,3" />
                <text x="35" y="80" fontSize="8" fill="#475569" fontWeight="bold">Principal Axis</text>

                {/* Converging lens */}
                <path d="M 120 30 Q 130 90, 120 150 Q 110 90, 120 30" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />

                {/* Parallel rays converging to focal point F */}
                <line x1="30" y1="55" x2="120" y2="55" stroke="#ef4444" strokeWidth="1.5" />
                <line x1="120" y1="55" x2="220" y2="90" stroke="#ef4444" strokeWidth="1.5" />

                <line x1="30" y1="125" x2="120" y2="125" stroke="#ef4444" strokeWidth="1.5" />
                <line x1="120" y1="125" x2="220" y2="90" stroke="#ef4444" strokeWidth="1.5" />

                {/* Principal Focus */}
                <circle cx="220" cy="90" r="4" fill="#dc2626" />
                <text x="220" y="78" textAnchor="middle" fontSize="8" fill="#b91c1c" fontWeight="bold">Principal Focus (F)</text>

                {/* Focal length bracket */}
                <line x1="120" y1="140" x2="220" y2="140" stroke="#2563eb" strokeWidth="1.5" />
                <line x1="120" y1="135" x2="120" y2="145" stroke="#2563eb" strokeWidth="1.5" />
                <line x1="220" y1="135" x2="220" y2="145" stroke="#2563eb" strokeWidth="1.5" />
                <text x="170" y="155" textAnchor="middle" fontSize="8" fill="#1d4ed8" fontWeight="bold">Focal Length (f)</text>
              </svg>
            </div>
            <p className="text-[11px] text-slate-500 italic text-center">
              Parallel rays refract through the lens and meet at the <strong>principal focus</strong>. Distance from lens is <strong>focal length</strong>.
            </p>
          </div>

          {/* Figure 9.2: Object, lens, and real inverted diminished image */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Figure 9.2: Real Image Formation by Converging Lens
            </div>
            <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-center">
              <svg viewBox="0 0 300 180" className="w-full max-w-xs h-auto select-none">
                {/* Principal axis */}
                <line x1="20" y1="90" x2="280" y2="90" stroke="#475569" strokeWidth="1.5" />

                {/* Lens */}
                <path d="M 140 30 Q 148 90, 140 150 Q 132 90, 140 30" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />

                {/* Object arrow (upright, height 40) */}
                <line x1="60" y1="90" x2="60" y2="45" stroke="#16a34a" strokeWidth="3" />
                <polygon points="56,52 64,52 60,42" fill="#16a34a" />
                <text x="60" y="36" textAnchor="middle" fontSize="9" fill="#15803d" fontWeight="bold">Object</text>

                {/* Image arrow (inverted, diminished, height 22) */}
                <line x1="230" y1="90" x2="230" y2="115" stroke="#dc2626" strokeWidth="3" />
                <polygon points="226,108 234,108 230,118" fill="#dc2626" />
                <text x="230" y="132" textAnchor="middle" fontSize="9" fill="#b91c1c" fontWeight="bold">Image</text>

                {/* Ray 1: Parallel then through focus */}
                <line x1="60" y1="45" x2="140" y2="45" stroke="#ea580c" strokeWidth="1.5" />
                <line x1="140" y1="45" x2="230" y2="115" stroke="#ea580c" strokeWidth="1.5" />

                {/* Ray 2: Straight through optical center */}
                <line x1="60" y1="45" x2="230" y2="115" stroke="#2563eb" strokeWidth="1.5" />
              </svg>
            </div>
            <p className="text-[11px] text-slate-500 italic text-center">
              Image characteristics: <strong>diminished</strong> (smaller than object) and <strong>inverted</strong> (upside-down).
            </p>
          </div>
        </div>
      );

    default:
      return null;
  }
}
