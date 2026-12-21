export type TopSection = 'home' | 'theory' | 'practice';

export type TheorySubView = 'chapter' | 'cheatsheet' | 'models';

export type PracticeSubView = 'hub' | 'flashcards' | 'essay' | 'dss' | 'dfd' | 'mock';

export type FlashcardRating = 'hard' | 'medium' | 'easy';

export interface EssayRubricItem {
  id: string;
  label: string;
  keywords: string[];
}

export interface EssayQuestion {
  id: string;
  chapter: number;
  sectionId: string;
  title: string;
  prompt: string;
  hint?: string;
  modelAnswer: string[]; // bullet points formatted for exam writing
  rubric: EssayRubricItem[];
}

export interface FlashcardItem {
  id: string;
  chapter: number;
  tag: string;
  front: string;
  back: string;
  hint?: string;
}

export interface EssayRecord {
  id: string;
  date: string;
  mode: string;
  mastered: number;
  total: number;
  chapters: number[];
}

export interface MockExamRecord {
  id: string;
  date: string;
  scoreOutOf10: number;
  essayScore: number;
  dssScore: number;
  dfdScore: number;
  durationSec: number;
}

export interface ProgressState {
  completedSections: string[];
  flashcardRatings: Record<string, FlashcardRating>;
  essayMasteredIds: string[];
  essayReviewIds: string[];
  essayHistory: EssayRecord[];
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
  payoffs: number[][];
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
  rawValues?: number[];
  feValues: number[];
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
  feMatrix: number[][];
  twe: number[];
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
