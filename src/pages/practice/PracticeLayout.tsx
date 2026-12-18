import React from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  GitBranch,
  Layers,
  LayoutGrid,
  Timer,
} from 'lucide-react';
import { PracticeSubView } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { FLASHCARDS_DATA } from '../../data/practice/flashcardsData';
import { QUIZ_QUESTIONS } from '../../data/practice/quizData';
import { FlashcardPage } from './FlashcardPage';
import { QuizPage } from './QuizPage';
import { DssLabPage } from './DssLabPage';
import { DfdDrillPage } from './DfdDrillPage';
import { MockExamPage } from './MockExamPage';

interface PracticeLayoutProps {
  subView: PracticeSubView;
  initialQuizChapter?: number;
  onSelectSubView: (view: PracticeSubView) => void;
  onJumpToTheorySection: (chapter: number, sectionId: string) => void;
  onJumpToTheoryChapter: (chapter: number) => void;
}

export const PracticeLayout: React.FC<PracticeLayoutProps> = ({
  subView,
  initialQuizChapter,
  onSelectSubView,
  onJumpToTheorySection,
  onJumpToTheoryChapter,
}) => {
  const { state } = useProgress();
  const masteredCards = Object.values(state.flashcardRatings).filter((r) => r === 'easy').length;

  const navItems: Array<{ id: PracticeSubView; label: string; icon: React.ReactNode }> = [
    { id: 'hub', label: 'Tất cả', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
    { id: 'flashcards', label: 'Flashcards', icon: <Layers className="h-3.5 w-3.5" /> },
    { id: 'quiz', label: 'Trắc nghiệm', icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
    { id: 'dss', label: 'Tính DSS', icon: <Calculator className="h-3.5 w-3.5" /> },
    { id: 'dfd', label: 'Lỗi DFD', icon: <GitBranch className="h-3.5 w-3.5" /> },
    { id: 'mock', label: 'Thi thử', icon: <Timer className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      {/* Minimal Sub-nav Strip */}
      <div className="no-print flex items-center gap-1 overflow-x-auto border-b border-zinc-200 pb-3 dark:border-zinc-800">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectSubView(item.id)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              subView === item.id
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* HUB LANDING */}
      {subView === 'hub' && (
        <div className="space-y-8">
          <header className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              Khu vực thực hành
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Ôn Tập &amp; Luyện Thi
            </h1>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Chọn 1 trong 5 chế độ bên dưới để tự kiểm tra lý thuyết, làm lại các bài tập chuẩn thi và thi thử bấm giờ.
            </p>
          </header>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                id: 'flashcards' as const,
                title: 'Flashcards ghi nhớ',
                meta: `${masteredCards}/${FLASHCARDS_DATA.length} đã thuộc`,
                desc: 'Lật thẻ nhanh khái niệm, số liệu và công thức theo từng Chương 1–6.',
                icon: <Layers className="h-4 w-4" />,
              },
              {
                id: 'quiz' as const,
                title: 'Trắc nghiệm lý thuyết',
                meta: `${QUIZ_QUESTIONS.length} câu · ${state.wrongQuizIds.length} câu sai`,
                desc: 'Luyện theo chương, tổng hợp hoặc ôn lại Sổ câu sai. Có giải thích chi tiết.',
                icon: <CheckCircle2 className="h-4 w-4" />,
              },
              {
                id: 'dss' as const,
                title: 'Phòng luyện tính toán DSS',
                meta: 'Bài 1–3 PDF + Sinh đề',
                desc: 'Tự điền bảng MaxEMV, MinEOL, EVPI, MFEP, 5 chuẩn không chắc chắn & Solver dò đáp án.',
                icon: <Calculator className="h-4 w-4" />,
              },
              {
                id: 'dfd' as const,
                title: 'Bắt lỗi & Nháp DFD',
                meta: '5 bẫy SVG · 2 đề phân tích',
                desc: 'Bấm trực tiếp tìm lỗi vi phạm Luật vàng trên SVG và luyện bảo toàn luồng.',
                icon: <GitBranch className="h-4 w-4" />,
              },
              {
                id: 'mock' as const,
                title: 'Thi thử bấm giờ',
                meta:
                  state.mockHistory.length > 0
                    ? `${state.mockHistory.length} lần thi`
                    : '30 / 45 / 60 phút',
                desc: 'Đề tổng hợp thang 10: 18 câu trắc nghiệm + 1 bài DSS ngẫu nhiên + 2 câu DFD.',
                icon: <Timer className="h-4 w-4" />,
              },
            ].map((card) => (
              <button
                key={card.id}
                onClick={() => onSelectSubView(card.id)}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 text-left transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      <span className="text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100">
                        {card.icon}
                      </span>
                      {card.title}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">{card.meta}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  Bắt đầu
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {subView === 'flashcards' && <FlashcardPage />}

      {subView === 'quiz' && (
        <QuizPage
          initialChapter={initialQuizChapter}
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
