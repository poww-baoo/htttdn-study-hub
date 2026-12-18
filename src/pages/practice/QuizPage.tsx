import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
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
    if (optIndex === q.correctIndex) removeWrongQuiz(q.id);
    else recordWrongQuiz(q.id);
  };

  const handleNext = () => {
    if (!sessionQuestions) return;
    if (currentIdx < sessionQuestions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const score = sessionQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
      addQuizRecord({
        id: `quiz-${Date.now()}`,
        date: new Date().toLocaleString('vi-VN'),
        mode: onlyWrongMode ? 'Ôn câu sai' : `Ch.${selectedChapters.join(', ')}`,
        score,
        total: sessionQuestions.length,
        chapters: selectedChapters,
      });
      setFinished(true);
    }
  };

  if (!sessionQuestions) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            Trắc nghiệm Lý thuyết ({QUIZ_QUESTIONS.length} câu)
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Chọn chương và số câu muốn luyện. Câu làm sai tự động lưu để ôn lại.
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div>
            <div className="text-xs font-semibold text-zinc-500">Phạm vi</div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <button
                onClick={() => {
                  setOnlyWrongMode(false);
                  setSelectedChapters([1, 2, 3, 4, 5, 6]);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  !onlyWrongMode && selectedChapters.length === 6
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-300'
                }`}
              >
                Tất cả 6 chương
              </button>

              {[1, 2, 3, 4, 5, 6].map((ch) => {
                const active = !onlyWrongMode && selectedChapters.includes(ch);
                return (
                  <button
                    key={ch}
                    onClick={() => toggleChapter(ch)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border border-zinc-200 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    Ch.{ch}
                  </button>
                );
              })}

              <button
                onClick={() => setOnlyWrongMode(true)}
                disabled={state.wrongQuizIds.length === 0}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition disabled:opacity-35 ${
                  onlyWrongMode
                    ? 'bg-rose-600 text-white'
                    : 'border border-rose-200 text-rose-600 dark:border-rose-900/60 dark:text-rose-400'
                }`}
              >
                Câu từng sai ({state.wrongQuizIds.length})
              </button>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-zinc-500">Số lượng câu</div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {[10, 15, 25, 0].map((n) => (
                <button
                  key={n}
                  onClick={() => setLimit(n)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                    limit === n
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {n === 0 ? `Tất cả (${availablePool.length})` : `${n} câu`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
            <span className="text-xs text-zinc-500">Khả dụng: {availablePool.length} câu</span>
            <button
              onClick={startQuiz}
              disabled={availablePool.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-700 disabled:opacity-35 dark:bg-zinc-100 dark:text-zinc-900"
            >
              Bắt đầu
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {state.quizHistory.length > 0 && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="text-xs font-semibold text-zinc-500">Lịch sử gần đây</div>
            <div className="mt-2 divide-y divide-zinc-100 text-xs dark:divide-zinc-800">
              {state.quizHistory.slice(0, 5).map((rec) => (
                <div key={rec.id} className="flex items-center justify-between py-2">
                  <span className="text-zinc-600 dark:text-zinc-300">
                    {rec.mode} <span className="ml-1 text-zinc-400">· {rec.date}</span>
                  </span>
                  <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    {rec.score}/{rec.total}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (finished) {
    const correctCount = sessionQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="text-xs uppercase tracking-widest text-zinc-400">Kết quả</div>
          <div className="mt-2 font-mono text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            {correctCount} / {sessionQuestions.length}
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            Quy đổi: {((correctCount / sessionQuestions.length) * 10).toFixed(1)} điểm
          </div>
          <div className="mt-6 flex justify-center gap-2">
            <button
              onClick={startQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm đề mới
            </button>
            <button
              onClick={() => setSessionQuestions(null)}
              className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"
            >
              Đổi cấu hình
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {sessionQuestions.map((q, idx) => {
            const ok = answers[q.id] === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-zinc-200 bg-white p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Câu {idx + 1} (Ch.{q.chapter}): {q.question}
                  </div>
                  {ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                  )}
                </div>
                <div className="mt-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                  Đáp án: {q.options[q.correctIndex]}
                </div>
                <p className="mt-1 text-zinc-500 dark:text-zinc-400">{q.explanation}</p>
                <button
                  onClick={() => onJumpToTheorySection(q.chapter, q.sectionId)}
                  className="mt-2 inline-flex items-center gap-1 font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  <BookOpen className="h-3 w-3" />
                  Xem lý thuyết
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = sessionQuestions[currentIdx];
  const progressPct = Math.round(((currentIdx + 1) / sessionQuestions.length) * 100);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <button onClick={() => setSessionQuestions(null)} className="hover:text-zinc-900 dark:hover:text-zinc-100">
          ← Thoát
        </button>
        <span className="font-mono">
          {currentIdx + 1} / {sessionQuestions.length}
        </span>
      </div>

      <div className="h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-zinc-900 transition-all dark:bg-zinc-100"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/70">
        <div className="font-mono text-[11px] text-zinc-400">Chương {q.chapter}</div>
        <h2 className="mt-2 text-base font-semibold leading-snug text-zinc-900 sm:text-lg dark:text-zinc-50">
          {q.question}
        </h2>

        <div className="mt-5 space-y-2">
          {q.options.map((opt, idx) => {
            let cls =
              'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-200';
            if (selectedOption !== null) {
              if (idx === q.correctIndex) {
                cls = 'border-emerald-500 bg-emerald-50/70 font-medium text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
              } else if (idx === selectedOption) {
                cls = 'border-rose-400 bg-rose-50/70 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
              } else {
                cls = 'border-zinc-200 opacity-45 dark:border-zinc-800';
              }
            }
            return (
              <button
                key={idx}
                disabled={selectedOption !== null}
                onClick={() => handleChoose(idx)}
                className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${cls}`}
              >
                <span className="font-mono text-xs font-semibold text-zinc-400">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div className="mt-5 space-y-3 rounded-xl bg-zinc-50 p-4 text-xs dark:bg-zinc-950/60">
            <div className="font-semibold text-zinc-900 dark:text-zinc-100">
              {selectedOption === q.correctIndex ? '✓ Chính xác' : '✗ Chưa đúng'}
            </div>
            <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{q.explanation}</p>
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={() => onJumpToTheorySection(q.chapter, q.sectionId)}
                className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Mở lại lý thuyết
              </button>
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-1 rounded-xl bg-zinc-900 px-4 py-2 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
              >
                {currentIdx === sessionQuestions.length - 1 ? 'Xem kết quả' : 'Câu tiếp'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
