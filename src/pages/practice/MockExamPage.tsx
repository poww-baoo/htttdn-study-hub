import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { ESSAY_QUESTIONS } from '../../data/practice/essayData';
import { DFD_BUG_SCENARIOS } from '../../data/practice/dfdDrillsData';
import { generateRandomRiskProblem } from '../../utils/dssGenerator';
import {
  calculateRiskDSS,
  formatVnNumber,
  isCloseEnough,
  parseFlexibleNumber,
} from '../../utils/dssCalculator';
import { EssayQuestion, RiskProblem } from '../../types';
import { useProgress } from '../../context/ProgressContext';

interface MockExamPageProps {
  onJumpToTheoryChapter: (chapter: number) => void;
}

function sampleEssayExamQuestions(): EssayQuestion[] {
  // Pick 3 essay questions from distinct chapters (e.g. Ch1/2, Ch3/4, Ch5/6)
  const groups = [
    ESSAY_QUESTIONS.filter((q) => q.chapter === 1 || q.chapter === 2),
    ESSAY_QUESTIONS.filter((q) => q.chapter === 3 || q.chapter === 4),
    ESSAY_QUESTIONS.filter((q) => q.chapter === 5 || q.chapter === 6),
  ];
  return groups.map((g) => g[Math.floor(Math.random() * g.length)]);
}

export const MockExamPage: React.FC<MockExamPageProps> = ({
  onJumpToTheoryChapter,
}) => {
  const { state, addMockRecord } = useProgress();
  const [durationMin, setDurationMin] = useState(60);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedRecord, setSavedRecord] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [startTimeMs, setStartTimeMs] = useState(0);

  // Part I: 3 Written Essay Theory Questions (5.0 pts total)
  const [essays, setEssays] = useState<EssayQuestion[]>([]);
  const [essayDrafts, setEssayDrafts] = useState<Record<string, string>>({});
  const [essayRubricChecks, setEssayRubricChecks] = useState<Record<string, string[]>>({});

  // Part II: 1 DSS Risk Calculation Problem (3.0 pts total)
  const [dssProblem, setDssProblem] = useState<RiskProblem | null>(null);
  const [dssMaxEmv, setDssMaxEmv] = useState('');
  const [dssMinEol, setDssMinEol] = useState('');
  const [dssEvpi, setDssEvpi] = useState('');
  const [dssBuy, setDssBuy] = useState('');

  // Part III: 2 Written DFD Rule Explanation Questions (2.0 pts total)
  const [dfdBugs, setDfdBugs] = useState(DFD_BUG_SCENARIOS.slice(0, 2));
  const [dfdDrafts, setDfdDrafts] = useState<Record<string, string>>({});
  const [dfdSelfPass, setDfdSelfPass] = useState<Record<string, boolean>>({});

  const dssExpected = useMemo(() => {
    if (!dssProblem) return null;
    return calculateRiskDSS(
      dssProblem.payoffs,
      dssProblem.probabilities,
      dssProblem.infoPrice
    );
  }, [dssProblem]);

  const startExam = () => {
    const pickedEssays = sampleEssayExamQuestions();
    const dss = generateRandomRiskProblem();
    const bugs = [...DFD_BUG_SCENARIOS].sort(() => Math.random() - 0.5).slice(0, 2);

    setEssays(pickedEssays);
    setEssayDrafts({});
    setEssayRubricChecks({});
    setDssProblem(dss);
    setDssMaxEmv('');
    setDssMinEol('');
    setDssEvpi('');
    setDssBuy('');
    setDfdBugs(bugs);
    setDfdDrafts({});
    setDfdSelfPass({});
    setSecondsLeft(durationMin * 60);
    setStartTimeMs(Date.now());
    setSubmitted(false);
    setSavedRecord(false);
    setStarted(true);
  };

  const handleSubmit = () => {
    if (submitted) return;
    // Auto-detect matching keywords in essay drafts to pre-check rubric items
    const initialChecks: Record<string, string[]> = {};
    essays.forEach((eq) => {
      const text = (essayDrafts[eq.id] ?? '').toLowerCase();
      initialChecks[eq.id] = text.trim()
        ? eq.rubric
            .filter((r) => r.keywords.some((kw) => text.includes(kw.toLowerCase())))
            .map((r) => r.id)
        : [];
    });
    setEssayRubricChecks(initialChecks);

    // Auto-detect rough pass on DFD written explanation if user wrote text
    const initialDfdPass: Record<string, boolean> = {};
    dfdBugs.forEach((b) => {
      const text = (dfdDrafts[b.id] ?? '').toLowerCase();
      initialDfdPass[b.id] =
        text.includes('không được nối') ||
        text.includes('cấm') ||
        text.includes('tiến trình') ||
        text.includes('kho dữ liệu') ||
        text.includes('luồng ra');
    });
    setDfdSelfPass(initialDfdPass);

    setSubmitted(true);
  };

  useEffect(() => {
    if (!started || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted]);

  useEffect(() => {
    if (started && !submitted && secondsLeft === 0) handleSubmit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const formatTime = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  // Score calculation (live as user adjusts self-grading rubric after submission)
  const totalRubrics = essays.reduce((s, e) => s + e.rubric.length, 0);
  const checkedRubricsCount = essays.reduce(
    (s, e) => s + (essayRubricChecks[e.id]?.length ?? 0),
    0
  );
  const essayScore = totalRubrics > 0 ? (checkedRubricsCount / totalRubrics) * 5.0 : 0;

  const emvOk =
    dssExpected &&
    parseFlexibleNumber(dssMaxEmv) !== null &&
    isCloseEnough(parseFlexibleNumber(dssMaxEmv)!, dssExpected.maxEmv, 0.5);
  const eolOk =
    dssExpected &&
    parseFlexibleNumber(dssMinEol) !== null &&
    isCloseEnough(parseFlexibleNumber(dssMinEol)!, dssExpected.minEol, 0.5);
  const evpiOk =
    dssExpected &&
    parseFlexibleNumber(dssEvpi) !== null &&
    isCloseEnough(parseFlexibleNumber(dssEvpi)!, dssExpected.evpi, 0.5);
  const buyOk =
    dssExpected &&
    dssBuy !== '' &&
    (dssBuy === 'buy') === Boolean(dssExpected.shouldBuyInfo);
  const dssScore = (emvOk ? 1.0 : 0) + (eolOk ? 1.0 : 0) + (evpiOk ? 0.5 : 0) + (buyOk ? 0.5 : 0);

  const dfdPassedCount = dfdBugs.filter((b) => dfdSelfPass[b.id]).length;
  const dfdScore = (dfdPassedCount / Math.max(1, dfdBugs.length)) * 2.0;

  const totalScore = Math.round((essayScore + dssScore + dfdScore) * 100) / 100;

  const handleSaveScore = () => {
    if (savedRecord) return;
    addMockRecord({
      id: `mock-${Date.now()}`,
      date: new Date().toLocaleString('vi-VN'),
      scoreOutOf10: totalScore,
      essayScore: Math.round(essayScore * 100) / 100,
      dssScore,
      dfdScore,
      durationSec: Math.round((Date.now() - startTimeMs) / 1000),
    });
    setSavedRecord(true);
  };

  // ==================== START SCREEN ====================
  if (!started) {
    return (
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-700 dark:bg-rose-900/50 dark:text-rose-300">
            <Timer className="h-3.5 w-3.5" />
            THI THỬ TỰ LUẬN BẤM GIỜ (MOCK EXAM)
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Đề Thi Tự Luận Tổng Hợp (Lý thuyết + Bài tập DSS + DFD)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Mô phỏng đúng cấu trúc đề thi tự luận cuối kỳ: viết bài lý thuyết (tự quét từ khóa &amp; chấm theo thang ý), giải toán DSS và phân tích luật vàng DFD.
          </p>
        </div>

        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
              <div className="font-bold text-blue-700 dark:text-blue-300">Phần I · 5,0 điểm</div>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                3 câu hỏi Tự luận Lý thuyết bốc ngẫu nhiên từ 3 cụm chương (Ch.1–2, Ch.3–4, Ch.5–6).
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/20">
              <div className="font-bold text-indigo-700 dark:text-indigo-300">Phần II · 3,0 điểm</div>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                1 bài tập tự luận tính toán DSS (MaxEMV, MinEOL, EVPI &amp; mua thông tin) chấm tự động.
              </p>
            </div>
            <div className="rounded-2xl border border-violet-200 bg-violet-50/50 p-4 dark:border-violet-900/50 dark:bg-violet-950/20">
              <div className="font-bold text-violet-700 dark:text-violet-300">Phần III · 2,0 điểm</div>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                2 câu tự luận giải thích lỗi sai &amp; nguyên tắc vẽ DFD (Chương 5).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-600 dark:text-slate-300">Thời gian làm bài:</span>
              {[45, 60, 90].map((m) => (
                <button
                  key={m}
                  onClick={() => setDurationMin(m)}
                  className={`rounded-xl px-3.5 py-1.5 font-bold transition ${
                    durationMin === m
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {m} phút
                </button>
              ))}
            </div>

            <button
              onClick={startExam}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500"
            >
              <Play className="h-4 w-4" />
              Bắt đầu tính giờ thi tự luận
            </button>
          </div>
        </div>

        {state.mockHistory.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-amber-500" />
              Lịch sử thi thử tự luận
            </h3>
            <div className="mt-3 divide-y divide-slate-100 text-xs dark:divide-slate-800">
              {state.mockHistory.map((m) => (
                <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span className="text-slate-500">{m.date}</span>
                  <div className="flex items-center gap-4 font-mono">
                    <span>Tự luận: {m.essayScore}/5</span>
                    <span>DSS: {m.dssScore}/3</span>
                    <span>DFD: {m.dfdScore}/2</span>
                    <span className="rounded-lg bg-emerald-100 px-2 py-0.5 font-bold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                      {m.scoreOutOf10.toFixed(2)} / 10
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sticky Exam Bar */}
      <div className="sticky top-18 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-5 py-3 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex items-center gap-3">
          <Clock className={`h-5 w-5 ${secondsLeft < 300 ? 'text-rose-600' : 'text-blue-600'}`} />
          <span className="font-mono text-lg font-extrabold text-slate-900 dark:text-white">
            {formatTime(secondsLeft)}
          </span>
          <span className="text-xs text-slate-500">
            Đề tự luận 3 phần · Thang điểm 10
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <CheckCircle2 className="h-4 w-4" />
              Nộp bài &amp; Mở đáp án chấm điểm
            </button>
          ) : (
            <>
              <button
                onClick={handleSaveScore}
                disabled={savedRecord}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 disabled:opacity-50"
              >
                {savedRecord ? '✓ Đã lưu điểm' : 'Lưu điểm vào lịch sử'}
              </button>
              <button
                onClick={startExam}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
              >
                <RotateCcw className="h-4 w-4" />
                Thi đề mới
              </button>
            </>
          )}
        </div>
      </div>

      {/* Summary Banner after submission */}
      {submitted && (
        <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-blue-50 p-6 dark:border-emerald-900/50 dark:from-emerald-950/30 dark:to-blue-950/30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
                ĐIỂM TỰ CHẤM &amp; CHẤM TỰ ĐỘNG (Cập nhật trực tiếp khi bạn tích checklist)
              </div>
              <div className="mt-1 font-mono text-4xl font-extrabold text-slate-900 dark:text-white">
                {totalScore.toFixed(2)} / 10,0
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Phần I Tự luận LT: <strong>{essayScore.toFixed(2)}/5,0</strong> · Phần II DSS: <strong>{dssScore.toFixed(2)}/3,0</strong> · Phần III DFD: <strong>{dfdScore.toFixed(2)}/2,0</strong>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {essays.map((e) => (
                <button
                  key={e.id}
                  onClick={() => onJumpToTheoryChapter(e.chapter)}
                  className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 dark:border-blue-900 dark:bg-slate-900 dark:text-blue-300"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Ôn Chương {e.chapter}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PART 1: 3 WRITTEN ESSAY THEORY QUESTIONS */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Phần I. Tự luận Lý thuyết (3 câu — 5,0 điểm)
        </h2>
        {essays.map((eq, idx) => {
          const checkedList = essayRubricChecks[eq.id] ?? [];
          return (
            <div
              key={eq.id}
              className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                  Câu {idx + 1} · Chương {eq.chapter}
                </span>
                <span className="text-xs font-semibold text-slate-500">{eq.title}</span>
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{eq.prompt}</p>

              <textarea
                rows={5}
                disabled={submitted}
                value={essayDrafts[eq.id] ?? ''}
                onChange={(e) => setEssayDrafts((p) => ({ ...p, [eq.id]: e.target.value }))}
                placeholder="Trình bày câu trả lời tự luận của bạn (hoặc viết ra giấy rồi đối chiếu đáp án sau khi nộp)..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/60 p-3.5 text-sm outline-none focus:border-blue-500 focus:bg-white disabled:opacity-75 dark:border-slate-700 dark:bg-slate-950"
              />

              {submitted && (
                <div className="space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs leading-relaxed dark:border-emerald-900/50 dark:bg-emerald-950/20">
                    <div className="mb-1.5 font-bold uppercase text-emerald-700 dark:text-emerald-400">
                      Đáp án chuẩn trình bày
                    </div>
                    {eq.modelAnswer.map((line, i) => (
                      <p key={i} className="mt-1 text-slate-800 dark:text-slate-200">{line}</p>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                      Tự tích các ý bạn đã viết đúng ({checkedList.length}/{eq.rubric.length} ý):
                    </div>
                    {eq.rubric.map((r) => {
                      const isChecked = checkedList.includes(r.id);
                      return (
                        <label
                          key={r.id}
                          className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs dark:border-slate-800"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              setEssayRubricChecks((prev) => {
                                const cur = prev[eq.id] ?? [];
                                const next = cur.includes(r.id)
                                  ? cur.filter((x) => x !== r.id)
                                  : [...cur, r.id];
                                return { ...prev, [eq.id]: next };
                              });
                            }}
                            className="mt-0.5 accent-emerald-600"
                          />
                          <span>{r.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* PART 2: DSS RISK PROBLEM */}
      {dssProblem && dssExpected && (
        <section className="space-y-4 rounded-2xl border border-indigo-200 bg-white p-5 dark:border-indigo-900/50 dark:bg-slate-900">
          <h2 className="text-lg font-extrabold text-indigo-700 dark:text-indigo-400">
            Phần II. Bài tập tự luận tính toán DSS (3,0 điểm — Chấm tự động)
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300">{dssProblem.scenario}</p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="border border-slate-200 px-3 py-2 text-left dark:border-slate-700">Phương án</th>
                  {dssProblem.states.map((st, j) => (
                    <th key={j} className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">{st}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-mono">
                {dssProblem.alternatives.map((alt, i) => (
                  <tr key={i}>
                    <td className="border border-slate-200 px-3 py-2 font-sans font-medium dark:border-slate-700">{alt}</td>
                    {dssProblem.payoffs[i].map((v, j) => (
                      <td key={j} className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">
                        {formatVnNumber(v)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-slate-50 font-bold dark:bg-slate-800/60">
                  <td className="border border-slate-200 px-3 py-2 font-sans dark:border-slate-700">Xác suất P(S<sub>j</sub>)</td>
                  {dssProblem.probabilities.map((p, j) => (
                    <td key={j} className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">
                      {formatVnNumber(p)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="font-bold">MaxEMV ({dssProblem.unit})</label>
              <input
                disabled={submitted}
                value={dssMaxEmv}
                onChange={(e) => setDssMaxEmv(e.target.value)}
                placeholder="Nhập số..."
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-950"
              />
              {submitted && (
                <div className={`mt-1 font-mono font-bold ${emvOk ? 'text-emerald-600' : 'text-rose-600'}`}>
                  Đáp án: {formatVnNumber(dssExpected.maxEmv)} ({dssProblem.alternatives[dssExpected.bestEmvIndex]})
                </div>
              )}
            </div>

            <div>
              <label className="font-bold">MinEOL ({dssProblem.unit})</label>
              <input
                disabled={submitted}
                value={dssMinEol}
                onChange={(e) => setDssMinEol(e.target.value)}
                placeholder="Nhập số..."
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-950"
              />
              {submitted && (
                <div className={`mt-1 font-mono font-bold ${eolOk ? 'text-emerald-600' : 'text-rose-600'}`}>
                  Đáp án: {formatVnNumber(dssExpected.minEol)}
                </div>
              )}
            </div>

            <div>
              <label className="font-bold">EVPI ({dssProblem.unit})</label>
              <input
                disabled={submitted}
                value={dssEvpi}
                onChange={(e) => setDssEvpi(e.target.value)}
                placeholder="Nhập số..."
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-950"
              />
              {submitted && (
                <div className={`mt-1 font-mono font-bold ${evpiOk ? 'text-emerald-600' : 'text-rose-600'}`}>
                  Đáp án: {formatVnNumber(dssExpected.evpi)}
                </div>
              )}
            </div>

            <div>
              <label className="font-bold">Mua TT giá {formatVnNumber(dssProblem.infoPrice ?? 0)}?</label>
              <select
                disabled={submitted}
                value={dssBuy}
                onChange={(e) => setDssBuy(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="">-- Chọn --</option>
                <option value="buy">Nên mua (≤ EVPI)</option>
                <option value="nobuy">Không nên mua (Đắt)</option>
              </select>
              {submitted && (
                <div className={`mt-1 font-bold ${buyOk ? 'text-emerald-600' : 'text-rose-600'}`}>
                  Đúng: {dssExpected.shouldBuyInfo ? 'Nên mua' : 'Không nên mua'}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* PART 3: WRITTEN DFD RULE QUESTIONS */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-violet-700 dark:text-violet-400">
          Phần III. Tự luận Luật vàng &amp; Nguyên tắc vẽ DFD (2 câu — 2,0 điểm)
        </h2>
        {dfdBugs.map((bug, i) => (
          <div
            key={bug.id}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-xs font-bold text-violet-600">{bug.title} ({bug.level})</div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              Câu DFD {i + 1}: {bug.question}
            </p>
            <textarea
              rows={3}
              disabled={submitted}
              value={dfdDrafts[bug.id] ?? ''}
              onChange={(e) => setDfdDrafts((p) => ({ ...p, [bug.id]: e.target.value }))}
              placeholder="Viết giải thích nguyên tắc DFD bị vi phạm và cách sửa đúng..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50/60 p-3 text-sm outline-none focus:border-violet-500 focus:bg-white disabled:opacity-75 dark:border-slate-700 dark:bg-slate-950"
            />
            {submitted && (
              <div className="space-y-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                <div className="rounded-xl bg-violet-50/70 p-3 text-slate-800 dark:bg-violet-950/30 dark:text-slate-200">
                  <strong>Đáp án chuẩn:</strong> {bug.explanation}
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-400">
                  <input
                    type="checkbox"
                    checked={Boolean(dfdSelfPass[bug.id])}
                    onChange={(e) => setDfdSelfPass((p) => ({ ...p, [bug.id]: e.target.checked }))}
                    className="accent-emerald-600"
                  />
                  Tự chấm đạt câu này (+1,0 điểm)
                </label>
              </div>
            )}
          </div>
        ))}
      </section>

      {!submitted && (
        <div className="flex justify-center pt-2">
          <button
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-500"
          >
            <CheckCircle2 className="h-5 w-5" />
            Nộp bài &amp; Mở đáp án chấm điểm
          </button>
        </div>
      )}
    </div>
  );
};
