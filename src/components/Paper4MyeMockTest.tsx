import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Eye,
  EyeOff,
  Award,
  BookmarkCheck,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Printer,
  Clock,
  Check,
  Table2,
  Lightbulb,
  AlertCircle,
  Lock,
  Unlock,
  Play,
  Pause,
  Timer
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  PAPER_4_MOCK_INFO,
  PAPER_4_MYE_MOCK_QUESTIONS,
  Paper4MockPart,
  Paper4MockQuestion
} from '../data/paper4MyeMockData';
import { MockAnswerPasswordModal } from './MockAnswerPasswordModal';

type PendingUnlockAction =
  | { type: 'unlockOnly' }
  | { type: 'fullMarkScheme' }
  | { type: 'checkPart'; part: Paper4MockPart }
  | { type: 'togglePartMs'; partId: string }
  | { type: 'checkAll' }
  | null;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isTeacherUnlocked?: boolean;
}

const normalize = (str: string) =>
  str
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
    .replace(/⁺/g, '+')
    .replace(/⁻/g, '-')
    .replace(/\s+/g, ' ');

const PAPER_4_DURATION_SECONDS = 90 * 60; // 1 hour 30 minutes (5400 seconds)

const formatCountdown = (totalSeconds: number): string => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
};

export const Paper4MyeMockTest: React.FC<Props> = ({
  isOpen,
  onClose
}) => {
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number>(0);
  const [selectedSubject, setSelectedSubject] = useState<'all' | 'Biology' | 'Chemistry' | 'Physics'>('all');
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [showFullMarkSchemeModal, setShowFullMarkSchemeModal] = useState<boolean>(false);
  const [showPeriodicTableModal, setShowPeriodicTableModal] = useState<boolean>(false);

  // Answer-reveal Password Lock (kenji040912)
  const [isAnswerUnlocked, setIsAnswerUnlocked] = useState<boolean>(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState<boolean>(false);
  const [pendingUnlockAction, setPendingUnlockAction] = useState<PendingUnlockAction>(null);

  // Visual Countdown Timer (90 minutes for 80-mark Paper 4)
  const [remainingSeconds, setRemainingSeconds] = useState<number>(PAPER_4_DURATION_SECONDS);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
  const [timeUpDismissed, setTimeUpDismissed] = useState<boolean>(false);

  // Candidate Metadata
  const [candidateName, setCandidateName] = useState<string>('');
  const [candidateNumber, setCandidateNumber] = useState<string>('');

  // Answers state
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [workingNotes, setWorkingNotes] = useState<Record<string, string>>({});
  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, string>>({});
  const [multiChoiceAnswers, setMultiChoiceAnswers] = useState<Record<string, string[]>>({});
  const [multiFieldAnswers, setMultiFieldAnswers] = useState<Record<string, Record<string, string>>>({});
  const [boldPairAnswers, setBoldPairAnswers] = useState<Record<string, [string, string]>>({});

  // Interactive diagram states
  // Q4(b): Na outer crosses (0 or 8), Na charge ('+' | '-' | ''), F outer ('7dots' | '7dots1cross'), F charge ('+' | '-' | '')
  const [nafState, setNafState] = useState<{
    naElectrons: 'empty' | '8crosses';
    naCharge: '' | '+' | '−';
    fElectrons: '7dots' | '7dots1cross';
    fCharge: '' | '+' | '−';
  }>({
    naElectrons: 'empty',
    naCharge: '',
    fElectrons: '7dots',
    fCharge: ''
  });

  // Q6(a)(iii): clicked point on Fig. 6.1 speed-time graph (in data coordinates: t in [0,90], v in [0,30])
  const [graphPointX, setGraphPointX] = useState<{ t: number; v: number } | null>(null);

  // Q9(a)(ii): clicked SVG point on Fig. 9.1 female repro diagram (svg coords 0..260 x 0..230)
  const [reproPointV, setReproPointV] = useState<{ x: number; y: number } | null>(null);

  // Q11(b)(iii): interactive cracking conditions & displayed ethene structure builder
  const [crackingState, setCrackingState] = useState<{
    cond1: string;
    cond2: string;
    bondType: '' | 'single' | 'double';
    hPerCarbon: '' | '1' | '2' | '3';
  }>({
    cond1: '',
    cond2: '',
    bondType: '',
    hPerCarbon: ''
  });

  // Review / Checking / Mark Scheme Visibility
  const [checkedParts, setCheckedParts] = useState<Record<string, boolean>>({});
  const [revealedMarkSchemes, setRevealedMarkSchemes] = useState<Record<string, boolean>>({});
  const [awardedMarks, setAwardedMarks] = useState<Record<string, number>>({});

  const filteredQuestions = useMemo(() => {
    if (selectedSubject === 'all') return PAPER_4_MYE_MOCK_QUESTIONS;
    return PAPER_4_MYE_MOCK_QUESTIONS.filter((q) => q.subject === selectedSubject);
  }, [selectedSubject]);

  const currentQuestion = filteredQuestions[activeQuestionIdx] || filteredQuestions[0];

  const totalPaperMarks = PAPER_4_MOCK_INFO.totalMarks; // 80 marks

  const currentTotalScore = useMemo(() => {
    return Object.values(awardedMarks).reduce<number>((sum, val) => sum + (Number(val) || 0), 0);
  }, [awardedMarks]);

  const isPartAnswered = (part: Paper4MockPart): boolean => {
    if (part.type === 'text' || part.type === 'number') return Boolean((textAnswers[part.id] || '').trim());
    if (part.type === 'choice') return Boolean(choiceAnswers[part.id]);
    if (part.type === 'multi-choice') return (multiChoiceAnswers[part.id]?.length ?? 0) > 0;
    if (part.type === 'multi-field') {
      const map: Record<string, string> = multiFieldAnswers[part.id] || {};
      return Object.values(map).some((v) => String(v || '').trim().length > 0);
    }
    if (part.type === 'bold-pairs') {
      const pair = boldPairAnswers[part.id];
      return Boolean(pair && (pair[0] || pair[1]));
    }
    if (part.type === 'interactive-naf') {
      return nafState.naElectrons !== 'empty' || Boolean(nafState.naCharge) || nafState.fElectrons !== '7dots' || Boolean(nafState.fCharge);
    }
    if (part.type === 'interactive-graph-x') return Boolean(graphPointX);
    if (part.type === 'interactive-repro-v') return Boolean(reproPointV);
    if (part.type === 'interactive-cracking') {
      return Boolean(
        crackingState.cond1.trim() ||
          crackingState.cond2.trim() ||
          crackingState.bondType ||
          crackingState.hPerCarbon
      );
    }
    return false;
  };

  const totalPartsCount = useMemo(
    () => PAPER_4_MYE_MOCK_QUESTIONS.reduce((acc, q) => acc + q.parts.length, 0),
    []
  );

  const { totalAnsweredCount, attemptedMarksCount } = useMemo(() => {
    let count = 0;
    let marks = 0;
    PAPER_4_MYE_MOCK_QUESTIONS.forEach((q) => {
      q.parts.forEach((p) => {
        if (isPartAnswered(p)) {
          count += 1;
          marks += p.marks;
        }
      });
    });
    return { totalAnsweredCount: count, attemptedMarksCount: marks };
  }, [textAnswers, choiceAnswers, multiChoiceAnswers, multiFieldAnswers, boldPairAnswers, nafState, graphPointX, reproPointV, crackingState]);

  useEffect(() => {
    if (!isOpen || !isTimerRunning) return;
    const intervalId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [isOpen, isTimerRunning]);

  const timerPercentRemaining = Math.max(0, Math.min(100, (remainingSeconds / PAPER_4_DURATION_SECONDS) * 100));
  const timerElapsedSeconds = PAPER_4_DURATION_SECONDS - remainingSeconds;
  const suggestedMarksByNow = Math.min(
    totalPaperMarks,
    Math.round((timerElapsedSeconds / PAPER_4_DURATION_SECONDS) * totalPaperMarks)
  );
  const timerStatus: 'normal' | 'warning' | 'critical' | 'expired' =
    remainingSeconds === 0
      ? 'expired'
      : remainingSeconds <= 5 * 60
      ? 'critical'
      : remainingSeconds <= 20 * 60
      ? 'warning'
      : 'normal';

  const handleToggleTimer = () => {
    if (remainingSeconds === 0) {
      setRemainingSeconds(PAPER_4_DURATION_SECONDS);
      setTimeUpDismissed(false);
      setIsTimerRunning(true);
      return;
    }
    setIsTimerRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    setRemainingSeconds(PAPER_4_DURATION_SECONDS);
    setTimeUpDismissed(false);
    setIsTimerRunning(true);
  };

  // Grade thresholds scaled for 80 marks (Cambridge Extended 0653 standards)
  const calculatedGrade = useMemo(() => {
    const s = currentTotalScore;
    if (s >= 65) return { grade: 'A*', color: 'text-purple-600 bg-purple-50 border-purple-200' };
    if (s >= 54) return { grade: 'A', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' };
    if (s >= 44) return { grade: 'B', color: 'text-teal-600 bg-teal-50 border-teal-200' };
    if (s >= 35) return { grade: 'C', color: 'text-blue-600 bg-blue-50 border-blue-200' };
    if (s >= 28) return { grade: 'D', color: 'text-amber-600 bg-amber-50 border-amber-200' };
    if (s >= 20) return { grade: 'E', color: 'text-orange-600 bg-orange-50 border-orange-200' };
    return { grade: 'U', color: 'text-rose-600 bg-rose-50 border-rose-200' };
  }, [currentTotalScore]);

  const evaluatePartMarks = (part: Paper4MockPart): number => {
    if (part.type === 'choice') {
      return choiceAnswers[part.id] === part.correctAnswer ? part.marks : 0;
    }

    if (part.type === 'number') {
      const val = normalize(textAnswers[part.id] || '').replace(/[^\d.-]/g, '');
      const valid = [String(part.correctAnswer), ...(part.acceptableAnswers || [])].map((a) => normalize(a));
      if (valid.includes(val)) return part.marks;
      // Partial mark if working shown on multi-mark calculation
      if ((workingNotes[part.id] || '').trim().length > 6 && part.marks >= 2) return 1;
      return 0;
    }

    if (part.type === 'multi-choice') {
      const selected = multiChoiceAnswers[part.id] || [];
      const correctArr = Array.isArray(part.correctAnswer) ? part.correctAnswer : [part.correctAnswer];
      const hits = selected.filter((s) => correctArr.includes(s)).length;
      const misses = selected.filter((s) => !correctArr.includes(s)).length;
      return Math.max(0, Math.min(part.marks, hits - misses));
    }

    if (part.type === 'bold-pairs' && part.boldPairs) {
      const pair = boldPairAnswers[part.id] || ['', ''];
      let score = 0;
      part.boldPairs.forEach((bp, idx) => {
        if (pair[idx] === bp.correct) score += 1;
      });
      return Math.min(part.marks, score);
    }

    if (part.type === 'multi-field' && part.multiFields) {
      const map = multiFieldAnswers[part.id] || {};
      const usedAnswers = new Set<string>();
      let matches = 0;
      part.multiFields.forEach((field) => {
        const raw = normalize(map[field.id] || '');
        if (!raw) return;
        const matchedKey = field.acceptable.find((acc) => {
          const normAcc = normalize(acc);
          return raw === normAcc || (normAcc.length >= 3 && raw.includes(normAcc));
        });
        if (matchedKey) {
          // Prevent giving two marks for repeating the same answer in unordered lists (Q1, Q5a(i), Q7a, Q11c(ii))
          if (
            part.id === 'p4m-q1' ||
            part.id === 'p4m-q5-a-i' ||
            part.id === 'p4m-q7-a' ||
            part.id === 'p4m-q11-c-ii'
          ) {
            if (!usedAnswers.has(matchedKey)) {
              usedAnswers.add(matchedKey);
              matches += 1;
            }
          } else {
            matches += 1;
          }
        }
      });

      // Special Cambridge MS rules
      if (part.id === 'p4m-q2-a') {
        if (matches === 3) return 2;
        if (matches >= 1) return 1;
        return 0;
      }
      if (part.id === 'p4m-q2-d') {
        const li = normalize(map['li'] || '');
        const o2 = normalize(map['o2'] || '');
        const li2o = normalize(map['li2o'] || '');
        if (li === '4' && (o2 === '1' || o2 === '') && li2o === '2') return 2;
        if (li2o === '2' || li === '4') return 1;
        return 0;
      }
      if (part.id === 'p4m-q7-a') {
        return matches >= 2 ? 1 : 0;
      }
      if (part.id === 'p4m-q11-a') {
        const f1 = normalize(map['f1'] || '');
        const f2 = normalize(map['f2'] || '');
        const f3 = normalize(map['f3'] || '');
        const f4 = normalize(map['f4'] || '');
        const endsOk = f1.includes('refinery') && f4.includes('bitumen');
        const midOk = f2.includes('naphtha') && f3.includes('diesel');
        if (endsOk && midOk) return 2;
        const reversedOk = f1.includes('bitumen') && f2.includes('diesel') && f3.includes('naphtha') && f4.includes('refinery');
        if (reversedOk || endsOk || midOk) return 1;
        return 0;
      }
      if (part.id === 'p4m-q11-c-ii') {
        const s1 = normalize(map['strat1'] || '');
        const s2 = normalize(map['strat2'] || '');
        const categorize = (s: string) => {
          if (!s) return null;
          if (s.includes('tree') || s.includes('plant') || s.includes('forest')) return 'trees';
          if (s.includes('fossil') || s.includes('coal') || s.includes('oil') || s.includes('petrol')) return 'fossil';
          if (s.includes('renew') || s.includes('solar') || s.includes('wind') || s.includes('hydro') || s.includes('nuclear')) return 'renewable';
          if (s.includes('capture') || s.includes('transport') || s.includes('electric') || s.includes('walk') || s.includes('bicycle')) return 'other';
          return null;
        };
        const cats = new Set([categorize(s1), categorize(s2)].filter(Boolean));
        return Math.min(2, cats.size);
      }
      return Math.min(part.marks, matches);
    }

    if (part.type === 'interactive-naf') {
      let score = 0;
      if (nafState.naElectrons === '8crosses') score += 1;
      if (nafState.fElectrons === '7dots1cross') score += 1;
      if (nafState.naCharge === '+' && nafState.fCharge === '−') score += 1;
      return score;
    }

    if (part.type === 'interactive-cracking') {
      let score = 0;
      const condText = normalize(`${crackingState.cond1} ${crackingState.cond2}`);
      const hasTemp =
        condText.includes('temp') ||
        condText.includes('heat') ||
        condText.includes('hot') ||
        /\b[4-7]\d{2}\b/.test(condText);
      const hasCat =
        condText.includes('catalyst') ||
        condText.includes('zeolite') ||
        condText.includes('alumina') ||
        condText.includes('silica');
      if (hasTemp && hasCat) score += 1;
      if (crackingState.bondType === 'double') score += 1;
      if (crackingState.hPerCarbon === '2') score += 1;
      return score;
    }

    if (part.type === 'interactive-graph-x') {
      if (!graphPointX) return 0;
      // Line decelerates from (10, 20) to (25, 0): v_expected = 20 - (20/15)*(t - 10)
      if (graphPointX.t >= 9 && graphPointX.t <= 26) {
        const expectedV = 20 - ((graphPointX.t - 10) * 20) / 15;
        if (Math.abs(graphPointX.v - expectedV) <= 4.5) return 1;
      }
      return 0;
    }

    if (part.type === 'interactive-repro-v') {
      if (!reproPointV) return 0;
      // Vagina canal in SVG (260x230) sits around x: 105..155, y: 138..215
      if (reproPointV.x >= 95 && reproPointV.x <= 165 && reproPointV.y >= 132 && reproPointV.y <= 218) {
        return 1;
      }
      return 0;
    }

    if (part.type === 'text') {
      const input = normalize(textAnswers[part.id] || '');
      if (!input) return 0;
      // Special check for Q9(b): needs BOTH decrease and increase
      if (part.id === 'p4m-q9-b') {
        const hasDec = input.includes('decreas') || input.includes('thin') || input.includes('shed') || input.includes('break');
        const hasInc = input.includes('increas') || input.includes('thicken') || input.includes('build');
        if (hasDec && hasInc) return 2;
        if (hasDec || hasInc) return 1;
        return 0;
      }
      // Special check for Q10(b)(ii): 4 distinct biological concepts, max 3 marks
      if (part.id === 'p4m-q10-b-ii') {
        let pts = 0;
        if (input.includes('muscle contraction') || input.includes('muscles contract') || input.includes('less contraction')) pts += 1;
        if (input.includes('energy')) pts += 1;
        if (input.includes('oxygen')) pts += 1;
        if (input.includes('respir')) pts += 1;
        return Math.min(3, pts);
      }
      // Special check for Q7(b) and Q7(c) and Q4(c)(i) multi-mark keyword hits
      if (part.acceptableAnswers && part.acceptableAnswers.length > 0) {
        const hitCount = part.acceptableAnswers.filter((kw) => input.includes(normalize(kw))).length;
        if (part.id === 'p4m-q4-d') {
          return input.includes('agf') && (input.includes('nano3') || input.includes('naf')) ? 1 : 0;
        }
        if (part.marks === 1) {
          return hitCount >= 1 ? 1 : 0;
        }
        if (part.marks === 2) {
          if (hitCount >= 2) return 2;
          if (hitCount === 1) return 1;
          return 0;
        }
        if (part.marks === 3) {
          if (hitCount >= 3) return 3;
          if (hitCount === 2) return 2;
          if (hitCount === 1) return 1;
          return 0;
        }
      }
    }

    return 0;
  };

  const executeCheckAnswer = (part: Paper4MockPart) => {
    setCheckedParts((prev) => ({ ...prev, [part.id]: true }));
    setRevealedMarkSchemes((prev) => ({ ...prev, [part.id]: true }));

    const suggestedMark = evaluatePartMarks(part);
    setAwardedMarks((prev) => ({ ...prev, [part.id]: suggestedMark }));

    if (suggestedMark === part.marks && part.marks > 0) {
      try {
        confetti({ particleCount: 25, spread: 45, origin: { y: 0.8 } });
      } catch {
        // ignore
      }
    }
  };

  const evaluateAllParts = () => {
    const nextChecked: Record<string, boolean> = {};
    const nextRevealed: Record<string, boolean> = {};
    const nextMarks: Record<string, number> = {};
    PAPER_4_MYE_MOCK_QUESTIONS.forEach((q) => {
      q.parts.forEach((p) => {
        nextChecked[p.id] = true;
        nextRevealed[p.id] = true;
        nextMarks[p.id] = evaluatePartMarks(p);
      });
    });
    setCheckedParts(nextChecked);
    setRevealedMarkSchemes(nextRevealed);
    setAwardedMarks(nextMarks);
  };

  const requestAnswerUnlock = (action: PendingUnlockAction) => {
    setPendingUnlockAction(action);
    setIsPasswordModalOpen(true);
  };

  const handlePasswordSuccess = () => {
    setIsAnswerUnlocked(true);
    if (pendingUnlockAction?.type === 'fullMarkScheme') {
      setShowFullMarkSchemeModal(true);
    } else if (pendingUnlockAction?.type === 'checkPart') {
      executeCheckAnswer(pendingUnlockAction.part);
    } else if (pendingUnlockAction?.type === 'togglePartMs') {
      setRevealedMarkSchemes((p) => ({ ...p, [pendingUnlockAction.partId]: true }));
    } else if (pendingUnlockAction?.type === 'checkAll') {
      evaluateAllParts();
    }
    setPendingUnlockAction(null);
  };

  const handleCheckAnswer = (part: Paper4MockPart) => {
    if (!isAnswerUnlocked) {
      requestAnswerUnlock({ type: 'checkPart', part });
      return;
    }
    executeCheckAnswer(part);
  };

  const handleTogglePartMarkScheme = (partId: string) => {
    if (!isAnswerUnlocked) {
      requestAnswerUnlock({ type: 'togglePartMs', partId });
      return;
    }
    setRevealedMarkSchemes((p) => ({ ...p, [partId]: !p[partId] }));
  };

  const handleOpenFullMarkScheme = () => {
    if (!isAnswerUnlocked) {
      requestAnswerUnlock({ type: 'fullMarkScheme' });
      return;
    }
    setShowFullMarkSchemeModal(true);
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all your answers, diagrams, feedback and marks for paper 4 MYE mock test?')) {
      setTextAnswers({});
      setWorkingNotes({});
      setChoiceAnswers({});
      setMultiChoiceAnswers({});
      setMultiFieldAnswers({});
      setBoldPairAnswers({});
      setNafState({ naElectrons: 'empty', naCharge: '', fElectrons: '7dots', fCharge: '' });
      setGraphPointX(null);
      setReproPointV(null);
      setCrackingState({ cond1: '', cond2: '', bondType: '', hPerCarbon: '' });
      setCheckedParts({});
      setRevealedMarkSchemes({});
      setAwardedMarks({});
      setRemainingSeconds(PAPER_4_DURATION_SECONDS);
      setTimeUpDismissed(false);
      setIsTimerRunning(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex flex-col items-center p-2 sm:p-4">
      <div className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[96vh] overflow-hidden">
        {/* ================= HEADER BAR ================= */}
        <header className="bg-slate-900 text-white px-4 sm:px-6 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-600 flex items-center justify-center font-black text-lg text-white shadow-md shadow-teal-500/20">
              P4
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-400/30">
                  {PAPER_4_MOCK_INFO.school} &bull; {PAPER_4_MOCK_INFO.paperCode}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {PAPER_4_MOCK_INFO.duration}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2 mt-0.5">
                paper 4 MYE mock test &bull; Structured Questions ({totalPaperMarks} Marks)
              </h2>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2 sm:gap-3">
            {/* Visual Countdown Timer */}
            {(() => {
              const radius = 14;
              const circumference = 2 * Math.PI * radius;
              const dashOffset = circumference * (1 - timerPercentRemaining / 100);
              const strokeColor =
                timerStatus === 'expired' || timerStatus === 'critical'
                  ? '#f43f5e'
                  : timerStatus === 'warning'
                  ? '#f59e0b'
                  : '#10b981';
              const textColor =
                timerStatus === 'expired' || timerStatus === 'critical'
                  ? 'text-rose-400'
                  : timerStatus === 'warning'
                  ? 'text-amber-300'
                  : 'text-emerald-300';
              const borderHighlight =
                timerStatus === 'expired' || timerStatus === 'critical'
                  ? 'border-rose-500/60 bg-rose-950/40'
                  : timerStatus === 'warning'
                  ? 'border-amber-500/50 bg-amber-950/30'
                  : 'border-slate-700/80 bg-slate-800/90';

              return (
                <div
                  className={`rounded-xl px-2.5 py-1.5 border flex items-center space-x-2.5 transition-colors ${borderHighlight}`}
                  title="90-minute exam countdown timer for time management (~1.1 min per mark)"
                >
                  <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
                    <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
                      <circle
                        cx="18"
                        cy="18"
                        r={radius}
                        fill="none"
                        stroke="rgba(148, 163, 184, 0.2)"
                        strokeWidth="3"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r={radius}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        className="transition-all duration-700"
                      />
                    </svg>
                    <Timer
                      className={`w-3.5 h-3.5 absolute ${textColor} ${
                        timerStatus === 'critical' && isTimerRunning ? 'animate-pulse' : ''
                      }`}
                    />
                  </div>

                  <div className="min-w-[74px]">
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider leading-none mb-0.5">
                      {remainingSeconds === 0 ? "Time's Up" : isTimerRunning ? 'Time Left' : 'Paused'}
                    </div>
                    <div className={`text-sm font-mono font-black tabular-nums leading-tight ${textColor}`}>
                      {formatCountdown(remainingSeconds)}
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 pl-1 border-l border-slate-700/80">
                    <button
                      type="button"
                      onClick={handleToggleTimer}
                      className="p-1.5 rounded-lg bg-slate-700/70 hover:bg-slate-600 text-slate-200 hover:text-white transition cursor-pointer"
                      title={
                        remainingSeconds === 0
                          ? 'Restart 90-minute timer'
                          : isTimerRunning
                          ? 'Pause countdown timer'
                          : 'Resume countdown timer'
                      }
                      aria-label={isTimerRunning ? 'Pause countdown timer' : 'Start countdown timer'}
                    >
                      {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={handleResetTimer}
                      className="p-1.5 rounded-lg bg-slate-700/70 hover:bg-slate-600 text-slate-300 hover:text-white transition cursor-pointer"
                      title="Reset countdown timer to 01:30:00"
                      aria-label="Reset countdown timer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* Live Score Counter */}
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl px-3 py-1.5 flex items-center space-x-3">
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Score</div>
                {isAnswerUnlocked ? (
                  <div className="text-sm font-black text-amber-400">
                    {currentTotalScore} <span className="text-xs font-normal text-slate-400">/ {totalPaperMarks}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => requestAnswerUnlock({ type: 'unlockOnly' })}
                    className="text-xs font-black text-amber-300 hover:text-amber-200 flex items-center gap-1 pt-0.5 cursor-pointer"
                    title="Enter password to reveal score & answers"
                  >
                    <Lock className="w-3 h-3" />
                    <span>Locked</span>
                  </button>
                )}
              </div>
              {isAnswerUnlocked ? (
                <div className={`px-2 py-0.5 rounded text-xs font-black border ${calculatedGrade.color}`}>
                  Grade {calculatedGrade.grade}
                </div>
              ) : (
                <div className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-700/80 text-cyan-300 border border-slate-600">
                  {totalAnsweredCount}/{totalPartsCount} Done
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowPeriodicTableModal(true)}
              className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-sm cursor-pointer"
              title="Open Periodic Table reference"
            >
              <Table2 className="w-4 h-4" />
              <span className="hidden md:inline">Periodic Table</span>
            </button>

            <button
              type="button"
              onClick={handleOpenFullMarkScheme}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-sm cursor-pointer"
              title={
                isAnswerUnlocked
                  ? 'Open complete official mark scheme and explanations'
                  : 'Password required to open Official Mark Scheme'
              }
            >
              <BookmarkCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Official Mark Scheme</span>
              {!isAnswerUnlocked && <Lock className="w-3 h-3 text-emerald-200" />}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
              title="Print assessment paper"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white transition cursor-pointer"
              title="Close paper 4 MYE mock test"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* ================= VISUAL TIME-MANAGEMENT PROGRESS STRIP ================= */}
        <div className="bg-slate-950 text-slate-300 px-4 sm:px-6 py-1.5 border-b border-slate-800 shrink-0 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center space-x-2">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  remainingSeconds === 0
                    ? 'bg-rose-500'
                    : !isTimerRunning
                    ? 'bg-slate-500'
                    : timerStatus === 'critical'
                    ? 'bg-rose-500 animate-ping'
                    : timerStatus === 'warning'
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
                }`}
              />
              <span className="font-semibold text-slate-200">
                90-Minute Exam Timer ({Math.round(timerPercentRemaining)}% remaining)
              </span>
              {timerStatus === 'warning' && (
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-[10px]">
                  Final 20 min
                </span>
              )}
              {timerStatus === 'critical' && (
                <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-[10px]">
                  Final 5 min!
                </span>
              )}
            </div>

            <div className="flex items-center space-x-3 text-[11px]">
              <span className="text-slate-400">
                Pace target (~67s/mark):{' '}
                <strong className="text-slate-200">
                  {suggestedMarksByNow}/{totalPaperMarks} marks
                </strong>
              </span>
              <span className="text-slate-600">&bull;</span>
              <span className="text-slate-400">
                Attempted:{' '}
                <strong
                  className={
                    attemptedMarksCount >= suggestedMarksByNow ? 'text-emerald-400' : 'text-amber-300'
                  }
                >
                  {attemptedMarksCount}/{totalPaperMarks} marks
                </strong>
              </span>
            </div>
          </div>

          <div className="relative h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                timerStatus === 'expired' || timerStatus === 'critical'
                  ? 'bg-rose-500'
                  : timerStatus === 'warning'
                  ? 'bg-amber-400'
                  : 'bg-gradient-to-r from-teal-500 to-emerald-400'
              }`}
              style={{ width: `${timerPercentRemaining}%` }}
            />
            <div className="absolute inset-y-0 left-1/4 w-px bg-slate-950/60 pointer-events-none" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-slate-950/60 pointer-events-none" />
            <div className="absolute inset-y-0 left-3/4 w-px bg-slate-950/60 pointer-events-none" />
          </div>
        </div>

        {/* Non-blocking Time's Up Banner */}
        {remainingSeconds === 0 && !timeUpDismissed && (
          <div className="bg-rose-950 text-rose-100 px-4 sm:px-6 py-2 border-b border-rose-700/70 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>
                <strong>Time&apos;s up (1 hour 30 minutes elapsed)!</strong> Stop writing under exam conditions, or continue reviewing your responses.
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handleResetTimer}
                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] transition cursor-pointer"
              >
                Restart 90m Timer
              </button>
              <button
                type="button"
                onClick={() => setTimeUpDismissed(true)}
                className="px-2.5 py-1 rounded-lg bg-rose-900/70 hover:bg-rose-800 text-rose-200 font-semibold text-[11px] transition cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* ================= CONTROLS & SUB-HEADER ================= */}
        <div className="bg-slate-50 dark:bg-slate-900/70 px-4 sm:px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="font-semibold text-slate-600 dark:text-slate-300">Candidate:</span>
            <input
              type="text"
              placeholder="Your Name"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-teal-500 w-36 sm:w-44"
            />
            <input
              type="text"
              placeholder="Candidate #"
              value={candidateNumber}
              onChange={(e) => setCandidateNumber(e.target.value)}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-teal-500 w-24"
            />
          </div>

          <div className="flex items-center space-x-1.5 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-xl">
            {(['all', 'Biology', 'Chemistry', 'Physics'] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSelectedSubject(sub);
                  setActiveQuestionIdx(0);
                }}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition cursor-pointer ${
                  selectedSubject === sub
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {sub === 'all' ? 'All (Q1–Q11)' : sub}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('single')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                  viewMode === 'single' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Single Question
              </button>
              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                  viewMode === 'all' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Full Exam View
              </button>
            </div>

            {isAnswerUnlocked ? (
              <button
                type="button"
                onClick={() => {
                  setIsAnswerUnlocked(false);
                  setShowFullMarkSchemeModal(false);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 font-bold text-[11px] flex items-center space-x-1 hover:bg-emerald-200 transition cursor-pointer"
                title="Answers unlocked — click to lock answers again"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>Lock Answers</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => requestAnswerUnlock({ type: 'unlockOnly' })}
                className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] flex items-center space-x-1 transition shadow-xs cursor-pointer"
                title="Enter password to unlock answers & mark scheme"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Unlock Answers</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleResetAll}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:border-rose-300 transition cursor-pointer"
              title="Reset all questions and responses"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ================= QUESTION SELECTOR BAR (single mode) ================= */}
        {viewMode === 'single' && (
          <div className="bg-slate-100 dark:bg-slate-900/50 px-4 sm:px-6 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 overflow-x-auto shrink-0">
            <div className="flex items-center space-x-1.5 min-w-max">
              {filteredQuestions.map((q, idx) => {
                const isSelected = idx === activeQuestionIdx;
                const answeredInQ = q.parts.filter((p) => isPartAnswered(p)).length;
                const isComplete = answeredInQ === q.parts.length;

                return (
                  <button
                    key={q.questionNumber}
                    type="button"
                    onClick={() => setActiveQuestionIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer ${
                      isSelected
                        ? 'bg-teal-600 text-white shadow-md shadow-teal-500/20 ring-2 ring-teal-400'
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
                type="button"
                disabled={activeQuestionIdx === 0}
                onClick={() => setActiveQuestionIdx((prev) => Math.max(0, prev - 1))}
                className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-1 font-bold">
                {activeQuestionIdx + 1} of {filteredQuestions.length}
              </span>
              <button
                type="button"
                disabled={activeQuestionIdx === filteredQuestions.length - 1}
                onClick={() => setActiveQuestionIdx((prev) => Math.min(filteredQuestions.length - 1, prev + 1))}
                className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= MAIN QUESTIONS CONTENT ================= */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-8 bg-slate-50/50 dark:bg-slate-950/40">
          {(viewMode === 'single' ? [currentQuestion] : filteredQuestions).map((question) => (
            <Paper4MockQuestionBlock
              key={question.questionNumber}
              question={question}
              textAnswers={textAnswers}
              workingNotes={workingNotes}
              choiceAnswers={choiceAnswers}
              multiChoiceAnswers={multiChoiceAnswers}
              multiFieldAnswers={multiFieldAnswers}
              boldPairAnswers={boldPairAnswers}
              nafState={nafState}
              graphPointX={graphPointX}
              reproPointV={reproPointV}
              crackingState={crackingState}
              checkedParts={checkedParts}
              revealedMarkSchemes={revealedMarkSchemes}
              awardedMarks={awardedMarks}
              isAnswerUnlocked={isAnswerUnlocked}
              onTextChange={(id, val) => setTextAnswers((p) => ({ ...p, [id]: val }))}
              onWorkingChange={(id, val) => setWorkingNotes((p) => ({ ...p, [id]: val }))}
              onChoiceChange={(id, val) => setChoiceAnswers((p) => ({ ...p, [id]: val }))}
              onMultiChoiceToggle={(id, val) =>
                setMultiChoiceAnswers((p) => {
                  const curr = p[id] || [];
                  return { ...p, [id]: curr.includes(val) ? curr.filter((x) => x !== val) : [...curr, val] };
                })
              }
              onMultiFieldChange={(partId, fieldId, val) =>
                setMultiFieldAnswers((p) => ({
                  ...p,
                  [partId]: { ...(p[partId] || {}), [fieldId]: val }
                }))
              }
              onBoldPairSelect={(partId, idx, val) =>
                setBoldPairAnswers((p) => {
                  const curr: [string, string] = p[partId] ? [...p[partId]] as [string, string] : ['', ''];
                  curr[idx] = val;
                  return { ...p, [partId]: curr };
                })
              }
              onNafChange={setNafState}
              onGraphPointChange={setGraphPointX}
              onReproPointChange={setReproPointV}
              onCrackingChange={setCrackingState}
              onCheckAnswer={handleCheckAnswer}
              onToggleMarkScheme={handleTogglePartMarkScheme}
              onSetAwardedMark={(id, mark) => {
                if (!isAnswerUnlocked) {
                  requestAnswerUnlock({ type: 'unlockOnly' });
                  return;
                }
                setAwardedMarks((p) => ({ ...p, [id]: mark }));
              }}
            />
          ))}

          {/* Bottom Completion Overview */}
          <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 shadow-xl border border-teal-700/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <h4 className="font-bold text-lg text-white">paper 4 MYE mock test &bull; Performance Summary</h4>
              </div>
              <p className="text-xs text-slate-300 max-w-xl">
                {isAnswerUnlocked
                  ? 'Attempted ' +
                    totalAnsweredCount +
                    ' of ' +
                    totalPartsCount +
                    ' sections. Click Check Answer & Review on any part (or Check All below) to see your auto-evaluated score alongside the Official Mark Scheme and step-by-step explanation.'
                  : 'Attempted ' +
                    totalAnsweredCount +
                    ' of ' +
                    totalPartsCount +
                    ' sections. Complete all parts first, then enter the password to unlock your score, projected grade, and Official Mark Scheme explanations.'}
              </p>
            </div>

            {isAnswerUnlocked ? (
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <div className="flex items-center space-x-4 bg-slate-800/80 px-5 py-3 rounded-xl border border-slate-700/70">
                  <div className="text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Score</div>
                    <div className="text-2xl font-black text-amber-400">
                      {currentTotalScore} <span className="text-sm font-semibold text-slate-400">/ {totalPaperMarks}</span>
                    </div>
                  </div>
                  <div className="h-8 w-px bg-slate-700" />
                  <div className="text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Projected Grade</div>
                    <div className="text-xl font-black text-emerald-400">{calculatedGrade.grade}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={evaluateAllParts}
                  className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-sm cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Check &amp; Reveal All Parts</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <div className="bg-slate-800/80 px-4 py-2.5 rounded-xl border border-slate-700/70 text-center">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Progress</div>
                  <div className="text-base font-black text-cyan-300">
                    {totalAnsweredCount} <span className="text-xs font-semibold text-slate-400">/ {totalPartsCount}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => requestAnswerUnlock({ type: 'checkAll' })}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center space-x-2 transition shadow-md cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>Enter Password to Reveal Score &amp; Answers</span>
                </button>
              </div>
            )}
          </div>
        </main>

        {/* ================= FULL MARK SCHEME MODAL ================= */}
        {isAnswerUnlocked && showFullMarkSchemeModal && (
          <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <div className="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col overflow-hidden">
              <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <BookmarkCheck className="w-6 h-6 text-emerald-400" />
                  <div>
                    <h3 className="font-bold text-base text-white">
                      Official Mark Scheme &amp; Explanations &mdash; Paper 4 MYE Mock Test ({totalPaperMarks} Marks)
                    </h3>
                    <p className="text-xs text-slate-400">
                      {PAPER_4_MOCK_INFO.school} &bull; {PAPER_4_MOCK_INFO.paperCode}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFullMarkSchemeModal(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-slate-800 dark:text-slate-100">
                {PAPER_4_MYE_MOCK_QUESTIONS.map((q) => (
                  <div key={q.questionNumber} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
                    <div className="bg-slate-100 dark:bg-slate-800/80 px-4 py-2.5 font-bold text-xs flex items-center justify-between border-b border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 rounded bg-teal-600 text-white text-[10px]">Q{q.questionNumber}</span>
                        <span>{q.title}</span>
                        <span className="text-slate-500 font-normal">({q.subject})</span>
                      </div>
                      <span className="text-teal-700 dark:text-teal-400 font-extrabold">{q.totalMarks} Marks</span>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {q.parts.map((p) => (
                        <div key={p.id} className="p-3.5 text-xs space-y-2 bg-white dark:bg-slate-900">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-teal-700 dark:text-teal-300">
                              Part {p.partLabel} {p.subLabel ? `(${p.subLabel})` : ''}
                            </span>
                            <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-black text-[10px]">
                              [{p.marks} mark{p.marks > 1 ? 's' : ''}]
                            </span>
                          </div>

                          <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 rounded-lg p-2.5 space-y-1">
                            <div className="font-bold text-emerald-900 dark:text-emerald-300 text-[11px]">
                              Official Mark Scheme Criteria:
                            </div>
                            <ul className="list-disc list-inside space-y-0.5 text-emerald-800 dark:text-emerald-200 text-xs">
                              {p.markScheme.criteria.map((c, idx) => (
                                <li key={idx}>{c}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 rounded-lg p-2.5 text-[11px] text-slate-700 dark:text-slate-300 whitespace-pre-line">
                            <span className="font-bold text-blue-800 dark:text-blue-300">Explanation &amp; Review: </span>
                            {p.markScheme.explanation}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= PERIODIC TABLE MODAL ================= */}
        {showPeriodicTableModal && (
          <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col overflow-hidden">
              <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <Table2 className="w-5 h-5 text-cyan-400" />
                  <div>
                    <h3 className="font-bold text-base">The Periodic Table of Elements (Page 11 Reference)</h3>
                    <p className="text-xs text-slate-400">
                      Top = atomic number; Symbol &amp; name; Bottom = relative atomic mass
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
      </div>

      {/* Password Modal to Reveal Answers (kenji040912) */}
      <MockAnswerPasswordModal
        isOpen={isPasswordModalOpen}
        examTitle="paper 4 MYE mock test (80 Marks)"
        onClose={() => {
          setIsPasswordModalOpen(false);
          setPendingUnlockAction(null);
        }}
        onSuccess={handlePasswordSuccess}
      />
    </div>
  );
};

// ==================== QUESTION BLOCK ====================
interface BlockProps {
  question: Paper4MockQuestion;
  textAnswers: Record<string, string>;
  workingNotes: Record<string, string>;
  choiceAnswers: Record<string, string>;
  multiChoiceAnswers: Record<string, string[]>;
  multiFieldAnswers: Record<string, Record<string, string>>;
  boldPairAnswers: Record<string, [string, string]>;
  nafState: {
    naElectrons: 'empty' | '8crosses';
    naCharge: '' | '+' | '−';
    fElectrons: '7dots' | '7dots1cross';
    fCharge: '' | '+' | '−';
  };
  graphPointX: { t: number; v: number } | null;
  reproPointV: { x: number; y: number } | null;
  crackingState: {
    cond1: string;
    cond2: string;
    bondType: '' | 'single' | 'double';
    hPerCarbon: '' | '1' | '2' | '3';
  };
  checkedParts: Record<string, boolean>;
  revealedMarkSchemes: Record<string, boolean>;
  awardedMarks: Record<string, number>;
  isAnswerUnlocked: boolean;
  onTextChange: (id: string, val: string) => void;
  onWorkingChange: (id: string, val: string) => void;
  onChoiceChange: (id: string, val: string) => void;
  onMultiChoiceToggle: (id: string, val: string) => void;
  onMultiFieldChange: (partId: string, fieldId: string, val: string) => void;
  onBoldPairSelect: (partId: string, idx: number, val: string) => void;
  onNafChange: React.Dispatch<
    React.SetStateAction<{
      naElectrons: 'empty' | '8crosses';
      naCharge: '' | '+' | '−';
      fElectrons: '7dots' | '7dots1cross';
      fCharge: '' | '+' | '−';
    }>
  >;
  onGraphPointChange: (pt: { t: number; v: number } | null) => void;
  onReproPointChange: (pt: { x: number; y: number } | null) => void;
  onCrackingChange: React.Dispatch<
    React.SetStateAction<{
      cond1: string;
      cond2: string;
      bondType: '' | 'single' | 'double';
      hPerCarbon: '' | '1' | '2' | '3';
    }>
  >;
  onCheckAnswer: (part: Paper4MockPart) => void;
  onToggleMarkScheme: (id: string) => void;
  onSetAwardedMark: (id: string, mark: number) => void;
}

const Paper4MockQuestionBlock: React.FC<BlockProps> = ({
  question,
  textAnswers,
  workingNotes,
  choiceAnswers,
  multiChoiceAnswers,
  multiFieldAnswers,
  boldPairAnswers,
  nafState,
  graphPointX,
  reproPointV,
  crackingState,
  checkedParts,
  revealedMarkSchemes,
  awardedMarks,
  isAnswerUnlocked,
  onTextChange,
  onWorkingChange,
  onChoiceChange,
  onMultiChoiceToggle,
  onMultiFieldChange,
  onBoldPairSelect,
  onNafChange,
  onGraphPointChange,
  onReproPointChange,
  onCrackingChange,
  onCheckAnswer,
  onToggleMarkScheme,
  onSetAwardedMark
}) => {
  const handleGraphSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * 320;
    const svgY = ((e.clientY - rect.top) / rect.height) * 210;
    // Plot area: x from 50 to 302 (90 s), y from 170 (0) to 20 (30 m/s)
    const t = Math.max(0, Math.min(90, ((svgX - 50) / 252) * 90));
    const v = Math.max(0, Math.min(30, ((170 - svgY) / 150) * 30));
    onGraphPointChange({ t, v });
  };

  const handleReproSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 260;
    const y = ((e.clientY - rect.top) / rect.height) * 230;
    onReproPointChange({ x, y });
  };

  return (
    <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-teal-600 text-white font-black text-sm flex items-center justify-center shadow-sm">
            Q{question.questionNumber}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                  question.subject === 'Biology'
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200'
                    : question.subject === 'Chemistry'
                    ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200'
                    : 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200'
                }`}
              >
                {question.subject}
              </span>
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">{question.title}</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{question.contextText}</p>
          </div>
        </div>

        <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
          [Total: {question.totalMarks} marks]
        </span>
      </div>

      {/* Question-Level Diagrams */}
      {question.questionNumber === 2 && (
        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800 inline-flex items-center space-x-4">
          <div className="flex items-center bg-white dark:bg-slate-900 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 font-serif">
            <div className="flex flex-col text-right pr-1 leading-none font-bold text-slate-800 dark:text-slate-100">
              <span className="text-sm">7</span>
              <span className="text-sm mt-1">3</span>
            </div>
            <span className="text-3xl font-bold text-slate-900 dark:text-white">Li</span>
          </div>
          <span className="text-xs text-slate-600 dark:text-slate-400">
            Nuclide notation for an atom of lithium (Table 2.1)
          </span>
        </div>
      )}

      {question.questionNumber === 3 && (
        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
          <div className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-2">
            Fig. 3.1: Speed–time graph of the motion of a fish
          </div>
          <svg viewBox="0 0 260 205" className="w-64 h-auto bg-white rounded-xl border border-slate-200 p-2 select-none">
            {/* Grid lines */}
            {Array.from({ length: 16 }).map((_, idx) => {
              const y = 170 - idx * 10;
              return (
                <line
                  key={`h-${idx}`}
                  x1="60"
                  y1={y}
                  x2="230"
                  y2={y}
                  stroke={idx % 5 === 0 ? '#94a3b8' : '#e2e8f0'}
                  strokeWidth={idx % 5 === 0 ? 1 : 0.6}
                />
              );
            })}
            {Array.from({ length: 18 }).map((_, idx) => {
              const x = 60 + idx * 10;
              return (
                <line
                  key={`v-${idx}`}
                  x1={x}
                  y1="20"
                  x2={x}
                  y2="170"
                  stroke={idx % 5 === 0 ? '#94a3b8' : '#e2e8f0'}
                  strokeWidth={idx % 5 === 0 ? 1 : 0.6}
                />
              );
            })}

            {/* Axes */}
            <line x1="60" y1="20" x2="60" y2="170" stroke="#1e293b" strokeWidth="1.8" />
            <line x1="60" y1="170" x2="230" y2="170" stroke="#1e293b" strokeWidth="1.8" />

            {/* Y labels: 0 at 170, 0.5 at 120, 1.0 at 70, 1.5 at 20 */}
            <text x="54" y="173" textAnchor="end" fontSize="9.5" fill="#1e293b">0</text>
            <text x="54" y="123" textAnchor="end" fontSize="9.5" fill="#1e293b">0.5</text>
            <text x="54" y="73" textAnchor="end" fontSize="9.5" fill="#1e293b">1.0</text>
            <text x="54" y="24" textAnchor="end" fontSize="9.5" fill="#1e293b">1.5</text>
            <text x="24" y="92" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">speed</text>
            <line x1="8" y1="96" x2="40" y2="96" stroke="#1e293b" strokeWidth="1" />
            <text x="24" y="107" textAnchor="middle" fontSize="9.5" fill="#1e293b">m / s</text>

            {/* X labels: 0 at 60, 1.0 at 125 (let 1.0s = 65px? Actually let grid line idx 7 = 1.0s -> 70px, idx 14 = 2.0s -> 140px => x=200) */}
            <text x="60" y="184" textAnchor="middle" fontSize="9.5" fill="#1e293b">0</text>
            <text x="130" y="184" textAnchor="middle" fontSize="9.5" fill="#1e293b">1.0</text>
            <text x="200" y="184" textAnchor="middle" fontSize="9.5" fill="#1e293b">2.0</text>
            <text x="145" y="198" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">time / s</text>

            {/* Speed-time line from (0,0) to (2.0s, 1.1m/s) -> (60,170) to (200, 60) then straight down to (200,170) */}
            <polyline points="60,170 200,60 200,170" fill="none" stroke="#4f46e5" strokeWidth="2.5" />
          </svg>
        </div>
      )}

      {question.questionNumber === 4 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Fig 4.1 Live Preview */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Fig. 4.1: Outer-shell electrons for Sodium ion &amp; Fluoride ion
            </div>
            <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-center">
              <svg viewBox="0 0 280 140" className="w-full max-w-xs h-auto select-none">
                {/* Sodium bracket */}
                <polyline points="32,26 20,26 20,116 32,116" fill="none" stroke="#1e293b" strokeWidth="2" />
                <polyline points="104,26 116,26 116,116 104,116" fill="none" stroke="#1e293b" strokeWidth="2" />
                <text x="122" y="32" fontSize="14" fontWeight="black" fill="#4f46e5">
                  {nafState.naCharge || '…'}
                </text>
                <circle cx="68" cy="71" r="28" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                <text x="68" y="75" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1e293b">Na</text>
                {nafState.naElectrons === '8crosses' ? (
                  <>
                    <text x="61" y="46" fontSize="10" fontWeight="black" fill="#2563eb">✕✕</text>
                    <text x="61" y="103" fontSize="10" fontWeight="black" fill="#2563eb">✕✕</text>
                    <text x="35" y="70" fontSize="10" fontWeight="black" fill="#2563eb">✕</text>
                    <text x="35" y="80" fontSize="10" fontWeight="black" fill="#2563eb">✕</text>
                    <text x="92" y="70" fontSize="10" fontWeight="black" fill="#2563eb">✕</text>
                    <text x="92" y="80" fontSize="10" fontWeight="black" fill="#2563eb">✕</text>
                  </>
                ) : (
                  <>
                    <text x="65" y="46" fontSize="10" fontWeight="black" fill="#94a3b8">✕</text>
                    <text x="65" y="103" fontSize="10" fontWeight="black" fill="#94a3b8">✕</text>
                  </>
                )}

                {/* Fluoride bracket */}
                <polyline points="164,26 152,26 152,116 164,116" fill="none" stroke="#1e293b" strokeWidth="2" />
                <polyline points="236,26 248,26 248,116 236,116" fill="none" stroke="#1e293b" strokeWidth="2" />
                <text x="254" y="32" fontSize="14" fontWeight="black" fill="#4f46e5">
                  {nafState.fCharge || '…'}
                </text>
                <circle cx="200" cy="71" r="28" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                <text x="200" y="75" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1e293b">F</text>
                {/* 7 dots */}
                <circle cx="195" cy="43" r="2.6" fill="#0f172a" />
                <circle cx="205" cy="43" r="2.6" fill="#0f172a" />
                <circle cx="195" cy="99" r="2.6" fill="#0f172a" />
                <circle cx="205" cy="99" r="2.6" fill="#0f172a" />
                <circle cx="228" cy="66" r="2.6" fill="#0f172a" />
                <circle cx="228" cy="76" r="2.6" fill="#0f172a" />
                <circle cx="172" cy="76" r="2.6" fill="#0f172a" />
                {nafState.fElectrons === '7dots1cross' && (
                  <text x="168" y="69" fontSize="10" fontWeight="black" fill="#2563eb">✕</text>
                )}
              </svg>
            </div>
          </div>

          {/* Fig 4.2 Electrolysis Apparatus */}
          <div className="space-y-2">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Fig. 4.2: Electrolysis of molten sodium fluoride
            </div>
            <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-center">
              <svg viewBox="0 0 260 155" className="w-full max-w-xs h-auto select-none">
                <text x="115" y="14" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1e293b">power supply</text>
                <circle cx="105" cy="24" r="3.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
                <circle cx="125" cy="24" r="3.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
                <polyline points="101,24 68,24 68,85 95,85 95,78" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                <polyline points="129,24 155,24 155,66 135,66 135,78" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                <text x="80" y="78" fontSize="12" fontWeight="black" fill="#dc2626">+</text>
                <text x="142" y="82" fontSize="12" fontWeight="black" fill="#2563eb">−</text>

                {/* Crucible bowl */}
                <path d="M 55 88 L 175 88 C 170 132, 60 132, 55 88 Z" fill="#fef3c7" stroke="#1e293b" strokeWidth="1.6" />
                <line x1="60" y1="98" x2="170" y2="98" stroke="#d97706" strokeWidth="1.2" />

                {/* Inert electrodes */}
                <rect x="90" y="74" width="10" height="44" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.4" />
                <rect x="130" y="74" width="10" height="44" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.4" />

                <line x1="140" y1="84" x2="178" y2="66" stroke="#334155" strokeWidth="1" />
                <text x="181" y="69" fontSize="9" fontWeight="bold" fill="#1e293b">inert electrodes</text>

                <line x1="150" y1="114" x2="176" y2="128" stroke="#334155" strokeWidth="1" />
                <text x="178" y="130" fontSize="9" fontWeight="bold" fill="#1e293b">molten</text>
                <text x="178" y="141" fontSize="9" fontWeight="bold" fill="#1e293b">sodium fluoride</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {question.questionNumber === 5 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Table 5.1 */}
          <div className="space-y-2 flex flex-col items-center justify-center">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Table 5.1: Wild Tiger Population
            </div>
            <table className="border-collapse text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="border border-slate-300 dark:border-slate-700 px-4 py-2">year</th>
                  <th className="border border-slate-300 dark:border-slate-700 px-4 py-2">estimated number of tigers that live wild</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-center font-bold">1900</td>
                  <td className="border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-center">100 000</td>
                </tr>
                <tr>
                  <td className="border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-center font-bold">2000</td>
                  <td className="border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-center">3500</td>
                </tr>
                <tr>
                  <td className="border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-center font-bold">2020</td>
                  <td className="border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-center">4500</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Fig. 5.1 Alimentary canal flowchart */}
          <div className="space-y-1.5 flex flex-col items-center">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-1">
              Fig. 5.1: Passage of food through alimentary canal
            </div>
            <div className="w-56 space-y-1 text-xs font-bold text-center">
              <div className="py-1.5 px-3 bg-white dark:bg-slate-900 border border-slate-400 rounded">mouth</div>
              <div className="text-slate-500">↓</div>
              <div className="py-1.5 px-3 bg-teal-50 dark:bg-teal-950/40 border border-teal-400 rounded text-teal-800 dark:text-teal-200">
                {multiFieldAnswers['p4m-q5-c']?.box1 || '………………………………'}
              </div>
              <div className="text-slate-500">↓</div>
              <div className="py-1.5 px-3 bg-white dark:bg-slate-900 border border-slate-400 rounded">stomach</div>
              <div className="text-slate-500">↓</div>
              <div className="py-1.5 px-3 bg-teal-50 dark:bg-teal-950/40 border border-teal-400 rounded text-teal-800 dark:text-teal-200">
                {multiFieldAnswers['p4m-q5-c']?.box2 || '………………………………'}
              </div>
              <div className="text-slate-500">↓</div>
              <div className="py-1.5 px-3 bg-white dark:bg-slate-900 border border-slate-400 rounded">large intestine</div>
            </div>
          </div>
        </div>
      )}

      {question.questionNumber === 6 && (
        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
          <div className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-1">
            Fig. 6.1: Speed–time graph for a car (Click on the decelerating line for part (a)(iii) to place X)
          </div>
          <svg
            viewBox="0 0 320 210"
            onClick={handleGraphSvgClick}
            className="w-full max-w-md h-auto bg-white rounded-xl border border-slate-300 p-2 select-none cursor-crosshair"
          >
            {/* Grid: x from 50 to 302 (width 252 for 90s -> 2.8px/s; 2s step = 5.6px)
                      y from 170 to 20 (height 150 for 30m/s -> 5px per 1 m/s) */}
            {Array.from({ length: 31 }).map((_, m) => {
              const y = 170 - m * 5;
              const isMajor = m % 10 === 0;
              return (
                <line
                  key={`gy-${m}`}
                  x1="50"
                  y1={y}
                  x2="302"
                  y2={y}
                  stroke={isMajor ? '#64748b' : '#e2e8f0'}
                  strokeWidth={isMajor ? 1.1 : 0.6}
                />
              );
            })}
            {Array.from({ length: 46 }).map((_, step) => {
              const t = step * 2;
              const x = 50 + (t / 90) * 252;
              const isMajor = t % 20 === 0;
              return (
                <line
                  key={`gx-${t}`}
                  x1={x}
                  y1="20"
                  x2={x}
                  y2="170"
                  stroke={isMajor ? '#64748b' : '#e2e8f0'}
                  strokeWidth={isMajor ? 1.1 : 0.6}
                />
              );
            })}

            {/* Axes */}
            <line x1="50" y1="20" x2="50" y2="170" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="50" y1="170" x2="302" y2="170" stroke="#0f172a" strokeWidth="1.8" />

            {/* Y labels */}
            {[0, 10, 20, 30].map((val) => (
              <text key={val} x="44" y={173 - val * 5} textAnchor="end" fontSize="9.5" fill="#1e293b" fontWeight="bold">
                {val}
              </text>
            ))}
            <text x="19" y="68" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">speed</text>
            <line x1="5" y1="72" x2="33" y2="72" stroke="#1e293b" strokeWidth="1" />
            <text x="19" y="83" textAnchor="middle" fontSize="9.5" fill="#1e293b">m / s</text>

            {/* X labels */}
            {[0, 20, 40, 60, 80].map((t) => (
              <text key={t} x={50 + (t / 90) * 252} y="184" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">
                {t}
              </text>
            ))}
            <text x="275" y="198" textAnchor="middle" fontSize="9.5" fill="#1e293b" fontWeight="bold">time / s</text>

            {/* Car journey polyline:
                (0,20) -> (10,20) -> (25,0) -> (45,0) -> (60,25) -> (90,25) */}
            <polyline
              points={`50,70 ${50 + (10 / 90) * 252},70 ${50 + (25 / 90) * 252},170 ${50 + (45 / 90) * 252},170 ${50 + (60 / 90) * 252},45 302,45`}
              fill="none"
              stroke="#0f766e"
              strokeWidth="2.6"
            />

            {/* Student's X marker */}
            {graphPointX && (
              <g>
                <circle
                  cx={50 + (graphPointX.t / 90) * 252}
                  cy={170 - graphPointX.v * 5}
                  r="6"
                  fill="#ef4444"
                  opacity="0.25"
                />
                <text
                  x={50 + (graphPointX.t / 90) * 252}
                  y={174 - graphPointX.v * 5}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="black"
                  fill="#dc2626"
                >
                  ✕
                </text>
              </g>
            )}
          </svg>
        </div>
      )}

      {question.questionNumber === 7 && (
        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
          <div className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-2">
            Fig. 7.1: Diagram of a palisade cell and a root hair cell
          </div>
          <svg viewBox="0 0 400 175" className="w-full max-w-lg h-auto bg-white rounded-xl border border-slate-200 p-2 select-none">
            {/* Palisade cell */}
            <text x="68" y="16" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e293b">palisade cell</text>
            <rect x="34" y="26" width="68" height="134" rx="14" ry="14" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.8" />
            <rect x="40" y="32" width="56" height="122" rx="10" ry="10" fill="#f8fafc" stroke="#475569" strokeWidth="1.3" />
            {/* Large vacuole */}
            <path
              d="M 55 48 C 72 45, 86 52, 85 75 C 84 102, 86 125, 80 138 C 72 144, 56 144, 52 132 C 50 110, 52 72, 55 48 Z"
              fill="#ffffff"
              stroke="#475569"
              strokeWidth="1.3"
            />
            {/* Nucleus */}
            <ellipse cx="83" cy="96" rx="7" ry="11" fill="#1e293b" />
            {/* Chloroplasts */}
            <ellipse cx="66" cy="40" rx="8" ry="3.5" fill="#86efac" stroke="#166534" strokeWidth="1" />
            <ellipse cx="47" cy="64" rx="3.5" ry="7.5" fill="#86efac" stroke="#166534" strokeWidth="1" />
            <ellipse cx="47" cy="108" rx="3.5" ry="7.5" fill="#86efac" stroke="#166534" strokeWidth="1" />
            <ellipse cx="66" cy="148" rx="8" ry="3.5" fill="#86efac" stroke="#166534" strokeWidth="1" />
            <ellipse cx="88" cy="54" rx="3.5" ry="7" fill="#86efac" stroke="#166534" strokeWidth="1" />
            <ellipse cx="88" cy="134" rx="3.5" ry="7" fill="#86efac" stroke="#166534" strokeWidth="1" />

            {/* Root hair cell */}
            <text x="275" y="16" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e293b">root hair cell</text>
            <path
              d="M 308 48 L 368 48 C 374 48, 374 52, 374 58 L 374 114 C 374 120, 374 124, 368 124 L 308 124 L 308 98 L 190 94 C 176 94, 176 80, 190 80 L 308 74 Z"
              fill="#e2e8f0"
              stroke="#1e293b"
              strokeWidth="1.8"
            />
            <path
              d="M 314 54 L 366 54 L 366 118 L 314 118 L 314 93 L 194 90 C 185 90, 185 84, 194 84 L 314 79 Z"
              fill="#f8fafc"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Root hair vacuole */}
            <path
              d="M 326 64 L 352 64 L 352 108 L 326 108 L 326 89 L 210 88 L 210 85 L 326 83 Z"
              fill="#ffffff"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Root hair nucleus */}
            <ellipse cx="358" cy="76" rx="5.5" ry="9" fill="#1e293b" />
            <text x="355" y="148" textAnchor="middle" fontSize="9" fill="#475569" fontWeight="bold">NOT TO SCALE</text>
          </svg>
        </div>
      )}

      {question.questionNumber === 8 && (
        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
          <div className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-2">
            Fig. 8.1: Root hair cell diagram (Complete the 3 blank label boxes below)
          </div>
          <svg viewBox="0 0 380 175" className="w-full max-w-lg h-auto bg-white rounded-xl border border-slate-200 p-2 select-none">
            {/* Existing labels */}
            <text x="195" y="22" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">cell membrane</text>
            <line x1="205" y1="26" x2="215" y2="54" stroke="#334155" strokeWidth="1" />

            <text x="275" y="22" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">cell wall</text>
            <line x1="270" y1="26" x2="255" y2="48" stroke="#334155" strokeWidth="1" />

            <text x="120" y="114" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">root hair</text>
            <line x1="125" y1="103" x2="145" y2="85" stroke="#334155" strokeWidth="1" />

            {/* Cell body */}
            <path
              d="M 205 48 L 265 48 L 265 118 L 205 118 L 205 90 L 98 88 C 85 88, 85 74, 98 74 L 205 71 Z"
              fill="#e2e8f0"
              stroke="#1e293b"
              strokeWidth="1.8"
            />
            <path
              d="M 211 54 L 259 54 L 259 112 L 211 112 L 211 86 L 103 84 C 95 84, 95 78, 103 78 L 211 75 Z"
              fill="#f8fafc"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Vacuole */}
            <path
              d="M 222 64 L 246 64 L 246 102 L 222 102 L 222 83 L 122 82 L 122 80 L 222 79 Z"
              fill="#ffffff"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Nucleus */}
            <ellipse cx="250" cy="96" rx="5" ry="8" fill="#1e293b" />

            {/* Box 1 (Top-left -> Vacuole) */}
            <rect x="24" y="16" width="115" height="30" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.4" rx="4" />
            <line x1="139" y1="36" x2="228" y2="70" stroke="#0f766e" strokeWidth="1.2" />
            <text x="81" y="35" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f766e">
              {multiFieldAnswers['p4m-q8-a']?.['top-left'] || '1. …………………'}
            </text>

            {/* Box 2 (Bottom-left -> Cytoplasm) */}
            <rect x="65" y="130" width="125" height="30" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.4" rx="4" />
            <line x1="155" y1="130" x2="215" y2="105" stroke="#0f766e" strokeWidth="1.2" />
            <text x="127" y="149" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f766e">
              {multiFieldAnswers['p4m-q8-a']?.['bottom-left'] || '2. …………………'}
            </text>

            {/* Box 3 (Bottom-right -> Nucleus) */}
            <rect x="235" y="130" width="125" height="30" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.4" rx="4" />
            <line x1="275" y1="130" x2="253" y2="104" stroke="#0f766e" strokeWidth="1.2" />
            <text x="297" y="149" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f766e">
              {multiFieldAnswers['p4m-q8-a']?.['bottom-right'] || '3. …………………'}
            </text>
          </svg>
        </div>
      )}

      {question.questionNumber === 9 && (
        <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center">
          <div className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-2">
            Fig. 9.1: Human female reproductive system (Click on the lower canal to place label V for part (a)(ii))
          </div>
          <svg
            viewBox="0 0 260 230"
            onClick={handleReproSvgClick}
            className="w-64 h-auto bg-white rounded-xl border border-slate-300 p-2 select-none cursor-crosshair"
          >
            {/* Uterus outer shape */}
            <path
              d="M 88 38 C 108 26, 152 26, 172 38 L 156 122 L 152 208 L 108 208 L 104 122 Z"
              fill="#fce7f3"
              stroke="#334155"
              strokeWidth="2"
            />
            {/* Uterus cavity */}
            <path d="M 108 52 Q 130 62, 152 52 L 138 118 L 122 118 Z" fill="#f9a8d4" stroke="#be185d" strokeWidth="1.4" />
            {/* Cervix */}
            <ellipse cx="130" cy="126" rx="14" ry="8" fill="#f472b6" stroke="#9d174d" strokeWidth="1.2" />
            {/* Vagina lumen */}
            <rect x="118" y="135" width="24" height="73" fill="#fbcfe8" stroke="#9d174d" strokeWidth="1.3" />

            {/* Left Oviduct */}
            <path d="M 92 42 C 66 20, 26 28, 28 62 C 30 72, 38 72, 42 62" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
            <path d="M 92 42 C 66 20, 26 28, 28 62 C 30 72, 38 72, 42 62" fill="none" stroke="#fbcfe8" strokeWidth="4.5" strokeLinecap="round" />
            {/* Right Oviduct */}
            <path d="M 168 42 C 194 20, 234 28, 232 62 C 230 72, 222 72, 218 62" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
            <path d="M 168 42 C 194 20, 234 28, 232 62 C 230 72, 222 72, 218 62" fill="none" stroke="#fbcfe8" strokeWidth="4.5" strokeLinecap="round" />

            {/* Left Ovary Q & Right Ovary */}
            <ellipse cx="58" cy="70" rx="18" ry="12" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" />
            <ellipse cx="202" cy="70" rx="18" ry="12" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" />

            {/* Label Q */}
            <line x1="54" y1="80" x2="36" y2="108" stroke="#1e293b" strokeWidth="1.5" />
            <text x="26" y="118" fontSize="13" fontWeight="black" fill="#1e293b">Q</text>

            {/* Student's placed V label */}
            {reproPointV && (
              <g>
                <circle cx={reproPointV.x} cy={reproPointV.y} r="4" fill="#dc2626" />
                <line x1={reproPointV.x} y1={reproPointV.y} x2={215} y2={175} stroke="#dc2626" strokeWidth="1.8" />
                <text x="220" y="180" fontSize="14" fontWeight="black" fill="#dc2626">V</text>
              </g>
            )}
          </svg>
        </div>
      )}

      {question.questionNumber === 10 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Fig. 10.1 Human Heart Diagram (matching 0653/43 Fig. 2.1) */}
          <div className="space-y-2 flex flex-col items-center">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Fig. 10.1: Diagram of the human heart
            </div>
            <svg viewBox="0 0 280 235" className="w-full max-w-xs h-auto bg-white rounded-xl border border-slate-200 p-2 select-none">
              {/* Major upper vessels (Aorta, Vena Cava, Pulmonary artery/veins) */}
              <path d="M 88 45 L 88 92 L 106 92 L 106 45 Z" fill="#dbeafe" stroke="#1e293b" strokeWidth="1.5" />
              <path d="M 116 86 C 116 42, 168 38, 172 82 L 154 84 C 152 60, 134 60, 134 88 Z" fill="#fee2e2" stroke="#1e293b" strokeWidth="1.5" />
              <path d="M 134 95 C 134 66, 188 64, 200 72 L 200 84 C 185 80, 152 82, 150 100 Z" fill="#e0e7ff" stroke="#1e293b" strokeWidth="1.5" />

              {/* Heart Outer Muscular Wall */}
              <path
                d="M 78 92 C 58 106, 62 152, 82 178 C 102 204, 156 220, 192 200 C 218 184, 222 132, 204 102 C 194 86, 168 84, 148 92 C 128 84, 96 84, 78 92 Z"
                fill="#fca5a5"
                stroke="#1e293b"
                strokeWidth="2"
              />

              {/* Right Atrium (E) - viewer's left upper */}
              <path d="M 80 100 C 70 112, 74 134, 96 134 L 114 134 L 114 100 Z" fill="#bfdbfe" stroke="#1e293b" strokeWidth="1.5" />
              {/* Right Ventricle (D) - viewer's left lower, thinner outer wall */}
              <path d="M 84 140 C 84 166, 102 188, 128 192 L 128 140 Z" fill="#dbeafe" stroke="#1e293b" strokeWidth="1.5" />

              {/* Left Atrium (A) - viewer's right upper */}
              <path d="M 156 96 L 190 96 C 202 106, 202 126, 188 132 L 156 132 Z" fill="#fecaca" stroke="#1e293b" strokeWidth="1.5" />
              {/* Left Ventricle (B) - viewer's right lower, thick muscular wall */}
              <path d="M 152 140 L 184 140 C 188 164, 178 182, 152 188 Z" fill="#fee2e2" stroke="#1e293b" strokeWidth="1.5" />

              {/* Tricuspid valve (right) & Bicuspid/Mitral valve X (left) */}
              <polyline points="92,134 104,144 114,134" fill="none" stroke="#1e293b" strokeWidth="2" />
              <polyline points="158,132 168,144 180,132" fill="none" stroke="#0f766e" strokeWidth="2.4" />

              {/* Pointer Labels A, B, C, D, E, X, Y matching 0653/43 Fig. 2.1 */}
              {/* E -> Right Atrium */}
              <line x1="88" y1="118" x2="36" y2="128" stroke="#1e293b" strokeWidth="1.3" />
              <text x="24" y="132" fontSize="12" fontWeight="black" fill="#1e293b">E</text>

              {/* D -> Right Ventricle */}
              <line x1="104" y1="166" x2="46" y2="178" stroke="#1e293b" strokeWidth="1.3" />
              <text x="34" y="182" fontSize="12" fontWeight="black" fill="#1e293b">D</text>

              {/* C -> Septum */}
              <line x1="140" y1="176" x2="128" y2="218" stroke="#1e293b" strokeWidth="1.3" />
              <text x="122" y="229" fontSize="12" fontWeight="black" fill="#1e293b">C</text>

              {/* A -> Left Atrium */}
              <line x1="186" y1="114" x2="240" y2="96" stroke="#1e293b" strokeWidth="1.3" />
              <text x="244" y="99" fontSize="12" fontWeight="black" fill="#1e293b">A</text>

              {/* B -> Left Ventricle */}
              <line x1="170" y1="158" x2="244" y2="138" stroke="#1e293b" strokeWidth="1.3" />
              <text x="248" y="142" fontSize="12" fontWeight="black" fill="#1e293b">B</text>

              {/* X -> Valve (bicuspid) */}
              <line x1="172" y1="138" x2="236" y2="196" stroke="#0f766e" strokeWidth="1.4" />
              <text x="240" y="202" fontSize="12" fontWeight="black" fill="#0f766e">X</text>

              {/* Y -> Thick muscular wall of left ventricle */}
              <line x1="192" y1="188" x2="216" y2="218" stroke="#b91c1c" strokeWidth="1.4" />
              <text x="219" y="227" fontSize="12" fontWeight="black" fill="#b91c1c">Y</text>
            </svg>
          </div>

          {/* Fig. 10.2 Heart Rate vs Time Graph (matching 0653/43 Fig. 2.2) */}
          <div className="space-y-2 flex flex-col items-center">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Fig. 10.2: Heart rate before, during and after physical activity
            </div>
            <svg viewBox="0 0 315 235" className="w-full max-w-sm h-auto bg-white rounded-xl border border-slate-200 p-2 select-none">
              {/* Grid lines: Y from 60 (y=185) to 160 (y=60) => 1.25 px per bpm; minor every 4 bpm (5px) */}
              {Array.from({ length: 26 }).map((_, idx) => {
                const y = 185 - idx * 5;
                const isMajor = idx % 5 === 0;
                return (
                  <line
                    key={`hy-${idx}`}
                    x1="58"
                    y1={y}
                    x2="296"
                    y2={y}
                    stroke={isMajor ? '#64748b' : '#e2e8f0'}
                    strokeWidth={isMajor ? 1 : 0.6}
                  />
                );
              })}
              {/* X grid: 0 to 35 min => 34 px per 5 min (x from 58 to 296 = 238 px; 5 minor steps per 5 min = 6.8 px) */}
              {Array.from({ length: 36 }).map((_, min) => {
                const x = 58 + min * 6.8;
                const isMajor = min % 5 === 0;
                return (
                  <line
                    key={`hx-${min}`}
                    x1={x}
                    y1="60"
                    x2={x}
                    y2="185"
                    stroke={isMajor ? '#64748b' : '#e2e8f0'}
                    strokeWidth={isMajor ? 1 : 0.6}
                  />
                );
              })}

              {/* Bottom zero strip + break zig-zag */}
              <line x1="58" y1="60" x2="58" y2="205" stroke="#0f172a" strokeWidth="1.7" />
              <line x1="58" y1="205" x2="296" y2="205" stroke="#0f172a" strokeWidth="1.7" />
              <polyline points="54,199 62,195 54,191 62,188" fill="none" stroke="#0f172a" strokeWidth="1.4" />

              {/* Y axis labels */}
              <text x="51" y="207" textAnchor="end" fontSize="9.5" fontWeight="bold" fill="#1e293b">0</text>
              {[60, 80, 100, 120, 140, 160].map((hr) => (
                <text key={hr} x="51" y={188 - (hr - 60) * 1.25} textAnchor="end" fontSize="9.5" fontWeight="bold" fill="#1e293b">
                  {hr}
                </text>
              ))}
              <text x="18" y="122" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1e293b">heart rate</text>
              <text x="18" y="133" textAnchor="middle" fontSize="8" fill="#475569">/ beats per</text>
              <text x="18" y="143" textAnchor="middle" fontSize="8" fill="#475569">minute</text>

              {/* X axis labels */}
              {[0, 5, 10, 15, 20, 25, 30, 35].map((min) => (
                <text key={min} x={58 + min * 6.8} y="218" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1e293b">
                  {min}
                </text>
              ))}
              <text x="177" y="231" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#1e293b">time / minutes</text>

              {/* Event Arrows at t=5 and t=15 */}
              <text x={58 + 5 * 6.8} y="15" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0f766e">physical</text>
              <text x={58 + 5 * 6.8} y="25" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0f766e">activity</text>
              <text x={58 + 5 * 6.8} y="35" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0f766e">starts</text>
              <line x1={58 + 5 * 6.8} y1="39" x2={58 + 5 * 6.8} y2="57" stroke="#0f766e" strokeWidth="1.5" />
              <polygon points={`${58 + 5 * 6.8},59 ${58 + 5 * 6.8 - 3},53 ${58 + 5 * 6.8 + 3},53`} fill="#0f766e" />

              <text x={58 + 15 * 6.8} y="15" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#b91c1c">physical</text>
              <text x={58 + 15 * 6.8} y="25" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#b91c1c">activity</text>
              <text x={58 + 15 * 6.8} y="35" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#b91c1c">ends</text>
              <line x1={58 + 15 * 6.8} y1="39" x2={58 + 15 * 6.8} y2="57" stroke="#b91c1c" strokeWidth="1.5" />
              <polygon points={`${58 + 15 * 6.8},59 ${58 + 15 * 6.8 - 3},53 ${58 + 15 * 6.8 + 3},53`} fill="#b91c1c" />

              {/* Curve passing through exact Cambridge points: (0,68), (5,68), (10,140), (15,144), (20,80), (25,68), (30,68) */}
              <path
                d={`M 58,${185 - 8 * 1.25} L ${58 + 5 * 6.8},${185 - 8 * 1.25} C ${58 + 6.5 * 6.8},${185 - 32 * 1.25}, ${58 + 7.5 * 6.8},${185 - 70 * 1.25}, ${58 + 10 * 6.8},${185 - 80 * 1.25} Q ${58 + 12.5 * 6.8},${185 - 83 * 1.25}, ${58 + 15 * 6.8},${185 - 84 * 1.25} C ${58 + 16.5 * 6.8},${185 - 45 * 1.25}, ${58 + 18 * 6.8},${185 - 28 * 1.25}, ${58 + 20 * 6.8},${185 - 20 * 1.25} Q ${58 + 22.5 * 6.8},${185 - 10 * 1.25}, ${58 + 25 * 6.8},${185 - 8 * 1.25} L ${58 + 30 * 6.8},${185 - 8 * 1.25}`}
                fill="none"
                stroke="#1e293b"
                strokeWidth="2.3"
              />
              {/* Plotted crosses at data points */}
              {[
                { m: 0, hr: 68 },
                { m: 5, hr: 68 },
                { m: 10, hr: 140 },
                { m: 15, hr: 144 },
                { m: 20, hr: 80 },
                { m: 25, hr: 68 },
                { m: 30, hr: 68 }
              ].map((pt) => {
                const px = 58 + pt.m * 6.8;
                const py = 185 - (pt.hr - 60) * 1.25;
                return (
                  <g key={pt.m} stroke="#4f46e5" strokeWidth="1.6">
                    <line x1={px - 3} y1={py - 3} x2={px + 3} y2={py + 3} />
                    <line x1={px - 3} y1={py + 3} x2={px + 3} y2={py - 3} />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {question.questionNumber === 11 && (
        <div className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          {/* Fig. 11.1 Decane displayed structure */}
          <div className="flex flex-col items-center space-y-1.5">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Fig. 11.1: Displayed structure of the hydrocarbon obtained from petroleum
            </div>
            <svg viewBox="0 0 360 95" className="w-full max-w-md h-auto bg-white rounded-xl border border-slate-200 p-2 select-none">
              <text x="18" y="51" fontSize="11" fontWeight="bold" fill="#1e293b">H</text>
              <line x1="28" y1="47" x2="40" y2="47" stroke="#1e293b" strokeWidth="1.4" />
              {Array.from({ length: 10 }).map((_, idx) => {
                const cx = 48 + idx * 28;
                return (
                  <g key={idx}>
                    <text x={cx} y="51" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">C</text>
                    {/* Top H */}
                    <line x1={cx} y1="38" x2={cx} y2="25" stroke="#1e293b" strokeWidth="1.3" />
                    <text x={cx} y="20" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">H</text>
                    {/* Bottom H */}
                    <line x1={cx} y1="56" x2={cx} y2="69" stroke="#1e293b" strokeWidth="1.3" />
                    <text x={cx} y="82" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">H</text>
                    {/* Bond to next C */}
                    {idx < 9 && <line x1={cx + 7} y1="47" x2={cx + 21} y2="47" stroke="#1e293b" strokeWidth="1.4" />}
                  </g>
                );
              })}
              <line x1="308" y1="47" x2="320" y2="47" stroke="#1e293b" strokeWidth="1.4" />
              <text x="325" y="51" fontSize="11" fontWeight="bold" fill="#1e293b">H</text>
            </svg>
          </div>

          {/* Fig. 11.2 Cracking Scheme with live preview */}
          <div className="flex flex-col items-center space-y-1.5">
            <div className="font-bold text-xs text-slate-700 dark:text-slate-300">
              Fig. 11.2: Cracking of the hydrocarbon (live preview updates from your part (b)(iii) choices)
            </div>
            <svg viewBox="0 0 430 185" className="w-full max-w-xl h-auto bg-white rounded-xl border border-slate-200 p-2 select-none">
              {/* Top reactant C10H22 */}
              <text x="68" y="42" fontSize="10" fontWeight="bold" fill="#1e293b">H</text>
              <line x1="77" y1="38" x2="87" y2="38" stroke="#1e293b" strokeWidth="1.3" />
              {Array.from({ length: 10 }).map((_, idx) => {
                const cx = 94 + idx * 24;
                return (
                  <g key={`top-${idx}`}>
                    <text x={cx} y="42" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a">C</text>
                    <line x1={cx} y1="31" x2={cx} y2="21" stroke="#1e293b" strokeWidth="1.2" />
                    <text x={cx} y="17" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">H</text>
                    <line x1={cx} y1="46" x2={cx} y2="56" stroke="#1e293b" strokeWidth="1.2" />
                    <text x={cx} y="67" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">H</text>
                    {idx < 9 && <line x1={cx + 6} y1="38" x2={cx + 18} y2="38" stroke="#1e293b" strokeWidth="1.3" />}
                  </g>
                );
              })}
              <line x1="316" y1="38" x2="326" y2="38" stroke="#1e293b" strokeWidth="1.3" />
              <text x="330" y="42" fontSize="10" fontWeight="bold" fill="#1e293b">H</text>

              {/* Reaction arrow + conditions */}
              <line x1="185" y1="74" x2="185" y2="112" stroke="#0f766e" strokeWidth="1.8" />
              <polygon points="185,116 181,108 189,108" fill="#0f766e" />
              <text x="196" y="88" fontSize="9.5" fontWeight="bold" fill="#334155">conditions:</text>
              <text x="196" y="100" fontSize="9.5" fontWeight="bold" fill="#0f766e">
                {crackingState.cond1 || '…………………………'} &amp; {crackingState.cond2 || '…………………………'}
              </text>

              {/* Bottom left product: Octane C8H18 */}
              <text x="16" y="150" fontSize="10" fontWeight="bold" fill="#1e293b">H</text>
              <line x1="25" y1="146" x2="35" y2="146" stroke="#1e293b" strokeWidth="1.3" />
              {Array.from({ length: 8 }).map((_, idx) => {
                const cx = 42 + idx * 24;
                return (
                  <g key={`oct-${idx}`}>
                    <text x={cx} y="150" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#0f172a">C</text>
                    <line x1={cx} y1="139" x2={cx} y2="129" stroke="#1e293b" strokeWidth="1.2" />
                    <text x={cx} y="125" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">H</text>
                    <line x1={cx} y1="154" x2={cx} y2="164" stroke="#1e293b" strokeWidth="1.2" />
                    <text x={cx} y="175" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">H</text>
                    {idx < 7 && <line x1={cx + 6} y1="146" x2={cx + 18} y2="146" stroke="#1e293b" strokeWidth="1.3" />}
                  </g>
                );
              })}
              <line x1="216" y1="146" x2="226" y2="146" stroke="#1e293b" strokeWidth="1.3" />
              <text x="230" y="150" fontSize="10" fontWeight="bold" fill="#1e293b">H</text>

              <text x="252" y="151" fontSize="14" fontWeight="black" fill="#1e293b">+</text>

              {/* Product box */}
              <rect x="272" y="114" width="138" height="62" rx="6" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.6" />
              <text x="341" y="184" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#475569">product</text>

              {/* Live preview inside product box */}
              {!crackingState.bondType && !crackingState.hPerCarbon ? (
                <text x="341" y="148" textAnchor="middle" fontSize="9.5" fill="#64748b">
                  Construct C₂ product below
                </text>
              ) : (
                <g>
                  <text x="323" y="149" textAnchor="middle" fontSize="12" fontWeight="black" fill="#0f172a">C</text>
                  <text x="359" y="149" textAnchor="middle" fontSize="12" fontWeight="black" fill="#0f172a">C</text>

                  {crackingState.bondType === 'double' ? (
                    <>
                      <line x1="330" y1="143" x2="352" y2="143" stroke="#0f766e" strokeWidth="1.8" />
                      <line x1="330" y1="148" x2="352" y2="148" stroke="#0f766e" strokeWidth="1.8" />
                    </>
                  ) : crackingState.bondType === 'single' ? (
                    <line x1="330" y1="145" x2="352" y2="145" stroke="#0f766e" strokeWidth="1.8" />
                  ) : null}

                  {(crackingState.hPerCarbon === '1' || crackingState.hPerCarbon === '2' || crackingState.hPerCarbon === '3') && (
                    <>
                      {/* 1 H on each carbon (top) or angled for ethene */}
                      <line x1="319" y1="138" x2="309" y2="128" stroke="#1e293b" strokeWidth="1.4" />
                      <text x="303" y="128" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e293b">H</text>
                      <line x1="363" y1="138" x2="373" y2="128" stroke="#1e293b" strokeWidth="1.4" />
                      <text x="379" y="128" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e293b">H</text>
                    </>
                  )}
                  {(crackingState.hPerCarbon === '2' || crackingState.hPerCarbon === '3') && (
                    <>
                      <line x1="319" y1="152" x2="309" y2="162" stroke="#1e293b" strokeWidth="1.4" />
                      <text x="303" y="169" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e293b">H</text>
                      <line x1="363" y1="152" x2="373" y2="162" stroke="#1e293b" strokeWidth="1.4" />
                      <text x="379" y="169" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e293b">H</text>
                    </>
                  )}
                  {crackingState.hPerCarbon === '3' && (
                    <>
                      <line x1="315" y1="145" x2="296" y2="145" stroke="#1e293b" strokeWidth="1.4" />
                      <text x="289" y="149" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e293b">H</text>
                      <line x1="367" y1="145" x2="386" y2="145" stroke="#1e293b" strokeWidth="1.4" />
                      <text x="393" y="149" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#1e293b">H</text>
                    </>
                  )}
                </g>
              )}
            </svg>
          </div>
        </div>
      )}

      {/* Sub-Question Parts */}
      <div className="space-y-6 pt-2">
        {question.parts.map((part) => {
          const isChecked = isAnswerUnlocked && Boolean(checkedParts[part.id]);
          const isRevealed = isAnswerUnlocked && Boolean(revealedMarkSchemes[part.id]);
          const currentAwarded = awardedMarks[part.id] ?? 0;

          return (
            <div
              key={part.id}
              className={`rounded-xl p-4 sm:p-5 border transition-all ${
                isChecked
                  ? 'bg-slate-50/80 dark:bg-slate-800/30 border-slate-300 dark:border-slate-700'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              {/* Part Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start space-x-2">
                  <span className="font-bold text-teal-700 dark:text-teal-400 text-sm shrink-0">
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

              {/* Input Controls by Part Type */}
              <div className="my-3 pl-0 sm:pl-6 space-y-3">
                {part.type === 'choice' && part.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {part.options.map((opt) => {
                      const isSelected = choiceAnswers[part.id] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onChoiceChange(part.id, opt)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold border transition text-left flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{opt}</span>
                          <span
                            className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                              isSelected ? 'border-white bg-teal-500' : 'border-slate-400'
                            }`}
                          >
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {part.type === 'multi-choice' && part.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {part.options.map((opt) => {
                      const selectedArr = multiChoiceAnswers[part.id] || [];
                      const isSelected = selectedArr.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onMultiChoiceToggle(part.id, opt)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border transition text-left flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{opt}</span>
                          <span
                            className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${
                              isSelected ? 'border-white bg-teal-500' : 'border-slate-400'
                            }`}
                          >
                            {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {part.type === 'bold-pairs' && part.boldPairs && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm leading-loose flex flex-wrap items-center gap-1.5">
                    {part.boldPairs.map((bp, idx) => {
                      const chosen = (boldPairAnswers[part.id] || ['', ''])[idx];
                      return (
                        <React.Fragment key={idx}>
                          {bp.prefix && <span>{bp.prefix}</span>}
                          <span className="inline-flex items-center gap-1 bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded-lg border border-slate-300 dark:border-slate-700">
                            {bp.choices.map((ch) => (
                              <button
                                key={ch}
                                type="button"
                                onClick={() => onBoldPairSelect(part.id, idx, ch)}
                                className={`px-2 py-0.5 rounded font-bold text-xs transition cursor-pointer ${
                                  chosen === ch
                                    ? 'bg-teal-600 text-white ring-2 ring-teal-300'
                                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                              >
                                {ch}
                              </button>
                            ))}
                          </span>
                          {bp.middle && <span>{bp.middle}</span>}
                        </React.Fragment>
                      );
                    })}
                    {part.boldPairSuffix && <span>{part.boldPairSuffix}</span>}
                  </div>
                )}

                {part.type === 'multi-field' && part.multiFields && (
                  <div
                    className={`gap-2.5 ${
                      part.id === 'p4m-q2-d'
                        ? 'flex flex-wrap items-center bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200 dark:border-slate-700'
                        : 'space-y-2'
                    }`}
                  >
                    {part.multiFields.map((field) => {
                      const val = (multiFieldAnswers[part.id] || {})[field.id] || '';
                      return (
                        <div key={field.id} className="flex flex-wrap items-center gap-2 text-xs">
                          {field.prefix && (
                            <span className="font-semibold text-slate-700 dark:text-slate-300">{field.prefix}</span>
                          )}
                          <input
                            type="text"
                            placeholder={field.placeholder || ''}
                            value={val}
                            onChange={(e) => onMultiFieldChange(part.id, field.id, e.target.value)}
                            className={`px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                              field.widthClass || 'w-44'
                            }`}
                          />
                          {field.suffix && (
                            <span className="font-bold text-slate-800 dark:text-slate-200">{field.suffix}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {part.type === 'number' && (
                  <div className="space-y-2">
                    {part.showWorkingBox && (
                      <textarea
                        rows={2}
                        placeholder="Show your formula and calculation working here..."
                        value={workingNotes[part.id] || ''}
                        onChange={(e) => onWorkingChange(part.id, e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    )}
                    <div className="flex items-center space-x-2 max-w-xs">
                      <input
                        type="text"
                        placeholder="Final value"
                        value={textAnswers[part.id] || ''}
                        onChange={(e) => onTextChange(part.id, e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                      {part.unit && (
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shrink-0">
                          {part.unit}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {part.type === 'text' && (
                  <textarea
                    rows={2}
                    placeholder="Write your answer clearly as in the Cambridge exam paper..."
                    value={textAnswers[part.id] || ''}
                    onChange={(e) => onTextChange(part.id, e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                )}

                {part.type === 'interactive-naf' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                    <div className="space-y-2">
                      <div className="font-bold text-slate-800 dark:text-slate-200">Sodium ion [Na]:</div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onNafChange((s) => ({ ...s, naElectrons: s.naElectrons === '8crosses' ? 'empty' : '8crosses' }))
                          }
                          className={`px-2.5 py-1.5 rounded-lg font-bold border transition cursor-pointer ${
                            nafState.naElectrons === '8crosses'
                              ? 'bg-teal-600 text-white border-teal-600'
                              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300'
                          }`}
                        >
                          {nafState.naElectrons === '8crosses' ? '✓ 8 outer crosses added' : 'Add 8 outer crosses (✕)'}
                        </button>
                        {(['+', '−'] as const).map((chg) => (
                          <button
                            key={chg}
                            type="button"
                            onClick={() => onNafChange((s) => ({ ...s, naCharge: chg }))}
                            className={`px-2.5 py-1.5 rounded-lg font-black border transition cursor-pointer ${
                              nafState.naCharge === chg
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300'
                            }`}
                          >
                            Charge: {chg}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="font-bold text-slate-800 dark:text-slate-200">Fluoride ion [F]:</div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onNafChange((s) => ({ ...s, fElectrons: s.fElectrons === '7dots1cross' ? '7dots' : '7dots1cross' }))
                          }
                          className={`px-2.5 py-1.5 rounded-lg font-bold border transition cursor-pointer ${
                            nafState.fElectrons === '7dots1cross'
                              ? 'bg-teal-600 text-white border-teal-600'
                              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300'
                          }`}
                        >
                          {nafState.fElectrons === '7dots1cross' ? '✓ 1 cross (✕) added to 7 dots' : 'Add transferred cross (✕)'}
                        </button>
                        {(['+', '−'] as const).map((chg) => (
                          <button
                            key={chg}
                            type="button"
                            onClick={() => onNafChange((s) => ({ ...s, fCharge: chg }))}
                            className={`px-2.5 py-1.5 rounded-lg font-black border transition cursor-pointer ${
                              nafState.fCharge === chg
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300'
                            }`}
                          >
                            Charge: {chg}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {part.type === 'interactive-graph-x' && (
                  <div className="text-xs px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                    {graphPointX
                      ? `Marker X placed at t = ${graphPointX.t.toFixed(1)} s, speed = ${graphPointX.v.toFixed(1)} m/s.`
                      : 'Click anywhere on Fig. 6.1 above to place your X marker on the decelerating segment.'}
                  </div>
                )}

                {part.type === 'interactive-repro-v' && (
                  <div className="text-xs px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                    {reproPointV
                      ? 'Label V placed on Fig. 9.1 above (click again to reposition).'
                      : 'Click on the vagina in Fig. 9.1 above to place the label V.'}
                  </div>
                )}

                {part.type === 'interactive-cracking' && (
                  <div className="space-y-3 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Condition 1:
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. high temperature"
                          value={crackingState.cond1}
                          onChange={(e) => onCrackingChange((s) => ({ ...s, cond1: e.target.value }))}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Condition 2:
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. catalyst"
                          value={crackingState.cond2}
                          onChange={(e) => onCrackingChange((s) => ({ ...s, cond2: e.target.value }))}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="space-y-1.5">
                        <div className="font-bold text-slate-800 dark:text-slate-200">
                          Carbon–carbon bond in second product:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {([
                            { id: 'single', label: 'Single bond (C−C)' },
                            { id: 'double', label: 'Double bond (C=C)' }
                          ] as const).map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => onCrackingChange((s) => ({ ...s, bondType: opt.id }))}
                              className={`px-2.5 py-1.5 rounded-lg font-bold border transition cursor-pointer ${
                                crackingState.bondType === opt.id
                                  ? 'bg-teal-600 text-white border-teal-600'
                                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="font-bold text-slate-800 dark:text-slate-200">
                          Hydrogen atoms bonded to each carbon:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(['1', '2', '3'] as const).map((cnt) => (
                            <button
                              key={cnt}
                              type="button"
                              onClick={() => onCrackingChange((s) => ({ ...s, hPerCarbon: cnt }))}
                              className={`px-2.5 py-1.5 rounded-lg font-bold border transition cursor-pointer ${
                                crackingState.hPerCarbon === cnt
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300'
                              }`}
                            >
                              {cnt} H each
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons & Mark Awarding */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 pl-0 sm:pl-6">
                <div className="flex items-center flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onCheckAnswer(part)}
                    className="px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center space-x-1.5 transition shadow-xs cursor-pointer"
                    title={isAnswerUnlocked ? 'Check answer & show explanation' : 'Password required to check & reveal answer'}
                  >
                    {isAnswerUnlocked ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Lock className="w-3.5 h-3.5" />
                    )}
                    <span>Check Answer &amp; Review</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleMarkScheme(part.id)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center space-x-1 transition cursor-pointer"
                    title={isAnswerUnlocked ? 'Toggle Mark Scheme review' : 'Password required to view Mark Scheme'}
                  >
                    {!isAnswerUnlocked ? (
                      <Lock className="w-3.5 h-3.5 text-amber-500" />
                    ) : isRevealed ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                    <span>{isRevealed ? 'Hide Review' : 'View Mark Scheme'}</span>
                  </button>
                </div>

                {/* Self-marking Score Selector */}
                {isAnswerUnlocked ? (
                  <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">Award Mark:</span>
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: part.marks + 1 }).map((_, mIdx) => (
                        <button
                          key={mIdx}
                          type="button"
                          onClick={() => onSetAwardedMark(part.id, mIdx)}
                          className={`w-6 h-6 rounded-md font-black text-xs transition cursor-pointer ${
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
                ) : (
                  <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    <Lock className="w-3 h-3 text-amber-500" />
                    <span>Marks locked until review</span>
                  </div>
                )}
              </div>

              {/* Mark Scheme & Explanation Review Card */}
              {isRevealed && (
                <div className="mt-3.5 sm:ml-6 p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300/80 dark:border-emerald-800/80 space-y-2.5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                      <BookmarkCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Official Mark Scheme Criteria
                    </span>
                    {isChecked && (
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                          currentAwarded === part.marks
                            ? 'bg-emerald-600 text-white'
                            : currentAwarded > 0
                            ? 'bg-amber-500 text-slate-900'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        {currentAwarded === part.marks ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <AlertCircle className="w-3 h-3" />
                        )}
                        Scored {currentAwarded} / {part.marks} mark{part.marks > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  <ul className="list-disc list-inside space-y-0.5 text-xs text-emerald-900 dark:text-emerald-200 font-medium">
                    {part.markScheme.criteria.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>

                  <div className="bg-white/90 dark:bg-slate-900/80 p-3 rounded-lg border border-blue-200 dark:border-blue-800/60 text-xs space-y-1">
                    <div className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                      <span>Explanation &amp; Examiner Review</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      {part.markScheme.explanation}
                    </p>
                    {part.markScheme.guidance && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1">
                        Marking rule: {part.markScheme.guidance}
                      </p>
                    )}
                    {part.markScheme.reject && (
                      <p className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold">
                        Do NOT write: {part.markScheme.reject.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
};

// ==================== PERIODIC TABLE GRID ====================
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
