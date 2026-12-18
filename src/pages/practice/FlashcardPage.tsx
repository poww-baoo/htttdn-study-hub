import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { FLASHCARDS_DATA } from '../../data/practice/flashcardsData';
import { useProgress } from '../../context/ProgressContext';
import { FlashcardRating } from '../../types';

export const FlashcardPage: React.FC = () => {
  const { state, setFlashcardRating } = useProgress();
  const [chapterFilter, setChapterFilter] = useState<number>(0); // 0 = all
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    let cards = FLASHCARDS_DATA.filter((c) => {
      if (chapterFilter !== 0 && c.chapter !== chapterFilter) return false;
      if (onlyUnmastered && state.flashcardRatings[c.id] === 'easy') return false;
      return true;
    });
    if (shuffleSeed > 0) {
      cards = [...cards].sort((a, b) => {
        const ha = Math.sin(shuffleSeed * 997 + a.id.charCodeAt(3) * 31);
        const hb = Math.sin(shuffleSeed * 997 + b.id.charCodeAt(3) * 31);
        return ha - hb;
      });
    }
    return cards;
  }, [chapterFilter, onlyUnmastered, shuffleSeed, state.flashcardRatings]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [chapterFilter, onlyUnmastered, shuffleSeed]);

  const current = deck[index];

  const handleRate = (rating: FlashcardRating) => {
    if (!current) return;
    setFlashcardRating(current.id, rating);
    setFlipped(false);
    if (index < deck.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setIndex(0);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight' && deck.length > 0) {
        setFlipped(false);
        setIndex((i) => (i + 1) % deck.length);
      } else if (e.key === 'ArrowLeft' && deck.length > 0) {
        setFlipped(false);
        setIndex((i) => (i - 1 + deck.length) % deck.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length]);

  const masteredCount = FLASHCARDS_DATA.filter(
    (c) => state.flashcardRatings[c.id] === 'easy'
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
            <Layers className="h-3.5 w-3.5" />
            FLASHCARDS GHI NHỚ CHỦ ĐỘNG
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Lật thẻ học nhanh Khái niệm, Công thức &amp; Số liệu
          </h1>
        </div>
        <div className="text-xs font-semibold text-slate-500">
          Đã thuộc:{' '}
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {masteredCount}/{FLASHCARDS_DATA.length} thẻ
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-1.5">
          {[0, 1, 2, 3, 4, 5, 6].map((ch) => (
            <button
              key={ch}
              onClick={() => setChapterFilter(ch)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                chapterFilter === ch
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {ch === 0 ? 'Tất cả (Ch.1–6)' : `Chương ${ch}`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={onlyUnmastered}
              onChange={(e) => setOnlyUnmastered(e.target.checked)}
              className="accent-emerald-600"
            />
            Chỉ thẻ chưa thuộc
          </label>
          <button
            onClick={() => setShuffleSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Trộn thẻ
          </button>
        </div>
      </div>

      {deck.length === 0 ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-10 text-center dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-300">
            Xuất sắc! Bạn đã đánh dấu thuộc hết thẻ trong bộ lọc này.
          </p>
          <button
            onClick={() => setOnlyUnmastered(false)}
            className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white"
          >
            Xem lại toàn bộ thẻ
          </button>
        </div>
      ) : (
        <div className="mx-auto w-full max-w-4xl space-y-5">
          {/* Card Stage */}
          <div
            onClick={() => setFlipped((f) => !f)}
            className="group relative flex min-h-[360px] cursor-pointer flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-8 shadow-md transition hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-600"
          >
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-blue-100 px-2.5 py-0.5 font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                  Chương {current.chapter}
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {current.tag}
                </span>
              </div>
              <span className="font-mono font-bold text-slate-400">
                {index + 1} / {deck.length}
              </span>
            </div>

            <div className="mt-8 flex min-h-[160px] flex-col justify-center">
              {!flipped ? (
                <div className="space-y-4 text-center">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    CÂU HỎI / MẶT TRƯỚC
                  </div>
                  <p className="text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-white">
                    {current.front}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    ĐÁP ÁN / MẶT SAU
                  </div>
                  <p className="whitespace-pre-line text-sm leading-relaxed font-medium text-slate-800 sm:text-base dark:text-slate-200">
                    {current.back}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400 dark:border-slate-800">
              <span>Nhấn vào thẻ hoặc phím Space để lật</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                <RotateCw className="h-3 w-3" />
                {flipped ? 'Xem lại câu hỏi' : 'Lật xem đáp án'}
              </span>
            </div>
          </div>

          {/* Rating & Nav Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setFlipped(false);
                setIndex((i) => (i - 1 + deck.length) % deck.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              <ChevronLeft className="h-4 w-4" />
              Trước
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleRate('hard')}
                className="rounded-xl bg-rose-100 px-3.5 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-200 dark:bg-rose-950/60 dark:text-rose-300"
              >
                Chưa nhớ
              </button>
              <button
                onClick={() => handleRate('medium')}
                className="rounded-xl bg-amber-100 px-3.5 py-2 text-xs font-bold text-amber-800 transition hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300"
              >
                Còn phân vân
              </button>
              <button
                onClick={() => handleRate('easy')}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
              >
                Đã thuộc ✓
              </button>
            </div>

            <button
              onClick={() => {
                setFlipped(false);
                setIndex((i) => (i + 1) % deck.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              Sau
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
