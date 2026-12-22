import React, { useState } from 'react';
import { StudentSubmission, GradeLevel } from '../types';
import {
  Users, Search, Download, Trash2, CheckCircle2, Lock, Eye, Award,
  HardDrive, RotateCcw, Mail, ExternalLink
} from 'lucide-react';
import {
  TEACHER_EMAIL,
  buildMailtoHref,
  buildFeedbackMailtoHref
} from '../services/emailSubmissionService';

interface Props {
  submissions: StudentSubmission[];
  isTeacherUnlocked: boolean;
  onOpenTeacherAuth: () => void;
  onUpdateSubmission: (updated: StudentSubmission) => void;
  onDeleteSubmission?: (id: string) => void;
  onClearSubmissions: () => void;
  onResetSubmissions?: () => void;
}

export const TeacherDashboard: React.FC<Props> = ({
  submissions,
  isTeacherUnlocked,
  onOpenTeacherAuth,
  onUpdateSubmission,
  onDeleteSubmission,
  onClearSubmissions,
  onResetSubmissions
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');
  const [selectedSubmission, setSelectedSubmission] = useState<StudentSubmission | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [gradeText, setGradeText] = useState('');

  if (!isTeacherUnlocked) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-md text-center max-w-lg mx-auto my-12 space-y-4">
        <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/40 rounded-full text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Teacher Dashboard Restricted</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          The Teacher Dashboard contains confidential student submission records and performance analytics. Please verify with Mr. Ferry's master password to gain full access.
        </p>
        <button
          onClick={onOpenTeacherAuth}
          className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md transition"
        >
          Unlock Teacher Dashboard
        </button>
      </div>
    );
  }

  // Filter submissions
  const filtered = submissions.filter((sub) => {
    const matchesSearch =
      sub.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.topicTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || sub.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  });

  // Calculate statistics
  const totalSubmissions = submissions.length;
  const grade9Count = submissions.filter((s) => s.grade === '9').length;
  const grade10Count = submissions.filter((s) => s.grade === '10').length;

  const handleOpenDetail = (sub: StudentSubmission) => {
    setSelectedSubmission(sub);
    setFeedbackText(sub.teacherFeedback || '');
    setGradeText(sub.teacherGrade || '');
  };

  const handleSaveFeedback = () => {
    if (!selectedSubmission) return;
    const updated: StudentSubmission = {
      ...selectedSubmission,
      teacherFeedback: feedbackText,
      teacherGrade: gradeText,
      status: 'graded'
    };
    onUpdateSubmission(updated);
    setSelectedSubmission(updated);
  };

  const handleExportCSV = () => {
    if (submissions.length === 0) return;
    const headers = ['Student Name', 'Grade', 'Topic', 'Submitted At', 'MCQ Score', 'Fill-In Score', 'Crossword Score', 'Word Search Score', 'Total Score', 'Teacher Grade', 'Status'];
    const rows = submissions.map((s) => [
      `"${s.studentName}"`,
      `Grade ${s.grade}`,
      `"${s.topicTitle}"`,
      `"${s.submittedAt}"`,
      s.scoreMcq ? `"${s.scoreMcq.score}/${s.scoreMcq.total}"` : 'N/A',
      s.scoreFillIn ? `"${s.scoreFillIn.score}/${s.scoreFillIn.total}"` : 'N/A',
      s.scoreCrossword ? `"${s.scoreCrossword.score}/${s.scoreCrossword.total}"` : 'N/A',
      s.scoreWordSearch ? `"${s.scoreWordSearch.score}/${s.scoreWordSearch.total}"` : 'N/A',
      s.totalScore ? `"${s.totalScore.score}/${s.totalScore.total}"` : (s.scoreMcq && s.scoreFillIn ? `"${s.scoreMcq.score + s.scoreFillIn.score}/${s.scoreMcq.total + s.scoreFillIn.total}"` : 'N/A'),
      `"${s.teacherGrade || 'Pending'}"`,
      `"${s.status}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Mr_Ferry_Student_Submissions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-1">
            <Users className="w-4 h-4" />
            <span>Classroom Analytics & Submissions</span>
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono normal-case">
              <HardDrive className="w-3 h-3 text-emerald-400" />
              <span>Saved Permanently</span>
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Student Submissions & Performance</h2>
          <p className="text-xs text-slate-400 mt-1">
            Track Grade 9 and Grade 10 student homework responses. All student submissions stay saved permanently across sessions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition flex items-center space-x-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          {onResetSubmissions && (
            <button
              onClick={onResetSubmissions}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition flex items-center space-x-1.5 border border-slate-700"
              title="Reset to default sample data"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Samples</span>
            </button>
          )}
          <button
            onClick={onClearSubmissions}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-red-900/50 text-slate-300 hover:text-red-200 text-xs font-semibold transition flex items-center space-x-1.5 border border-slate-700"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-400" />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      {/* Email Submission Link Card (ferrycugito@gmail.com) */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-4 sm:p-5 border border-indigo-200 dark:border-indigo-800/70 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center flex-wrap gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Email Submission Link
              </h3>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                {TEACHER_EMAIL}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Students can send a copy of their submission directly to <strong>{TEACHER_EMAIL}</strong> using the <strong>Open in Email App</strong> button after submitting. Inside any submission below, you can also forward a copy to your email or reply with feedback via your email app.
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 font-medium mb-1">Total Submissions</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{totalSubmissions}</p>
          <div className="mt-2 h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, (totalSubmissions / 10) * 100)}%` }}></div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 font-medium mb-1">Grade 9 Students</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{grade9Count}</p>
          <div className="mt-2 h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500" style={{ width: `${totalSubmissions ? (grade9Count / totalSubmissions) * 100 : 0}%` }}></div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 font-medium mb-1">Grade 10 Students</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{grade10Count}</p>
          <div className="mt-2 h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500" style={{ width: `${totalSubmissions ? (grade10Count / totalSubmissions) * 100 : 0}%` }}></div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search student or topic..."
            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium outline-none focus:border-indigo-500"
          />
        </div>

        {/* Grade Filter */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-medium text-slate-500">Filter Grade:</span>
          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value as 'all' | GradeLevel)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none"
          >
            <option value="all">All Grades</option>
            <option value="9">Grade 9 Only</option>
            <option value="10">Grade 10 Only</option>
          </select>
        </div>

      </div>

      {/* Submissions Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-12 space-y-2">
            <Users className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">No student submissions found.</p>
            <p className="text-xs text-slate-400">Students can submit completed worksheets using the "Submit Homework" button.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 text-[10px]">
                  <th className="p-3.5">Student Name</th>
                  <th className="p-3.5">Grade</th>
                  <th className="p-3.5">Topic</th>
                  <th className="p-3.5">MCQ</th>
                  <th className="p-3.5">Fill-In</th>
                  <th className="p-3.5">Crossword</th>
                  <th className="p-3.5">Word Search</th>
                  <th className="p-3.5">Total Score</th>
                  <th className="p-3.5">Submitted At</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
                {filtered.map((sub) => {
                  const combinedTotal = sub.totalScore || {
                    score: (sub.scoreMcq?.score || 0) + (sub.scoreFillIn?.score || 0) + (sub.scoreCrossword?.score || 0) + (sub.scoreWordSearch?.score || 0),
                    total: (sub.scoreMcq?.total || 0) + (sub.scoreFillIn?.total || 0) + (sub.scoreCrossword?.total || 0) + (sub.scoreWordSearch?.total || 0)
                  };

                  return (
                    <tr key={sub.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                        <div className="flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0" />
                          <span>{sub.studentName}</span>
                        </div>
                        {sub.studentEmail && (
                          <div className="text-[10px] font-normal text-slate-500 pl-4 truncate max-w-[180px]">
                            {sub.studentEmail}
                          </div>
                        )}
                      </td>
                      <td className="p-3.5 font-semibold">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          sub.grade === '9' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300' : 'bg-amber-50 text-amber-800 border border-amber-100 dark:bg-amber-950/50 dark:text-amber-300'
                        }`}>
                          Grade {sub.grade}
                        </span>
                      </td>
                      <td className="p-3.5 font-medium">{sub.topicTitle}</td>
                      <td className="p-3.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {sub.scoreMcq ? `${sub.scoreMcq.score} / ${sub.scoreMcq.total}` : '—'}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {sub.scoreFillIn ? `${sub.scoreFillIn.score} / ${sub.scoreFillIn.total}` : '—'}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-purple-600 dark:text-purple-400">
                        {sub.scoreCrossword ? `${sub.scoreCrossword.score} / ${sub.scoreCrossword.total}` : '—'}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-teal-600 dark:text-teal-400">
                        {sub.scoreWordSearch ? `${sub.scoreWordSearch.score} / ${sub.scoreWordSearch.total}` : '—'}
                      </td>
                      <td className="p-3.5 font-mono font-black text-slate-900 dark:text-white">
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]">
                          {combinedTotal.total > 0 ? `${combinedTotal.score} / ${combinedTotal.total}` : '—'}
                        </span>
                      </td>
                      <td className="p-3.5 text-slate-500 text-[11px]">{sub.submittedAt}</td>
                      <td className="p-3.5">
                        <div className="flex flex-col items-start gap-1">
                          {sub.status === 'graded' ? (
                            <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                              Graded ({sub.teacherGrade || 'A'})
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 font-bold text-[10px]">
                              Pending
                            </span>
                          )}
                          {sub.emailStatus === 'sent' ? (
                            <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[9px] font-semibold">
                              Emailed to Gmail
                            </span>
                          ) : sub.emailStatus === 'synced' ? (
                            <span className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[9px] font-semibold">
                              Synced from Gmail
                            </span>
                          ) : null}
                        </div>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => handleOpenDetail(sub)}
                            className="px-2.5 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-semibold transition flex items-center space-x-1 text-xs"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Inspect</span>
                          </button>
                          {onDeleteSubmission && (
                            <button
                              onClick={() => onDeleteSubmission(sub.id)}
                              className="p-1.5 rounded-md bg-slate-100 hover:bg-red-100 dark:bg-slate-800 dark:hover:bg-red-950/60 text-slate-500 hover:text-red-600 transition"
                              title="Delete submission"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Individual Submission Detail Inspection Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto space-y-5">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Submission: {selectedSubmission.studentName}
                </h3>
                <p className="text-xs text-slate-500">
                  Grade {selectedSubmission.grade} • {selectedSubmission.topicTitle} • {selectedSubmission.submittedAt}
                </p>
              </div>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm px-2 py-1"
              >
                ✕ Close
              </button>
            </div>

            {/* Scores summary */}
            <div className="space-y-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50">
                  <span className="text-[10px] text-blue-700 dark:text-blue-300 block font-semibold">MCQ Score:</span>
                  <span className="font-mono font-bold text-sm text-blue-600 dark:text-blue-400">
                    {selectedSubmission.scoreMcq ? `${selectedSubmission.scoreMcq.score} / ${selectedSubmission.scoreMcq.total}` : 'N/A'}
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50">
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-300 block font-semibold">Fill-In Score:</span>
                  <span className="font-mono font-bold text-sm text-emerald-600 dark:text-emerald-400">
                    {selectedSubmission.scoreFillIn ? `${selectedSubmission.scoreFillIn.score} / ${selectedSubmission.scoreFillIn.total}` : 'N/A'}
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/50">
                  <span className="text-[10px] text-purple-700 dark:text-purple-300 block font-semibold">Crossword:</span>
                  <span className="font-mono font-bold text-sm text-purple-600 dark:text-purple-400">
                    {selectedSubmission.scoreCrossword ? `${selectedSubmission.scoreCrossword.score} / ${selectedSubmission.scoreCrossword.total}` : 'N/A'}
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/50">
                  <span className="text-[10px] text-teal-700 dark:text-teal-300 block font-semibold">Word Search:</span>
                  <span className="font-mono font-bold text-sm text-teal-600 dark:text-teal-400">
                    {selectedSubmission.scoreWordSearch ? `${selectedSubmission.scoreWordSearch.score} / ${selectedSubmission.scoreWordSearch.total}` : 'N/A'}
                  </span>
                </div>
              </div>

              {/* Combined Total Score in modal */}
              {(() => {
                const total = selectedSubmission.totalScore || {
                  score: (selectedSubmission.scoreMcq?.score || 0) + (selectedSubmission.scoreFillIn?.score || 0) + (selectedSubmission.scoreCrossword?.score || 0) + (selectedSubmission.scoreWordSearch?.score || 0),
                  total: (selectedSubmission.scoreMcq?.total || 0) + (selectedSubmission.scoreFillIn?.total || 0) + (selectedSubmission.scoreCrossword?.total || 0) + (selectedSubmission.scoreWordSearch?.total || 0)
                };

                return (
                  <div className="p-3 rounded-xl bg-slate-900 text-white flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-amber-400" />
                      <span className="font-bold text-slate-200">Total Homework Score (All Modules Included):</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-black text-amber-300 text-sm">
                        {total.score} / {total.total} pts
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        ({total.total > 0 ? Math.round((total.score / total.total) * 100) : 0}%)
                      </span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Structured Answers if available */}
            {selectedSubmission.structuredAnswers && Object.keys(selectedSubmission.structuredAnswers).length > 0 && (
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">Student Structured Responses:</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {Object.entries(selectedSubmission.structuredAnswers).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs border border-slate-200 dark:border-slate-700 space-y-1">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{key}:</span>
                      <p className="font-mono text-slate-800 dark:text-slate-200">{val || '(No answer provided)'}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Teacher Feedback & Grade Controls */}
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span>Mr Ferry's Grading & Feedback</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-amber-800 dark:text-amber-300 mb-1">
                    Assign Grade (A*, A, B, C, D, E)
                  </label>
                  <input
                    type="text"
                    value={gradeText}
                    onChange={(e) => setGradeText(e.target.value)}
                    placeholder="e.g. A*"
                    className="w-full px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-amber-800 dark:text-amber-300 mb-1">
                    Teacher Remarks / Feedback
                  </label>
                  <input
                    type="text"
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="e.g. Excellent explanation of diffusion!"
                    className="w-full px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedSubmission.studentEmail && (
                    <a
                      href={buildFeedbackMailtoHref(
                        selectedSubmission,
                        selectedSubmission.studentEmail,
                        gradeText,
                        feedbackText
                      )}
                      className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition inline-flex items-center space-x-1.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Reply Feedback via Email App</span>
                    </a>
                  )}

                  <a
                    href={buildMailtoHref(selectedSubmission)}
                    className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs inline-flex items-center space-x-1.5 hover:bg-slate-100 transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in Email App ({TEACHER_EMAIL})</span>
                  </a>
                </div>

                <button
                  onClick={handleSaveFeedback}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition flex items-center space-x-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save Feedback & Grade</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
