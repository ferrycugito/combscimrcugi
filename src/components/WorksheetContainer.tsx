import React, { useState, useEffect } from 'react';
import { TopicModule, StudentSubmission } from '../types';
import {
  Lock, Unlock, Printer, Send, HelpCircle, FileCheck, CheckCircle2,
  Grid, Search, BookOpenCheck, Award, Sparkles
} from 'lucide-react';
import { CrosswordView } from './CrosswordView';
import { WordSearchView } from './WordSearchView';
import { StudentSubmitModal } from './StudentSubmitModal';

interface Props {
  module: TopicModule;
  isTeacherUnlocked: boolean;
  onOpenTeacherAuth: () => void;
  onSubmitWork: (submission: StudentSubmission) => void;
  onUpdateSubmission?: (updated: StudentSubmission) => void;
}

// Normalize subscripts for student keyboard input tolerance (e.g. CH4 <-> CH₄, H2O <-> H₂O)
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

export const WorksheetContainer: React.FC<Props> = ({
  module,
  isTeacherUnlocked,
  onOpenTeacherAuth,
  onSubmitWork,
  onUpdateSubmission
}) => {
  const [activeWorksheetType, setActiveWorksheetType] = useState<
    'mcq' | 'fill' | 'structured' | 'crossword' | 'wordsearch'
  >('mcq');

  const [isRevealed, setIsRevealed] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // Student answer states
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [fillInAnswers, setFillInAnswers] = useState<Record<string, string>>({});
  const [structuredAnswers, setStructuredAnswers] = useState<Record<string, string>>({});
  const [crosswordGrid, setCrosswordGrid] = useState<string[][]>(() =>
    Array(module.crosswordPuzzle.gridSize.rows).fill(null).map(() => Array(module.crosswordPuzzle.gridSize.cols).fill(''))
  );
  const [crosswordScore, setCrosswordScore] = useState<{ score: number; total: number }>({
    score: 0,
    total: module.crosswordPuzzle.clues.length
  });
  const [wordSearchFoundWords, setWordSearchFoundWords] = useState<string[]>([]);

  // Reset when module changes
  useEffect(() => {
    setMcqAnswers({});
    setFillInAnswers({});
    setStructuredAnswers({});
    setCrosswordGrid(
      Array(module.crosswordPuzzle.gridSize.rows).fill(null).map(() => Array(module.crosswordPuzzle.gridSize.cols).fill(''))
    );
    setCrosswordScore({
      score: 0,
      total: module.crosswordPuzzle.clues.length
    });
    setWordSearchFoundWords([]);
    setIsRevealed(false);
  }, [module.id]);

  const toggleReveal = () => {
    if (!isTeacherUnlocked) {
      onOpenTeacherAuth();
    } else {
      setIsRevealed(!isRevealed);
    }
  };

  // Calculate MCQ score
  const calculateMcqScore = () => {
    let score = 0;
    module.mcqWorksheet.forEach((q) => {
      if (mcqAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    return { score, total: module.mcqWorksheet.length };
  };

  // Calculate Fill in score
  const calculateFillInScore = () => {
    let score = 0;
    module.fillBlankWorksheet.forEach((q) => {
      const userAns = normalizeSubscripts(fillInAnswers[q.id] || '');
      if (q.answers.some((a) => normalizeSubscripts(a) === userAns)) {
        score++;
      }
    });
    return { score, total: module.fillBlankWorksheet.length };
  };

  const currentMcqScore = calculateMcqScore();
  const currentFillInScore = calculateFillInScore();
  const currentWordSearchScore = {
    score: wordSearchFoundWords.length,
    total: module.wordSearchPuzzle.words.length
  };

  // Composite Total Score across all worksheets
  const totalScore = {
    score: currentMcqScore.score + currentFillInScore.score + crosswordScore.score + currentWordSearchScore.score,
    total: currentMcqScore.total + currentFillInScore.total + crosswordScore.total + currentWordSearchScore.total
  };

  const totalScorePercent = totalScore.total > 0 ? Math.round((totalScore.score / totalScore.total) * 100) : 0;

  return (
    <div className="space-y-6">
      
      {/* Worksheet Type Selector Tabs + Actions Bar */}
      <div className="no-print bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-3">
        
        {/* Type Tabs */}
        <div className="flex items-center flex-wrap gap-1.5 w-full lg:w-auto text-xs font-semibold">
          <button
            onClick={() => setActiveWorksheetType('mcq')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeWorksheetType === 'mcq'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Multiple Choice</span>
            <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono ${
              activeWorksheetType === 'mcq' ? 'bg-indigo-700 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}>
              {currentMcqScore.score}/{currentMcqScore.total}
            </span>
          </button>

          <button
            onClick={() => setActiveWorksheetType('fill')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeWorksheetType === 'fill'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Fill in Blanks</span>
            <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono ${
              activeWorksheetType === 'fill' ? 'bg-indigo-700 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}>
              {currentFillInScore.score}/{currentFillInScore.total}
            </span>
          </button>

          <button
            onClick={() => setActiveWorksheetType('structured')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeWorksheetType === 'structured'
                ? 'bg-indigo-600 text-white shadow-sm font-bold'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span>Structured Theory</span>
          </button>

          <button
            onClick={() => setActiveWorksheetType('crossword')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeWorksheetType === 'crossword'
                ? 'bg-purple-600 text-white shadow-sm font-bold'
                : 'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:bg-purple-100/50'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Crossword</span>
            <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono ${
              activeWorksheetType === 'crossword' ? 'bg-purple-700 text-white' : 'bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-200'
            }`}>
              {crosswordScore.score}/{crosswordScore.total}
            </span>
          </button>

          <button
            onClick={() => setActiveWorksheetType('wordsearch')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeWorksheetType === 'wordsearch'
                ? 'bg-emerald-600 text-white shadow-sm font-bold'
                : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100/50'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Word Search</span>
            <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono ${
              activeWorksheetType === 'wordsearch' ? 'bg-emerald-700 text-white' : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-200'
            }`}>
              {currentWordSearchScore.score}/{currentWordSearchScore.total}
            </span>
          </button>
        </div>

        {/* Live Total Score & Global Action Buttons */}
        <div className="flex items-center flex-wrap gap-2 w-full lg:w-auto justify-end">
          
          {/* Total Score Badge */}
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 text-white border border-slate-700 flex items-center space-x-2 text-xs shadow-xs" title="Combined Total Score including MCQ, Fill in blanks, Crossword, and Word Search">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-bold">Total Score:</span>
            <span className="font-mono font-black text-amber-300">{totalScore.score} / {totalScore.total}</span>
            <span className="text-[10px] text-slate-400 font-mono">({totalScorePercent}%)</span>
          </div>

          {/* Password Reveal Answers Button */}
          {(activeWorksheetType === 'mcq' ||
            activeWorksheetType === 'fill' ||
            activeWorksheetType === 'structured') && (
            <button
              onClick={toggleReveal}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center space-x-1.5 ${
                isRevealed && isTeacherUnlocked
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 hover:bg-amber-100'
              }`}
            >
              {isTeacherUnlocked ? (
                isRevealed ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-amber-600" />
              )}
              <span>{isRevealed && isTeacherUnlocked ? 'Hide Answers' : 'Reveal Answers'}</span>
            </button>
          )}

          {/* Submit Work Button */}
          <button
            onClick={() => setIsSubmitModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition flex items-center space-x-1.5 shadow-md shadow-amber-200 dark:shadow-none"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Submit Homework</span>
          </button>
        </div>

      </div>

      {/* Printable Header - Visible ONLY in Print Mode */}
      <div className="hidden print:block border-b-2 border-slate-900 pb-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight">Mr Ferry's IGCSE Combined Science Class</h1>
            <p className="text-xs text-slate-600">Cambridge Syllabus 0653 • {module.code}: {module.title}</p>
          </div>
          <div className="text-right text-xs space-y-1 font-mono">
            <p>Student Name: __________________________</p>
            <p>Grade: ________ Date: _______________</p>
          </div>
        </div>
      </div>

      {/* --- 1. MCQ WORKSHEET VIEW --- */}
      {activeWorksheetType === 'mcq' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {module.title} - Multiple Choice Questions
                </h3>
                <p className="text-xs text-slate-500">
                  Select the best option for each Cambridge past paper style question. Single attempt per question.
                </p>
              </div>
              <div className="text-xs font-bold px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full">
                Score: {currentMcqScore.score} / {currentMcqScore.total}
              </div>
            </div>

            <div className="space-y-6">
              {module.mcqWorksheet.map((q, qIdx) => {
                const selected = mcqAnswers[q.id];
                const isCorrect = selected === q.correctAnswer;
                const isAnswered = selected !== undefined;

                return (
                  <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        <span className="text-blue-600 mr-2">Q{qIdx + 1}.</span>
                        {q.question}
                      </p>
                      {q.pastPaperRef && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0">
                          {q.pastPaperRef}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isThisSelected = selected === optIdx;
                        const isThisCorrect = q.correctAnswer === optIdx;
                        let optionStyle = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-400';

                        if (isAnswered) {
                          if (isThisSelected) {
                            optionStyle = isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold cursor-not-allowed'
                              : 'bg-red-50 dark:bg-red-950/60 border-red-500 text-red-900 dark:text-red-200 font-bold cursor-not-allowed';
                          } else if (isThisCorrect && (isRevealed && isTeacherUnlocked)) {
                            optionStyle = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold cursor-not-allowed';
                          } else {
                            optionStyle = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-75';
                          }
                        } else if (isRevealed && isTeacherUnlocked && isThisCorrect) {
                          optionStyle = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={isAnswered}
                            onClick={() => {
                              if (!isAnswered) {
                                setMcqAnswers({ ...mcqAnswers, [q.id]: optIdx });
                              }
                            }}
                            className={`p-3 rounded-xl border text-xs text-left transition flex items-start space-x-2 ${optionStyle}`}
                          >
                            <span className="font-bold uppercase tracking-wider shrink-0 w-4">
                              {['A', 'B', 'C', 'D'][optIdx]}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation if answered or revealed */}
                    {((selected !== undefined) || (isRevealed && isTeacherUnlocked)) && (
                      <div className="p-3 rounded-lg bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 text-xs text-blue-900 dark:text-blue-200 space-y-1">
                        <span className="font-bold block">Cambridge Mark Scheme Note:</span>
                        <p>{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* --- 2. FILL IN THE BLANKS VIEW --- */}
      {activeWorksheetType === 'fill' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {module.title} - Fill in the Blanks
                </h3>
                <p className="text-xs text-slate-500">Complete the sentences using scientific terminology.</p>
              </div>
              <div className="text-xs font-bold px-3 py-1 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-full">
                Score: {currentFillInScore.score} / {currentFillInScore.total}
              </div>
            </div>

            <div className="space-y-4">
              {module.fillBlankWorksheet.map((item, idx) => {
                const userVal = fillInAnswers[item.id] || '';
                const isCorrect = item.answers.some((a) => normalizeSubscripts(a) === normalizeSubscripts(userVal));

                return (
                  <div key={item.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-3">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                      <span className="text-emerald-600 font-bold mr-2">{idx + 1}.</span>
                      {item.sentence}
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <input
                        type="text"
                        value={userVal}
                        onChange={(e) =>
                          setFillInAnswers({ ...fillInAnswers, [item.id]: e.target.value })
                        }
                        placeholder="Type answer here..."
                        className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none text-xs font-medium max-w-md"
                      />

                      {userVal.trim() && (
                        <span className={`text-xs font-bold flex items-center gap-1 ${isCorrect ? 'text-emerald-600' : 'text-red-500'}`}>
                          {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : null}
                          <span>{isCorrect ? 'Correct!' : 'Try again'}</span>
                        </span>
                      )}
                    </div>

                    {/* Teacher Reveal */}
                    {isRevealed && isTeacherUnlocked && (
                      <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 font-medium">
                        Official Answer(s): <span className="font-bold underline">{item.answers.join(' / ')}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* --- 3. STRUCTURED THEORY QUESTIONS VIEW --- */}
      {activeWorksheetType === 'structured' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {module.structuredWorksheet.questionNumber} - Cambridge Past Paper Theory
                </h3>
                <p className="text-xs text-slate-500">
                  Total Marks: {module.structuredWorksheet.totalMarks} marks • Extended / Core Theory Style
                </p>
              </div>
            </div>

            {module.structuredWorksheet.context && (
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 text-xs text-blue-900 dark:text-blue-200 font-medium mb-5 leading-relaxed">
                {module.structuredWorksheet.context}
              </div>
            )}

            <div className="space-y-6">
              {module.structuredWorksheet.subQuestions.map((sub, sIdx) => {
                const userVal = structuredAnswers[sub.subId] || '';

                return (
                  <div key={sub.subId} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        <span className="text-indigo-600 mr-2">{sub.partLabel}</span>
                        {sub.prompt}
                      </p>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 shrink-0">
                        [{sub.marks} {sub.marks === 1 ? 'mark' : 'marks'}]
                      </span>
                    </div>

                    <textarea
                      rows={3}
                      value={userVal}
                      onChange={(e) =>
                        setStructuredAnswers({ ...structuredAnswers, [sub.subId]: e.target.value })
                      }
                      placeholder="Type your structured explanation / calculation working..."
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none text-xs leading-relaxed"
                    />

                    {/* Teacher Mark Scheme Reveal */}
                    {isRevealed && isTeacherUnlocked && (
                      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 space-y-2 text-xs">
                        <div className="flex items-center space-x-2 text-amber-800 dark:text-amber-300 font-bold">
                          <Unlock className="w-4 h-4" />
                          <span>Official Cambridge Mark Scheme Points:</span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-amber-900 dark:text-amber-200">
                          {sub.markSchemePoints.map((pt, pIdx) => (
                            <li key={pIdx}>{pt}</li>
                          ))}
                        </ul>
                        <div className="pt-2 border-t border-amber-200 dark:border-amber-800/50">
                          <span className="font-bold text-amber-800 dark:text-amber-300">Model Sample Answer:</span>
                          <p className="text-amber-900 dark:text-amber-100 font-mono mt-0.5">{sub.sampleAnswer}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* --- 4. CROSSWORD PUZZLE VIEW --- */}
      {activeWorksheetType === 'crossword' && (
        <CrosswordView
          puzzle={module.crosswordPuzzle}
          isTeacherUnlocked={isTeacherUnlocked}
          onOpenTeacherAuth={onOpenTeacherAuth}
          savedGrid={crosswordGrid}
          onGridChange={(grid, sc) => {
            setCrosswordGrid(grid);
            setCrosswordScore({ score: sc.score, total: sc.total });
          }}
        />
      )}

      {/* --- 5. WORD SEARCH VIEW --- */}
      {activeWorksheetType === 'wordsearch' && (
        <WordSearchView
          puzzle={module.wordSearchPuzzle}
          isTeacherUnlocked={isTeacherUnlocked}
          onOpenTeacherAuth={onOpenTeacherAuth}
          savedFoundWords={wordSearchFoundWords}
          onWordsFoundChange={(foundWords) => setWordSearchFoundWords(foundWords)}
        />
      )}

      {/* Student Submission Modal */}
      <StudentSubmitModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        topicTitle={module.title}
        topicId={module.id}
        grade={module.grade}
        mcqScore={currentMcqScore}
        fillInScore={currentFillInScore}
        crosswordScore={crosswordScore}
        wordSearchScore={currentWordSearchScore}
        totalScore={totalScore}
        mcqAnswers={mcqAnswers}
        fillInAnswers={fillInAnswers}
        structuredAnswers={structuredAnswers}
        crosswordAnswers={crosswordGrid}
        onSubmitSuccess={onSubmitWork}
        onUpdateSubmission={onUpdateSubmission}
      />

    </div>
  );
};
