import React from 'react';
import {
  ArrowRight,
  Award,
  Check,
  ClipboardCheck,
  FileSpreadsheet,
} from 'lucide-react';
import { PracticeSubView, TheorySubView } from '../../types';
import { ALL_SECTIONS, CHAPTERS_META } from '../../data/theory/chaptersMeta';
import { useProgress } from '../../context/ProgressContext';
import { ChapterContent } from './ChapterContent';
import { CheatSheetView } from './CheatSheetView';
import { ModelSolutionsView } from './ModelSolutionsView';

interface TheoryLayoutProps {
  subView: TheorySubView;
  activeChapter: number;
  onSelectChapter: (chapter: number) => void;
  onSelectSubView: (view: TheorySubView) => void;
  onGoPractice: (view: PracticeSubView, chapterFilter?: number) => void;
}

export const TheoryLayout: React.FC<TheoryLayoutProps> = ({
  subView,
  activeChapter,
  onSelectChapter,
  onSelectSubView,
  onGoPractice,
}) => {
  const { state } = useProgress();
  const currentChapterMeta =
    CHAPTERS_META.find((c) => c.id === activeChapter) ?? CHAPTERS_META[0];

  const completedTotal = state.completedSections.length;
  const percent = Math.round((completedTotal / ALL_SECTIONS.length) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Compact Mobile Chapter Strip */}
      <div className="no-print mb-6 flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
        {CHAPTERS_META.map((ch) => {
          const active = subView === 'chapter' && activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => {
                onSelectChapter(ch.id);
                onSelectSubView('chapter');
              }}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              Ch.{ch.id}
            </button>
          );
        })}
        <button
          onClick={() => onSelectSubView('cheatsheet')}
          className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium ${
            subView === 'cheatsheet'
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          Cheat-Sheet
        </button>
        <button
          onClick={() => onSelectSubView('models')}
          className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium ${
            subView === 'models'
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          4 Bài mẫu
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[230px_1fr]">
        {/* Minimal Flat Sidebar */}
        <aside className="no-print hidden lg:block">
          <div className="sticky top-20 space-y-6">
            <div>
              <div className="flex items-center justify-between px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                <span>Tiến độ đọc</span>
                <span className="font-mono">{percent}%</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                  className="h-full rounded-full bg-zinc-900 transition-all dark:bg-zinc-100"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            <nav className="space-y-0.5">
              <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Đề cương (Ch.1 – Ch.6)
              </div>
              {CHAPTERS_META.map((ch) => {
                const doneCount = ch.sections.filter((s) =>
                  state.completedSections.includes(s.id)
                ).length;
                const allDone = doneCount === ch.sections.length;
                const active = subView === 'chapter' && activeChapter === ch.id;
                return (
                  <button
                    key={ch.id}
                    onClick={() => {
                      onSelectChapter(ch.id);
                      onSelectSubView('chapter');
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                      active
                        ? 'bg-zinc-900 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
                    }`}
                  >
                    <span className="truncate">
                      {ch.shortTitle} · {ch.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] opacity-70">
                      {allDone ? <Check className="h-3.5 w-3.5" /> : `${doneCount}/${ch.sections.length}`}
                    </span>
                  </button>
                );
              })}
            </nav>

            <nav className="space-y-0.5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
              <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Tổng hợp
              </div>
              <button
                onClick={() => onSelectSubView('cheatsheet')}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                  subView === 'cheatsheet'
                    ? 'bg-zinc-900 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" />
                Cheat-Sheet 1 trang
              </button>
              <button
                onClick={() => onSelectSubView('models')}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                  subView === 'models'
                    ? 'bg-zinc-900 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
                }`}
              >
                <Award className="h-3.5 w-3.5 shrink-0" />
                4 Bài mẫu chuẩn thi
              </button>
            </nav>

            <div className="border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
              <button
                onClick={() =>
                  onGoPractice(
                    subView === 'chapter' ? 'quiz' : 'hub',
                    subView === 'chapter' ? activeChapter : undefined
                  )
                }
                className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
              >
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardCheck className="h-3.5 w-3.5 text-emerald-600" />
                  {subView === 'chapter' ? `Ôn Chương ${activeChapter}` : 'Sang Ôn Tập'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Reading Area */}
        <main className="min-w-0 max-w-4xl space-y-8">
          {subView === 'chapter' && (
            <>
              {/* Clean Editorial Chapter Header (no loud gradient) */}
              <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
                  {currentChapterMeta.shortTitle} / 06
                </p>
                <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                  {currentChapterMeta.title}
                </h1>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                  {currentChapterMeta.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {currentChapterMeta.sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs text-zinc-600 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {s.code} {s.title}
                    </a>
                  ))}
                </div>
              </header>

              <ChapterContent chapterId={activeChapter} />

              {/* Clean Footer Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <button
                  disabled={activeChapter <= 1}
                  onClick={() => onSelectChapter(activeChapter - 1)}
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 disabled:opacity-35 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  ← Chương {Math.max(1, activeChapter - 1)}
                </button>

                <button
                  onClick={() => onGoPractice('quiz', activeChapter)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                >
                  <ClipboardCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Làm trắc nghiệm Chương {activeChapter}
                </button>

                <button
                  disabled={activeChapter >= 6}
                  onClick={() => onSelectChapter(activeChapter + 1)}
                  className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-zinc-700 disabled:opacity-35 dark:bg-zinc-100 dark:text-zinc-900"
                >
                  Chương {Math.min(6, activeChapter + 1)} →
                </button>
              </div>
            </>
          )}

          {subView === 'cheatsheet' && <CheatSheetView />}

          {subView === 'models' && (
            <ModelSolutionsView
              onGoToDssLab={() => onGoPractice('dss')}
              onGoToDfdDrill={() => onGoPractice('dfd')}
            />
          )}
        </main>
      </div>
    </div>
  );
};
