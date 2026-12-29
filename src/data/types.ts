// TypeScript interfaces for Macroeconomics Study Console

export type QuestionSourceCategory =
  | 'past_exam'
  | 'course_ppt'
  | 'review_guide'
  | 'textbook';

export const QUESTION_SOURCE_LABELS: Record<QuestionSourceCategory, string> = {
  past_exam: '西农真题',
  course_ppt: '课堂课件',
  review_guide: '复习讲义',
  textbook: '教材/蜂考',
};

export interface ChapterMeta {
  id: number;
  title: string;
  totalQuestions: number;
  totalPoints: number;
  sections: {
    id: string;
    title: string;
    questionCount: number;
    points: number;
  }[];
}

export type MultiOptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface UserMasteryState {
  // Question IDs marked as memorized [✓]
  memorized: number[];
  // Starred/favorited question IDs
  starred: number[];
  // Completed homework question IDs
  homeworkCompleted: number[];
  // Terminology memorized & starred IDs
  termMemorized: number[];
  termStarred?: number[];
  // Practice single-choice memorized & starred IDs
  choiceMemorized?: number[];
  choiceStarred?: number[];
  // Practice multi-choice compatibility fields (optional)
  multiMemorized?: number[];
  multiStarred?: number[];
  // Practice calculation memorized & starred IDs
  calcMemorized?: number[];
  calcStarred?: number[];
  // Deprecated T/F compatibility fields
  tfMemorized?: number[];
  tfStarred?: number[];
  // Practice fill-in memorized & starred IDs
  fillMemorized?: number[];
  fillStarred?: number[];
  // Practice short-answer memorized & starred IDs
  shortMemorized?: number[];
  shortStarred?: number[];
  // Practice essay memorized & starred IDs
  essayMemorized?: number[];
  essayStarred?: number[];
  // Persisted single-choice answers: question id -> selected option
  practiceChoiceAnswers?: Record<number, 'A' | 'B' | 'C' | 'D'>;
  // Persisted historical wrong-attempt counts: question id -> number of times answered wrong
  practiceChoiceWrongCounts?: Record<number, number>;
  // Persisted multi-choice answers & historical wrong counts (optional)
  practiceMultiAnswers?: Record<number, string[]>;
  practiceMultiWrongCounts?: Record<number, number>;
  // Persisted attempted (answer-revealed) question IDs per practice tab
  practiceAttempted?: {
    terms?: number[];
    fill?: number[];
    choice?: number[];
    multi?: number[];
    calc?: number[];
    short?: number[];
    essay?: number[];
  };
  // User exam records
  examHistory: ExamRecord[];
}

export interface RecitationQuestion {
  id: number;
  chapterId: number;
  chapterTitle: string;
  sectionId: string;
  sectionTitle: string;
  title: string;
  points: number;
  content: string;
  isCore?: boolean;
  keywords?: string[];
  handbookAnchor?: string;
}

export interface HomeworkQuestion {
  id: number;
  chapterId: number;
  chapterTitle: string;
  question: string;
  answer: string;
  points: number;
  keywords?: string[];
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  handbookAnchor?: string;
}

export interface TerminologyQuestion {
  id: number;
  term: string;
  definition: string;
  nature?: string;
  functionOrFeature?: string;
  totalPoints?: number;
  chapterId: number;
  chapterTitle: string;
  source?: string;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  handbookAnchor?: string;
}

export interface FillInQuestion {
  id: number;
  stem: string;
  answers: string[];
  points: number;
  chapterId: number;
  recitationQuestionId?: number;
  explanation?: string;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  handbookAnchor?: string;
}

export interface SingleChoiceQuestion {
  id: number;
  stem: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctKey: 'A' | 'B' | 'C' | 'D';
  rationale: string;
  points: number;
  chapterId: number;
  recitationQuestionId?: number;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  handbookAnchor?: string;
}

export interface MultiChoiceQuestion {
  id: number;
  stem: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
    E?: string;
  };
  correctKeys: MultiOptionKey[];
  rationale: string;
  points: number;
  chapterId: number;
  recitationQuestionId?: number;
  source?: string;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  handbookAnchor?: string;
}

export interface TrueFalseQuestion {
  id: number;
  statement: string;
  isCorrect: boolean;
  errorCorrection: string;
  points: number;
  chapterId: number;
  recitationQuestionId?: number;
}

export interface ShortAnswerRubric {
  point: string;
  score: number;
}

export interface CalculationQuestion {
  id: number;
  title?: string;
  question: string;
  sampleAnswer: string;
  rubricPoints: ShortAnswerRubric[];
  totalPoints: number;
  chapterId: number;
  recitationQuestionId?: number;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  handbookAnchor?: string;
}

export interface ShortAnswerQuestion {
  id: number;
  title?: string;
  question: string;
  points?: number;
  totalPoints: number;
  chapterId: number;
  standardAnswer?: string;
  sampleAnswer: string;
  rubrics?: ShortAnswerRubric[];
  rubricPoints: ShortAnswerRubric[];
  recitationQuestionId?: number;
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  handbookAnchor?: string;
}

export interface EssayRubricPart {
  dimension: string;
  score: number;
  criterion: string;
}

export interface EssayRubricDimension {
  desc: string;
  score: number;
}

export interface EssayQuestion {
  id: number;
  chapterId?: number;
  topicCategory: 'monetary-policy' | 'financial-regulation';
  title: string;
  question: string;
  points?: number;
  totalPoints: number;
  chapterRange: string;
  standardOutline?: string;
  sampleAnswer: string;
  rubrics?: EssayRubricPart[];
  rubric: {
    theory: EssayRubricDimension;
    mechanism: EssayRubricDimension;
    practice: EssayRubricDimension;
    conclusion: EssayRubricDimension;
  };
  sourceCategory?: QuestionSourceCategory;
  sourceLabel?: string;
  handbookAnchor?: string;
}

export interface ExamPaper {
  id: string;
  createdAt: number;
  durationMinutes: number;
  terms: TerminologyQuestion[];
  singleChoices: SingleChoiceQuestion[];
  fillIns: FillInQuestion[];
  calculations: CalculationQuestion[];
  shortAnswers: ShortAnswerQuestion[];
  essay: EssayQuestion;
  totalPoints: number;
}

export interface ExamUserAnswers {
  terms: Record<number, string>;
  fillIns: Record<number, string[]>;
  singleChoices: Record<number, 'A' | 'B' | 'C' | 'D'>;
  calculations: Record<number, string>;
  trueFalse?: Record<number, boolean>;
  shortAnswers: Record<number, string>;
  essay: Record<number, string>;
}

export interface ExamUserScores {
  termScores: Record<number, number>;
  calcScores: Record<number, Record<number, boolean>>;
  shortAnswerScores: Record<number, Record<number, boolean>>;
  essayScores: { theory: number; mechanism: number; practice: number; conclusion: number };
}

export interface ExamRecord {
  id: string;
  timestamp: number;
  durationMinutes: number;
  score: number;
  details: {
    terminologyScore: number;
    fillInScore: number;
    singleChoiceScore: number;
    calculationScore: number;
    trueFalseScore?: number;
    shortAnswerScore: number;
    essayScore: number;
  };
}

export interface SyncStatus {
  account: string;
  autoSyncEnabled: boolean;
  isSyncing: boolean;
  lastSyncedAt: number | null;
  statusText: string;
}
