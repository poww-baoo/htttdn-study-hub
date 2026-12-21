import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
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
    <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[290px_1fr] xl:grid-cols-[310px_1fr]">
        {/* Sidebar */}
        <aside className="no-print space-y-4 lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-1">
          <div className="rounded-2xl border border-blue-200/80 bg-white p-4 dark:border-blue-900/50 dark:bg-slate-900">
            <div className="flex items-center justify-between text-xs font-bold text-blue-700 dark:text-blue-400">
              <span className="flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" />
                PHÂN KHU LÝ THUYẾT
              </span>
              <span className="font-mono">{percent}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="mt-4 space-y-1">
              <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Đề cương Chương 1 – 6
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
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                      active
                        ? 'bg-blue-600 font-bold text-white shadow-xs'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate">{ch.shortTitle}: {ch.title}</div>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[10px] ${
                        active ? 'text-blue-100' : allDone ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    >
                      {allDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        `${doneCount}/${ch.sections.length}`
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Tài liệu tổng hợp &amp; Mẫu thi
              </div>
              <button
                onClick={() => onSelectSubView('cheatsheet')}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                  subView === 'cheatsheet'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <FileSpreadsheet className="h-4 w-4 shrink-0" />
                Cheat-Sheet Công thức &amp; Ký pháp
              </button>
              <button
                onClick={() => onSelectSubView('models')}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                  subView === 'models'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Award className="h-4 w-4 shrink-0" />
                4 Bài giải mẫu chuẩn thi (6 bước)
              </button>
            </div>
          </div>

          {/* Bridge CTA to Practice Section */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              Học xong lý thuyết rồi?
            </div>
            <p className="mt-1 text-[11px] text-emerald-700/80 dark:text-emerald-400/90">
              Chuyển sang Phân khu Ôn Tập để tự kiểm tra kiến thức ngay.
            </p>
            <button
              onClick={() =>
                onGoPractice(
                  subView === 'chapter' ? 'essay' : 'hub',
                  subView === 'chapter' ? activeChapter : undefined
                )
              }
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              {subView === 'chapter'
                ? `Luyện tự luận Chương ${activeChapter}`
                : 'Sang Phân khu Ôn Tập'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 space-y-6">
          {subView === 'chapter' && (
            <>
              <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-sm dark:border-slate-800">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-100">
                  {currentChapterMeta.shortTitle} / 6
                </div>
                <h1 className="mt-1 text-xl font-extrabold sm:text-2xl">
                  {currentChapterMeta.title}
                </h1>
                <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                  {currentChapterMeta.subtitle}
                </p>

                {/* Quick jump pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {currentChapterMeta.sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/25"
                    >
                      {s.code}. {s.title}
                    </a>
                  ))}
                </div>
              </div>

              <ChapterContent chapterId={activeChapter} />

              {/* Chapter prev/next bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  disabled={activeChapter <= 1}
                  onClick={() => onSelectChapter(activeChapter - 1)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  ← Chương trước
                </button>

                <button
                  onClick={() => onGoPractice('essay', activeChapter)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  Luyện tự luận Chương {activeChapter} ngay
                </button>

                <button
                  disabled={activeChapter >= 6}
                  onClick={() => onSelectChapter(activeChapter + 1)}
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 disabled:opacity-40"
                >
                  Chương tiếp theo →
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
