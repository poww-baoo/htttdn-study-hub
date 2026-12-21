import React, { useEffect, useState } from 'react';
import { PracticeSubView, TheorySubView, TopSection } from './types';
import { ProgressProvider } from './context/ProgressContext';
import { Header } from './components/layout/Header';
import { SearchModal } from './components/layout/SearchModal';
import { HomePage } from './pages/HomePage';
import { TheoryLayout } from './pages/theory/TheoryLayout';
import { PracticeLayout } from './pages/practice/PracticeLayout';

const AppShell: React.FC = () => {
  const [section, setSection] = useState<TopSection>('home');
  const [theoryView, setTheoryView] = useState<TheorySubView>('chapter');
  const [activeChapter, setActiveChapter] = useState<number>(1);
  const [practiceView, setPracticeView] = useState<PracticeSubView>('hub');
  const [essayInitialChapter, setEssayInitialChapter] = useState<number | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);

  // Ctrl+K shortcut for quick search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleGoTheory = (subView: TheorySubView = 'chapter', chapter?: number) => {
    setSection('theory');
    setTheoryView(subView);
    if (chapter) setActiveChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoPractice = (subView: PracticeSubView = 'hub', chapterFilter?: number) => {
    setSection('practice');
    setPracticeView(subView);
    setEssayInitialChapter(chapterFilter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSection = (chapter: number, sectionId: string) => {
    setSection('theory');
    setTheoryView('chapter');
    setActiveChapter(chapter);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        activeSection={section}
        onNavigate={(s) => {
          setSection(s);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <div className="w-full flex-1">
        {section === 'home' && (
          <HomePage
            onGoTheory={handleGoTheory}
            onGoPractice={handleGoPractice}
            onNavigate={setSection}
          />
        )}

        {section === 'theory' && (
          <TheoryLayout
            subView={theoryView}
            activeChapter={activeChapter}
            onSelectChapter={(ch) => {
              setActiveChapter(ch);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectSubView={(v) => {
              setTheoryView(v);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoPractice={handleGoPractice}
          />
        )}

        {section === 'practice' && (
          <PracticeLayout
            subView={practiceView}
            initialEssayChapter={essayInitialChapter}
            onSelectSubView={(v) => {
              setPracticeView(v);
              if (v !== 'essay') setEssayInitialChapter(undefined);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onJumpToTheorySection={handleJumpToSection}
            onJumpToTheoryChapter={(ch) => handleGoTheory('chapter', ch)}
          />
        )}
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToSection={handleJumpToSection}
      />

      <footer className="no-print mt-10 border-t border-slate-200/80 py-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        HTTTDN Study Hub — Xây dựng bám sát Đề cương Ôn tập (Chương 1–6) &amp; Bài tập chuẩn trình bày thi.
      </footer>
    </div>
  );
};

export function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}

export default App;
