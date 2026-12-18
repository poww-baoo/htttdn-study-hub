import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/practice/quizData';
import { useProgress } from '../../context/ProgressContext';
import { QuizQuestion } from '../../types';

interface QuizPageProps {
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

export const QuizPage: React.FC<QuizPageProps> = ({
  initialChapter,
  onJumpToTheorySection,
}) => {
  const { state, recordWrongQuiz, removeWrongQuiz, addQuizRecord } = useProgress();
  const [selectedChapters, setSelectedChapters] = useState<number[]>(
    initialChapter ? [initialChapter] : [1, 2, 3, 4, 5, 6]
  );
  const [onlyWrongMode, setOnlyWrongMode] = useState(false);
  const [limit, setLimit] = useState<number>(15);

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const availablePool = useMemo(() => {
    if (onlyWrongMode) {
      return QUIZ_QUESTIONS.filter((q) => state.wrongQuizIds.includes(q.id));
    }
    return QUIZ_QUESTIONS.filter((q) => selectedChapters.includes(q.chapter));
  }, [onlyWrongMode, selectedChapters, state.wrongQuizIds]);

  const toggleChapter = (ch: number) => {
    setOnlyWrongMode(false);
    setSelectedChapters((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch].sort()
    );
  };

  const startQuiz = () => {
    const pool = shuffleArray(availablePool);
    const chosen = limit === 0 ? pool : pool.slice(0, limit);
    if (chosen.length === 0) return;
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers({});
    setFinished(false);
  };

  const handleChoose = (optIndex: number) => {
    if (!sessionQuestions || selectedOption !== null) return;
    const q = sessionQuestions[currentIdx];
    setSelectedOption(optIndex);
    setAnswers((prev) => ({ ...prev, [q.id]: optIndex }));

    if (optIndex === q.correctIndex) {
      removeWrongQuiz(q.id);
    } else {
      recordWrongQuiz(q.id);
    }
  };

  const handleNext = () => {
    if (!sessionQuestions) return;
    if (currentIdx < sessionQuestions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const score = sessionQuestions.filter(
        (q) => answers[q.id] === q.correctIndex
      ).length;
      addQuizRecord({
        id: `quiz-${Date.now()}`,
        date: new Date().toLocaleString('vi-VN'),
        mode: onlyWrongMode ? 'Ôn câu sai' : `Chương ${selectedChapters.join(', ')}`,
        score,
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
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-100 px-2.5 py-1 text-xs font-bold text-teal-700 dark:bg-teal-900/50 dark:text-teal-300">
            <ClipboardCheck className="h-3.5 w-3.5" />
            TRẮC NGHIỆM LÝ THUYẾT ({QUIZ_QUESTIONS.length} CÂU)
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Luyện trắc nghiệm theo Chương hoặc Tổng hợp
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Mỗi câu đều có giải thích chi tiết và nút nhảy thẳng về đúng tiểu mục bên Phân khu Học Lý Thuyết khi bạn làm nhầm.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="text-xs font-bold uppercase text-slate-500">1. Chọn phạm vi ôn tập</div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setOnlyWrongMode(false);
                  setSelectedChapters([1, 2, 3, 4, 5, 6]);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  !onlyWrongMode && selectedChapters.length === 6
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Tất cả 6 chương
              </button>

              {[1, 2, 3, 4, 5, 6].map((ch) => {
                const count = QUIZ_QUESTIONS.filter((q) => q.chapter === ch).length;
                const active = !onlyWrongMode && selectedChapters.includes(ch);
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
                onClick={() => setOnlyWrongMode(true)}
                disabled={state.wrongQuizIds.length === 0}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition disabled:opacity-40 ${
                  onlyWrongMode
                    ? 'bg-rose-600 text-white'
                    : 'border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300'
                }`}
              >
                Sổ câu từng sai ({state.wrongQuizIds.length})
              </button>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase text-slate-500">2. Số lượng câu hỏi</div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {[10, 15, 25, 0].map((n) => (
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
              Số câu khả dụng: <strong>{availablePool.length} câu</strong>
            </div>
            <button
              onClick={startQuiz}
              disabled={availablePool.length === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500 disabled:opacity-40"
            >
              Bắt đầu làm bài
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Recent History */}
        {state.quizHistory.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Lịch sử làm bài gần đây</h3>
            <div className="mt-3 divide-y divide-slate-100 text-xs dark:divide-slate-800">
              {state.quizHistory.slice(0, 5).map((rec) => (
                <div key={rec.id} className="flex items-center justify-between py-2">
                  <div>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{rec.mode}</span>
                    <span className="ml-2 text-slate-400">{rec.date}</span>
                  </div>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {rec.score}/{rec.total} ({Math.round((rec.score / rec.total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== RESULT VIEW ====================
  if (finished) {
    const correctCount = sessionQuestions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const pct = Math.round((correctCount / sessionQuestions.length) * 100);

    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center dark:border-emerald-900/50 dark:bg-slate-900">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            KẾT QUẢ PHIÊN TRẮC NGHIỆM
          </div>
          <div className="mt-2 font-mono text-5xl font-extrabold text-slate-900 dark:text-white">
            {correctCount}/{sessionQuestions.length}
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-500">
            Tỷ lệ chính xác: {pct}% ({((correctCount / sessionQuestions.length) * 10).toFixed(1)} điểm)
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={startQuiz}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại đề mới
            </button>
            <button
              onClick={() => setSessionQuestions(null)}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
            >
              Đổi chương / cấu hình
            </button>
          </div>
        </div>

        {/* Review wrong answers */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Chi tiết từng câu hỏi
          </h3>
          {sessionQuestions.map((q, idx) => {
            const chosen = answers[q.id];
            const ok = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-4 text-xs ${
                  ok
                    ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                    : 'border-rose-200 bg-rose-50/40 dark:border-rose-900/50 dark:bg-rose-950/20'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-slate-900 dark:text-white">
                    Câu {idx + 1} (Ch.{q.chapter}): {q.question}
                  </div>
                  {ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  )}
                </div>
                {!ok && (
                  <div className="mt-1.5 text-rose-700 dark:text-rose-400">
                    Bạn chọn: {q.options[chosen] ?? 'Chưa chọn'}
                  </div>
                )}
                <div className="mt-1 font-semibold text-emerald-700 dark:text-emerald-400">
                  Đáp án đúng: {q.options[q.correctIndex]}
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{q.explanation}</p>
                <button
                  onClick={() => onJumpToTheorySection(q.chapter, q.sectionId)}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Xem lại lý thuyết Chương {q.chapter}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== ACTIVE QUESTION VIEW ====================
  const q = sessionQuestions[currentIdx];
  const progressPct = Math.round(((currentIdx + 1) / sessionQuestions.length) * 100);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5">
      <div className="flex items-center justify-between text-xs">
        <button
          onClick={() => setSessionQuestions(null)}
          className="font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          ← Thoát phiên làm bài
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

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
          Chương {q.chapter}
        </span>
        <h2 className="mt-3 text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-white">
          {q.question}
        </h2>

        <div className="mt-5 space-y-2.5">
          {q.options.map((opt, idx) => {
            let cls =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
            if (selectedOption !== null) {
              if (idx === q.correctIndex) {
                cls =
                  'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold dark:bg-emerald-950/50 dark:text-emerald-200';
              } else if (idx === selectedOption) {
                cls =
                  'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
              } else {
                cls = 'border-slate-200 opacity-50 dark:border-slate-800';
              }
            }
            return (
              <button
                key={idx}
                disabled={selectedOption !== null}
                onClick={() => handleChoose(idx)}
                className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition ${cls}`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
            <div className="font-bold text-slate-900 dark:text-white">
              {selectedOption === q.correctIndex
                ? '✓ Chính xác!'
                : '✗ Chưa đúng — câu này đã được lưu vào Sổ câu hay sai.'}
            </div>
            <p className="leading-relaxed text-slate-700 dark:text-slate-300">{q.explanation}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                onClick={() => onJumpToTheorySection(q.chapter, q.sectionId)}
                className="inline-flex items-center gap-1.5 font-bold text-blue-600 hover:underline dark:text-blue-400"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Mở lại lý thuyết mục này
              </button>
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
              >
                {currentIdx === sessionQuestions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
