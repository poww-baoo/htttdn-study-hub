import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  FileEdit,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ESSAY_QUESTIONS } from '../../data/practice/essayData';
import { useProgress } from '../../context/ProgressContext';
import { EssayQuestion } from '../../types';

interface EssayPageProps {
  initialChapter?: number;
  onJumpToTheorySection: (chapter: number, sectionId: string) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function detectMatchedRubricIds(answerText: string, q: EssayQuestion): string[] {
  const norm = answerText.toLowerCase();
  if (!norm.trim()) return [];
  return q.rubric
    .filter((item) => item.keywords.some((kw) => norm.includes(kw.toLowerCase())))
    .map((item) => item.id);
}

export const EssayPage: React.FC<EssayPageProps> = ({
  initialChapter,
  onJumpToTheorySection,
}) => {
  const { state, markEssayStatus, addEssayRecord } = useProgress();
  const [selectedChapters, setSelectedChapters] = useState<number[]>(
    initialChapter ? [initialChapter] : [1, 2, 3, 4, 5, 6]
  );
  const [onlyReviewMode, setOnlyReviewMode] = useState(false);
  const [limit, setLimit] = useState<number>(5);

  const [sessionQuestions, setSessionQuestions] = useState<EssayQuestion[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [draftText, setDraftText] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [checkedRubrics, setCheckedRubrics] = useState<string[]>([]);
  const [sessionResults, setSessionResults] = useState<Record<string, 'mastered' | 'review'>>({});
  const [finished, setFinished] = useState(false);

  const availablePool = useMemo(() => {
    if (onlyReviewMode) {
      return ESSAY_QUESTIONS.filter((q) => state.essayReviewIds.includes(q.id));
    }
    return ESSAY_QUESTIONS.filter((q) => selectedChapters.includes(q.chapter));
  }, [onlyReviewMode, selectedChapters, state.essayReviewIds]);

  const toggleChapter = (ch: number) => {
    setOnlyReviewMode(false);
    setSelectedChapters((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch].sort()
    );
  };

  const resetQuestionState = () => {
    setDraftText('');
    setShowHint(false);
    setRevealed(false);
    setCheckedRubrics([]);
  };

  const startSession = (customList?: EssayQuestion[]) => {
    const chosen =
      customList ??
      (limit === 0 ? shuffleArray(availablePool) : shuffleArray(availablePool).slice(0, limit));
    if (chosen.length === 0) return;
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setSessionResults({});
    setFinished(false);
    resetQuestionState();
  };

  const handleReveal = () => {
    if (!sessionQuestions) return;
    const q = sessionQuestions[currentIdx];
    const autoDetected = detectMatchedRubricIds(draftText, q);
    setCheckedRubrics(autoDetected);
    setRevealed(true);
  };

  const toggleRubric = (rubricId: string) => {
    setCheckedRubrics((prev) =>
      prev.includes(rubricId) ? prev.filter((id) => id !== rubricId) : [...prev, rubricId]
    );
  };

  const handleRateAndContinue = (status: 'mastered' | 'review') => {
    if (!sessionQuestions) return;
    const q = sessionQuestions[currentIdx];
    markEssayStatus(q.id, status);
    const updated = { ...sessionResults, [q.id]: status };
    setSessionResults(updated);

    if (currentIdx < sessionQuestions.length - 1) {
      setCurrentIdx((i) => i + 1);
      resetQuestionState();
    } else {
      const mastered = Object.values(updated).filter((v) => v === 'mastered').length;
      addEssayRecord({
        id: `essay-${Date.now()}`,
        date: new Date().toLocaleString('vi-VN'),
        mode: onlyReviewMode ? 'Ôn câu cần xem lại' : `Chương ${selectedChapters.join(', ')}`,
        mastered,
        total: sessionQuestions.length,
        chapters: selectedChapters,
      });
      setFinished(true);
    }
  };

  // ==================== SETUP VIEW ====================
  if (!sessionQuestions) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-100 px-2.5 py-1 text-xs font-bold text-teal-700 dark:bg-teal-900/50 dark:text-teal-300">
              <FileEdit className="h-3.5 w-3.5" />
              LUYỆN TỰ LUẬN LÝ THUYẾT ({ESSAY_QUESTIONS.length} CÂU TRỌNG TÂM)
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
              Luyện Viết Tự Luận theo Chương &amp; Chấm Ý Chuẩn Thi
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Tự gõ câu trả lời (hoặc viết nháp ra giấy), hệ thống tự quét từ khóa trọng tâm và hiện đáp án gạch đầu dòng chuẩn chấm thi để bạn tự đối chiếu từng ý.
            </p>
          </div>
          <div className="text-xs font-semibold text-slate-500">
            Đã thuộc chắc:{' '}
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {state.essayMasteredIds.length}/{ESSAY_QUESTIONS.length} câu
            </span>
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="text-xs font-bold uppercase text-slate-500">1. Chọn phạm vi luyện tự luận</div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setOnlyReviewMode(false);
                  setSelectedChapters([1, 2, 3, 4, 5, 6]);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  !onlyReviewMode && selectedChapters.length === 6
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Tất cả 6 chương
              </button>

              {[1, 2, 3, 4, 5, 6].map((ch) => {
                const count = ESSAY_QUESTIONS.filter((q) => q.chapter === ch).length;
                const active = !onlyReviewMode && selectedChapters.includes(ch);
                return (
                  <button
                    key={ch}
                    onClick={() => toggleChapter(ch)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    Chương {ch} ({count})
                  </button>
                );
              })}

              <button
                onClick={() => setOnlyReviewMode(true)}
                disabled={state.essayReviewIds.length === 0}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition disabled:opacity-40 ${
                  onlyReviewMode
                    ? 'bg-amber-600 text-white'
                    : 'border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300'
                }`}
              >
                Sổ câu cần ôn lại ({state.essayReviewIds.length})
              </button>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase text-slate-500">2. Số câu mỗi phiên</div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {[3, 5, 10, 0].map((n) => (
                <button
                  key={n}
                  onClick={() => setLimit(n)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    limit === n
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {n === 0 ? `Tất cả (${availablePool.length} câu)` : `${n} câu`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="text-xs text-slate-500">
              Số câu tự luận khả dụng: <strong>{availablePool.length} câu</strong>
            </div>
            <button
              onClick={() => startSession()}
              disabled={availablePool.length === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500 disabled:opacity-40"
            >
              Bắt đầu luyện ngẫu nhiên
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Direct Question Picker List */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Hoặc chọn luyện trực tiếp từng câu tự luận ({availablePool.length} câu)
            </h2>
          </div>
          <div className="grid gap-2.5 md:grid-cols-2">
            {availablePool.map((q) => {
              const isMastered = state.essayMasteredIds.includes(q.id);
              const needReview = state.essayReviewIds.includes(q.id);
              return (
                <button
                  key={q.id}
                  onClick={() => startSession([q])}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3.5 text-left transition hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:hover:border-blue-600 dark:hover:bg-slate-800/70"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-blue-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                        Ch.{q.chapter}
                      </span>
                      <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {q.title}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {q.prompt}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold">
                    {isMastered ? (
                      <span className="text-emerald-600">✓ Thuộc</span>
                    ) : needReview ? (
                      <span className="text-amber-600">Cần ôn</span>
                    ) : (
                      <span className="text-slate-400">Luyện →</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==================== FINISHED VIEW ====================
  if (finished) {
    const masteredCount = Object.values(sessionResults).filter((v) => v === 'mastered').length;
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center dark:border-emerald-900/50 dark:bg-slate-900">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            HOÀN THÀNH PHIÊN LUYỆN TỰ LUẬN
          </div>
          <div className="mt-2 font-mono text-4xl font-extrabold text-slate-900 dark:text-white">
            {masteredCount} / {sessionQuestions.length} câu thuộc chắc
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Các câu bạn đánh dấu “Cần ôn lại” đã được tự động lưu vào Sổ câu cần ôn lại.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => startSession()}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <RotateCcw className="h-4 w-4" />
              Luyện phiên mới
            </button>
            <button
              onClick={() => setSessionQuestions(null)}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
            >
              Quay lại danh sách câu
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE WRITING VIEW ====================
  const q = sessionQuestions[currentIdx];
  const progressPct = Math.round(((currentIdx + 1) / sessionQuestions.length) * 100);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5">
      <div className="flex items-center justify-between text-xs">
        <button
          onClick={() => setSessionQuestions(null)}
          className="font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          ← Quay lại danh sách câu tự luận
        </button>
        <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
          Câu {currentIdx + 1} / {sessionQuestions.length}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-emerald-600 transition-all"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
              Chương {q.chapter}
            </span>
            <span className="text-xs font-semibold text-slate-500">{q.title}</span>
          </div>
          {q.hint && (
            <button
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-300"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showHint ? 'Ẩn gợi ý' : 'Gợi ý dàn ý'}
            </button>
          )}
        </div>

        <h2 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg dark:text-white">
          Đề bài: {q.prompt}
        </h2>

        {showHint && q.hint && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
            <strong>Gợi ý dàn ý:</strong> {q.hint}
          </div>
        )}

        {/* Answer Editor */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-500">
            Gõ bài làm tự luận của bạn (hoặc viết nháp ra giấy rồi bấm “So đáp án chuẩn” bên dưới):
          </label>
          <textarea
            rows={6}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="Trình bày các ý chính theo dạng gạch đầu dòng giống khi viết vào giấy thi..."
            className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 p-4 text-sm leading-relaxed text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        {!revealed ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onJumpToTheorySection(q.chapter, q.sectionId)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Xem lại lý thuyết Chương {q.chapter}
            </button>
            <button
              onClick={handleReveal}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-blue-500"
            >
              <Eye className="h-4 w-4" />
              Kiểm tra từ khóa &amp; Xem đáp án chuẩn
            </button>
          </div>
        ) : (
          <div className="space-y-5 border-t border-slate-200 pt-5 dark:border-slate-800">
            {/* Rubric Self-Check */}
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/20">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-300">
                  <Sparkles className="h-4 w-4" />
                  Checklist chấm ý tự luận ({checkedRubrics.length}/{q.rubric.length} ý đạt)
                </div>
                <span className="text-[11px] text-slate-500">
                  Hệ thống tự tích theo từ khóa bạn gõ — bạn có thể tự bấm điều chỉnh
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {q.rubric.map((item) => {
                  const checked = checkedRubrics.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 text-xs transition ${
                        checked
                          ? 'border-emerald-400 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleRubric(item.id)}
                        className="mt-0.5 accent-emerald-600"
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Model Written Answer */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Đáp án chuẩn trình bày tự luận (Đề cương Chương {q.chapter})
              </div>
              <div className="space-y-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {q.modelAnswer.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>

            {/* Rating Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                onClick={() => onJumpToTheorySection(q.chapter, q.sectionId)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Mở lại lý thuyết mục này
              </button>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleRateAndContinue('review')}
                  className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                >
                  Còn sót ý · Lưu ôn lại
                </button>
                <button
                  onClick={() => handleRateAndContinue('mastered')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Đã thuộc chắc · {currentIdx === sessionQuestions.length - 1 ? 'Hoàn thành' : 'Câu tiếp'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
