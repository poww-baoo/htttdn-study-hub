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
  const [quizInitialChapter, setQuizInitialChapter] = useState<number | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);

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
    setQuizInitialChapter(chapterFilter);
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
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Header
        activeSection={section}
        onNavigate={(s) => {
          setSection(s);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={() => setSearchOpen(true)}
      />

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
          initialQuizChapter={quizInitialChapter}
          onSelectSubView={(v) => {
            setPracticeView(v);
            if (v !== 'quiz') setQuizInitialChapter(undefined);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onJumpToTheorySection={handleJumpToSection}
          onJumpToTheoryChapter={(ch) => handleGoTheory('chapter', ch)}
        />
      )}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToSection={handleJumpToSection}
      />

      <footer className="no-print mt-16 border-t border-zinc-200/70 py-6 text-center text-xs text-zinc-400 dark:border-zinc-800/70">
        HTTTDN Study Hub · Đề cương Chương 1 – 6 &amp; Bài tập chuẩn thi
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
