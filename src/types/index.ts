export type TopSection = 'home' | 'theory' | 'practice';

export type TheorySubView = 'chapter' | 'cheatsheet' | 'models';

export type PracticeSubView = 'hub' | 'flashcards' | 'quiz' | 'dss' | 'dfd' | 'mock';

export type FlashcardRating = 'hard' | 'medium' | 'easy';

export interface QuizQuestion {
  id: string;
  chapter: number;
  sectionId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FlashcardItem {
  id: string;
  chapter: number;
  tag: string;
  front: string;
  back: string;
  hint?: string;
}

export interface QuizRecord {
  id: string;
  date: string;
  mode: string;
  score: number;
  total: number;
  chapters: number[];
}

export interface MockExamRecord {
  id: string;
  date: string;
  scoreOutOf10: number;
  quizCorrect: number;
  quizTotal: number;
  dssScore: number;
  dfdScore: number;
  durationSec: number;
}

export interface ProgressState {
  completedSections: string[];
  flashcardRatings: Record<string, FlashcardRating>;
  wrongQuizIds: string[];
  quizHistory: QuizRecord[];
  dssCompletedIds: string[];
  dfdCompletedIds: string[];
  mockHistory: MockExamRecord[];
  theme: 'light' | 'dark';
}

export interface RiskProblem {
  id: string;
  title: string;
  isFromPdf?: boolean;
  scenario: string;
  problemStatement: string;
  unit: string;
  alternatives: string[];
  states: string[];
  probabilities: number[];
  payoffs: number[][]; // [altIndex][stateIndex]
  infoPrice?: number;
  infoPrompt?: string;
}

export interface RiskCalculationResult {
  emv: number[];
  bestEmvIndex: number;
  maxEmv: number;
  colMax: number[];
  olMatrix: number[][];
  eol: number[];
  bestEolIndex: number;
  minEol: number;
  evwpi: number;
  evpi: number;
  shouldBuyInfo?: boolean;
  priceVerdict?: 'expensive' | 'cheap' | 'breakeven';
}

export interface MfepCriterion {
  name: string;
  type: 'cost' | 'benefit' | 'time' | 'qualitative';
  requirement?: number;
  unit?: string;
  weight: number;
  rawValues?: number[]; // for quantitative
  feValues: number[]; // expected normalized 0 < FE <= 1
}

export interface MfepProblem {
  id: string;
  title: string;
  isFromPdf?: boolean;
  scenario: string;
  problemStatement: string;
  alternatives: string[];
  criteria: MfepCriterion[];
}

export interface MfepCalculationResult {
  feMatrix: number[][]; // [criterionIndex][altIndex]
  twe: number[]; // [altIndex]
  bestIndex: number;
  maxTwe: number;
  totalWeight: number;
}

export interface UncertaintyProblem {
  id: string;
  title: string;
  scenario: string;
  unit: string;
  alpha: number;
  alternatives: string[];
  states: string[];
  payoffs: number[][];
}

export interface UncertaintyResult {
  rowMax: number[];
  rowMin: number[];
  maximax: { value: number; bestIndex: number };
  maximin: { value: number; bestIndex: number };
  equallyLikely: { averages: number[]; value: number; bestIndex: number };
  hurwicz: { values: number[]; value: number; bestIndex: number };
  minimaxRegret: {
    olMatrix: number[][];
    maxRegrets: number[];
    value: number;
    bestIndex: number;
  };
}
