import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X, Sparkles, CheckCircle2, XCircle, Award, HelpCircle,
  BookOpenCheck, Grid, Search, FileText, ArrowRight, Eye, Lightbulb, Trophy,
  Send, User, GraduationCap, Inbox, MessageSquare, Check, Lock, KeyRound, AlertCircle, Printer, Mail, ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { P3_WAVES_TOPIC } from '../data/p3WavesData';
import { GradeLevel, StudentSubmission } from '../types';
import { CrosswordView } from './CrosswordView';
import { WordSearchView } from './WordSearchView';
import { TEACHER_EMAIL, buildMailtoHref } from '../services/emailSubmissionService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isTeacherUnlocked: boolean;
  onOpenTeacherAuth: () => void;
  onSubmitWork?: (submission: StudentSubmission) => void;
  onUpdateSubmission?: (updated: StudentSubmission) => void;
}

export const P3WavesTestModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isTeacherUnlocked,
  onOpenTeacherAuth,
  onSubmitWork,
  onUpdateSubmission
}) => {
  const [activeTestTab, setActiveTestTab] = useState<'mcq' | 'crossword' | 'wordsearch' | 'structured' | 'fillblank' | 'submit'>('mcq');

  // Google Form Student Submission State
  const [studentName, setStudentName] = useState<string>('');
  const [studentEmail, setStudentEmail] = useState<string>('');
  const [studentGrade, setStudentGrade] = useState<GradeLevel>('10');
  const [studentNotes, setStudentNotes] = useState<string>('');
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [lastSubmission, setLastSubmission] = useState<StudentSubmission | null>(null);

  // MCQ state
  const [mcqIndex, setMcqIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showMcqExplanations, setShowMcqExplanations] = useState<Record<string, boolean>>({});

  // Fill in blanks state
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [fillChecked, setFillChecked] = useState<boolean>(false);

  // Structured answers state
  const [structuredUserAnswers, setStructuredUserAnswers] = useState<Record<string, string>>({});
  const [revealedMarkSchemes, setRevealedMarkSchemes] = useState<Record<string, boolean>>({});

  // Dedicated Mark Scheme Password Protection State
  const [isMarkSchemeUnlocked, setIsMarkSchemeUnlocked] = useState<boolean>(false);
  const [isMarkSchemePasswordModalOpen, setIsMarkSchemePasswordModalOpen] = useState<boolean>(false);
  const [targetSubIdToReveal, setTargetSubIdToReveal] = useState<string | null>(null);
  const [markSchemeInputPassword, setMarkSchemeInputPassword] = useState<string>('');
  const [markSchemePasswordError, setMarkSchemePasswordError] = useState<boolean>(false);

  // Dedicated Print Password Protection State
  const [isPrintUnlocked, setIsPrintUnlocked] = useState<boolean>(false);
  const [isPrintPasswordModalOpen, setIsPrintPasswordModalOpen] = useState<boolean>(false);
  const [printInputPassword, setPrintInputPassword] = useState<string>('');
  const [printPasswordError, setPrintPasswordError] = useState<boolean>(false);

  const handleOpenMarkSchemePasswordPrompt = (subId?: string) => {
    setTargetSubIdToReveal(subId || null);
    setMarkSchemeInputPassword('');
    setMarkSchemePasswordError(false);
    setIsMarkSchemePasswordModalOpen(true);
  };

  const handleToggleMarkScheme = (subId: string) => {
    if (isMarkSchemeUnlocked) {
      setRevealedMarkSchemes(prev => ({ ...prev, [subId]: !prev[subId] }));
    } else {
      handleOpenMarkSchemePasswordPrompt(subId);
    }
  };

  const handleVerifyMarkSchemePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (markSchemeInputPassword === 'kenji04') {
      setIsMarkSchemeUnlocked(true);
      setMarkSchemePasswordError(false);
      setIsMarkSchemePasswordModalOpen(false);
      if (targetSubIdToReveal) {
        setRevealedMarkSchemes(prev => ({ ...prev, [targetSubIdToReveal]: true }));
        setTargetSubIdToReveal(null);
      }
      setMarkSchemeInputPassword('');
    } else {
      setMarkSchemePasswordError(true);
    }
  };

  const handlePrintClick = () => {
    if (isTeacherUnlocked || isPrintUnlocked) {
      window.print();
    } else {
      setPrintInputPassword('');
      setPrintPasswordError(false);
      setIsPrintPasswordModalOpen(true);
    }
  };

  const handleVerifyPrintPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (printInputPassword === 'kenji04') {
      setIsPrintUnlocked(true);
      setPrintPasswordError(false);
      setIsPrintPasswordModalOpen(false);
      setPrintInputPassword('');
      setTimeout(() => {
        window.print();
      }, 150);
    } else {
      setPrintPasswordError(true);
    }
  };

  // WordSearch state
  const [foundWords, setFoundWords] = useState<string[]>([]);

  if (!isOpen) return null;

  const topic = P3_WAVES_TOPIC;
  const mcqQuestions = topic.mcqWorksheet;
  const currentMcq = mcqQuestions[mcqIndex];

  // Calculate MCQ Score
  const totalMcqs = mcqQuestions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = mcqQuestions.filter(
    (q) => selectedAnswers[q.id] === q.correctAnswer
  ).length;

  const handleSelectMcqOption = (questionId: string, optionIdx: number) => {
    // Single attempt enforcement: students can only answer each question once
    if (selectedAnswers[questionId] !== undefined) return;

    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: optionIdx
    });
    setShowMcqExplanations({
      ...showMcqExplanations,
      [questionId]: true
    });
  };

  // Handle Google Form Submission to Teacher Inbox
  const handleGoogleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;

    // Calculate fill-in score
    const fillInCorrect = topic.fillBlankWorksheet.filter(
      item => item.answers.some(a => a.toLowerCase() === (fillAnswers[item.id] || '').trim().toLowerCase())
    ).length;

    const newSubmission: StudentSubmission = {
      id: 'sub-p3-' + Date.now(),
      studentName: studentName.trim(),
      studentEmail: studentEmail.trim() || undefined,
      teacherEmail: TEACHER_EMAIL,
      emailStatus: 'local',
      grade: studentGrade,
      topicId: topic.id,
      topicTitle: topic.title,
      submittedAt: new Date().toLocaleString(),
      scoreMcq: { score: correctCount, total: totalMcqs },
      scoreFillIn: { score: fillInCorrect, total: topic.fillBlankWorksheet.length },
      mcqAnswers: selectedAnswers,
      fillInAnswers: fillAnswers,
      structuredAnswers: structuredUserAnswers,
      teacherFeedback: studentNotes.trim() ? `Student Note: ${studentNotes.trim()}` : undefined,
      status: 'pending'
    };

    // Confetti celebration
    try {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback
    }

    if (onSubmitWork) {
      onSubmitWork(newSubmission);
    }

    setLastSubmission(newSubmission);
    setIsFormSubmitted(true);
  };

  // Crossword matrix calculation for complete printable Section D
  const cwRows = topic.crosswordPuzzle.gridSize.rows;
  const cwCols = topic.crosswordPuzzle.gridSize.cols;
  const cwSolutionMatrix: string[][] = Array(cwRows).fill(null).map(() => Array(cwCols).fill(''));
  const cwNumberMatrix: (number | null)[][] = Array(cwRows).fill(null).map(() => Array(cwCols).fill(null));

  topic.crosswordPuzzle.clues.forEach((c) => {
    let r = c.row;
    let col = c.col;
    if (cwNumberMatrix[r][col] === null) {
      cwNumberMatrix[r][col] = c.number;
    }
    for (let i = 0; i < c.answer.length; i++) {
      if (c.direction === 'across') {
        if (r < cwRows && (col + i) < cwCols) {
          cwSolutionMatrix[r][col + i] = c.answer[i];
        }
      } else {
        if ((r + i) < cwRows && col < cwCols) {
          cwSolutionMatrix[r + i][col] = c.answer[i];
        }
      }
    }
  });

  return (
    <>
      {createPortal(
        <div className="print-paper bg-white text-black p-6 space-y-8 font-sans">
          
          {/* Paper Header */}
          <div className="border-b-2 border-black pb-4 text-black">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-xl font-black uppercase tracking-tight">Mr. Ferry's IGCSE Physics Class</h1>
                <h2 className="text-xs font-bold text-slate-800 uppercase">Cambridge IGCSE Combined Science (0653) &bull; Physics P3: Waves & Electromagnetic Spectrum</h2>
                <p className="text-xs text-slate-600 font-semibold">Topical Past Paper Assessment & Revision Worksheet</p>
              </div>
              <div className="text-right text-xs border border-black p-2 font-mono">
                <p className="font-bold">Total Marks: 50</p>
                <p className="text-[11px] text-slate-700">Time Allowed: 45 Mins</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-400 text-xs font-serif">
              <div><strong>Student Name:</strong> ____________________________________</div>
              <div><strong>Class / Grade:</strong> ________________</div>
              <div><strong>Date:</strong> ________________</div>
            </div>
          </div>

          {/* SECTION A: MCQS */}
          <div className="space-y-4">
            <div className="border-b border-black pb-1">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black">
                SECTION A: Past Paper Multiple Choice Questions (14 Marks)
              </h2>
              <p className="text-xs text-slate-600 italic">
                Instructions: Read each question carefully. Circle or tick the letter [ A, B, C, or D ] corresponding to the correct answer.
              </p>
            </div>

            <div className="space-y-4 text-xs text-black">
              {mcqQuestions.map((q, idx) => (
                <div key={q.id} className="break-inside-avoid border-b border-slate-200 pb-3 text-xs text-black space-y-1.5">
                  <div className="flex justify-between items-start font-bold">
                    <span>Question {idx + 1}.</span>
                    {q.pastPaperRef && <span className="font-mono text-[10px] text-slate-500">{q.pastPaperRef}</span>}
                  </div>
                  <p className="font-medium text-slate-900 leading-relaxed">{q.question}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 pt-1">
                    {q.options.map((opt, optIdx) => (
                      <div key={optIdx} className="flex items-start space-x-2">
                        <span className="font-mono font-bold border border-slate-400 rounded px-1.5 py-0.2 text-[10px] shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="text-slate-800 leading-snug">{opt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION B: FILL-IN-THE-BLANKS */}
          <div className="space-y-4 page-break-before">
            <div className="border-b border-black pb-1">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black">
                SECTION B: Fill-in-the-Blanks Wave Terminology (6 Marks)
              </h2>
              <p className="text-xs text-slate-600 italic">
                Instructions: Complete each sentence by writing the exact physics term on the blank line provided.
              </p>
            </div>

            <div className="space-y-4 text-xs text-black">
              {topic.fillBlankWorksheet.map((item, idx) => (
                <div key={item.id} className="break-inside-avoid p-3 border border-slate-300 rounded space-y-2">
                  <p className="font-bold text-black">Item {idx + 1}.</p>
                  <p className="text-slate-900 font-medium leading-relaxed">{item.sentence}</p>
                  <div className="pt-1 flex items-center space-x-2 text-slate-700">
                    <span>Answer:</span>
                    <span className="inline-block border-b-2 border-black w-64">&nbsp;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION C: STRUCTURED THEORY QUESTIONS */}
          <div className="space-y-4 break-inside-avoid">
            <div className="border-b border-black pb-1">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black">
                SECTION C: Structured Theory & Calculation Questions (9 Marks)
              </h2>
              <p className="text-xs text-slate-600 italic">
                {topic.structuredWorksheet.context} Show all working and state appropriate units.
              </p>
            </div>

            <div className="space-y-6 text-xs text-black">
              {topic.structuredWorksheet.subQuestions.map((sq) => (
                <div key={sq.subId} className="break-inside-avoid space-y-2">
                  <div className="flex justify-between items-start font-bold">
                    <span>{sq.partLabel} {sq.prompt}</span>
                    <span className="font-mono text-[11px] whitespace-nowrap ml-2">[{sq.marks} {sq.marks === 1 ? 'mark' : 'marks'}]</span>
                  </div>
                  {/* Answer Lines for student writing */}
                  <div className="space-y-3 pt-2">
                    {Array.from({ length: Math.max(3, sq.marks * 2) }).map((_, lineIdx) => (
                      <div key={lineIdx} className="border-b border-slate-300 h-5 w-full"></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION D: CROSSWORD PUZZLE */}
          <div className="space-y-4 page-break-before">
            <div className="border-b border-black pb-1">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black">
                SECTION D: Waves & Optics Crossword Puzzle
              </h2>
              <p className="text-xs text-slate-600 italic">
                Instructions: Complete the crossword grid using the clues provided below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start break-inside-avoid text-xs text-black">
              {/* Grid */}
              <div className="flex justify-center">
                <div
                  className="grid gap-[1.5px] border-2 border-black bg-black p-1 rounded shadow-none"
                  style={{
                    gridTemplateColumns: `repeat(${topic.crosswordPuzzle.gridSize.cols}, minmax(0, 1fr))`,
                    width: '100%',
                    maxWidth: '360px',
                    backgroundColor: '#000000',
                  }}
                >
                  {cwSolutionMatrix.map((row, rIdx) =>
                    row.map((cellLetter, cIdx) => {
                      const isPart = cellLetter !== '';
                      const clueNum = cwNumberMatrix[rIdx][cIdx];

                      if (isPart) {
                        return (
                          <div
                            key={`${rIdx}-${cIdx}`}
                            className="relative aspect-square border-2 border-black bg-white text-black flex items-center justify-center font-bold text-xs"
                            style={{ backgroundColor: '#ffffff', borderColor: '#000000' }}
                          >
                            {clueNum && (
                              <span className="absolute top-0.5 left-0.5 text-[9px] font-mono font-black leading-none text-black">
                                {clueNum}
                              </span>
                            )}
                          </div>
                        );
                      }

                      return (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          className="relative aspect-square bg-black border border-black"
                          style={{ backgroundColor: '#000000', borderColor: '#000000' }}
                        />
                      );
                    })
                  )}
                </div>
              </div>

              {/* Clues */}
              <div className="space-y-4 text-xs text-black">
                <div>
                  <h3 className="font-bold border-b border-black pb-1 mb-2 uppercase text-xs">Across Clues</h3>
                  <div className="space-y-1 text-slate-800">
                    {topic.crosswordPuzzle.clues.filter(c => c.direction === 'across').map(c => (
                      <p key={c.number}><strong>{c.number}.</strong> {c.clue}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold border-b border-black pb-1 mb-2 uppercase text-xs">Down Clues</h3>
                  <div className="space-y-1 text-slate-800">
                    {topic.crosswordPuzzle.clues.filter(c => c.direction === 'down').map(c => (
                      <p key={c.number}><strong>{c.number}.</strong> {c.clue}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION E: WORD SEARCH PUZZLE */}
          <div className="space-y-4 break-inside-avoid">
            <div className="border-b border-black pb-1">
              <h2 className="text-sm font-bold uppercase tracking-wider text-black">
                SECTION E: Waves & EM Spectrum Word Search Puzzle
              </h2>
              <p className="text-xs text-slate-600 italic">
                Instructions: Find and circle all key physics vocabulary terms hidden in the grid below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start text-xs text-black">
              {/* Grid */}
              <div className="flex justify-center">
                <div
                  className="grid grid-cols-12 gap-0.5 bg-black p-1 border-2 border-black rounded"
                  style={{ backgroundColor: '#000000' }}
                >
                  {topic.wordSearchPuzzle.grid.map((row, rIdx) =>
                    row.map((char, cIdx) => (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        className="w-6 h-6 sm:w-7 sm:h-7 bg-white text-black font-mono font-black text-xs flex items-center justify-center border-2 border-black"
                        style={{ backgroundColor: '#ffffff', borderColor: '#000000' }}
                      >
                        {char}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Words List */}
              <div className="space-y-2">
                <h3 className="font-bold border-b border-black pb-1 uppercase text-xs">Terms to Locate</h3>
                <div className="space-y-2">
                  {topic.wordSearchPuzzle.words.map((w) => (
                    <div key={w.word} className="p-2 border border-slate-300 rounded">
                      <p className="font-bold font-mono tracking-wider text-black">{w.word}</p>
                      <p className="text-[11px] text-slate-700">{w.clue}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>,
        document.body
      )}

      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
        <div className="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[92vh] overflow-hidden my-auto">
          
          {/* Modal Header */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 border-b border-slate-800 shrink-0 flex items-center justify-between gap-4 no-print">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/30">Cambridge IGCSE 0653</span>
                  <span>Physics P3 &bull; Topical Test</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2 mt-0.5">
                  <span>Topical Test: P3 Waves & Electromagnetic Spectrum</span>
                </h2>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrintClick}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer shadow-sm"
                title={isTeacherUnlocked || isPrintUnlocked ? "Print Topical Test Paper for offline use" : "Teacher Password Required to Print Test Paper"}
              >
                <Printer className="w-4 h-4" />
                <span className="hidden sm:inline">Print Test Paper</span>
                {!(isTeacherUnlocked || isPrintUnlocked) && <Lock className="w-3.5 h-3.5 text-amber-300 ml-0.5 shrink-0" />}
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                title="Close Test"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

        {/* Test Mode Selector Navigation Tabs */}
        <div className="bg-slate-100 dark:bg-slate-800/80 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 shrink-0 flex items-center flex-wrap gap-2 text-xs font-semibold no-print">
          <button
            onClick={() => setActiveTestTab('mcq')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeTestTab === 'mcq'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Past Paper MCQs (14)</span>
            {answeredCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-white/20 text-[10px]">
                {correctCount}/{answeredCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTestTab('fillblank')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeTestTab === 'fillblank'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Fill-in-the-Blanks</span>
          </button>

          <button
            onClick={() => setActiveTestTab('structured')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeTestTab === 'structured'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span>Structured Theory</span>
          </button>

          <button
            onClick={() => setActiveTestTab('crossword')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeTestTab === 'crossword'
                ? 'bg-purple-600 text-white shadow-sm font-bold'
                : 'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Waves Crossword</span>
          </button>

          <button
            onClick={() => setActiveTestTab('wordsearch')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeTestTab === 'wordsearch'
                ? 'bg-emerald-600 text-white shadow-sm font-bold'
                : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Waves Word Search</span>
          </button>

          <button
            onClick={() => setActiveTestTab('submit')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center space-x-1.5 ${
              activeTestTab === 'submit'
                ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 hover:bg-amber-100'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit Form (Google Style)</span>
            {isFormSubmitted && (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            )}
          </button>
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 no-print">

          {/* TAB 1: PAST PAPER MCQS */}
          {activeTestTab === 'mcq' && (
            <div className="space-y-6">
              
              {/* Score Bar Banner */}
              <div className="bg-indigo-50 dark:bg-indigo-950/50 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-indigo-600 text-white font-bold shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-indigo-950 dark:text-indigo-200 uppercase tracking-wider">
                      Interactive Past Paper Quiz Progress
                    </h3>
                    <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium">
                      Answered {answeredCount} of {totalMcqs} Questions &bull; Score: <strong className="text-emerald-600 dark:text-emerald-400">{correctCount}</strong> / {answeredCount}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Lock className="w-3 h-3 text-indigo-600" />
                    <span>Single Attempt Allowed</span>
                  </span>
                </div>
              </div>

              {/* Question Navigator Piles */}
              <div className="flex items-center flex-wrap gap-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
                {mcqQuestions.map((q, idx) => {
                  const isSelected = mcqIndex === idx;
                  const isAnswered = selectedAnswers[q.id] !== undefined;
                  const isCorrect = isAnswered && selectedAnswers[q.id] === q.correctAnswer;

                  let navClass = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400';
                  if (isAnswered) {
                    navClass = isCorrect
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'bg-rose-600 text-white font-bold';
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => setMcqIndex(idx)}
                      className={`w-7 h-7 rounded-lg text-xs font-semibold transition flex items-center justify-center ${navClass} ${
                        isSelected ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900 scale-105 font-bold' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Active MCQ Question Card */}
              {currentMcq && (
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
                  
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 px-2.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900">
                      Question {mcqIndex + 1} of {totalMcqs}
                    </span>
                    {currentMcq.pastPaperRef && (
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        Ref: {currentMcq.pastPaperRef}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed">
                    {currentMcq.question}
                  </h3>

                  {/* Options List */}
                  <div className="space-y-2 pt-2">
                    {currentMcq.options.map((option, optIdx) => {
                      const userChoice = selectedAnswers[currentMcq.id];
                      const isChosen = userChoice === optIdx;
                      const isCorrect = optIdx === currentMcq.correctAnswer;
                      const isAnswered = userChoice !== undefined;

                      let optBtnStyle = 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800';

                      if (isAnswered) {
                        if (isCorrect) {
                          optBtnStyle = 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-bold cursor-not-allowed';
                        } else if (isChosen) {
                          optBtnStyle = 'bg-rose-50 dark:bg-rose-950/80 border-rose-500 text-rose-900 dark:text-rose-100 font-bold cursor-not-allowed';
                        } else {
                          optBtnStyle = 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-75';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectMcqOption(currentMcq.id, optIdx)}
                          className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition flex items-center justify-between space-x-3 ${optBtnStyle}`}
                        >
                          <div className="flex items-center space-x-3">
                            <span className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                              isAnswered && isCorrect
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : isAnswered && isChosen
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                            }`}>
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{option}</span>
                          </div>

                          {isAnswered && (
                            <span className="shrink-0">
                              {isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              ) : isChosen ? (
                                <XCircle className="w-4 h-4 text-rose-600" />
                              ) : null}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  {selectedAnswers[currentMcq.id] !== undefined && (
                    <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2 animate-in fade-in duration-200">
                      <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-white">
                        <Lightbulb className="w-4 h-4 text-amber-500" />
                        <span>Cambridge Mark Scheme Solution & Explanation:</span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {currentMcq.explanation}
                      </p>
                    </div>
                  )}

                  {/* Prev / Next buttons */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setMcqIndex(Math.max(0, mcqIndex - 1))}
                      disabled={mcqIndex === 0}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
                    >
                      &larr; Previous Question
                    </button>
                    <button
                      onClick={() => setMcqIndex(Math.min(totalMcqs - 1, mcqIndex + 1))}
                      disabled={mcqIndex === totalMcqs - 1}
                      className="px-3.5 py-1.5 rounded-lg bg-indigo-600 disabled:opacity-40 text-white text-xs font-bold hover:bg-indigo-700 transition flex items-center space-x-1"
                    >
                      <span>Next Question</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 2: FILL IN THE BLANKS */}
          {activeTestTab === 'fillblank' && (
            <div className="space-y-6">
              <div className="bg-indigo-50 dark:bg-indigo-950/50 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900">
                <h3 className="text-xs font-bold text-indigo-950 dark:text-indigo-200 uppercase tracking-wider mb-1">
                  Fill-in-the-Blanks Wave Terminology
                </h3>
                <p className="text-xs text-indigo-700 dark:text-indigo-300">
                  Type the exact missing term for each Cambridge syllabus definition below.
                </p>
              </div>

              <div className="space-y-4">
                {topic.fillBlankWorksheet.map((item, idx) => {
                  const userVal = fillAnswers[item.id] || '';
                  const isCorrect = item.answers.some(a => a.toLowerCase().trim() === userVal.trim().toLowerCase());

                  return (
                    <div key={item.id} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Item {idx + 1}
                      </p>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                        {item.sentence}
                      </p>
                      
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                        <input
                          type="text"
                          value={userVal}
                          onChange={(e) => setFillAnswers({ ...fillAnswers, [item.id]: e.target.value })}
                          placeholder="Type answer here..."
                          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-indigo-500 flex-1"
                        />

                        {fillChecked && (
                          <div className="flex items-center space-x-2">
                            {isCorrect ? (
                              <span className="px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center space-x-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Correct!</span>
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center space-x-1">
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Expected: {item.answers[0]}</span>
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {item.hints && item.hints.length > 0 && (
                        <p className="text-[11px] text-slate-400 italic">
                          Hint: {item.hints[0]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setFillChecked(!fillChecked)}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-sm"
                >
                  {fillChecked ? 'Hide Answers' : 'Check All Blanks'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: STRUCTURED THEORY */}
          {activeTestTab === 'structured' && (
            <div className="space-y-6">
              <div className="bg-indigo-50 dark:bg-indigo-950/50 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900">
                <h3 className="text-xs font-bold text-indigo-950 dark:text-indigo-200 uppercase tracking-wider mb-1">
                  Cambridge Past Paper Theory & Calculation Practice
                </h3>
                <p className="text-xs text-indigo-700 dark:text-indigo-300">
                  {topic.structuredWorksheet.context}
                </p>
              </div>

              {/* Teacher Lock Warning / Authorization Banner */}
              <div className="bg-amber-50/80 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-200 dark:border-amber-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isMarkSchemeUnlocked
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                      : 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                  }`}>
                    {isMarkSchemeUnlocked ? <CheckCircle2 className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200">
                      {isMarkSchemeUnlocked
                        ? 'Official Cambridge Mark Schemes Unlocked'
                        : 'Official Cambridge Mark Schemes Password Protected'}
                    </h4>
                    <p className="text-[11px] text-amber-700 dark:text-amber-300 leading-tight">
                      {isMarkSchemeUnlocked
                        ? 'Teacher password verified. Model answers and official mark scheme points are currently unlocked.'
                        : 'Students must complete answers independently. Entering Mr. Ferry\'s password is required to reveal model answers and mark schemes.'}
                    </p>
                  </div>
                </div>
                {!isMarkSchemeUnlocked && (
                  <button
                    onClick={() => handleOpenMarkSchemePasswordPrompt()}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shrink-0 flex items-center space-x-1.5 transition cursor-pointer shadow-sm"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Enter Mark Scheme Password</span>
                  </button>
                )}
              </div>

              <div className="space-y-5">
                {topic.structuredWorksheet.subQuestions.map((sq) => (
                  <div key={sq.subId} className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-xs text-indigo-600 dark:text-indigo-400">
                        {sq.partLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        [{sq.marks} {sq.marks === 1 ? 'mark' : 'marks'}]
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {sq.prompt}
                    </p>

                    <textarea
                      rows={3}
                      value={structuredUserAnswers[sq.subId] || ''}
                      onChange={(e) => setStructuredUserAnswers({ ...structuredUserAnswers, [sq.subId]: e.target.value })}
                      placeholder="Type your structured answer or step-by-step working here..."
                      className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium outline-none focus:border-indigo-500"
                    />

                    <div className="pt-2">
                      <button
                        onClick={() => handleToggleMarkScheme(sq.subId)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition flex items-center space-x-1.5 cursor-pointer ${
                          isMarkSchemeUnlocked && revealedMarkSchemes[sq.subId]
                            ? 'bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700'
                            : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/70'
                        }`}
                      >
                        {!isMarkSchemeUnlocked ? (
                          <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isMarkSchemeUnlocked
                            ? (revealedMarkSchemes[sq.subId] ? 'Hide Cambridge Mark Scheme' : 'Reveal Cambridge Mark Scheme')
                            : 'Reveal Cambridge Mark Scheme (Teacher Password Required)'}
                        </span>
                      </button>

                      {isMarkSchemeUnlocked && revealedMarkSchemes[sq.subId] && (
                        <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 animate-in fade-in">
                          <p className="text-xs font-bold text-slate-900 dark:text-white">Sample Answer:</p>
                          <p className="text-xs text-slate-700 dark:text-slate-300 italic">{sq.sampleAnswer}</p>
                          <p className="text-xs font-bold text-slate-900 dark:text-white pt-1">Mark Scheme Points:</p>
                          <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1">
                            {sq.markSchemePoints.map((pt, pIdx) => (
                              <li key={pIdx}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CROSSWORD PUZZLE */}
          {activeTestTab === 'crossword' && (
            <div className="space-y-4">
              <CrosswordView
                puzzle={topic.crosswordPuzzle}
                isTeacherUnlocked={isTeacherUnlocked}
                onOpenTeacherAuth={onOpenTeacherAuth}
              />
            </div>
          )}

          {/* TAB 5: WORD SEARCH */}
          {activeTestTab === 'wordsearch' && (
            <div className="space-y-4">
              <WordSearchView
                puzzle={topic.wordSearchPuzzle}
                isTeacherUnlocked={isTeacherUnlocked}
                onOpenTeacherAuth={onOpenTeacherAuth}
                onWordsFoundChange={setFoundWords}
              />
            </div>
          )}

          {/* TAB 6: GOOGLE FORM STYLE STUDENT SUBMISSION */}
          {activeTestTab === 'submit' && (
            <div className="space-y-6 max-w-2xl mx-auto py-2">
              
              {/* Google Form Header Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border-t-8 border-t-indigo-600 border-x border-b border-slate-200 dark:border-slate-800 shadow-md p-6 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  <Send className="w-4 h-4" />
                  <span>Google Form Classroom Submission</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Topical Test P3: Waves & EM Spectrum
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Submit your results directly to <strong>Mr. Ferry's Teacher Inbox</strong>. Enter your full name and grade below. Your answers and score summary will be packaged and sent instantly.
                </p>
                <div className="pt-2 flex items-center space-x-2 text-[11px] text-amber-600 dark:text-amber-400 font-semibold border-t border-slate-100 dark:border-slate-800">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Destination: Mr. Ferry&apos;s Teacher Inbox &amp; {TEACHER_EMAIL}</span>
                </div>
              </div>

              {isFormSubmitted ? (
                /* Success State Card */
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200 dark:border-emerald-800 shadow-md p-8 text-center space-y-4 animate-in fade-in zoom-in duration-300">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/80 rounded-full text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-300">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                      Submission Received!
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Your Topical Test P3 Waves results have been logged in Mr. Ferry&apos;s Teacher Inbox.
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-xl border border-slate-200 dark:border-slate-700 max-w-md mx-auto text-left space-y-2 text-xs">
                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                      <span className="text-slate-500">Student Name:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{studentName}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                      <span className="text-slate-500">Grade Level:</span>
                      <span className="font-bold text-slate-900 dark:text-white">Grade {studentGrade}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                      <span className="text-slate-500">MCQ Score:</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">{correctCount} / {totalMcqs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Status:</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider text-[10px] bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                        Logged in Teacher Inbox
                      </span>
                    </div>
                  </div>

                  {/* Email to ferrycugito@gmail.com Card */}
                  {lastSubmission && (
                    <div className="bg-indigo-50/70 dark:bg-indigo-950/30 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800/60 max-w-md mx-auto text-left space-y-2.5 text-xs">
                      <div className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                        <Mail className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        <span>Send Copy to {TEACHER_EMAIL}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                        Click below to open a pre-filled email addressed to <strong>{TEACHER_EMAIL}</strong> in your email app.
                      </p>
                      <a
                        href={buildMailtoHref(lastSubmission)}
                        className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-xs transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open in Email App ({TEACHER_EMAIL})</span>
                      </a>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={() => setIsFormSubmitted(false)}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition cursor-pointer"
                    >
                      Submit Another Response
                    </button>
                    <button
                      onClick={onClose}
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                    >
                      Done & Close
                    </button>
                  </div>
                </div>
              ) : (
                /* Form Card */
                <form onSubmit={handleGoogleFormSubmit} className="space-y-4">
                  
                  {/* Field 1: Student Name */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1.5">
                        1. Student Full Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="e.g. Jessica Tan"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                        Student Email (Optional)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="email"
                          value={studentEmail}
                          onChange={(e) => setStudentEmail(e.target.value)}
                          placeholder="e.g. student@school.edu"
                          className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Field 2: Grade Selection */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-2">
                    <label className="block text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      2. Grade Level <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      {(['9', '10'] as GradeLevel[]).map((g) => (
                        <label
                          key={g}
                          onClick={() => setStudentGrade(g)}
                          className={`p-3 rounded-xl border text-xs font-bold flex items-center space-x-2 cursor-pointer transition ${
                            studentGrade === g
                              ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-500 text-indigo-900 dark:text-indigo-200 ring-1 ring-indigo-500'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            studentGrade === g ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-400'
                          }`}>
                            {studentGrade === g && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                          </div>
                          <span>Grade {g}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Field 3: Test Progress Preview */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-3">
                    <label className="block text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      3. Test Completion & Score Summary
                    </label>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Past Paper MCQs:</span>
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">
                          {correctCount} / {totalMcqs} ({answeredCount} answered)
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Fill-in-the-Blanks:</span>
                        <span className="font-bold text-purple-600 dark:text-purple-400">
                          {Object.keys(fillAnswers).length} / {topic.fillBlankWorksheet.length} completed
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Structured Theory:</span>
                        <span className="font-bold text-amber-600 dark:text-amber-400">
                          {Object.keys(structuredUserAnswers).length} / {topic.structuredWorksheet.subQuestions.length} answered
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Word Search:</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          {foundWords.length} / {topic.wordSearchPuzzle.words.length} words
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Field 4: Student Comments */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-2">
                    <label className="block text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      4. Message or Questions for Mr. Ferry (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={studentNotes}
                      onChange={(e) => setStudentNotes(e.target.value)}
                      placeholder="Type any questions or notes for your teacher..."
                      className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Submit Action */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-amber-200/50 dark:shadow-none transition flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Work to Mr. Ferry&apos;s Teacher Inbox</span>
                    </button>
                  </div>

                </form>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-100 dark:bg-slate-800 p-4 border-t border-slate-200 dark:border-slate-800 shrink-0 flex items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
            <Award className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="hidden sm:inline">Cambridge IGCSE 0653 Combined Science Physics Syllabus</span>
            <span className="sm:hidden">IGCSE 0653 Physics</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTestTab('submit')}
              className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-95 text-slate-950 text-xs font-bold transition shadow-sm flex items-center space-x-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Form</span>
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-sm"
            >
              Close Test
            </button>
          </div>
        </div>

        {/* Dedicated Mark Scheme Password Verification Modal */}
        {isMarkSchemePasswordModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 no-print">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-xl text-amber-600 dark:text-amber-400 shrink-0">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                    Cambridge Mark Scheme Protection
                  </h3>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                    Password Required to Reveal Official Answers
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Students must complete test questions independently. Please enter Mr. Ferry's teacher password to unlock the official Cambridge mark scheme solutions.
              </p>

              <form onSubmit={handleVerifyMarkSchemePassword} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Teacher Password
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      value={markSchemeInputPassword}
                      onChange={(e) => {
                        setMarkSchemeInputPassword(e.target.value);
                        setMarkSchemePasswordError(false);
                      }}
                      placeholder="Enter password..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono tracking-widest outline-none focus:ring-2 focus:ring-amber-500"
                      autoFocus
                    />
                  </div>
                  {markSchemePasswordError && (
                    <div className="flex items-center space-x-1.5 text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Incorrect password! Access restricted to Mr. Ferry.</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMarkSchemePasswordModalOpen(false);
                      setMarkSchemePasswordError(false);
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white shadow-sm transition flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Unlock Mark Scheme</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Dedicated Print Password Verification Modal */}
        {isPrintPasswordModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 no-print">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Printer className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                    Print Test Paper Protection
                  </h3>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                    Teacher Password Required to Print Test Paper
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                To print physical copies of the P3 Waves test paper for classroom or offline use, please enter Mr. Ferry's teacher password.
              </p>

              <form onSubmit={handleVerifyPrintPassword} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Teacher Password
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      value={printInputPassword}
                      onChange={(e) => {
                        setPrintInputPassword(e.target.value);
                        setPrintPasswordError(false);
                      }}
                      placeholder="Enter password..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono tracking-widest outline-none focus:ring-2 focus:ring-indigo-500"
                      autoFocus
                    />
                  </div>
                  {printPasswordError && (
                    <div className="flex items-center space-x-1.5 text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Incorrect password! Access restricted to Mr. Ferry.</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPrintPasswordModalOpen(false);
                      setPrintPasswordError(false);
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Unlock & Print Paper</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  </>
  );
};
