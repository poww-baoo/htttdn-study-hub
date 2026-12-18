import React from 'react';
import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Home,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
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

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left transition hover:opacity-85"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              HTTTDN Study Hub
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Hệ Thống Thông Tin Doanh Nghiệp (Ch.1 – Ch.6)
            </div>
          </div>
        </button>

        {/* Primary Segmented Switch: Tách rõ 2 phân khu Lý Thuyết | Ôn Tập */}
        <nav
          aria-label="Phân khu chính"
          className="flex items-center rounded-2xl border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-900"
        >
          <button
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeSection === 'home'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Home className="h-4 w-4" />
            <span className="hidden md:inline">Tổng quan</span>
          </button>

          <button
            onClick={() => onNavigate('theory')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeSection === 'theory'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Học Lý Thuyết</span>
          </button>

          <button
            onClick={() => onNavigate('practice')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeSection === 'practice'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Ôn Tập & Luyện Thi</span>
          </button>
        </nav>

        {/* Right utilities */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            title="Tìm kiếm nhanh (Ctrl+K)"
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:border-blue-400 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-blue-500 dark:hover:text-slate-200"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Tìm nhanh...</span>
            <kbd className="hidden rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400 lg:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={toggleTheme}
            title={state.theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {state.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
