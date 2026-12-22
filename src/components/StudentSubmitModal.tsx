import React, { useState } from 'react';
import { Send, CheckCircle2, User, GraduationCap, FileCheck, Mail, ExternalLink, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GradeLevel, StudentSubmission } from '../types';
import { TEACHER_EMAIL, buildMailtoHref } from '../services/emailSubmissionService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  topicTitle: string;
  topicId: string;
  grade: GradeLevel;
  mcqScore?: { score: number; total: number };
  fillInScore?: { score: number; total: number };
  crosswordScore?: { score: number; total: number };
  wordSearchScore?: { score: number; total: number };
  totalScore?: { score: number; total: number };
  mcqAnswers?: Record<string, number>;
  fillInAnswers?: Record<string, string>;
  structuredAnswers?: Record<string, string>;
  crosswordAnswers?: string[][];
  onSubmitSuccess: (submission: StudentSubmission) => void;
  onUpdateSubmission?: (updated: StudentSubmission) => void;
}

export const StudentSubmitModal: React.FC<Props> = ({
  isOpen,
  onClose,
  topicTitle,
  topicId,
  grade,
  mcqScore,
  fillInScore,
  crosswordScore,
  wordSearchScore,
  totalScore,
  mcqAnswers,
  fillInAnswers,
  structuredAnswers,
  crosswordAnswers,
  onSubmitSuccess,
  onUpdateSubmission
}) => {
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentGrade, setStudentGrade] = useState<GradeLevel>(grade);
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastSubmission, setLastSubmission] = useState<StudentSubmission | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;

    // Compute composite total if not passed
    const computedTotalScore = totalScore || {
      score: (mcqScore?.score || 0) + (fillInScore?.score || 0) + (crosswordScore?.score || 0) + (wordSearchScore?.score || 0),
      total: (mcqScore?.total || 0) + (fillInScore?.total || 0) + (crosswordScore?.total || 0) + (wordSearchScore?.total || 0)
    };

    const newSubmission: StudentSubmission = {
      id: 'sub-' + Date.now(),
      studentName: studentName.trim(),
      studentEmail: studentEmail.trim() || undefined,
      teacherEmail: TEACHER_EMAIL,
      emailStatus: 'local',
      grade: studentGrade,
      topicId,
      topicTitle,
      submittedAt: new Date().toLocaleString(),
      scoreMcq: mcqScore,
      scoreFillIn: fillInScore,
      scoreCrossword: crosswordScore,
      scoreWordSearch: wordSearchScore,
      totalScore: computedTotalScore,
      mcqAnswers,
      fillInAnswers,
      structuredAnswers,
      crosswordAnswers,
      teacherFeedback: notes.trim() ? `Student Note: ${notes.trim()}` : undefined,
      status: 'pending'
    };

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback
    }

    setLastSubmission(newSubmission);
    setIsSubmitted(true);
    onSubmitSuccess(newSubmission);
  };

  const handleCloseModal = () => {
    setIsSubmitted(false);
    setLastSubmission(null);
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[92vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
        
        {isSubmitted && lastSubmission ? (
          <div className="text-center py-4 space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/50 rounded-full text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Submission Logged!</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Thank you, <span className="font-bold text-blue-600">{lastSubmission.studentName}</span>. Your work for <span className="font-semibold">{topicTitle}</span> is saved in Mr. Ferry&apos;s Teacher Inbox.
            </p>

            {/* Email linkage card to ferrycugito@gmail.com */}
            <div className="bg-slate-50 dark:bg-slate-800/70 rounded-xl p-4 border border-slate-200 dark:border-slate-700 text-left space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Send Copy to {TEACHER_EMAIL}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Open a pre-filled submission email addressed to <strong>{TEACHER_EMAIL}</strong> in your email app so Mr. Ferry receives a copy directly.
              </p>
              <a
                href={buildMailtoHref(lastSubmission)}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-2 shadow-xs transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Email App ({TEACHER_EMAIL})</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
              >
                Done &amp; Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-xl text-blue-600 dark:text-blue-400">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Submit Assignment</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Send to Teacher&apos;s Inbox &amp; {TEACHER_EMAIL}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Email Submission Notice Banner */}
            <div className="mb-4 p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60">
              <div className="font-bold text-xs text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Linked to Mr. Ferry&apos;s Email ({TEACHER_EMAIL})</span>
              </div>
              <p className="text-[11px] text-indigo-700/80 dark:text-indigo-300/80 mt-0.5">
                After submitting to the Teacher&apos;s Inbox, click &ldquo;Open in Email App&rdquo; to send a copy directly to {TEACHER_EMAIL}.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Student Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Alexander Ferry"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
                    autoFocus
                  />
                </div>
              </div>

              {/* Student Email (optional, auto-filled with Google Sign-In) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                  Student Email (for Graded Feedback)
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="e.g. student@school.edu"
                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs font-medium"
                  />
                </div>
              </div>

              {/* Grade Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                  Grade Level
                </label>
                <div className="relative">
                  <GraduationCap className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    value={studentGrade}
                    onChange={(e) => setStudentGrade(e.target.value as GradeLevel)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
                  >
                    <option value="9">Grade 9</option>
                    <option value="10">Grade 10</option>
                  </select>
                </div>
              </div>

              {/* Summary of Scores being submitted */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                <span className="font-bold text-slate-700 dark:text-slate-200 block border-b border-slate-200 dark:border-slate-700 pb-1.5">
                  Assignment Score Breakdown:
                </span>
                
                <p className="text-slate-700 dark:text-slate-300 font-medium">
                  • Topic: <span className="font-bold">{topicTitle}</span>
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {mcqScore && (
                    <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50">
                      <span className="text-[10px] text-blue-700 dark:text-blue-300 block font-semibold">Multiple Choice</span>
                      <span className="font-bold text-sm text-blue-600 dark:text-blue-400">{mcqScore.score} / {mcqScore.total}</span>
                    </div>
                  )}

                  {fillInScore && (
                    <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50">
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-300 block font-semibold">Fill-In Blanks</span>
                      <span className="font-bold text-sm text-emerald-600 dark:text-emerald-400">{fillInScore.score} / {fillInScore.total}</span>
                    </div>
                  )}

                  {crosswordScore && (
                    <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/50">
                      <span className="text-[10px] text-purple-700 dark:text-purple-300 block font-semibold">Crossword Puzzle</span>
                      <span className="font-bold text-sm text-purple-600 dark:text-purple-400">{crosswordScore.score} / {crosswordScore.total} clues</span>
                    </div>
                  )}

                  {wordSearchScore && (
                    <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/50">
                      <span className="text-[10px] text-teal-700 dark:text-teal-300 block font-semibold">Word Search</span>
                      <span className="font-bold text-sm text-teal-600 dark:text-teal-400">{wordSearchScore.score} / {wordSearchScore.total} words</span>
                    </div>
                  )}
                </div>

                {/* Combined Total Score */}
                {totalScore && (
                  <div className="mt-2 p-2.5 rounded-lg bg-slate-900 text-white flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-amber-400 block tracking-wider">Combined Total Score</span>
                      <span className="text-xs text-slate-300">All 4 worksheet modules included</span>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-black font-mono text-amber-300">
                        {totalScore.score} / {totalScore.total}
                      </span>
                      <span className="text-[10px] text-slate-400 block font-mono">
                        ({totalScore.total > 0 ? Math.round((totalScore.score / totalScore.total) * 100) : 0}%)
                      </span>
                    </div>
                  </div>
                )}

                {structuredAnswers && Object.keys(structuredAnswers).length > 0 && (
                  <p className="text-slate-600 dark:text-slate-400 font-medium text-[11px] pt-1">
                    • Structured Answers: {Object.keys(structuredAnswers).length} written parts completed
                  </p>
                )}
              </div>

              {/* Message / Remarks */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
                  Message / Remarks to Mr Ferry (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any questions or notes about this assignment..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-xs"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition flex items-center space-x-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit to Teacher Inbox</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
