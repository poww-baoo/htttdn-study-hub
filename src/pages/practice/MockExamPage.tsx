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
import { QUIZ_QUESTIONS } from '../../data/practice/quizData';
import { DFD_BUG_SCENARIOS } from '../../data/practice/dfdDrillsData';
import { generateRandomRiskProblem } from '../../utils/dssGenerator';
import {
  calculateRiskDSS,
  formatVnNumber,
  isCloseEnough,
  parseFlexibleNumber,
} from '../../utils/dssCalculator';
import { QuizQuestion, RiskProblem } from '../../types';
import { useProgress } from '../../context/ProgressContext';

interface MockExamPageProps {
  onJumpToTheoryChapter: (chapter: number) => void;
}

function samplePerChapter(perChapter = 3): QuizQuestion[] {
  const result: QuizQuestion[] = [];
  for (let ch = 1; ch <= 6; ch++) {
    const list = [...QUIZ_QUESTIONS.filter((q) => q.chapter === ch)].sort(
      () => Math.random() - 0.5
    );
    result.push(...list.slice(0, perChapter));
  }
  return result;
}

export const MockExamPage: React.FC<MockExamPageProps> = ({
  onJumpToTheoryChapter,
}) => {
  const { state, addMockRecord } = useProgress();
  const [durationMin, setDurationMin] = useState(45);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);
  const [startTimeMs, setStartTimeMs] = useState(0);

  // Exam payload
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [quizAns, setQuizAns] = useState<Record<string, number>>({});

  const [dssProblem, setDssProblem] = useState<RiskProblem | null>(null);
  const [dssMaxEmv, setDssMaxEmv] = useState('');
  const [dssMinEol, setDssMinEol] = useState('');
  const [dssEvpi, setDssEvpi] = useState('');
  const [dssBuy, setDssBuy] = useState('');

  const [dfdBugs, setDfdBugs] = useState(DFD_BUG_SCENARIOS.slice(0, 2));
  const [dfdAns, setDfdAns] = useState<Record<string, number>>({});

  const dssExpected = useMemo(() => {
    if (!dssProblem) return null;
    return calculateRiskDSS(
      dssProblem.payoffs,
      dssProblem.probabilities,
      dssProblem.infoPrice
    );
  }, [dssProblem]);

  const startExam = () => {
    const qList = samplePerChapter(3); // 18 questions across 6 chapters
    const dss = generateRandomRiskProblem();
    const bugs = [...DFD_BUG_SCENARIOS].sort(() => Math.random() - 0.5).slice(0, 2);

    setQuestions(qList);
    setQuizAns({});
    setDssProblem(dss);
    setDssMaxEmv('');
    setDssMinEol('');
    setDssEvpi('');
    setDssBuy('');
    setDfdBugs(bugs);
    setDfdAns({});
    setSecondsLeft(durationMin * 60);
    setStartTimeMs(Date.now());
    setSubmitted(false);
    setStarted(true);
  };

  const handleSubmit = () => {
    if (submitted || !dssExpected) return;
    setSubmitted(true);

    const quizCorrect = questions.filter((q) => quizAns[q.id] === q.correctIndex).length;
    const quizScore = (quizCorrect / questions.length) * 6;

    let dssPts = 0;
    const emvNum = parseFlexibleNumber(dssMaxEmv);
    const eolNum = parseFlexibleNumber(dssMinEol);
    const evpiNum = parseFlexibleNumber(dssEvpi);
    if (emvNum !== null && isCloseEnough(emvNum, dssExpected.maxEmv, 0.5)) dssPts += 0.75;
    if (eolNum !== null && isCloseEnough(eolNum, dssExpected.minEol, 0.5)) dssPts += 0.75;
    if (evpiNum !== null && isCloseEnough(evpiNum, dssExpected.evpi, 0.5)) dssPts += 0.5;
    if (dssBuy !== '' && (dssBuy === 'buy') === Boolean(dssExpected.shouldBuyInfo)) dssPts += 0.5;

    const dfdCorrect = dfdBugs.filter((b) => dfdAns[b.id] === b.correctReasonIndex).length;
    const dfdScore = (dfdCorrect / dfdBugs.length) * 1.5;

    const total10 = Math.round((quizScore + dssPts + dfdScore) * 100) / 100;
    const elapsedSec = Math.round((Date.now() - startTimeMs) / 1000);

    addMockRecord({
      id: `mock-${Date.now()}`,
      date: new Date().toLocaleString('vi-VN'),
      scoreOutOf10: total10,
      quizCorrect,
      quizTotal: questions.length,
      dssScore: dssPts,
      dfdScore,
      durationSec: elapsedSec,
    });
  };

  useEffect(() => {
    if (!started || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted]);

  useEffect(() => {
    if (started && !submitted && secondsLeft === 0) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ==================== START SCREEN ====================
  if (!started) {
    return (
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-700 dark:bg-rose-900/50 dark:text-rose-300">
            <Timer className="h-3.5 w-3.5" />
            THI THỬ TỔNG HỢP BẤM GIỜ (MOCK EXAM)
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Đề Thi Mô Phỏng Tổng Hợp Chương 1 – Chương 6
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Cấu trúc chấm thang điểm 10 bám sát đề thi cuối kỳ môn Hệ Thống Thông Tin Doanh Nghiệp.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
              <div className="font-bold text-blue-700 dark:text-blue-300">Phần I · 6,0 điểm</div>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                18 câu trắc nghiệm lý thuyết rải đều 6 chương (3 câu mỗi chương).
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/20">
              <div className="font-bold text-indigo-700 dark:text-indigo-300">Phần II · 2,5 điểm</div>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                1 bài tập tự luận tính toán DSS (MaxEMV, MinEOL, EVPI &amp; mua thông tin) sinh số liệu mới.
              </p>
            </div>
            <div className="rounded-2xl border border-violet-200 bg-violet-50/50 p-4 dark:border-violet-900/50 dark:bg-violet-950/20">
              <div className="font-bold text-violet-700 dark:text-violet-300">Phần III · 1,5 điểm</div>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                2 câu xử lý tình huống &amp; bắt lỗi luật vàng DFD (Chương 5).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-600 dark:text-slate-300">Thời gian làm bài:</span>
              {[30, 45, 60].map((m) => (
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
              Bắt đầu tính giờ thi
            </button>
          </div>
        </div>

        {state.mockHistory.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-amber-500" />
              Lịch sử thi thử
            </h3>
            <div className="mt-3 divide-y divide-slate-100 text-xs dark:divide-slate-800">
              {state.mockHistory.map((m) => (
                <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span className="text-slate-500">{m.date}</span>
                  <div className="flex items-center gap-4 font-mono">
                    <span>Quiz: {m.quizCorrect}/{m.quizTotal}</span>
                    <span>DSS: {m.dssScore}/2.5</span>
                    <span>DFD: {m.dfdScore}/1.5</span>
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

  // Compute live breakdown when submitted
  const quizCorrect = questions.filter((q) => quizAns[q.id] === q.correctIndex).length;
  const quizScore = (quizCorrect / Math.max(1, questions.length)) * 6;
  const emvOk = dssExpected && parseFlexibleNumber(dssMaxEmv) !== null && isCloseEnough(parseFlexibleNumber(dssMaxEmv)!, dssExpected.maxEmv, 0.5);
  const eolOk = dssExpected && parseFlexibleNumber(dssMinEol) !== null && isCloseEnough(parseFlexibleNumber(dssMinEol)!, dssExpected.minEol, 0.5);
  const evpiOk = dssExpected && parseFlexibleNumber(dssEvpi) !== null && isCloseEnough(parseFlexibleNumber(dssEvpi)!, dssExpected.evpi, 0.5);
  const buyOk = dssExpected && dssBuy !== '' && (dssBuy === 'buy') === Boolean(dssExpected.shouldBuyInfo);
  const dssPts = (emvOk ? 0.75 : 0) + (eolOk ? 0.75 : 0) + (evpiOk ? 0.5 : 0) + (buyOk ? 0.5 : 0);
  const dfdCorrect = dfdBugs.filter((b) => dfdAns[b.id] === b.correctReasonIndex).length;
  const dfdPts = (dfdCorrect / dfdBugs.length) * 1.5;
  const totalScore = quizScore + dssPts + dfdPts;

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
            Đã trả lời Quiz: {Object.keys(quizAns).length}/{questions.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <CheckCircle2 className="h-4 w-4" />
              Nộp bài &amp; Chấm điểm
            </button>
          ) : (
            <button
              onClick={startExam}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
            >
              <RotateCcw className="h-4 w-4" />
              Thi đề mới
            </button>
          )}
        </div>
      </div>

      {/* Summary Banner after submission */}
      {submitted && (
        <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-blue-50 p-6 dark:border-emerald-900/50 dark:from-emerald-950/30 dark:to-blue-950/30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
                KẾT QUẢ THI THỬ TỔNG HỢP
              </div>
              <div className="mt-1 font-mono text-4xl font-extrabold text-slate-900 dark:text-white">
                {totalScore.toFixed(2)} / 10,0
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Phần I Trắc nghiệm: <strong>{quizScore.toFixed(2)}/6,0</strong> ({quizCorrect}/{questions.length}) · Phần II DSS: <strong>{dssPts.toFixed(2)}/2,5</strong> · Phần III DFD: <strong>{dfdPts.toFixed(2)}/1,5</strong>
              </div>
            </div>

            {/* Per-chapter accuracy */}
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {[1, 2, 3, 4, 5, 6].map((ch) => {
                const chQs = questions.filter((q) => q.chapter === ch);
                const ok = chQs.filter((q) => quizAns[q.id] === q.correctIndex).length;
                const weak = ok < chQs.length;
                return (
                  <button
                    key={ch}
                    onClick={() => onJumpToTheoryChapter(ch)}
                    title="Nhấn để ôn lại lý thuyết chương này"
                    className={`rounded-xl border p-2 text-center text-xs transition hover:scale-105 ${
                      weak
                        ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                    }`}
                  >
                    <div className="font-bold">Ch.{ch}</div>
                    <div className="font-mono text-[11px]">{ok}/{chQs.length}</div>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
            <BookOpen className="h-3.5 w-3.5" />
            Mẹo: Nhấn vào ô Chương màu đỏ ở trên để mở lại đúng phần lý thuyết cần ôn bù.
          </div>
        </div>
      )}

      {/* PART 1: 18 QUIZ QUESTIONS */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Phần I. Trắc nghiệm Lý thuyết (18 câu — 6,0 điểm)
        </h2>
        {questions.map((q, idx) => (
          <div
            key={q.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Câu {idx + 1} <span className="text-xs font-normal text-blue-600">(Chương {q.chapter})</span>: {q.question}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const selected = quizAns[q.id] === oi;
                let cls = selected
                  ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900 dark:bg-blue-950/50 dark:text-blue-200'
                  : 'border-slate-200 hover:border-blue-300 dark:border-slate-700';
                if (submitted) {
                  if (oi === q.correctIndex) {
                    cls = 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                  } else if (selected) {
                    cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                  }
                }
                return (
                  <button
                    key={oi}
                    disabled={submitted}
                    onClick={() => setQuizAns((p) => ({ ...p, [q.id]: oi }))}
                    className={`rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                  >
                    <strong>{String.fromCharCode(65 + oi)}.</strong> {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                <strong>Giải thích:</strong> {q.explanation}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* PART 2: DSS RISK PROBLEM */}
      {dssProblem && dssExpected && (
        <section className="space-y-4 rounded-2xl border border-indigo-200 bg-white p-5 dark:border-indigo-900/50 dark:bg-slate-900">
          <h2 className="text-lg font-extrabold text-indigo-700 dark:text-indigo-400">
            Phần II. Bài tập tính toán DSS (2,5 điểm)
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

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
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

      {/* PART 3: DFD RULE CHECKS */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-violet-700 dark:text-violet-400">
          Phần III. Kiểm tra Luật vàng &amp; Phân tích DFD (2 câu — 1,5 điểm)
        </h2>
        {dfdBugs.map((bug, i) => (
          <div
            key={bug.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-xs font-bold text-violet-600">{bug.title} ({bug.level})</div>
            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
              Câu DFD {i + 1}: {bug.question}
            </p>
            <div className="mt-3 space-y-2">
              {bug.reasonOptions.map((opt, oi) => {
                const selected = dfdAns[bug.id] === oi;
                let cls = selected
                  ? 'border-violet-600 bg-violet-50 font-semibold text-violet-900 dark:bg-violet-950/50 dark:text-violet-200'
                  : 'border-slate-200 hover:border-violet-300 dark:border-slate-700';
                if (submitted) {
                  if (oi === bug.correctReasonIndex) {
                    cls = 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                  } else if (selected) {
                    cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                  }
                }
                return (
                  <button
                    key={oi}
                    disabled={submitted}
                    onClick={() => setDfdAns((p) => ({ ...p, [bug.id]: oi }))}
                    className={`block w-full rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                  >
                    <strong>{String.fromCharCode(65 + oi)}.</strong> {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                <strong>Giải thích:</strong> {bug.explanation}
              </p>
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
            Hoàn thành &amp; Nộp bài thi
          </button>
        </div>
      )}
    </div>
  );
};
