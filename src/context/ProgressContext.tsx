import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  EssayRecord,
  FlashcardRating,
  MockExamRecord,
  ProgressState,
} from '../types';

const STORAGE_KEY = 'htttdn_study_progress_v2';

const defaultState: ProgressState = {
  completedSections: [],
  flashcardRatings: {},
  essayMasteredIds: [],
  essayReviewIds: [],
  essayHistory: [],
  dssCompletedIds: [],
  dfdCompletedIds: [],
  mockHistory: [],
  theme: 'light',
};

interface ProgressContextValue {
  state: ProgressState;
  toggleSectionComplete: (sectionId: string) => void;
  setFlashcardRating: (cardId: string, rating: FlashcardRating) => void;
  markEssayStatus: (questionId: string, status: 'mastered' | 'review') => void;
  addEssayRecord: (record: EssayRecord) => void;
  markDssComplete: (problemId: string) => void;
  markDfdComplete: (drillId: string) => void;
  addMockRecord: (record: MockExamRecord) => void;
  toggleTheme: () => void;
  resetProgress: () => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('htttdn_study_progress_v1');
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      essayMasteredIds: Array.isArray(parsed.essayMasteredIds) ? parsed.essayMasteredIds : [],
      essayReviewIds: Array.isArray(parsed.essayReviewIds) ? parsed.essayReviewIds : [],
      essayHistory: Array.isArray(parsed.essayHistory) ? parsed.essayHistory : [],
      mockHistory: Array.isArray(parsed.mockHistory)
        ? parsed.mockHistory.filter((m: Record<string, unknown>) => typeof m.essayScore === 'number')
        : [],
    };
  } catch {
    return defaultState;
  }
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ProgressState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const toggleSectionComplete = (sectionId: string) => {
    setState((prev) => {
      const exists = prev.completedSections.includes(sectionId);
      return {
        ...prev,
        completedSections: exists
          ? prev.completedSections.filter((id) => id !== sectionId)
          : [...prev.completedSections, sectionId],
      };
    });
  };

  const setFlashcardRating = (cardId: string, rating: FlashcardRating) => {
    setState((prev) => ({
      ...prev,
      flashcardRatings: {
        ...prev.flashcardRatings,
        [cardId]: rating,
      },
    }));
  };

  const markEssayStatus = (questionId: string, status: 'mastered' | 'review') => {
    setState((prev) => {
      const nextMastered = prev.essayMasteredIds.filter((id) => id !== questionId);
      const nextReview = prev.essayReviewIds.filter((id) => id !== questionId);
      if (status === 'mastered') nextMastered.push(questionId);
      else nextReview.push(questionId);
      return {
        ...prev,
        essayMasteredIds: nextMastered,
        essayReviewIds: nextReview,
      };
    });
  };

  const addEssayRecord = (record: EssayRecord) => {
    setState((prev) => ({
      ...prev,
      essayHistory: [record, ...prev.essayHistory].slice(0, 30),
    }));
  };

  const markDssComplete = (problemId: string) => {
    setState((prev) => {
      if (prev.dssCompletedIds.includes(problemId)) return prev;
      return {
        ...prev,
        dssCompletedIds: [...prev.dssCompletedIds, problemId],
      };
    });
  };

  const markDfdComplete = (drillId: string) => {
    setState((prev) => {
      if (prev.dfdCompletedIds.includes(drillId)) return prev;
      return {
        ...prev,
        dfdCompletedIds: [...prev.dfdCompletedIds, drillId],
      };
    });
  };

  const addMockRecord = (record: MockExamRecord) => {
    setState((prev) => ({
      ...prev,
      mockHistory: [record, ...prev.mockHistory].slice(0, 20),
    }));
  };

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const resetProgress = () => {
    setState((prev) => ({
      ...defaultState,
      theme: prev.theme,
    }));
  };

  const exportProgressJson = () => JSON.stringify(state, null, 2);

  const importProgressJson = (raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw);
      if (typeof parsed !== 'object' || !parsed) return false;
      setState({
        ...defaultState,
        ...parsed,
      });
      return true;
    } catch {
      return false;
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        state,
        toggleSectionComplete,
        setFlashcardRating,
        markEssayStatus,
        addEssayRecord,
        markDssComplete,
        markDfdComplete,
        addMockRecord,
        toggleTheme,
        resetProgress,
        exportProgressJson,
        importProgressJson,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
