import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Download,
  RotateCcw,
} from 'lucide-react';
import { PracticeSubView, TheorySubView, TopSection } from '../types';
import { useProgress } from '../context/ProgressContext';
import { ALL_SECTIONS, CHAPTERS_META } from '../data/theory/chaptersMeta';
import { FLASHCARDS_DATA } from '../data/practice/flashcardsData';
import { QUIZ_QUESTIONS } from '../data/practice/quizData';

interface HomePageProps {
  onGoTheory: (subView?: TheorySubView, chapter?: number) => void;
  onGoPractice: (subView?: PracticeSubView) => void;
  onNavigate: (sec: TopSection) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onGoTheory,
  onGoPractice,
}) => {
  const { state, resetProgress, exportProgressJson } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const completedTheory = state.completedSections.length;
  const totalTheory = ALL_SECTIONS.length;
  const theoryPct = Math.round((completedTheory / totalTheory) * 100);
  const masteredCards = Object.values(state.flashcardRatings).filter((r) => r === 'easy').length;

  const handleExport = () => {
    const blob = new Blob([exportProgressJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'htttdn-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Calm Minimal Header */}
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Ôn thi cuối kỳ · Chương 1 – Chương 6
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          Hệ Thống Thông Tin Doanh Nghiệp
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          Không gian ôn tập gọn nhẹ, tách biệt rõ giữa <strong>Học Lý Thuyết</strong> và{' '}
          <strong>Ôn Tập &amp; Luyện Đề</strong>. Chọn một khu vực bên dưới để bắt đầu.
        </p>
      </header>

      {/* 2 Clean Main Pillars */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {/* Pillar 1: Học Lý Thuyết */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700">
          <div>
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                Học Lý Thuyết
              </div>
              <span className="font-mono text-xs text-zinc-500">
                {completedTheory}/{totalTheory} mục ({theoryPct}%)
              </span>
            </div>

            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Đọc hệ thống kiến thức 6 chương, bảng tóm tắt công thức 1 trang và 4 bài giải mẫu chuẩn trình bày 6 bước &amp; DFD.
            </p>

            {/* Minimal Progress Line */}
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-zinc-900 transition-all duration-500 dark:bg-zinc-100"
                style={{ width: `${theoryPct}%` }}
              />
            </div>

            {/* Clean Chapter Links */}
            <div className="mt-5 divide-y divide-zinc-100 border-t border-zinc-100 dark:divide-zinc-800/80 dark:border-zinc-800/80">
              {CHAPTERS_META.map((ch) => {
                const done = ch.sections.filter((s) =>
                  state.completedSections.includes(s.id)
                ).length;
                return (
                  <button
                    key={ch.id}
                    onClick={() => onGoTheory('chapter', ch.id)}
                    className="group flex w-full items-center justify-between py-2.5 text-left text-xs transition hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <span className="truncate pr-3 text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white">
                      <strong className="font-medium text-zinc-400">Ch.{ch.id}</strong> · {ch.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-400">
                      {done}/{ch.sections.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
            <button
              onClick={() => onGoTheory('chapter', 1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Vào học lý thuyết
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => onGoTheory('cheatsheet')}
              className="rounded-xl px-3 py-2 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              Cheat-Sheet
            </button>
            <button
              onClick={() => onGoTheory('models')}
              className="rounded-xl px-3 py-2 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              4 Bài mẫu
            </button>
          </div>
        </div>

        {/* Pillar 2: Ôn Tập & Luyện Thi */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700">
          <div>
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                <ClipboardCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Ôn Tập &amp; Luyện Thi
              </div>
              <span className="font-mono text-xs text-zinc-500">5 chế độ</span>
            </div>

            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Tự kiểm tra chủ động với thẻ ghi nhớ, trắc nghiệm, tính toán bài tập DSS chấm từng ô, bắt lỗi DFD và thi thử bấm giờ.
            </p>

            <div className="mt-5 divide-y divide-zinc-100 border-t border-zinc-100 dark:divide-zinc-800/80 dark:border-zinc-800/80">
              {[
                {
                  id: 'flashcards' as const,
                  name: 'Flashcards ghi nhớ',
                  meta: `${masteredCards}/${FLASHCARDS_DATA.length} thuộc`,
                },
                {
                  id: 'quiz' as const,
                  name: 'Trắc nghiệm lý thuyết',
                  meta: `${QUIZ_QUESTIONS.length} câu · ${state.wrongQuizIds.length} sai`,
                },
                {
                  id: 'dss' as const,
                  name: 'Luyện tính toán DSS (EMV, EOL, EVPI, MFEP)',
                  meta: 'Bài 1–3 + Sinh đề',
                },
                {
                  id: 'dfd' as const,
                  name: 'Bắt lỗi & Bảo toàn luồng DFD',
                  meta: '5 bẫy · 2 đề nháp',
                },
                {
                  id: 'mock' as const,
                  name: 'Thi thử tổng hợp bấm giờ',
                  meta:
                    state.mockHistory.length > 0
                      ? `Cao nhất ${Math.max(...state.mockHistory.map((m) => m.scoreOutOf10)).toFixed(1)}/10`
                      : 'Thang 10',
                },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => onGoPractice(item.id)}
                  className="group flex w-full items-center justify-between py-2.5 text-left text-xs transition"
                >
                  <span className="font-medium text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white">
                    {item.name}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200">
                    {item.meta}
                    <ArrowRight className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
            <button
              onClick={() => onGoPractice('hub')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Vào khu ôn tập
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => onGoPractice('mock')}
              className="rounded-xl px-3 py-2 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              Thi thử ngay
            </button>
          </div>
        </div>
      </section>

      {/* Subtle Progress Utilities */}
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5 text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
        <div>
          Tiến độ tự động lưu trên trình duyệt · Đã hoàn thành {state.dssCompletedIds.length + state.dfdCompletedIds.length} bài thực hành DSS/DFD.
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <Download className="h-3.5 w-3.5" />
            Sao lưu JSON
          </button>
          {confirmReset ? (
            <span className="inline-flex items-center gap-2">
              <button
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="font-semibold text-rose-600 hover:underline"
              >
                Xác nhận xóa
              </button>
              <button onClick={() => setConfirmReset(false)} className="hover:underline">
                Hủy
              </button>
            </span>
          ) : (
            <button
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 hover:text-rose-600"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại tiến độ
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
