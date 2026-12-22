import React, { useState, useMemo } from 'react';
import {
  CheckCircle2, XCircle, Award, BookmarkCheck, RotateCcw, Clock,
  Table2, ChevronLeft, ChevronRight, Sparkles, BookOpen, Check, Eye, X, HelpCircle, Send, Lock, Unlock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  PAPER_2_MYE_MOCK_INFO,
  PAPER_2_MYE_MOCK_QUESTIONS,
  Paper2Question
} from '../data/paper2MyeMockData';
import { MockAnswerPasswordModal } from './MockAnswerPasswordModal';

interface Props {
  isTeacherUnlocked?: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const Paper2MyeMockTest: React.FC<Props> = ({ isTeacherUnlocked = false }) => {
  // Interactive state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [subjectFilter, setSubjectFilter] = useState<'all' | 'Biology' | 'Chemistry' | 'Physics'>('all');
  const [viewMode, setViewMode] = useState<'all' | 'single'>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Modals & Toggles
  const [showMarkSchemeModal, setShowMarkSchemeModal] = useState<boolean>(false);
  const [showPeriodicTableModal, setShowPeriodicTableModal] = useState<boolean>(false);
  const [revealAllAnswers, setRevealAllAnswers] = useState<boolean>(false);

  // Answer-reveal Password Lock (kenji040912)
  const [isAnswerUnlocked, setIsAnswerUnlocked] = useState<boolean>(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState<boolean>(false);
  const [pendingUnlockAction, setPendingUnlockAction] = useState<'markScheme' | 'revealAll' | 'unlockScore' | null>(null);

  // Candidate Metadata
  const [candidateName, setCandidateName] = useState<string>('');
  const [candidateNumber, setCandidateNumber] = useState<string>('');

  // Filtered Questions
  const filteredQuestions = useMemo(() => {
    if (subjectFilter === 'all') return PAPER_2_MYE_MOCK_QUESTIONS;
    return PAPER_2_MYE_MOCK_QUESTIONS.filter((q) => q.subject === subjectFilter);
  }, [subjectFilter]);

  // Score calculation
  const scoreSummary = useMemo(() => {
    let totalCorrect = 0;
    let totalAnswered = 0;
    const bySubject = {
      Biology: { correct: 0, answered: 0, total: 0 },
      Chemistry: { correct: 0, answered: 0, total: 0 },
      Physics: { correct: 0, answered: 0, total: 0 }
    };

    PAPER_2_MYE_MOCK_QUESTIONS.forEach((q) => {
      bySubject[q.subject].total += 1;
      const picked = selectedAnswers[q.number];
      if (picked !== undefined) {
        totalAnswered += 1;
        bySubject[q.subject].answered += 1;
        if (picked === q.correctAnswer) {
          totalCorrect += 1;
          bySubject[q.subject].correct += 1;
        }
      }
    });

    const pct = Math.round((totalCorrect / PAPER_2_MYE_MOCK_QUESTIONS.length) * 100);
    return { totalCorrect, totalAnswered, total: PAPER_2_MYE_MOCK_QUESTIONS.length, pct, bySubject };
  }, [selectedAnswers]);

  const requestAnswerUnlock = (action: 'markScheme' | 'revealAll' | 'unlockScore') => {
    setPendingUnlockAction(action);
    setIsPasswordModalOpen(true);
  };

  const handlePasswordSuccess = () => {
    setIsAnswerUnlocked(true);
    if (pendingUnlockAction === 'markScheme') {
      setShowMarkSchemeModal(true);
    } else if (pendingUnlockAction === 'revealAll') {
      setRevealAllAnswers(true);
    }
    setPendingUnlockAction(null);
  };

  const handleOpenMarkScheme = () => {
    if (!isAnswerUnlocked) {
      requestAnswerUnlock('markScheme');
      return;
    }
    setShowMarkSchemeModal(true);
  };

  const handleToggleRevealAll = () => {
    if (!isAnswerUnlocked) {
      requestAnswerUnlock('revealAll');
      return;
    }
    setRevealAllAnswers((prev) => !prev);
  };

  const handleSelectOption = (question: Paper2Question, optionIndex: number) => {
    // Before password unlock: record/update student selection cleanly without leaking answer key
    if (!isAnswerUnlocked) {
      setSelectedAnswers((prev) => ({ ...prev, [question.number]: optionIndex }));
      return;
    }

    // Once unlocked: single-attempt review with instant feedback
    if (selectedAnswers[question.number] !== undefined) return;

    setSelectedAnswers((prev) => ({ ...prev, [question.number]: optionIndex }));

    if (optionIndex === question.correctAnswer) {
      try {
        confetti({
          particleCount: 28,
          spread: 50,
          origin: { y: 0.78 }
        });
      } catch {
        // ignore if confetti fails in headless browser
      }
    }
  };

  const handleReset = () => {
    if (Object.keys(selectedAnswers).length === 0) return;
    if (window.confirm('Reset all 40 answers for the Paper 2 MYE Mock Test?')) {
      setSelectedAnswers({});
      setRevealAllAnswers(false);
      setCurrentIndex(0);
    }
  };

  const currentQuestion = filteredQuestions[currentIndex] || filteredQuestions[0];

  return (
    <div className="space-y-6">
      {/* ================= TOP EXAM HEADER BANNER ================= */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-lg border border-indigo-800/50 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                {PAPER_2_MYE_MOCK_INFO.school} &bull; {PAPER_2_MYE_MOCK_INFO.paperCode}
              </span>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {PAPER_2_MYE_MOCK_INFO.duration}
              </span>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                {PAPER_2_MYE_MOCK_INFO.totalMarks} Multiple Choice Questions
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              paper 2 MYE mock test
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl">
              {PAPER_2_MYE_MOCK_INFO.level} Combined Science Paper 2. Select an answer for any question to see instant Mark Scheme feedback and a step-by-step explanation.
            </p>
          </div>

          {/* Live Score Pill & Action Tools */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-2 flex items-center space-x-3">
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400">Your Score</div>
                {isAnswerUnlocked ? (
                  <div className="text-lg font-black text-amber-400 leading-tight">
                    {scoreSummary.totalCorrect}{' '}
                    <span className="text-xs font-semibold text-slate-400">/ {scoreSummary.total}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => requestAnswerUnlock('unlockScore')}
                    className="text-xs font-black text-amber-300 hover:text-amber-200 flex items-center gap-1 pt-0.5 cursor-pointer"
                    title="Enter password to reveal score & answers"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Locked</span>
                  </button>
                )}
              </div>
              <div className="h-8 w-px bg-slate-700" />
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400">Answered</div>
                <div className="text-sm font-bold text-cyan-300 leading-tight">
                  {scoreSummary.totalAnswered}/{scoreSummary.total} ({Math.round((scoreSummary.totalAnswered / scoreSummary.total) * 100)}%)
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowPeriodicTableModal(true)}
              className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-xs cursor-pointer"
            >
              <Table2 className="w-4 h-4" />
              <span>Periodic Table</span>
            </button>

            <button
              type="button"
              onClick={handleOpenMarkScheme}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-xs cursor-pointer"
              title={isAnswerUnlocked ? 'Open Official Mark Scheme' : 'Password required to open Official Mark Scheme'}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>Mark Scheme</span>
              {!isAnswerUnlocked && <Lock className="w-3 h-3 text-emerald-200" />}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white border border-slate-700 font-bold text-xs flex items-center space-x-1 transition cursor-pointer"
              title="Reset all answers"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Candidate details + Subject breakdown bar */}
        <div className="pt-4 border-t border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center flex-wrap gap-2">
            <span className="text-slate-400 font-semibold">Candidate:</span>
            <input
              type="text"
              placeholder="Student Name"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-400 w-40"
            />
            <input
              type="text"
              placeholder="Candidate #"
              value={candidateNumber}
              onChange={(e) => setCandidateNumber(e.target.value)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-400 w-24"
            />
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">
              Biology: {isAnswerUnlocked ? `${scoreSummary.bySubject.Biology.correct}/${scoreSummary.bySubject.Biology.total}` : `${scoreSummary.bySubject.Biology.answered}/${scoreSummary.bySubject.Biology.total} done`}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-300 font-semibold">
              Chemistry: {isAnswerUnlocked ? `${scoreSummary.bySubject.Chemistry.correct}/${scoreSummary.bySubject.Chemistry.total}` : `${scoreSummary.bySubject.Chemistry.answered}/${scoreSummary.bySubject.Chemistry.total} done`}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-semibold">
              Physics: {isAnswerUnlocked ? `${scoreSummary.bySubject.Physics.correct}/${scoreSummary.bySubject.Physics.total}` : `${scoreSummary.bySubject.Physics.answered}/${scoreSummary.bySubject.Physics.total} done`}
            </span>
          </div>
        </div>
      </div>

      {/* ================= CONTROLS & NAVIGATION BAR ================= */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Subject Filter */}
        <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          {(['all', 'Biology', 'Chemistry', 'Physics'] as const).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => {
                setSubjectFilter(sub);
                setCurrentIndex(0);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition cursor-pointer ${
                subjectFilter === sub
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {sub === 'all' ? `All Questions (${PAPER_2_MYE_MOCK_QUESTIONS.length})` : sub}
            </button>
          ))}
        </div>

        {/* View Mode & Teacher/Student Review Toggle */}
        <div className="flex items-center flex-wrap gap-2">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Full Paper View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              One-by-One Focus
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleRevealAll}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer ${
              isAnswerUnlocked && revealAllAnswers
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100'
            }`}
          >
            {isAnswerUnlocked ? <Eye className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            <span>
              {!isAnswerUnlocked
                ? 'Reveal Answers (Password)'
                : revealAllAnswers
                ? 'Hide Review Keys'
                : 'Reveal All Reviews'}
            </span>
          </button>

          {isAnswerUnlocked && (
            <button
              type="button"
              onClick={() => {
                setIsAnswerUnlocked(false);
                setRevealAllAnswers(false);
                setShowMarkSchemeModal(false);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-600 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center space-x-1 transition cursor-pointer"
              title="Lock answers again"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Lock</span>
            </button>
          )}
        </div>
      </div>

      {/* ================= QUICK QUESTION NUMBER NAVIGATOR ================= */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-1.5 overflow-x-auto">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-1 shrink-0">
          Jump to:
        </span>
        {filteredQuestions.map((q, idx) => {
          const picked = selectedAnswers[q.number];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctAnswer;
          const isCurrent = viewMode === 'single' && currentIndex === idx;

          let btnClass =
            'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200';
          if (isAnswered) {
            if (isAnswerUnlocked) {
              btnClass = isCorrect
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-400'
                : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-400';
            } else {
              btnClass =
                'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border-indigo-400';
            }
          }
          if (isCurrent) {
            btnClass += ' ring-2 ring-indigo-500 font-black';
          }

          return (
            <button
              key={q.number}
              type="button"
              onClick={() => {
                if (viewMode === 'single') {
                  setCurrentIndex(idx);
                } else {
                  document.getElementById(`p2-q-${q.number}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className={`w-8 h-8 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 transition cursor-pointer ${btnClass}`}
              title={`Question ${q.number} (${q.subject})`}
            >
              {q.number}
            </button>
          );
        })}
      </div>

      {/* ================= QUESTIONS LIST / SINGLE VIEW ================= */}
      {viewMode === 'single' && currentQuestion ? (
        <div className="space-y-4">
          <Paper2QuestionCard
            question={currentQuestion}
            selectedOption={selectedAnswers[currentQuestion.number]}
            isAnswerUnlocked={isAnswerUnlocked}
            forceReveal={revealAllAnswers}
            onSelectOption={(optIdx) => handleSelectOption(currentQuestion, optIdx)}
            onRequestUnlock={() => requestAnswerUnlock('unlockScore')}
          />

          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center space-x-1 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Question</span>
            </button>

            <span className="text-xs font-bold text-slate-500">
              Question {currentIndex + 1} of {filteredQuestions.length}
            </span>

            <button
              type="button"
              disabled={currentIndex === filteredQuestions.length - 1}
              onClick={() => setCurrentIndex((prev) => Math.min(filteredQuestions.length - 1, prev + 1))}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1 disabled:opacity-40 cursor-pointer"
            >
              <span>Next Question</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredQuestions.map((q) => (
            <Paper2QuestionCard
              key={q.number}
              question={q}
              selectedOption={selectedAnswers[q.number]}
              isAnswerUnlocked={isAnswerUnlocked}
              forceReveal={revealAllAnswers}
              onSelectOption={(optIdx) => handleSelectOption(q, optIdx)}
              onRequestUnlock={() => requestAnswerUnlock('unlockScore')}
            />
          ))}
        </div>
      )}

      {/* ================= END OF TEST REVIEW SUMMARY CARD ================= */}
      {scoreSummary.totalAnswered > 0 && (
        <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 border border-indigo-700/50 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg">Paper 2 MYE Mock Test Review Summary</h3>
              </div>
              <p className="text-xs text-slate-300">
                {isAnswerUnlocked ? (
                  <>
                    Completed {scoreSummary.totalAnswered} of {scoreSummary.total} questions &bull; Accuracy:{' '}
                    {scoreSummary.totalAnswered > 0
                      ? Math.round((scoreSummary.totalCorrect / scoreSummary.totalAnswered) * 100)
                      : 0}
                    % on attempted items.
                  </>
                ) : (
                  <>
                    Recorded {scoreSummary.totalAnswered} of {scoreSummary.total} answers. Official answers &amp; score are locked until password is entered.
                  </>
                )}
              </p>
            </div>
            {isAnswerUnlocked ? (
              <div className="bg-slate-800/80 border border-slate-700 px-5 py-3 rounded-xl text-center shrink-0">
                <div className="text-[10px] font-bold uppercase text-slate-400">Final Score</div>
                <div className="text-2xl font-black text-amber-400">
                  {scoreSummary.totalCorrect} / {scoreSummary.total}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => requestAnswerUnlock('unlockScore')}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center space-x-2 shadow-md transition shrink-0 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Enter Password to Reveal Score &amp; Answers</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
            {PAPER_2_MYE_MOCK_QUESTIONS.map((q) => {
              const picked = selectedAnswers[q.number];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === q.correctAnswer;
              return (
                <div
                  key={q.number}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                    !isAnswered
                      ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                      : !isAnswerUnlocked
                      ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-200'
                      : isCorrect
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                  }`}
                >
                  Q{q.number}:{' '}
                  {isAnswered
                    ? isAnswerUnlocked
                      ? `${OPTION_LETTERS[picked]} ${isCorrect ? '✓' : `✗ (${q.correctLetter})`}`
                      : OPTION_LETTERS[picked]
                    : '—'}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= OFFICIAL MARK SCHEME MODAL ================= */}
      {isAnswerUnlocked && showMarkSchemeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[88vh] flex flex-col overflow-hidden">
            <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <BookmarkCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="font-bold text-base">Official Mark Scheme &mdash; FYE/MYE Paper 2</h3>
                  <p className="text-xs text-slate-400">
                    Multiple Choice Answer Key & Explanations (Questions 1–{PAPER_2_MYE_MOCK_QUESTIONS.length})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowMarkSchemeModal(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                {PAPER_2_MYE_MOCK_QUESTIONS.map((q) => (
                  <div
                    key={q.number}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center"
                  >
                    <span className="text-xs text-slate-500 font-semibold mr-1">{q.number}.</span>
                    <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">{q.correctLetter}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                {PAPER_2_MYE_MOCK_QUESTIONS.map((q) => (
                  <div
                    key={q.number}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">
                        Q{q.number}. Key: <span className="text-emerald-600 dark:text-emerald-400">{q.correctLetter}</span> &mdash;{' '}
                        <span className="font-medium text-slate-600 dark:text-slate-300">{q.options[q.correctAnswer]}</span>
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {q.subject}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line">
                      {q.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= PERIODIC TABLE MODAL ================= */}
      {showPeriodicTableModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Table2 className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="font-bold text-base">The Periodic Table of Elements (0653 Reference)</h3>
                  <p className="text-xs text-slate-400">
                    Top number = atomic number; Symbol & name; Bottom number = relative atomic mass
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPeriodicTableModal(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 sm:p-6">
              <PeriodicTableGrid />
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 text-center font-medium">
                The volume of one mole of any gas is 24 dm³ at room temperature and pressure (r.t.p.).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= ANSWER REVEAL PASSWORD MODAL ================= */}
      <MockAnswerPasswordModal
        isOpen={isPasswordModalOpen}
        examTitle="paper 2 MYE mock test (40 MCQs)"
        onClose={() => {
          setIsPasswordModalOpen(false);
          setPendingUnlockAction(null);
        }}
        onSuccess={handlePasswordSuccess}
      />
    </div>
  );
};

// ==================== SINGLE QUESTION CARD ====================
interface QuestionCardProps {
  question: Paper2Question;
  selectedOption: number | undefined;
  isAnswerUnlocked: boolean;
  forceReveal: boolean;
  onSelectOption: (optionIndex: number) => void;
  onRequestUnlock: () => void;
}

const Paper2QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  isAnswerUnlocked,
  forceReveal,
  onSelectOption,
  onRequestUnlock
}) => {
  const isAnswered = selectedOption !== undefined;
  const isCorrect = selectedOption === question.correctAnswer;
  const showExplanation = isAnswerUnlocked && (isAnswered || forceReveal);

  const subjectBadge =
    question.subject === 'Biology'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
      : question.subject === 'Chemistry'
      ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800'
      : 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800';

  return (
    <div
      id={`p2-q-${question.number}`}
      className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4"
    >
      {/* Question Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start space-x-2.5 flex-1">
          <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
            {question.number}
          </span>
          <div className="space-y-1">
            <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
              {question.questionText}
            </p>
            {question.subText && (
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                {question.subText}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${subjectBadge}`}>
            {question.subject}
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
            1 mark
          </span>
        </div>
      </div>

      {/* Embedded SVG Diagram & Table */}
      {question.diagramType && (
        <div className="pl-0 sm:pl-9">{renderPaper2Diagram(question)}</div>
      )}

      {question.tableData && !question.diagramType?.includes('female-repro') && (
        <div className="overflow-x-auto pl-0 sm:pl-9">
          <div className="inline-flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <table className="border-collapse text-xs bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-left font-bold"></th>
                  {question.tableData.headers.map((h, i) => (
                    <th key={i} className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-center font-bold text-slate-800 dark:text-slate-200">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {question.tableData.rows.map((r) => (
                  <tr key={r.label} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                    <td className="border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-black text-slate-900 dark:text-white">
                      {r.label}
                    </td>
                    {r.cells.map((cell, ci) => (
                      <td key={ci} className="border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-center font-semibold text-slate-700 dark:text-slate-300">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {question.tableData.keyNote && (
              <div className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 font-medium">
                {question.tableData.keyNote}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Options Grid (A, B, C, D) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-0 sm:pl-9">
        {question.options.map((opt, optIdx) => {
          const isThisSelected = selectedOption === optIdx;
          const isThisCorrect = question.correctAnswer === optIdx;

          let optionStyle =
            'bg-slate-50/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30 cursor-pointer';

          if (!isAnswerUnlocked) {
            if (isThisSelected) {
              optionStyle =
                'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-950 dark:text-indigo-100 font-bold ring-1 ring-indigo-500 cursor-pointer';
            }
          } else if (isAnswered) {
            if (isThisSelected) {
              optionStyle = isCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold cursor-not-allowed'
                : 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200 font-bold cursor-not-allowed';
            } else if (isThisCorrect) {
              optionStyle =
                'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-300 font-semibold cursor-not-allowed';
            } else {
              optionStyle =
                'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-70';
            }
          } else if (forceReveal && isThisCorrect) {
            optionStyle =
              'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
          }

          return (
            <button
              key={optIdx}
              type="button"
              disabled={isAnswerUnlocked && isAnswered}
              onClick={() => onSelectOption(optIdx)}
              className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${optionStyle}`}
            >
              <span className="flex items-start gap-2.5">
                <span className="font-black text-indigo-600 dark:text-indigo-400 shrink-0">
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span>{opt}</span>
              </span>

              {!isAnswerUnlocked && isThisSelected && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-600 text-white shrink-0">
                  Selected
                </span>
              )}
              {isAnswerUnlocked && isAnswered && isThisCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              {isAnswerUnlocked && isAnswered && isThisSelected && !isCorrect && (
                <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Password-protected answer notice after student selects an option */}
      {isAnswered && !isAnswerUnlocked && (
        <div className="ml-0 sm:ml-9 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1.5 font-medium">
            <Check className="w-3.5 h-3.5 text-indigo-500" />
            <span>Answer recorded ({OPTION_LETTERS[selectedOption!]}). You may change your choice or unlock answers with password.</span>
          </span>
          <button
            type="button"
            onClick={onRequestUnlock}
            className="text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Lock className="w-3 h-3" />
            <span>Reveal Answer (Password)</span>
          </button>
        </div>
      )}

      {/* Immediate Explanation & Review Panel (Only shown after password unlock) */}
      {showExplanation && (
        <div
          className={`ml-0 sm:ml-9 p-3.5 rounded-xl border text-xs space-y-1.5 transition-all ${
            isAnswered
              ? isCorrect
                ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100'
              : 'bg-blue-50/80 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-blue-950 dark:text-blue-100'
          }`}
        >
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="font-black flex items-center gap-1.5">
              {isAnswered ? (
                isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Correct! Official Answer: {question.correctLetter}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span>
                      You selected {OPTION_LETTERS[selectedOption!]} &bull; Official Answer: {question.correctLetter}
                    </span>
                  </>
                )
              ) : (
                <>
                  <BookmarkCheck className="w-4 h-4 text-blue-600" />
                  <span>Mark Scheme Key: {question.correctLetter}</span>
                </>
              )}
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white/70 dark:bg-slate-900/60 border border-current/15">
              {question.syllabusTopic}
            </span>
          </div>
          <p className="leading-relaxed whitespace-pre-line opacity-95">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

// ==================== SVG DIAGRAMS MATCHING THE EXAM PAPER ====================
function renderPaper2Diagram(question: Paper2Question) {
  switch (question.diagramType) {
    case 'q7-speed-time':
      return (
        <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
          <svg viewBox="0 0 240 140" className="w-56 h-auto select-none">
            <defs>
              <marker id="p2-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
              </marker>
            </defs>
            {/* Axes */}
            <line x1="55" y1="115" x2="55" y2="18" stroke="#334155" strokeWidth="1.8" markerEnd="url(#p2-arrow)" />
            <line x1="48" y1="110" x2="215" y2="110" stroke="#334155" strokeWidth="1.8" markerEnd="url(#p2-arrow)" />
            {/* Labels */}
            <text x="48" y="34" textAnchor="end" fontSize="11" fill="#334155" fontWeight="bold">speed</text>
            <text x="48" y="114" textAnchor="end" fontSize="10" fill="#334155">0</text>
            <text x="55" y="128" textAnchor="middle" fontSize="10" fill="#334155">0</text>
            <text x="175" y="128" textAnchor="middle" fontSize="11" fill="#334155" fontWeight="bold">time</text>
            {/* Horizontal speed line */}
            <line x1="55" y1="48" x2="195" y2="48" stroke="#4f46e5" strokeWidth="2.5" />
          </svg>
        </div>
      );

    case 'q8-cliff-graph':
      return (
        <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
          <svg viewBox="0 0 260 165" className="w-64 h-auto select-none">
            <defs>
              <marker id="p2-arrow8" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
              </marker>
            </defs>
            {/* Axes */}
            <line x1="65" y1="135" x2="65" y2="15" stroke="#334155" strokeWidth="1.8" markerEnd="url(#p2-arrow8)" />
            <line x1="58" y1="125" x2="235" y2="125" stroke="#334155" strokeWidth="1.8" markerEnd="url(#p2-arrow8)" />
            {/* Shaded triangle area subtle hint */}
            <polygon points="65,125 205,35 205,125" fill="#e0e7ff" opacity="0.45" />
            {/* Dashed helper lines */}
            <line x1="65" y1="35" x2="205" y2="35" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3,3" />
            <line x1="205" y1="35" x2="205" y2="125" stroke="#334155" strokeWidth="1.5" />
            {/* Speed-time line */}
            <line x1="65" y1="125" x2="205" y2="35" stroke="#4f46e5" strokeWidth="2.5" />
            {/* Ticks and numbers */}
            <line x1="61" y1="35" x2="65" y2="35" stroke="#334155" strokeWidth="1.5" />
            <text x="57" y="39" textAnchor="end" fontSize="11" fill="#1e293b" fontWeight="bold">49</text>
            <text x="34" y="64" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="bold">speed</text>
            <line x1="16" y1="68" x2="52" y2="68" stroke="#334155" strokeWidth="1" />
            <text x="34" y="80" textAnchor="middle" fontSize="10" fill="#334155">m / s</text>

            <text x="58" y="129" textAnchor="end" fontSize="10" fill="#334155">0</text>
            <text x="65" y="140" textAnchor="middle" fontSize="10" fill="#334155">0</text>
            <line x1="205" y1="125" x2="205" y2="129" stroke="#334155" strokeWidth="1.5" />
            <text x="205" y="141" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">5.0</text>
            <text x="190" y="156" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="bold">time / s</text>
          </svg>
        </div>
      );

    case 'q11-particle-boxes':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
          {/* Box A: solid lattice */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-2 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 mb-1">A</span>
            <svg viewBox="0 0 100 80" className="w-24 h-auto bg-white border border-slate-700">
              {[15, 39, 63].map((cy) =>
                [15, 38, 61, 84].map((cx) => (
                  <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="10.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
                ))
              )}
            </svg>
          </div>
          {/* Box B: gas mixture */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-2 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 mb-1">B</span>
            <svg viewBox="0 0 100 80" className="w-24 h-auto bg-white border border-slate-700">
              <circle cx="22" cy="22" r="9" fill="#0f172a" stroke="#0f172a" strokeWidth="1.5" />
              <circle cx="38" cy="28" r="9" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
              <circle cx="76" cy="20" r="9" fill="#0f172a" stroke="#0f172a" strokeWidth="1.5" />
              <circle cx="48" cy="60" r="9" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
              <circle cx="64" cy="54" r="9" fill="#0f172a" stroke="#0f172a" strokeWidth="1.5" />
            </svg>
          </div>
          {/* Box C: liquid element */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-2 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 mb-1">C</span>
            <svg viewBox="0 0 100 80" className="w-24 h-auto bg-white border border-slate-700">
              {[
                [16, 16], [38, 20], [59, 14], [81, 18],
                [21, 37], [42, 42], [65, 36], [85, 40],
                [14, 60], [36, 63], [58, 60], [80, 62]
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="10.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
              ))}
            </svg>
          </div>
          {/* Box D: gaseous element */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-2 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 mb-1">D</span>
            <svg viewBox="0 0 100 80" className="w-24 h-auto bg-white border border-slate-700">
              {[
                [22, 22], [58, 30], [36, 56], [82, 62]
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="10.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
              ))}
            </svg>
          </div>
        </div>
      );

    case 'q15-ruler-rod':
      return (
        <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
          <svg viewBox="0 0 320 120" className="w-72 h-auto select-none">
            {/* Label and pointer line */}
            <text x="72" y="20" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">metal rod</text>
            <line x1="72" y1="24" x2="88" y2="48" stroke="#334155" strokeWidth="1.2" />

            {/* Metal rod from 0.6 cm to 3.0 cm.
                Scale: 0 cm at x=30, 5 cm at x=280 => 1 cm = 50 px, 0.2 cm = 10 px.
                0.6 cm = 30 + 0.6*50 = 60.
                3.0 cm = 30 + 3.0*50 = 180. */}
            <rect x="60" y="42" width="120" height="22" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.8" />

            {/* Ruler body */}
            <rect x="18" y="64" width="284" height="44" fill="#ffffff" stroke="#1e293b" strokeWidth="1.6" />

            {/* Ticks from 0 to 5 in steps of 0.2 cm (25 ticks) */}
            {Array.from({ length: 26 }).map((_, idx) => {
              const x = 30 + idx * 10;
              const isMajor = idx % 5 === 0;
              const cm = idx / 5;
              return (
                <g key={idx}>
                  <line
                    x1={x}
                    y1="64"
                    x2={x}
                    y2={isMajor ? 84 : 76}
                    stroke="#1e293b"
                    strokeWidth={isMajor ? 1.5 : 1}
                  />
                  {isMajor && (
                    <text x={x} y="98" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">
                      {cm}
                    </text>
                  )}
                </g>
              );
            })}
            <text x="55" y="102" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="bold">
              cm
            </text>
          </svg>
        </div>
      );

    case 'q17-female-repro':
      return (
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
            <svg viewBox="0 0 280 185" className="w-64 h-auto select-none">
              {/* Uterus outer wall */}
              <path
                d="M 108 42 C 118 35, 162 35, 172 42 L 160 112 L 154 150 L 126 150 L 120 112 Z"
                fill="#fce7f3"
                stroke="#334155"
                strokeWidth="2"
              />
              {/* Uterus inner cavity (R) */}
              <path
                d="M 122 54 Q 140 62, 158 54 L 146 108 L 134 108 Z"
                fill="#f9a8d4"
                stroke="#be185d"
                strokeWidth="1.5"
              />
              {/* Vaginal canal (S) */}
              <path d="M 134 115 L 134 150 M 146 115 L 146 150" stroke="#9d174d" strokeWidth="1.5" />

              {/* Left Oviduct (fallopian tube) */}
              <path
                d="M 110 46 C 85 32, 48 45, 52 72 C 54 80, 62 76, 62 66"
                fill="none"
                stroke="#334155"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 110 46 C 85 32, 48 45, 52 72 C 54 80, 62 76, 62 66"
                fill="none"
                stroke="#fbcfe8"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Right Oviduct (Q) */}
              <path
                d="M 170 46 C 195 32, 232 45, 228 72 C 226 80, 218 76, 218 66"
                fill="none"
                stroke="#334155"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 170 46 C 195 32, 232 45, 228 72 C 226 80, 218 76, 218 66"
                fill="none"
                stroke="#fbcfe8"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Left Ovary (P) */}
              <ellipse cx="78" cy="76" rx="16" ry="11" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" />
              {/* Right Ovary */}
              <ellipse cx="202" cy="76" rx="16" ry="11" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" />

              {/* Label P -> Left Ovary */}
              <line x1="72" y1="84" x2="36" y2="112" stroke="#1e293b" strokeWidth="1.5" />
              <text x="26" y="122" fontSize="13" fill="#1e293b" fontWeight="black">P</text>

              {/* Label Q -> Right Oviduct */}
              <line x1="210" y1="40" x2="242" y2="25" stroke="#1e293b" strokeWidth="1.5" />
              <text x="248" y="29" fontSize="13" fill="#1e293b" fontWeight="black">Q</text>

              {/* Label R -> Uterus lining/cavity */}
              <line x1="143" y1="86" x2="176" y2="114" stroke="#1e293b" strokeWidth="1.5" />
              <text x="180" y="123" fontSize="13" fill="#1e293b" fontWeight="black">R</text>

              {/* Label S -> Vagina */}
              <line x1="144" y1="142" x2="178" y2="162" stroke="#1e293b" strokeWidth="1.5" />
              <text x="182" y="168" fontSize="13" fill="#1e293b" fontWeight="black">S</text>
            </svg>
          </div>

          {question.tableData && (
            <table className="border-collapse text-xs bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="border border-slate-300 dark:border-slate-700 px-3 py-2"></th>
                  {question.tableData.headers.map((h, i) => (
                    <th key={i} className="border border-slate-300 dark:border-slate-700 px-3 py-2 text-center font-bold text-slate-800 dark:text-slate-200">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {question.tableData.rows.map((r) => (
                  <tr key={r.label}>
                    <td className="border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-black text-slate-900 dark:text-white">
                      {r.label}
                    </td>
                    {r.cells.map((cell, ci) => (
                      <td key={ci} className="border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-center font-bold text-slate-700 dark:text-slate-300">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      );

    case 'q18-speed-graphs':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
          {/* Graph A */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-black text-slate-700 dark:text-slate-300 text-center mb-1">A</div>
            <svg viewBox="0 0 210 120" className="w-full h-auto select-none">
              <line x1="50" y1="95" x2="50" y2="12" stroke="#334155" strokeWidth="1.5" />
              <line x1="45" y1="90" x2="195" y2="90" stroke="#334155" strokeWidth="1.5" />
              <rect x="50" y="30" width="90" height="60" fill="#e0e7ff" opacity="0.45" />
              <polyline points="50,30 140,30 140,90" fill="none" stroke="#4f46e5" strokeWidth="2.2" />
              <text x="43" y="34" textAnchor="end" fontSize="9.5" fill="#1e293b" fontWeight="bold">4.0</text>
              <text x="43" y="93" textAnchor="end" fontSize="9" fill="#334155">0</text>
              <text x="50" y="103" textAnchor="middle" fontSize="9" fill="#334155">0</text>
              <text x="140" y="103" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">6.0</text>
              <text x="20" y="55" textAnchor="middle" fontSize="8.5" fill="#475569">speed</text>
              <text x="20" y="67" textAnchor="middle" fontSize="8.5" fill="#475569">m/s</text>
              <text x="165" y="114" textAnchor="middle" fontSize="8.5" fill="#475569">time/s</text>
            </svg>
          </div>
          {/* Graph B */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-black text-slate-700 dark:text-slate-300 text-center mb-1">B</div>
            <svg viewBox="0 0 210 120" className="w-full h-auto select-none">
              <line x1="50" y1="95" x2="50" y2="12" stroke="#334155" strokeWidth="1.5" />
              <line x1="45" y1="90" x2="195" y2="90" stroke="#334155" strokeWidth="1.5" />
              <polygon points="50,90 145,42 145,90" fill="#e0e7ff" opacity="0.45" />
              <line x1="50" y1="42" x2="145" y2="42" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
              <polyline points="50,90 145,42 145,90" fill="none" stroke="#4f46e5" strokeWidth="2.2" />
              <text x="43" y="46" textAnchor="end" fontSize="9.5" fill="#1e293b" fontWeight="bold">3.0</text>
              <text x="43" y="93" textAnchor="end" fontSize="9" fill="#334155">0</text>
              <text x="50" y="103" textAnchor="middle" fontSize="9" fill="#334155">0</text>
              <text x="145" y="103" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">8.0</text>
              <text x="20" y="55" textAnchor="middle" fontSize="8.5" fill="#475569">speed</text>
              <text x="20" y="67" textAnchor="middle" fontSize="8.5" fill="#475569">m/s</text>
              <text x="165" y="114" textAnchor="middle" fontSize="8.5" fill="#475569">time/s</text>
            </svg>
          </div>
          {/* Graph C */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-black text-slate-700 dark:text-slate-300 text-center mb-1">C</div>
            <svg viewBox="0 0 210 120" className="w-full h-auto select-none">
              <line x1="50" y1="95" x2="50" y2="12" stroke="#334155" strokeWidth="1.5" />
              <line x1="45" y1="90" x2="195" y2="90" stroke="#334155" strokeWidth="1.5" />
              <rect x="50" y="30" width="52" height="60" fill="#e0e7ff" opacity="0.45" />
              <polyline points="50,30 102,30 102,90" fill="none" stroke="#4f46e5" strokeWidth="2.2" />
              <text x="43" y="34" textAnchor="end" fontSize="9.5" fill="#1e293b" fontWeight="bold">4.0</text>
              <text x="43" y="93" textAnchor="end" fontSize="9" fill="#334155">0</text>
              <text x="50" y="103" textAnchor="middle" fontSize="9" fill="#334155">0</text>
              <text x="102" y="103" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">3.0</text>
              <text x="20" y="55" textAnchor="middle" fontSize="8.5" fill="#475569">speed</text>
              <text x="20" y="67" textAnchor="middle" fontSize="8.5" fill="#475569">m/s</text>
              <text x="165" y="114" textAnchor="middle" fontSize="8.5" fill="#475569">time/s</text>
            </svg>
          </div>
          {/* Graph D */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-black text-slate-700 dark:text-slate-300 text-center mb-1">D</div>
            <svg viewBox="0 0 210 120" className="w-full h-auto select-none">
              <line x1="50" y1="95" x2="50" y2="12" stroke="#334155" strokeWidth="1.5" />
              <line x1="45" y1="90" x2="195" y2="90" stroke="#334155" strokeWidth="1.5" />
              <polygon points="50,90 168,68 168,90" fill="#e0e7ff" opacity="0.45" />
              <line x1="50" y1="68" x2="168" y2="68" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
              <polyline points="50,90 168,68 168,90" fill="none" stroke="#4f46e5" strokeWidth="2.2" />
              <text x="43" y="72" textAnchor="end" fontSize="9.5" fill="#1e293b" fontWeight="bold">1.0</text>
              <text x="43" y="93" textAnchor="end" fontSize="9" fill="#334155">0</text>
              <text x="50" y="103" textAnchor="middle" fontSize="9" fill="#334155">0</text>
              <text x="168" y="103" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">12</text>
              <text x="20" y="55" textAnchor="middle" fontSize="8.5" fill="#475569">speed</text>
              <text x="20" y="67" textAnchor="middle" fontSize="8.5" fill="#475569">m/s</text>
              <text x="165" y="114" textAnchor="middle" fontSize="8.5" fill="#475569">time/s</text>
            </svg>
          </div>
        </div>
      );

    case 'q20-structures':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* A: [Li]+ [F]- ionic */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 mb-1">A</span>
            <svg viewBox="0 0 175 95" className="w-40 h-auto select-none bg-white rounded border border-slate-200">
              {/* Left bracket [Li]+ */}
              <polyline points="16,18 10,18 10,78 16,78" fill="none" stroke="#1e293b" strokeWidth="1.5" />
              <polyline points="62,18 68,18 68,78 62,78" fill="none" stroke="#1e293b" strokeWidth="1.5" />
              <text x="72" y="22" fontSize="11" fill="#1e293b" fontWeight="bold">+</text>
              <circle cx="39" cy="48" r="18" fill="none" stroke="#1e293b" strokeWidth="1.3" />
              <text x="39" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">Li</text>
              <text x="34" y="34" fontSize="9" fill="#2563eb" fontWeight="bold">✕</text>
              <text x="41" y="34" fontSize="9" fill="#2563eb" fontWeight="bold">✕</text>

              {/* Right bracket [F]- */}
              <polyline points="96,18 90,18 90,78 96,78" fill="none" stroke="#1e293b" strokeWidth="1.5" />
              <polyline points="146,18 152,18 152,78 146,78" fill="none" stroke="#1e293b" strokeWidth="1.5" />
              <text x="157" y="22" fontSize="12" fill="#1e293b" fontWeight="bold">−</text>
              <circle cx="121" cy="48" r="20" fill="none" stroke="#1e293b" strokeWidth="1.3" />
              <text x="121" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">F</text>
              {/* 7 dots + 1 cross */}
              <circle cx="117" cy="28" r="2.2" fill="#1e293b" />
              <circle cx="125" cy="28" r="2.2" fill="#1e293b" />
              <circle cx="117" cy="68" r="2.2" fill="#1e293b" />
              <circle cx="125" cy="68" r="2.2" fill="#1e293b" />
              <circle cx="141" cy="44" r="2.2" fill="#1e293b" />
              <circle cx="141" cy="52" r="2.2" fill="#1e293b" />
              <circle cx="101" cy="52" r="2.2" fill="#1e293b" />
              <text x="98" y="46" fontSize="9" fill="#2563eb" fontWeight="bold">✕</text>
            </svg>
          </div>

          {/* B: Propane covalent displayed formula */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 mb-1">B</span>
            <svg viewBox="0 0 175 95" className="w-40 h-auto select-none bg-white rounded border border-slate-200">
              {/* C-C-C chain */}
              <line x1="35" y1="48" x2="53" y2="48" stroke="#1e293b" strokeWidth="1.5" />
              <line x1="69" y1="48" x2="82" y2="48" stroke="#1e293b" strokeWidth="1.5" />
              <line x1="98" y1="48" x2="111" y2="48" stroke="#1e293b" strokeWidth="1.5" />
              <line x1="127" y1="48" x2="142" y2="48" stroke="#1e293b" strokeWidth="1.5" />

              <text x="26" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">H</text>
              <text x="61" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">C</text>
              <text x="90" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">C</text>
              <text x="119" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">C</text>
              <text x="150" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">H</text>

              {[61, 90, 119].map((cx) => (
                <g key={cx}>
                  <line x1={cx} y1="38" x2={cx} y2="25" stroke="#1e293b" strokeWidth="1.5" />
                  <text x={cx} y="20" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">H</text>
                  <line x1={cx} y1="56" x2={cx} y2="69" stroke="#1e293b" strokeWidth="1.5" />
                  <text x={cx} y="82" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">H</text>
                </g>
              ))}
            </svg>
          </div>

          {/* C: Cl2 covalent dot-and-cross */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 mb-1">C</span>
            <svg viewBox="0 0 175 95" className="w-40 h-auto select-none bg-white rounded border border-slate-200">
              <circle cx="67" cy="48" r="28" fill="none" stroke="#1e293b" strokeWidth="1.4" />
              <circle cx="108" cy="48" r="28" fill="none" stroke="#1e293b" strokeWidth="1.4" />
              <text x="61" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">Cl</text>
              <text x="114" y="52" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">Cl</text>
              {/* Shared pair */}
              <text x="84" y="45" fontSize="9" fill="#2563eb" fontWeight="bold">✕</text>
              <circle cx="87.5" cy="54" r="2.2" fill="#1e293b" />
              {/* Left Cl outer electrons */}
              <text x="63" y="24" fontSize="8.5" fill="#2563eb" fontWeight="bold">✕✕</text>
              <text x="63" y="79" fontSize="8.5" fill="#2563eb" fontWeight="bold">✕✕</text>
              <text x="36" y="46" fontSize="8.5" fill="#2563eb" fontWeight="bold">✕</text>
              <text x="36" y="55" fontSize="8.5" fill="#2563eb" fontWeight="bold">✕</text>
              {/* Right Cl outer electrons */}
              <circle cx="104" cy="20" r="2.2" fill="#1e293b" />
              <circle cx="112" cy="20" r="2.2" fill="#1e293b" />
              <circle cx="104" cy="76" r="2.2" fill="#1e293b" />
              <circle cx="112" cy="76" r="2.2" fill="#1e293b" />
              <circle cx="136" cy="44" r="2.2" fill="#1e293b" />
              <circle cx="136" cy="52" r="2.2" fill="#1e293b" />
            </svg>
          </div>

          {/* D: Lattice */}
          <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
            <span className="text-xs font-black text-slate-700 dark:text-slate-300 mb-1">D</span>
            <svg viewBox="0 0 175 95" className="w-40 h-auto select-none bg-white rounded border border-slate-200">
              {[24, 46, 68].map((cy, rIdx) =>
                [42, 66, 90, 114, 138].map((cx, cIdx) => (
                  <circle
                    key={`${rIdx}-${cIdx}`}
                    cx={cx + (rIdx % 2 === 1 ? -4 : 4)}
                    cy={cy}
                    r="10"
                    fill={rIdx === 1 && cIdx === 2 ? '#94a3b8' : '#ffffff'}
                    stroke="#1e293b"
                    strokeWidth="1.4"
                  />
                ))
              )}
            </svg>
          </div>
        </div>
      );

    case 'q21-plant-cell':
      return (
        <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
          <svg viewBox="0 0 180 185" className="w-44 h-auto select-none">
            {/* Outer cell wall (X) */}
            <rect x="24" y="16" width="98" height="152" rx="22" ry="22" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2" />
            {/* Inner cell membrane / cytoplasm */}
            <rect x="31" y="23" width="84" height="138" rx="16" ry="16" fill="#f8fafc" stroke="#475569" strokeWidth="1.4" />
            {/* Large central vacuole */}
            <path
              d="M 52 38 C 72 34, 96 42, 95 66 C 94 94, 98 118, 92 138 C 84 148, 56 148, 50 132 C 47 112, 54 92, 53 72 C 51 54, 46 42, 52 38 Z"
              fill="#ffffff"
              stroke="#475569"
              strokeWidth="1.5"
            />
            {/* Nucleus */}
            <ellipse cx="42" cy="96" rx="8" ry="12" fill="#1e293b" />
            {/* Chloroplasts */}
            <ellipse cx="72" cy="30" rx="9" ry="4" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
            <ellipse cx="104" cy="54" rx="4.5" ry="9" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
            <ellipse cx="104" cy="116" rx="4.5" ry="9" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
            <ellipse cx="70" cy="154" rx="9" ry="4" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
            <ellipse cx="42" cy="144" rx="7" ry="4" transform="rotate(-30 42 144)" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
            <ellipse cx="42" cy="44" rx="7" ry="4" transform="rotate(30 42 44)" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
            {/* Label line to cell wall X */}
            <line x1="122" y1="68" x2="152" y2="54" stroke="#1e293b" strokeWidth="1.5" />
            <text x="157" y="58" fontSize="13" fill="#1e293b" fontWeight="black">X</text>
          </svg>
        </div>
      );

    case 'q24-indicator-tube':
      return (
        <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
          <svg viewBox="0 0 280 185" className="w-64 h-auto select-none">
            {/* Rubber bung */}
            <polygon points="102,16 138,16 134,36 106,36" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.6" />
            {/* Test tube body */}
            <path
              d="M 103 30 L 103 152 A 17 17 0 0 0 137 152 L 137 30"
              fill="none"
              stroke="#1e293b"
              strokeWidth="1.8"
            />
            <ellipse cx="120" cy="30" rx="18" ry="3.5" fill="none" stroke="#1e293b" strokeWidth="1.4" />
            {/* Hydrogencarbonate indicator liquid */}
            <path
              d="M 104 62 L 104 152 A 16 16 0 0 0 136 152 L 136 62 Z"
              fill="#e2e8f0"
              opacity="0.7"
            />
            <line x1="103" y1="62" x2="137" y2="62" stroke="#334155" strokeWidth="1.4" />
            {/* Aquatic plant stem & leaves */}
            <path d="M 120 162 Q 118 134 121 98" fill="none" stroke="#15803d" strokeWidth="2.2" />
            {[150, 138, 126, 114, 104].map((y, idx) => (
              <g key={idx}>
                <ellipse cx={113} cy={y} rx="6" ry="2.6" transform={`rotate(-25 113 ${y})`} fill="#22c55e" stroke="#166534" strokeWidth="0.9" />
                <ellipse cx={127} cy={y - 3} rx="6" ry="2.6" transform={`rotate(25 127 ${y - 3})`} fill="#22c55e" stroke="#166534" strokeWidth="0.9" />
              </g>
            ))}
            {/* Labels */}
            <line x1="136" y1="22" x2="170" y2="18" stroke="#334155" strokeWidth="1.2" />
            <text x="174" y="21" fontSize="11" fill="#1e293b" fontWeight="bold">bung</text>

            <line x1="103" y1="45" x2="72" y2="38" stroke="#334155" strokeWidth="1.2" />
            <text x="68" y="41" textAnchor="end" fontSize="11" fill="#1e293b" fontWeight="bold">test-tube</text>

            <line x1="136" y1="82" x2="168" y2="74" stroke="#334155" strokeWidth="1.2" />
            <text x="172" y="75" fontSize="10.5" fill="#1e293b" fontWeight="bold">hydrogencarbonate</text>
            <text x="172" y="88" fontSize="10.5" fill="#1e293b" fontWeight="bold">indicator solution</text>

            <line x1="112" y1="138" x2="74" y2="128" stroke="#334155" strokeWidth="1.2" />
            <text x="70" y="131" textAnchor="end" fontSize="10.5" fill="#1e293b" fontWeight="bold">aquatic plant</text>
          </svg>
        </div>
      );

    case 'q29-rate-graph':
      return (
        <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
          <svg viewBox="0 0 290 175" className="w-72 h-auto select-none">
            <defs>
              <marker id="p2-arrow29" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b" />
              </marker>
            </defs>
            {/* Axes */}
            <line x1="78" y1="145" x2="78" y2="16" stroke="#1e293b" strokeWidth="1.8" markerEnd="url(#p2-arrow29)" />
            <line x1="72" y1="138" x2="270" y2="138" stroke="#1e293b" strokeWidth="1.8" markerEnd="url(#p2-arrow29)" />
            <text x="72" y="141" textAnchor="end" fontSize="10" fill="#1e293b">0</text>
            <text x="78" y="152" textAnchor="middle" fontSize="10" fill="#1e293b">0</text>
            {/* Axis titles */}
            <text x="38" y="75" textAnchor="middle" fontSize="10.5" fill="#1e293b" fontWeight="bold">volume of</text>
            <text x="38" y="89" textAnchor="middle" fontSize="10.5" fill="#1e293b" fontWeight="bold">gas / cm³</text>
            <text x="175" y="160" textAnchor="middle" fontSize="10.5" fill="#1e293b" fontWeight="bold">time / s</text>

            {/* Curve A: steepest initial slope, lowest plateau */}
            <path d="M 78 138 Q 92 75 112 72 L 185 72" fill="none" stroke="#4f46e5" strokeWidth="2.2" />
            <text x="115" y="64" fontSize="12" fill="#4f46e5" fontWeight="black">A</text>

            {/* Curve B: steep slope, highest plateau */}
            <path d="M 78 138 Q 135 42 162 40 L 245 40" fill="none" stroke="#0f172a" strokeWidth="2" />
            <text x="249" y="44" fontSize="12" fill="#0f172a" fontWeight="black">B</text>

            {/* Curve C: medium slope, middle plateau */}
            <path d="M 78 138 Q 160 66 198 62 L 245 62" fill="none" stroke="#0f172a" strokeWidth="2" />
            <text x="249" y="66" fontSize="12" fill="#0f172a" fontWeight="black">C</text>

            {/* Line D: shallowest straight line */}
            <line x1="78" y1="138" x2="245" y2="88" stroke="#0f172a" strokeWidth="2" />
            <text x="249" y="92" fontSize="12" fill="#0f172a" fontWeight="black">D</text>
          </svg>
        </div>
      );

    case 'q32-steel-alloy':
      return (
        <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
          <svg viewBox="0 0 265 130" className="w-64 h-auto select-none">
            {/* 4 rows x 6 cols of iron atoms */}
            {[28, 52, 76, 100].map((cy, rIdx) =>
              [105, 129, 153, 177, 201, 225].map((cx, cIdx) => (
                <circle
                  key={`${rIdx}-${cIdx}`}
                  cx={cx}
                  cy={cy}
                  r="11.5"
                  fill="#ffffff"
                  stroke="#1e293b"
                  strokeWidth="1.5"
                />
              ))
            )}
            {/* Smaller shaded carbon atoms in interstitial spaces */}
            <circle cx="117" cy="40" r="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.3" />
            <circle cx="213" cy="40" r="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.3" />
            <circle cx="165" cy="64" r="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.3" />

            {/* Labels */}
            <line x1="68" y1="28" x2="98" y2="28" stroke="#1e293b" strokeWidth="1.3" />
            <text x="64" y="32" textAnchor="end" fontSize="11" fill="#1e293b" fontWeight="bold">iron atom</text>

            <line x1="76" y1="64" x2="159" y2="64" stroke="#1e293b" strokeWidth="1.3" />
            <text x="72" y="68" textAnchor="end" fontSize="11" fill="#1e293b" fontWeight="bold">carbon atom</text>
          </svg>
        </div>
      );

    case 'q40-plane-mirror':
      return (
        <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
          <svg viewBox="0 0 280 185" className="w-64 h-auto select-none">
            {/* Mirror surface at x=145, y=24..168 */}
            <line x1="145" y1="24" x2="145" y2="168" stroke="#1e293b" strokeWidth="2.4" />
            {/* Mirror back hatching */}
            {Array.from({ length: 16 }).map((_, idx) => {
              const y = 26 + idx * 9;
              return <line key={idx} x1="145" y1={y + 6} x2="154" y2={y} stroke="#475569" strokeWidth="1.1" />;
            })}

            {/* Label: plane mirror */}
            <text x="86" y="16" textAnchor="middle" fontSize="11" fill="#1e293b" fontWeight="bold">plane mirror</text>
            <line x1="115" y1="18" x2="145" y2="38" stroke="#334155" strokeWidth="1.2" />

            {/* Object dot at (65, 148) */}
            <circle cx="65" cy="148" r="3" fill="#1e293b" />
            <text x="58" y="152" textAnchor="end" fontSize="11" fill="#1e293b" fontWeight="bold">object</text>

            {/* Point X at (225, 42) and Point Y at (225, 148) */}
            <circle cx="225" cy="42" r="2.8" fill="#1e293b" />
            <text x="232" y="46" fontSize="12" fill="#1e293b" fontWeight="black">X</text>

            <circle cx="225" cy="148" r="2.8" fill="#1e293b" />
            <text x="232" y="152" fontSize="12" fill="#1e293b" fontWeight="black">Y</text>

            {/* Two incident rays from object (65,148) to mirror (145,108) and (145,88) */}
            {/* Ray 1: (65,148) -> (145,108) -> reflects upward-left to (65,68) */}
            <line x1="65" y1="148" x2="145" y2="108" stroke="#4f46e5" strokeWidth="1.6" />
            <line x1="145" y1="108" x2="65" y2="68" stroke="#4f46e5" strokeWidth="1.6" />
            {/* Arrowheads for Ray 1 */}
            <polyline points="103,125 111,125 107,132" fill="none" stroke="#4f46e5" strokeWidth="1.5" />
            <polyline points="107,85 99,85 103,92" fill="none" stroke="#4f46e5" strokeWidth="1.5" />

            {/* Ray 2: (65,148) -> (145,88) -> reflects upward-left to (65,28) */}
            <line x1="65" y1="148" x2="145" y2="88" stroke="#4f46e5" strokeWidth="1.6" />
            <line x1="145" y1="88" x2="65" y2="28" stroke="#4f46e5" strokeWidth="1.6" />
            {/* Arrowheads for Ray 2 */}
            <polyline points="113,108 121,106 117,114" fill="none" stroke="#4f46e5" strokeWidth="1.5" />
            <polyline points="104,52 96,51 100,59" fill="none" stroke="#4f46e5" strokeWidth="1.5" />
          </svg>
        </div>
      );

    default:
      return null;
  }
}

// ==================== PERIODIC TABLE REFERENCE MODAL CONTENT ====================
const PeriodicTableGrid: React.FC = () => {
  const rows: ({ z: number; sym: string; name: string; ar: string } | null)[][] = [
    [
      { z: 1, sym: 'H', name: 'hydrogen', ar: '1' },
      null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null,
      { z: 2, sym: 'He', name: 'helium', ar: '4' }
    ],
    [
      { z: 3, sym: 'Li', name: 'lithium', ar: '7' },
      { z: 4, sym: 'Be', name: 'beryllium', ar: '9' },
      null, null, null, null, null, null, null, null, null, null,
      { z: 5, sym: 'B', name: 'boron', ar: '11' },
      { z: 6, sym: 'C', name: 'carbon', ar: '12' },
      { z: 7, sym: 'N', name: 'nitrogen', ar: '14' },
      { z: 8, sym: 'O', name: 'oxygen', ar: '16' },
      { z: 9, sym: 'F', name: 'fluorine', ar: '19' },
      { z: 10, sym: 'Ne', name: 'neon', ar: '20' }
    ],
    [
      { z: 11, sym: 'Na', name: 'sodium', ar: '23' },
      { z: 12, sym: 'Mg', name: 'magnesium', ar: '24' },
      null, null, null, null, null, null, null, null, null, null,
      { z: 13, sym: 'Al', name: 'aluminium', ar: '27' },
      { z: 14, sym: 'Si', name: 'silicon', ar: '28' },
      { z: 15, sym: 'P', name: 'phosphorus', ar: '31' },
      { z: 16, sym: 'S', name: 'sulfur', ar: '32' },
      { z: 17, sym: 'Cl', name: 'chlorine', ar: '35.5' },
      { z: 18, sym: 'Ar', name: 'argon', ar: '40' }
    ],
    [
      { z: 19, sym: 'K', name: 'potassium', ar: '39' },
      { z: 20, sym: 'Ca', name: 'calcium', ar: '40' },
      { z: 21, sym: 'Sc', name: 'scandium', ar: '45' },
      { z: 22, sym: 'Ti', name: 'titanium', ar: '48' },
      { z: 23, sym: 'V', name: 'vanadium', ar: '51' },
      { z: 24, sym: 'Cr', name: 'chromium', ar: '52' },
      { z: 25, sym: 'Mn', name: 'manganese', ar: '55' },
      { z: 26, sym: 'Fe', name: 'iron', ar: '56' },
      { z: 27, sym: 'Co', name: 'cobalt', ar: '59' },
      { z: 28, sym: 'Ni', name: 'nickel', ar: '59' },
      { z: 29, sym: 'Cu', name: 'copper', ar: '64' },
      { z: 30, sym: 'Zn', name: 'zinc', ar: '65' },
      { z: 31, sym: 'Ga', name: 'gallium', ar: '70' },
      { z: 32, sym: 'Ge', name: 'germanium', ar: '73' },
      { z: 33, sym: 'As', name: 'arsenic', ar: '75' },
      { z: 34, sym: 'Se', name: 'selenium', ar: '79' },
      { z: 35, sym: 'Br', name: 'bromine', ar: '80' },
      { z: 36, sym: 'Kr', name: 'krypton', ar: '84' }
    ]
  ];

  const groupLabels = ['I', 'II', '', '', '', '', '', '', '', '', '', '', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

  return (
    <div className="min-w-[740px] space-y-1.5">
      <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1 text-center text-[10px] font-black text-indigo-700 dark:text-indigo-300">
        {groupLabels.map((g, i) => (
          <div key={i}>{g}</div>
        ))}
      </div>
      {rows.map((row, rIdx) => (
        <div key={rIdx} className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1">
          {row.map((el, cIdx) =>
            el ? (
              <div
                key={el.z}
                className="border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 rounded p-1 text-center flex flex-col justify-between leading-none min-h-[46px]"
              >
                <span className="text-[8px] text-slate-500 dark:text-slate-400 font-semibold">{el.z}</span>
                <span className="text-xs font-black text-slate-900 dark:text-white">{el.sym}</span>
                <span className="text-[7px] text-slate-500 dark:text-slate-400 truncate">{el.name}</span>
                <span className="text-[8px] font-bold text-indigo-600 dark:text-indigo-400">{el.ar}</span>
              </div>
            ) : (
              <div key={cIdx} />
            )
          )}
        </div>
      ))}
    </div>
  );
};
