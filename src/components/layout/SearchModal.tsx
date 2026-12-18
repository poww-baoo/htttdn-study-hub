import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { ALL_SECTIONS } from '../../data/theory/chaptersMeta';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToSection: (chapter: number, sectionId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onJumpToSection,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_SECTIONS;
    return ALL_SECTIONS.filter((s) => {
      const hay = `${s.code} ${s.title} ${s.summary} ${s.keywords.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 p-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-5 w-5 text-blue-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm khái niệm, công thức, hệ thống (vd: EVPI, MFEP, DFD, ERP II, IDS, XYZ)..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              Không tìm thấy mục nào khớp với “{query}”.
            </div>
          ) : (
            results.map((sec) => (
              <button
                key={sec.id}
                onClick={() => {
                  onJumpToSection(sec.chapter, sec.id);
                  onClose();
                }}
                className="group flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition hover:bg-blue-50 dark:hover:bg-slate-800/80"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-blue-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                      <BookOpen className="h-3 w-3" />
                      Ch.{sec.chapter} · {sec.code}
                    </span>
                    <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {sec.title}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                    {sec.summary}
                  </p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-500" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
