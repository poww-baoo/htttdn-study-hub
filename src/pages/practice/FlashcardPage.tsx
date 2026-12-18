import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Shuffle } from 'lucide-react';
import { FLASHCARDS_DATA } from '../../data/practice/flashcardsData';
import { useProgress } from '../../context/ProgressContext';
import { FlashcardRating } from '../../types';

export const FlashcardPage: React.FC = () => {
  const { state, setFlashcardRating } = useProgress();
  const [chapterFilter, setChapterFilter] = useState<number>(0);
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
    setIndex((i) => (i < deck.length - 1 ? i + 1 : 0));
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
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">Flashcards</h1>
          <p className="text-xs text-zinc-500">Nhấn vào thẻ hoặc phím Space để lật đáp án.</p>
        </div>
        <span className="font-mono text-xs text-zinc-500">
          Đã thuộc {masteredCount}/{FLASHCARDS_DATA.length}
        </span>
      </div>

      {/* Minimal Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {[0, 1, 2, 3, 4, 5, 6].map((ch) => (
            <button
              key={ch}
              onClick={() => setChapterFilter(ch)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                chapterFilter === ch
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
              }`}
            >
              {ch === 0 ? 'Tất cả' : `Ch.${ch}`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label className="inline-flex cursor-pointer items-center gap-1.5 text-zinc-500">
            <input
              type="checkbox"
              checked={onlyUnmastered}
              onChange={(e) => setOnlyUnmastered(e.target.checked)}
              className="accent-zinc-900 dark:accent-zinc-100"
            />
            Chưa thuộc
          </label>
          <button
            onClick={() => setShuffleSeed((s) => s + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-300"
          >
            <Shuffle className="h-3 w-3" />
            Trộn
          </button>
        </div>
      </div>

      {deck.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-900/60">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Bạn đã thuộc hết thẻ trong bộ lọc này.
          </p>
          <button
            onClick={() => setOnlyUnmastered(false)}
            className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            Xem lại tất cả
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Calm Centered Card */}
          <div
            onClick={() => setFlipped((f) => !f)}
            className="flex min-h-[280px] cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-600"
          >
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>
                Chương {current.chapter} · {current.tag}
              </span>
              <span className="font-mono">
                {index + 1} / {deck.length}
              </span>
            </div>

            <div className="my-8">
              {!flipped ? (
                <p className="text-center text-lg font-semibold leading-relaxed text-zinc-900 sm:text-xl dark:text-zinc-50">
                  {current.front}
                </p>
              ) : (
                <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-200">
                  {current.back}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span>{flipped ? 'Đáp án' : 'Câu hỏi'}</span>
              <span className="inline-flex items-center gap-1">
                <RotateCw className="h-3 w-3" />
                Lật thẻ
              </span>
            </div>
          </div>

          {/* Clean Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setFlipped(false);
                setIndex((i) => (i - 1 + deck.length) % deck.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <ChevronLeft className="h-4 w-4" />
              Trước
            </button>

            <div className="flex gap-2">
              <button
                onClick={() => handleRate('hard')}
                className="rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:border-rose-900/60 dark:bg-zinc-900 dark:text-rose-400"
              >
                Chưa nhớ
              </button>
              <button
                onClick={() => handleRate('medium')}
                className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
              >
                Phân vân
              </button>
              <button
                onClick={() => handleRate('easy')}
                className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
              >
                Đã thuộc ✓
              </button>
            </div>

            <button
              onClick={() => {
                setFlipped(false);
                setIndex((i) => (i + 1) % deck.length);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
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
