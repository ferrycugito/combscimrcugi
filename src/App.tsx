import React, { useState, useMemo } from 'react';
import { GradeLevel, StudentSubmission, SubjectCategory } from './types';
import { GRADE_9_TOPICS } from './data/grade9Data';
import { GRADE_10_TOPICS } from './data/grade10Data';
import { Header } from './components/Header';
import { LessonPlanView } from './components/LessonPlanView';
import { TopicSummaryView } from './components/TopicSummaryView';
import { WorksheetContainer } from './components/WorksheetContainer';
import { TeacherDashboard } from './components/TeacherDashboard';
import { TeacherPasswordModal } from './components/TeacherPasswordModal';
import { C10EnvironmentTestModal } from './components/C10EnvironmentTestModal';
import { C10TestPasswordModal } from './components/C10TestPasswordModal';
import { P3WavesTestModal } from './components/P3WavesTestModal';
import { Paper4MyeReview1 } from './components/Paper4MyeReview1';
import { Paper4MyeMockTest } from './components/Paper4MyeMockTest';
import { Paper2MyeMockTest } from './components/Paper2MyeMockTest';
import {
  BookOpen, FileText, FileCheck, Layers, Dna, FlaskConical, Zap, Sparkles, Lock, Award, FileSpreadsheet, ClipboardCheck, Search, X
} from 'lucide-react';

// Initial sample submissions for demonstration
const INITIAL_SAMPLE_SUBMISSIONS: StudentSubmission[] = [
  {
    id: 'sub-001',
    studentName: 'Alexander Chen',
    grade: '9',
    topicId: 'b1-characteristics',
    topicTitle: 'Characteristics of Living Organisms',
    submittedAt: '2026-08-01 09:15',
    scoreMcq: { score: 2, total: 2 },
    scoreFillIn: { score: 2, total: 2 },
    structuredAnswers: {
      'b1-sq1': 'Sensitivity',
      'b1-sq2': 'Excretion removes cell metabolic waste like urea. Egestion removes undigested food as faeces.',
      'b1-sq3': 'Fresh mass fluctuates with water absorption, while dry mass measures real organic cell material.'
    },
    teacherGrade: 'A*',
    teacherFeedback: 'Outstanding work! Very accurate distinction between excretion and egestion.',
    status: 'graded'
  },
  {
    id: 'sub-002',
    studentName: 'Sophia Martinez',
    grade: '10',
    topicId: 'b9-transport-animals',
    topicTitle: 'Transport in Animals (Circulatory System)',
    submittedAt: '2026-08-01 09:42',
    scoreMcq: { score: 2, total: 2 },
    scoreFillIn: { score: 2, total: 2 },
    structuredAnswers: {
      'b9-sq1': 'Hemoglobin',
      'b9-sq2': 'Oxygen diffuses down a concentration gradient from high concentration in RBCs to lower concentration in tissue cells.',
      'b9-sq3': 'Biconcave shape provides large surface area to volume ratio, and thin membrane gives short diffusion path.'
    },
    teacherGrade: 'A',
    teacherFeedback: 'Great answers. Clear explanation of red blood cell adaptations.',
    status: 'graded'
  },
  {
    id: 'sub-003',
    studentName: 'Ethan Williams',
    grade: '9',
    topicId: 'c1-states',
    topicTitle: 'States of Matter & Kinetic Theory',
    submittedAt: '2026-08-01 10:05',
    scoreMcq: { score: 1, total: 2 },
    scoreFillIn: { score: 2, total: 2 },
    structuredAnswers: {
      'c1-sq1': 'Particles are in a regular lattice and vibrate in fixed positions.',
      'c1-sq2': 'Energy is used to break particle bonds so temperature remains constant.'
    },
    status: 'pending'
  }
];

const STORAGE_KEY_SUBMISSIONS = 'mr_ferry_student_submissions_v1';
const STORAGE_KEY_C10_UNLOCKED = 'mr_ferry_c10_test_unlocked_v1';

export default function App() {
  const [activeGrade, setActiveGrade] = useState<GradeLevel>('9');
  const [activeTab, setActiveTab] = useState<'lessons' | 'summary' | 'worksheets' | 'paper2mock' | 'dashboard'>('summary');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<'all' | SubjectCategory>('all');
  const [topicSearchQuery, setTopicSearchQuery] = useState<string>('');
  
  const [selectedTopicId, setSelectedTopicId] = useState<string>('b1-characteristics');
  const [isTeacherUnlocked, setIsTeacherUnlocked] = useState<boolean>(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState<boolean>(false);
  const [isC10TestModalOpen, setIsC10TestModalOpen] = useState<boolean>(false);
  const [isC10PasswordModalOpen, setIsC10PasswordModalOpen] = useState<boolean>(false);
  const [isC10TestUnlocked, setIsC10TestUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY_C10_UNLOCKED) === 'true';
    } catch {
      return false;
    }
  });
  const [isP3WavesModalOpen, setIsP3WavesModalOpen] = useState<boolean>(false);
  const [pendingOpenP3Waves, setPendingOpenP3Waves] = useState<boolean>(false);
  const [isPaper4ReviewOpen, setIsPaper4ReviewOpen] = useState<boolean>(false);
  const [isPaper4MockOpen, setIsPaper4MockOpen] = useState<boolean>(false);
  
  // Initialize submissions permanently from LocalStorage if available
  const [submissions, setSubmissions] = useState<StudentSubmission[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SUBMISSIONS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('Failed to parse submissions from localStorage:', err);
    }
    return INITIAL_SAMPLE_SUBMISSIONS;
  });

  // Sync submissions permanently to LocalStorage whenever modified
  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SUBMISSIONS, JSON.stringify(submissions));
    } catch (err) {
      console.error('Failed to save submissions to localStorage:', err);
    }
  }, [submissions]);

  // Get current grade topics
  const currentGradeTopics = useMemo(() => {
    const list = activeGrade === '9' ? GRADE_9_TOPICS : GRADE_10_TOPICS;
    if (selectedSubjectFilter === 'all') return list;
    return list.filter((t) => t.subject === selectedSubjectFilter);
  }, [activeGrade, selectedSubjectFilter]);

  // Filter sidebar module list by keyword search
  const filteredTopics = useMemo(() => {
    const query = topicSearchQuery.trim().toLowerCase();
    if (!query) return currentGradeTopics;
    return currentGradeTopics.filter((t) => {
      const searchable = [
        t.code,
        t.title,
        t.description,
        t.subject,
        t.topicSummary?.syllabusCode || '',
        ...(t.lessonPlan?.keyVocabulary || [])
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });
  }, [currentGradeTopics, topicSearchQuery]);

  // Ensure selected topic exists in current grade topics list
  const currentTopic = useMemo(() => {
    const found = currentGradeTopics.find((t) => t.id === selectedTopicId);
    if (found) return found;
    return currentGradeTopics[0] || GRADE_9_TOPICS[0];
  }, [currentGradeTopics, selectedTopicId]);

  // Handle grade change
  const handleGradeChange = (grade: GradeLevel) => {
    setActiveGrade(grade);
    const newTopics = grade === '9' ? GRADE_9_TOPICS : GRADE_10_TOPICS;
    setSelectedTopicId(newTopics[0].id);
  };

  const handleAddSubmission = (submission: StudentSubmission) => {
    setSubmissions((prev) => [submission, ...prev]);
  };

  const handleUpdateSubmission = (updated: StudentSubmission) => {
    setSubmissions((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const handleDeleteSubmission = (submissionId: string) => {
    if (window.confirm('Are you sure you want to delete this student submission?')) {
      setSubmissions((prev) => prev.filter((s) => s.id !== submissionId));
    }
  };

  const handleClearSubmissions = () => {
    if (window.confirm('Are you sure you want to clear all student submissions from the dashboard?')) {
      setSubmissions([]);
    }
  };

  const handleResetSubmissions = () => {
    if (window.confirm('Reset student submissions to initial sample records?')) {
      setSubmissions(INITIAL_SAMPLE_SUBMISSIONS);
    }
  };

  const handleOpenC10Test = () => {
    if (isC10TestUnlocked || isTeacherUnlocked) {
      setIsC10TestModalOpen(true);
    } else {
      setIsC10PasswordModalOpen(true);
    }
  };

  const handleC10PasswordSuccess = () => {
    setIsC10TestUnlocked(true);
    try {
      sessionStorage.setItem(STORAGE_KEY_C10_UNLOCKED, 'true');
    } catch {
      // ignore
    }
    setIsC10PasswordModalOpen(false);
    setIsC10TestModalOpen(true);
  };

  const handleOpenP3WavesTest = () => {
    handleOpenC10Test();
  };

  const handleTeacherPasswordSuccess = () => {
    setIsTeacherUnlocked(true);
    setIsC10TestUnlocked(true);
    try {
      sessionStorage.setItem(STORAGE_KEY_C10_UNLOCKED, 'true');
    } catch {
      // ignore
    }
    if (pendingOpenP3Waves) {
      setIsC10TestModalOpen(true);
      setPendingOpenP3Waves(false);
    }
  };

  const handleTeacherPasswordClose = () => {
    setIsTeacherModalOpen(false);
    setPendingOpenP3Waves(false);
  };

  const handleTriggerPrint = () => {
    if (!isTeacherUnlocked) {
      setIsTeacherModalOpen(true);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans antialiased">
      
      {/* Header */}
      <Header
        activeGrade={activeGrade}
        onGradeChange={handleGradeChange}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isTeacherUnlocked={isTeacherUnlocked}
        isC10TestUnlocked={isC10TestUnlocked}
        onOpenTeacherAuth={() => setIsTeacherModalOpen(true)}
        onLockTeacher={() => setIsTeacherUnlocked(false)}
        onTriggerPrint={handleTriggerPrint}
        onOpenC10Test={handleOpenC10Test}
        onOpenP3WavesTest={handleOpenC10Test}
        onOpenPaper4Review={() => setIsPaper4ReviewOpen(true)}
        onOpenPaper4Mock={() => setIsPaper4MockOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {activeTab === 'dashboard' ? (
          <TeacherDashboard
            submissions={submissions}
            isTeacherUnlocked={isTeacherUnlocked}
            onOpenTeacherAuth={() => setIsTeacherModalOpen(true)}
            onUpdateSubmission={handleUpdateSubmission}
            onDeleteSubmission={handleDeleteSubmission}
            onClearSubmissions={handleClearSubmissions}
            onResetSubmissions={handleResetSubmissions}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Sidebar Navigation - Topic Selector */}
            <aside className="no-print lg:col-span-4 bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 sticky top-20">
              
              {/* Grade Header Badge */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Grade {activeGrade} Syllabus Modules
                  </h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800">
                  {currentGradeTopics.length} Topics
                </span>
              </div>

              {/* Featured Paper 4 MYE review 1 Callout Banner */}
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-violet-500/10 border border-indigo-200 dark:border-indigo-800/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center space-x-1">
                    <Award className="w-3 h-3 text-amber-500" />
                    <span>Cambridge Mock Exam</span>
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-indigo-200/60 dark:bg-indigo-950/80 text-indigo-900 dark:text-indigo-200 font-black">
                    80 Marks &bull; 9 Questions
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    Paper 4 MYE review 1
                  </h4>
                  <span className="text-[9px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300/60 px-1.5 py-0.5 rounded">
                    Official MS Included
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Full May/June 2026 Paper 4 Theory exam with step-by-step questions, diagrams, and instant feedback from the official mark scheme.
                </p>
                <button
                  onClick={() => setIsPaper4ReviewOpen(true)}
                  className="w-full py-1.5 px-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-xs transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-amber-300" />
                  <span>Launch Paper 4 MYE review 1</span>
                </button>
              </div>

              {/* Featured paper 4 MYE mock test Callout Banner */}
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-rose-500/10 via-orange-500/10 to-amber-500/10 border border-rose-200 dark:border-rose-800/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 flex items-center space-x-1">
                    <ClipboardCheck className="w-3 h-3 text-rose-500" />
                    <span>Paper 4 Mock Exam</span>
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-rose-200/60 dark:bg-rose-950/80 text-rose-900 dark:text-rose-200 font-black">
                    80 Marks &bull; 11 Questions
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    paper 4 MYE mock test
                  </h4>
                  <span className="text-[9px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300/60 px-1.5 py-0.5 rounded">
                    Official MS + Review
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Combined Science Paper 4 Extended Theory mock exam (Q1–Q11) with interactive diagrams, auto-marking, and instant Mark Scheme explanations.
                </p>
                <button
                  onClick={() => setIsPaper4MockOpen(true)}
                  className="w-full py-1.5 px-3 rounded-lg bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold text-xs shadow-xs transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-amber-200" />
                  <span>paper 4 MYE mock test</span>
                </button>
              </div>

              {/* Special C10 Chemistry of the Environment Featured Callout Banner */}
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border border-emerald-200 dark:border-emerald-800/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 text-emerald-500 animate-pulse" />
                    <span>Special Topical Test</span>
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-200/60 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 font-bold">
                    25 Marks (10 MCQs + 15 Structured)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    C10: Chemistry of the Environment Test
                  </h4>
                  {!(isC10TestUnlocked || isTeacherUnlocked) && (
                    <span className="text-[9px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300/60 px-1.5 py-0.5 rounded flex items-center space-x-1 shrink-0">
                      <Lock className="w-2.5 h-2.5" />
                      <span>Protected</span>
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  Cambridge 0653 Past Paper Test with 10 MCQs and 15 marks of structured theory on water purification, clean dry air, and greenhouse gases.
                </p>
                <button
                  onClick={handleOpenC10Test}
                  className="w-full py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>
                    {isC10TestUnlocked || isTeacherUnlocked
                      ? 'Launch C10 Environment Test'
                      : 'Unlock C10 Environment Test'}
                  </span>
                </button>
              </div>

              {/* Subject Category Filter Buttons */}
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-1 mb-1">
                  Filter Discipline
                </p>
                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-100 dark:border-slate-800 text-xs font-semibold">
                  <button
                    onClick={() => setSelectedSubjectFilter('all')}
                    className={`py-1 rounded-md transition-colors ${
                      selectedSubjectFilter === 'all'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs border border-slate-200 dark:border-slate-700 font-bold'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setSelectedSubjectFilter('Biology')}
                    className={`py-1 rounded-md transition-colors flex items-center justify-center space-x-1 ${
                      selectedSubjectFilter === 'Biology'
                        ? 'bg-emerald-600 text-white font-bold shadow-xs'
                        : 'text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                    }`}
                  >
                    <Dna className="w-3 h-3" />
                    <span>Bio</span>
                  </button>
                  <button
                    onClick={() => setSelectedSubjectFilter('Chemistry')}
                    className={`py-1 rounded-md transition-colors flex items-center justify-center space-x-1 ${
                      selectedSubjectFilter === 'Chemistry'
                        ? 'bg-purple-600 text-white font-bold shadow-xs'
                        : 'text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/40'
                    }`}
                  >
                    <FlaskConical className="w-3 h-3" />
                    <span>Chem</span>
                  </button>
                  <button
                    onClick={() => setSelectedSubjectFilter('Physics')}
                    className={`py-1 rounded-md transition-colors flex items-center justify-center space-x-1 ${
                      selectedSubjectFilter === 'Physics'
                        ? 'bg-indigo-600 text-white font-bold shadow-xs'
                        : 'text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40'
                    }`}
                  >
                    <Zap className="w-3 h-3" />
                    <span>Phys</span>
                  </button>
                </div>
              </div>

              {/* Keyword Search Bar above Module List */}
              <div className="space-y-1">
                <label htmlFor="sidebar-topic-search" className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-1 block">
                  Search Topics
                </label>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="sidebar-topic-search"
                    type="text"
                    value={topicSearchQuery}
                    onChange={(e) => setTopicSearchQuery(e.target.value)}
                    placeholder="Filter by keyword or code (e.g. B1, waves)..."
                    aria-label="Filter syllabus topics by keyword"
                    className="w-full pl-8 pr-8 py-2 text-xs bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition"
                  />
                  {topicSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setTopicSearchQuery('')}
                      aria-label="Clear topic search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* List of Topic Modules */}
              <div className="space-y-1.5 max-h-[calc(100vh-270px)] overflow-y-auto pr-1">
                <div className="flex items-center justify-between px-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Select Topic
                  </p>
                  {topicSearchQuery.trim() && (
                    <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                      {filteredTopics.length} of {currentGradeTopics.length} shown
                    </span>
                  )}
                </div>
                {filteredTopics.length === 0 ? (
                  <div className="p-4 rounded-lg border border-dashed border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 text-center space-y-2">
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      No topics match &ldquo;{topicSearchQuery.trim()}&rdquo;
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setTopicSearchQuery('')}
                        className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        Clear search
                      </button>
                      {selectedSubjectFilter !== 'all' && (
                        <>
                          <span className="text-slate-300 dark:text-slate-600">&bull;</span>
                          <button
                            type="button"
                            onClick={() => setSelectedSubjectFilter('all')}
                            className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                          >
                            Show all disciplines
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  filteredTopics.map((topic) => {
                    const isSelected = topic.id === currentTopic.id;
                    let badgeColor = 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300';
                    if (topic.subject === 'Biology') badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300';
                    if (topic.subject === 'Chemistry') badgeColor = 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300';

                    return (
                      <button
                        key={topic.id}
                        onClick={() => {
                          setSelectedTopicId(topic.id);
                          if (activeTab === 'paper2mock') {
                            setActiveTab('summary');
                          }
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border transition-all flex items-start space-x-2.5 ${
                          isSelected
                            ? 'bg-indigo-50 text-indigo-900 dark:bg-indigo-950/80 dark:text-indigo-100 border-indigo-200 dark:border-indigo-700 shadow-2xs'
                            : 'bg-white dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 border ${badgeColor}`}>
                          {topic.code}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h4 className={`text-xs font-semibold truncate ${isSelected ? 'text-indigo-950 dark:text-white font-bold' : 'text-slate-800 dark:text-slate-200'}`}>
                            {topic.title}
                          </h4>
                          <p className={`text-[11px] line-clamp-1 mt-0.5 ${isSelected ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-500 dark:text-slate-400'}`}>
                            {topic.description}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

            </aside>

            {/* Main Content Area (Lesson Plan / Summary / Worksheets) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Secondary Tab Switcher */}
              <div className="no-print bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap sm:flex-nowrap items-center gap-1.5">
                <button
                  onClick={() => setActiveTab('summary')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeTab === 'summary'
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Topic Summary</span>
                </button>

                <button
                  onClick={() => setActiveTab('lessons')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeTab === 'lessons'
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Lesson Plan</span>
                </button>

                <button
                  onClick={() => setActiveTab('worksheets')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeTab === 'worksheets'
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Worksheets & Practice</span>
                </button>

                <button
                  onClick={() => setActiveTab('paper2mock')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeTab === 'paper2mock'
                      ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-sm shadow-cyan-100 font-bold'
                      : 'text-cyan-700 dark:text-cyan-300 bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/70 dark:border-cyan-800/50 hover:bg-cyan-100/70'
                  }`}
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>paper 2 MYE mock test</span>
                </button>
              </div>

              {/* View Rendering */}
              {activeTab === 'summary' && (
                <TopicSummaryView summary={currentTopic.topicSummary} />
              )}

              {activeTab === 'lessons' && (
                <LessonPlanView plan={currentTopic.lessonPlan} />
              )}

              {activeTab === 'worksheets' && (
                <WorksheetContainer
                  module={currentTopic}
                  isTeacherUnlocked={isTeacherUnlocked}
                  onOpenTeacherAuth={() => setIsTeacherModalOpen(true)}
                  onSubmitWork={handleAddSubmission}
                  onUpdateSubmission={handleUpdateSubmission}
                />
              )}

              {activeTab === 'paper2mock' && (
                <Paper2MyeMockTest isTeacherUnlocked={isTeacherUnlocked} />
              )}

            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="no-print bg-slate-900 text-slate-400 text-[10px] tracking-widest uppercase py-3 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="font-bold text-white">Science Combined (0653)</span>
            <span>&bull; Classroom Portal</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>System Active: Grade 9 & Grade 10 Modules Ready</span>
          </div>
        </div>
      </footer>

      {/* Teacher Password Modal */}
      <TeacherPasswordModal
        isOpen={isTeacherModalOpen}
        onClose={handleTeacherPasswordClose}
        onSuccess={handleTeacherPasswordSuccess}
      />

      {/* C10 Environment Test Password Modal */}
      <C10TestPasswordModal
        isOpen={isC10PasswordModalOpen}
        onClose={() => setIsC10PasswordModalOpen(false)}
        onSuccess={handleC10PasswordSuccess}
      />

      {/* C10 Chemistry of the Environment Topical Test Modal */}
      <C10EnvironmentTestModal
        isOpen={isC10TestModalOpen}
        onClose={() => setIsC10TestModalOpen(false)}
        isTeacherUnlocked={isTeacherUnlocked}
        onOpenTeacherAuth={() => setIsTeacherModalOpen(true)}
        onSubmitWork={handleAddSubmission}
        onUpdateSubmission={handleUpdateSubmission}
      />

      {/* P3 Waves Topical Test Special Modal */}
      <P3WavesTestModal
        isOpen={isP3WavesModalOpen}
        onClose={() => setIsP3WavesModalOpen(false)}
        isTeacherUnlocked={isTeacherUnlocked}
        onOpenTeacherAuth={() => setIsTeacherModalOpen(true)}
        onSubmitWork={handleAddSubmission}
        onUpdateSubmission={handleUpdateSubmission}
      />

      {/* Paper 4 MYE Review 1 Examination Modal */}
      <Paper4MyeReview1
        isOpen={isPaper4ReviewOpen}
        onClose={() => setIsPaper4ReviewOpen(false)}
        isTeacherUnlocked={isTeacherUnlocked}
      />

      {/* paper 4 MYE mock test Examination Modal */}
      <Paper4MyeMockTest
        isOpen={isPaper4MockOpen}
        onClose={() => setIsPaper4MockOpen(false)}
        isTeacherUnlocked={isTeacherUnlocked}
      />

    </div>
  );
}
