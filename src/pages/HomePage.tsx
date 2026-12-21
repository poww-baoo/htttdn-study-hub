import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Download,
  FileEdit,
  FileSpreadsheet,
  GitBranch,
  Layers,
  RotateCcw,
  Sparkles,
  Timer,
} from 'lucide-react';
import { PracticeSubView, TheorySubView, TopSection } from '../types';
import { useProgress } from '../context/ProgressContext';
import { ALL_SECTIONS, CHAPTERS_META } from '../data/theory/chaptersMeta';
import { FLASHCARDS_DATA } from '../data/practice/flashcardsData';
import { ESSAY_QUESTIONS } from '../data/practice/essayData';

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

  const completedTheoryCount = state.completedSections.length;
  const totalTheoryCount = ALL_SECTIONS.length;
  const theoryPercent = Math.round((completedTheoryCount / totalTheoryCount) * 100);

  const masteredCards = Object.values(state.flashcardRatings).filter((r) => r === 'easy').length;
  const cardPercent = Math.round((masteredCards / FLASHCARDS_DATA.length) * 100);

  const bestMock = state.mockHistory.reduce((m, r) => Math.max(m, r.scoreOutOf10), 0);

  const handleExport = () => {
    const blob = new Blob([exportProgressJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'htttdn-study-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-7 text-white shadow-lg sm:p-10 dark:border-slate-800">
        <div className="relative z-10 max-w-4xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-200 ring-1 ring-white/20">
            <Sparkles className="h-3.5 w-3.5" />
            Bám sát 100% Đề cương Chương 1 – 6 &amp; Bài tập chuẩn trình bày thi
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            Ôn thi Hệ Thống Thông Tin Doanh Nghiệp
          </h1>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Ứng dụng tách biệt hoàn toàn <strong className="text-white">Phân khu Học Lý Thuyết</strong> (hệ thống kiến thức, công thức, sơ đồ BFD/DFD, 4 bài giải mẫu 6 bước) và{' '}
            <strong className="text-white">Phân khu Ôn Tập &amp; Luyện Thi Tự Luận</strong> (Flashcards, Luyện viết Tự luận chấm ý, Phòng luyện tính toán DSS tương tác, Bắt lỗi DFD, Thi thử tự luận bấm giờ).
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onGoTheory('chapter', 1)}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-blue-400"
            >
              <BookOpen className="h-4 w-4" />
              Vào Học Lý Thuyết
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onGoPractice('hub')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-400"
            >
              <ClipboardCheck className="h-4 w-4" />
              Vào Ôn Tập &amp; Luyện Thi
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Subtle decorative circles */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />
      </section>

      {/* Two Clear Pillars: Học Lý Thuyết vs Ôn Tập */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Card 1: Học Lý Thuyết */}
        <div className="flex flex-col justify-between rounded-3xl border border-blue-200/80 bg-white p-6 shadow-xs transition hover:shadow-md dark:border-blue-900/50 dark:bg-slate-900">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 dark:bg-blue-950/80 dark:text-blue-300">
                <BookOpen className="h-4 w-4" />
                PHÂN KHU 1 · HỌC LÝ THUYẾT
              </div>
              <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                {completedTheoryCount}/{totalTheoryCount} mục ({theoryPercent}%)
              </span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Trung tâm Kiến thức Chương 1 – Chương 6
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Đọc hiểu trực quan với bảng so sánh, kim tự tháp HTTT, ma trận 9 mô hình TMĐT, ký pháp DFD SVG và trọn bộ 4 bài mẫu chuẩn trình bày 6 bước.
              </p>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-500"
                style={{ width: `${theoryPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-3">
              {CHAPTERS_META.map((ch) => {
                const done = ch.sections.filter((s) =>
                  state.completedSections.includes(s.id)
                ).length;
                return (
                  <button
                    key={ch.id}
                    onClick={() => onGoTheory('chapter', ch.id)}
                    className="rounded-xl border border-slate-200 p-2.5 text-left transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:hover:border-blue-600 dark:hover:bg-slate-800/70"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                      <span>{ch.shortTitle}</span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {done}/{ch.sections.length}
                      </span>
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                      {ch.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              onClick={() => onGoTheory('cheatsheet')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-blue-100 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-blue-900/50"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Cheat-Sheet Công thức &amp; Ký pháp
            </button>
            <button
              onClick={() => onGoTheory('models')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
            >
              <Award className="h-3.5 w-3.5" />
              4 Bài mẫu chuẩn thi (6 bước &amp; DFD)
            </button>
          </div>
        </div>

        {/* Card 2: Ôn Tập & Luyện Thi */}
        <div className="flex flex-col justify-between rounded-3xl border border-emerald-200/80 bg-white p-6 shadow-xs transition hover:shadow-md dark:border-emerald-900/50 dark:bg-slate-900">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300">
                <ClipboardCheck className="h-4 w-4" />
                PHÂN KHU 2 · ÔN TẬP &amp; LUYỆN THI
              </div>
              <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {ESSAY_QUESTIONS.length} câu tự luận · {FLASHCARDS_DATA.length} thẻ
              </span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                5 Chế độ Ôn tập &amp; Luyện Thi Tự Luận
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Hồi tưởng chủ động với Flashcard, luyện viết Tự luận chấm ý chuẩn thi, tự điền bảng tính DSS chấm từng ô, bắt lỗi DFD và thi thử tự luận bấm giờ.
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                onClick={() => onGoPractice('flashcards')}
                className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-left transition hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-slate-800 dark:hover:border-emerald-600 dark:hover:bg-slate-800/70"
              >
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Flashcards ({masteredCards}/{FLASHCARDS_DATA.length} thuộc)
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Lật thẻ nhanh theo chương, nhớ khái niệm &amp; số liệu
                  </div>
                </div>
              </button>

              <button
                onClick={() => onGoPractice('essay')}
                className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-left transition hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-slate-800 dark:hover:border-emerald-600 dark:hover:bg-slate-800/70"
              >
                <FileEdit className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Luyện Tự Luận ({state.essayMasteredIds.length}/{ESSAY_QUESTIONS.length} thuộc)
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Tự gõ bài, quét từ khóa &amp; chấm ý ({state.essayReviewIds.length} câu cần ôn)
                  </div>
                </div>
              </button>

              <button
                onClick={() => onGoPractice('dss')}
                className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-left transition hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-slate-800 dark:hover:border-emerald-600 dark:hover:bg-slate-800/70"
              >
                <Calculator className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Phòng luyện DSS tương tác
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    MaxEMV, MinEOL, EVPI, MFEP, 5 chuẩn không chắc chắn + sinh đề
                  </div>
                </div>
              </button>

              <button
                onClick={() => onGoPractice('dfd')}
                className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-left transition hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-slate-800 dark:hover:border-emerald-600 dark:hover:bg-slate-800/70"
              >
                <GitBranch className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Bắt lỗi &amp; Bảo toàn luồng DFD
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Tìm lỗi vi phạm luật vàng trên SVG &amp; nháp phân tích đề
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {state.mockHistory.length > 0
                ? `Điểm thi thử cao nhất: ${bestMock.toFixed(1)}/10 (${state.mockHistory.length} lần)`
                : 'Chưa làm bài thi thử nào'}
            </div>
            <button
              onClick={() => onGoPractice('mock')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
            >
              <Timer className="h-3.5 w-3.5" />
              Thi thử bấm giờ
            </button>
          </div>
        </div>
      </section>

      {/* Progress & Stats Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <div className="text-xs text-slate-500">Tiến độ Lý thuyết</div>
              <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                {theoryPercent}%{' '}
                <span className="text-xs font-normal text-slate-400">
                  ({completedTheoryCount}/{totalTheoryCount} mục)
                </span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Flashcards đã thuộc</div>
              <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {cardPercent}%{' '}
                <span className="text-xs font-normal text-slate-400">
                  ({masteredCards}/{FLASHCARDS_DATA.length})
                </span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Bài DSS &amp; DFD hoàn thành</div>
              <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {state.dssCompletedIds.length + state.dfdCompletedIds.length} bài
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Câu tự luận cần ôn lại</div>
              <div className="text-lg font-bold text-amber-600 dark:text-amber-400">
                {state.essayReviewIds.length} câu
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              Sao lưu tiến độ
            </button>
            {confirmReset ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                >
                  Xác nhận xóa
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs text-slate-500 dark:border-slate-700"
                >
                  Hủy
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:text-slate-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Đặt lại
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
