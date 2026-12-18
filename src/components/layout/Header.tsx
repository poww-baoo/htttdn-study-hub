import React from 'react';
import { BookOpen, ClipboardCheck, Home, Moon, Search, Sun } from 'lucide-react';
import { TopSection } from '../../types';
import { useProgress } from '../../context/ProgressContext';

interface HeaderProps {
  activeSection: TopSection;
  onNavigate: (section: TopSection) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
}) => {
  const { state, toggleTheme } = useProgress();

  const navItemClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
      active
        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100'
    }`;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Minimal Brand */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-left transition hover:opacity-75"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 font-mono text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-900">
            IS
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:inline">
            HTTTDN
          </span>
        </button>

        {/* Clean 2-Pillar Navigation */}
        <nav aria-label="Điều hướng chính" className="flex items-center gap-1">
          <button
            onClick={() => onNavigate('home')}
            className={navItemClass(activeSection === 'home')}
          >
            <Home className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Trang chủ</span>
          </button>

          <button
            onClick={() => onNavigate('theory')}
            className={navItemClass(activeSection === 'theory')}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Học Lý Thuyết</span>
          </button>

          <button
            onClick={() => onNavigate('practice')}
            className={navItemClass(activeSection === 'practice')}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            <span>Ôn Tập</span>
          </button>
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenSearch}
            title="Tìm kiếm nhanh (Ctrl+K)"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Tìm nhanh</span>
            <kbd className="hidden font-mono text-[10px] text-zinc-400 md:inline">⌘K</kbd>
          </button>

          <button
            onClick={toggleTheme}
            title={state.theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            {state.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
