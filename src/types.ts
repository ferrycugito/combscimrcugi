export type GradeLevel = '9' | '10';
export type SubjectCategory = 'Biology' | 'Chemistry' | 'Physics';

export interface LessonPlan {
  id: string;
  topicTitle: string;
  syllabusCode: string; // e.g. "0653 B2.1"
  durationMinutes: number;
  objectives: string[];
  keyVocabulary: string[];
  starterHook: string;
  mainActivities: string[];
  practicalActivity?: {
    title: string;
    apparatus: string[];
    procedure: string[];
    safetyPrecautions: string[];
  };
  plenaryCheck: string[];
}

export interface TopicSummary {
  id: string;
  title: string;
  syllabusCode: string;
  subject: SubjectCategory;
  grade: GradeLevel;
  overview: string;
  keyPoints: {
    heading: string;
    bullets: string[];
  }[];
  formulasAndEquations?: {
    name: string;
    formula: string;
    units: string;
    explanation: string;
  }[];
  practicalSkills?: string[];
  examTips: string[];
}

export interface MCQQuestion {
  id: string;
  question: string;
  options: [string, string, string, string]; // A, B, C, D
  correctAnswer: 0 | 1 | 2 | 3;
  explanation: string;
  pastPaperRef?: string;
}

export interface FillBlankQuestion {
  id: string;
  sentence: string; // contains _____ for blanks
  answers: string[];
  hints?: string[];
}

export interface StructuredQuestion {
  id: string;
  questionNumber: string;
  totalMarks: number;
  context?: string;
  subQuestions: {
    subId: string;
    partLabel: string; // e.g., "(a)(i)"
    prompt: string;
    marks: number;
    sampleAnswer: string;
    markSchemePoints: string[];
  }[];
}

export interface CrosswordClue {
  number: number;
  direction: 'across' | 'down';
  clue: string;
  answer: string;
  row: number; // 0-indexed
  col: number; // 0-indexed
}

export interface CrosswordData {
  id: string;
  title: string;
  gridSize: { rows: number; cols: number };
  clues: CrosswordClue[];
}

export interface WordSearchData {
  id: string;
  title: string;
  gridSize: { rows: number; cols: number };
  words: {
    word: string;
    clue: string;
  }[];
  // 2D grid matrix of uppercase letters
  grid: string[][];
  wordLocations?: {
    word: string;
    startRow: number;
    startCol: number;
    endRow: number;
    endCol: number;
  }[];
}

export interface TopicModule {
  id: string;
  code: string; // e.g., B1, C2, P4
  title: string;
  subject: SubjectCategory;
  grade: GradeLevel;
  description: string;
  lessonPlan: LessonPlan;
  topicSummary: TopicSummary;
  mcqWorksheet: MCQQuestion[];
  fillBlankWorksheet: FillBlankQuestion[];
  structuredWorksheet: StructuredQuestion;
  crosswordPuzzle: CrosswordData;
  wordSearchPuzzle: WordSearchData;
}

export interface StudentSubmission {
  id: string;
  studentName: string;
  grade: GradeLevel;
  topicId: string;
  topicTitle: string;
  submittedAt: string;
  scoreMcq?: {
    score: number;
    total: number;
  };
  scoreFillIn?: {
    score: number;
    total: number;
  };
  scoreCrossword?: {
    score: number;
    total: number;
  };
  scoreWordSearch?: {
    score: number;
    total: number;
  };
  totalScore?: {
    score: number;
    total: number;
  };
  mcqAnswers?: Record<string, number>;
  fillInAnswers?: Record<string, string>;
  structuredAnswers?: Record<string, string>;
  crosswordAnswers?: string[][];
  teacherFeedback?: string;
  teacherGrade?: string;
  status: 'graded' | 'pending';
  studentEmail?: string;
  teacherEmail?: string;
  emailStatus?: 'sent' | 'synced' | 'local';
  gmailMessageId?: string;
}
