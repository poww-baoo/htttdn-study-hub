import React from 'react';
import {
  ArrowRight,
  Calculator,
  ClipboardCheck,
  FileEdit,
  GitBranch,
  Layers,
  LayoutGrid,
  Timer,
} from 'lucide-react';
import { PracticeSubView } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { FLASHCARDS_DATA } from '../../data/practice/flashcardsData';
import { ESSAY_QUESTIONS } from '../../data/practice/essayData';
import { FlashcardPage } from './FlashcardPage';
import { EssayPage } from './EssayPage';
import { DssLabPage } from './DssLabPage';
import { DfdDrillPage } from './DfdDrillPage';
import { MockExamPage } from './MockExamPage';

interface PracticeLayoutProps {
  subView: PracticeSubView;
  initialEssayChapter?: number;
  onSelectSubView: (view: PracticeSubView) => void;
  onJumpToTheorySection: (chapter: number, sectionId: string) => void;
  onJumpToTheoryChapter: (chapter: number) => void;
}

export const PracticeLayout: React.FC<PracticeLayoutProps> = ({
  subView,
  initialEssayChapter,
  onSelectSubView,
  onJumpToTheorySection,
  onJumpToTheoryChapter,
}) => {
  const { state } = useProgress();
  const masteredCards = Object.values(state.flashcardRatings).filter((r) => r === 'easy').length;

  const navItems: Array<{ id: PracticeSubView; label: string; icon: React.ReactNode }> = [
    { id: 'hub', label: 'Sảnh Ôn Tập', icon: <LayoutGrid className="h-4 w-4" /> },
    { id: 'flashcards', label: 'Flashcards', icon: <Layers className="h-4 w-4" /> },
    { id: 'essay', label: 'Tự luận Lý thuyết', icon: <FileEdit className="h-4 w-4" /> },
    { id: 'dss', label: 'Luyện DSS', icon: <Calculator className="h-4 w-4" /> },
    { id: 'dfd', label: 'Luyện DFD', icon: <GitBranch className="h-4 w-4" /> },
    { id: 'mock', label: 'Thi thử Tự luận', icon: <Timer className="h-4 w-4" /> },
  ];

  return (
    <div className="w-full space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Sub-navigation bar dedicated to Practice Section */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-white p-2.5 shadow-2xs dark:border-emerald-900/50 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectSubView(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                subView === item.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <span className="hidden px-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 md:inline">
          PHÂN KHU 2 · ÔN TẬP &amp; LUYỆN THI TỰ LUẬN
        </span>
      </div>

      {/* HUB LANDING */}
      {subView === 'hub' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-600 to-teal-600 p-7 text-white shadow-sm dark:border-emerald-900">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
              <ClipboardCheck className="h-3.5 w-3.5" />
              KHU VỰC ÔN TẬP &amp; LUYỆN THI TỰ LUẬN
            </div>
            <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Chọn Chế Độ Ôn Tập &amp; Luyện Đề Tự Luận
            </h1>
            <p className="mt-1 max-w-3xl text-sm text-emerald-50">
              Thiết kế riêng cho hình thức thi tự luận: luyện nhớ dàn ý bằng Flashcards, luyện viết Tự luận chấm ý chuẩn đáp án, tính toán bài tập DSS, bắt lỗi vẽ DFD và thi thử tự luận bấm giờ.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                id: 'flashcards' as const,
                title: '1. Flashcards Ghi Nhớ Ý Chính',
                badge: `${masteredCards}/${FLASHCARDS_DATA.length} đã thuộc`,
                desc: 'Lật thẻ nhanh các khái niệm, số lượng thành phần & công thức theo Chương 1–6, hỗ trợ phím Space.',
                icon: <Layers className="h-6 w-6 text-emerald-600" />,
                color: 'hover:border-emerald-400',
              },
              {
                id: 'essay' as const,
                title: '2. Luyện Tự Luận Lý Thuyết',
                badge: `${state.essayMasteredIds.length}/${ESSAY_QUESTIONS.length} thuộc · ${state.essayReviewIds.length} ôn lại`,
                desc: 'Tự gõ câu trả lời (hoặc viết nháp giấy), hệ thống tự quét từ khóa trọng tâm và chấm theo checklist đáp án chuẩn.',
                icon: <FileEdit className="h-6 w-6 text-teal-600" />,
                color: 'hover:border-teal-400',
              },
              {
                id: 'dss' as const,
                title: '3. Phòng Luyện Tính Toán DSS',
                badge: 'MaxEMV · MinEOL · EVPI · MFEP',
                desc: 'Tự điền bảng tính chấm từng ô cho Bài 1, 2, 3, sinh đề ngẫu nhiên không giới hạn kèm lời giải chuẩn 6 bước.',
                icon: <Calculator className="h-6 w-6 text-indigo-600" />,
                color: 'hover:border-indigo-400',
              },
              {
                id: 'dfd' as const,
                title: '4. Luyện Bắt Lỗi & Nháp DFD',
                badge: '5 bẫy SVG · 2 đề phân tích',
                desc: 'Bấm trực tiếp vào mũi tên/đối tượng vi phạm Luật vàng DFD trên sơ đồ SVG và luyện nháp bảo toàn luồng.',
                icon: <GitBranch className="h-6 w-6 text-violet-600" />,
                color: 'hover:border-violet-400',
              },
              {
                id: 'mock' as const,
                title: '5. Thi Thử Tự Luận Bấm Giờ',
                badge: state.mockHistory.length > 0 ? `${state.mockHistory.length} lần thi` : '45 / 60 / 90 phút',
                desc: 'Đề thi tự luận thang 10: 3 câu Tự luận lý thuyết (5đ) + 1 bài DSS ngẫu nhiên (3đ) + 2 câu tự luận DFD (2đ).',
                icon: <Timer className="h-6 w-6 text-rose-600" />,
                color: 'hover:border-rose-400',
              },
            ].map((card) => (
              <button
                key={card.id}
                onClick={() => onSelectSubView(card.id)}
                className={`group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-2xs transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${card.color}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
                      {card.icon}
                    </div>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {card.badge}
                    </span>
                  </div>
                  <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 transition group-hover:translate-x-1 dark:text-emerald-400">
                  Bắt đầu luyện
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {subView === 'flashcards' && <FlashcardPage />}

      {subView === 'essay' && (
        <EssayPage
          initialChapter={initialEssayChapter}
          onJumpToTheorySection={onJumpToTheorySection}
        />
      )}

      {subView === 'dss' && <DssLabPage />}

      {subView === 'dfd' && <DfdDrillPage />}

      {subView === 'mock' && (
        <MockExamPage onJumpToTheoryChapter={onJumpToTheoryChapter} />
      )}
    </div>
  );
};
