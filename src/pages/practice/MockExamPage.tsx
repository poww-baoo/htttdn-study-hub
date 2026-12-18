import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Play, RotateCcw } from 'lucide-react';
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
    setQuestions(samplePerChapter(3));
    setQuizAns({});
    setDssProblem(generateRandomRiskProblem());
    setDssMaxEmv('');
    setDssMinEol('');
    setDssEvpi('');
    setDssBuy('');
    setDfdBugs([...DFD_BUG_SCENARIOS].sort(() => Math.random() - 0.5).slice(0, 2));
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

    addMockRecord({
      id: `mock-${Date.now()}`,
      date: new Date().toLocaleString('vi-VN'),
      scoreOutOf10: Math.round((quizScore + dssPts + dfdScore) * 100) / 100,
      quizCorrect,
      quizTotal: questions.length,
      dssScore: dssPts,
      dfdScore,
      durationSec: Math.round((Date.now() - startTimeMs) / 1000),
    });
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

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            Thi thử tổng hợp bấm giờ
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Đề thang 10 gồm 3 phần: 18 câu trắc nghiệm (6đ) · 1 bài tính toán DSS (2,5đ) · 2 câu DFD (1,5đ).
          </p>
        </div>

        <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="mr-1 text-zinc-500">Thời gian:</span>
              {[30, 45, 60].map((m) => (
                <button
                  key={m}
                  onClick={() => setDurationMin(m)}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${
                    durationMin === m
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {m} phút
                </button>
              ))}
            </div>

            <button
              onClick={startExam}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
            >
              <Play className="h-3.5 w-3.5" />
              Bắt đầu làm bài
            </button>
          </div>
        </div>

        {state.mockHistory.length > 0 && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="text-xs font-semibold text-zinc-500">Lịch sử thi thử</div>
            <div className="mt-2 divide-y divide-zinc-100 text-xs dark:divide-zinc-800">
              {state.mockHistory.map((m) => (
                <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span className="text-zinc-500">{m.date}</span>
                  <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    {m.scoreOutOf10.toFixed(2)} / 10
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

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
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Minimal Sticky Timer Bar */}
      <div className="sticky top-16 z-30 flex items-center justify-between rounded-xl border border-zinc-200 bg-white/95 px-4 py-2.5 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/95">
        <div className="flex items-center gap-2.5 text-sm">
          <Clock className={`h-4 w-4 ${secondsLeft < 300 ? 'text-rose-600' : 'text-zinc-500'}`} />
          <span className="font-mono font-bold text-zinc-900 dark:text-zinc-50">
            {formatTime(secondsLeft)}
          </span>
          <span className="text-xs text-zinc-400">
            · Quiz {Object.keys(quizAns).length}/{questions.length}
          </span>
        </div>

        {!submitted ? (
          <button
            onClick={handleSubmit}
            className="rounded-lg bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
          >
            Nộp bài
          </button>
        ) : (
          <button
            onClick={startExam}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Đề mới
          </button>
        )}
      </div>

      {submitted && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-zinc-400">Tổng điểm</div>
              <div className="mt-1 font-mono text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {totalScore.toFixed(2)} / 10
              </div>
              <div className="mt-1 text-xs text-zinc-500">
                Quiz {quizScore.toFixed(2)}/6 · DSS {dssPts.toFixed(2)}/2,5 · DFD {dfdPts.toFixed(2)}/1,5
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[1, 2, 3, 4, 5, 6].map((ch) => {
                const chQs = questions.filter((q) => q.chapter === ch);
                const ok = chQs.filter((q) => quizAns[q.id] === q.correctIndex).length;
                const weak = ok < chQs.length;
                return (
                  <button
                    key={ch}
                    onClick={() => onJumpToTheoryChapter(ch)}
                    className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs ${
                      weak
                        ? 'border-rose-300 text-rose-600 dark:border-rose-900 dark:text-rose-400'
                        : 'border-emerald-300 text-emerald-700 dark:border-emerald-900 dark:text-emerald-400'
                    }`}
                  >
                    Ch.{ch}: {ok}/{chQs.length}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Part 1 */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
          Phần I · 18 câu Trắc nghiệm (6,0 điểm)
        </h2>
        {questions.map((q, idx) => (
          <div
            key={q.id}
            className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              <strong>Câu {idx + 1}</strong> <span className="text-xs text-zinc-400">(Ch.{q.chapter})</span>: {q.question}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const selected = quizAns[q.id] === oi;
                let cls = selected
                  ? 'border-zinc-900 bg-zinc-100 font-medium dark:border-zinc-100 dark:bg-zinc-800'
                  : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800';
                if (submitted) {
                  if (oi === q.correctIndex) cls = 'border-emerald-500 bg-emerald-50/70 font-semibold dark:bg-emerald-950/40';
                  else if (selected) cls = 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40';
                }
                return (
                  <button
                    key={oi}
                    disabled={submitted}
                    onClick={() => setQuizAns((p) => ({ ...p, [q.id]: oi }))}
                    className={`rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                  >
                    {String.fromCharCode(65 + oi)}. {opt}
                  </button>
                );
              })}
            </div>
            {submitted && <p className="mt-2 text-xs text-zinc-500">{q.explanation}</p>}
          </div>
        ))}
      </section>

      {/* Part 2 */}
      {dssProblem && dssExpected && (
        <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
            Phần II · Tính toán DSS (2,5 điểm)
          </h2>
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{dssProblem.scenario}</p>

          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-xs">
              <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60">
                <tr>
                  <th className="px-3 py-2 text-left">Phương án</th>
                  {dssProblem.states.map((st, j) => (
                    <th key={j} className="px-3 py-2 text-right">{st}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/80 font-mono dark:divide-zinc-800">
                {dssProblem.alternatives.map((alt, i) => (
                  <tr key={i}>
                    <td className="px-3 py-2 font-sans">{alt}</td>
                    {dssProblem.payoffs[i].map((v, j) => (
                      <td key={j} className="px-3 py-2 text-right">{formatVnNumber(v)}</td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-zinc-50 font-semibold dark:bg-zinc-950/60">
                  <td className="px-3 py-2 font-sans">Xác suất P(S<sub>j</sub>)</td>
                  {dssProblem.probabilities.map((p, j) => (
                    <td key={j} className="px-3 py-2 text-right">{formatVnNumber(p)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            <div>
              <label className="text-zinc-500">MaxEMV ({dssProblem.unit})</label>
              <input disabled={submitted} value={dssMaxEmv} onChange={(e) => setDssMaxEmv(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 font-mono dark:border-zinc-700 dark:bg-zinc-950" />
              {submitted && <div className={`mt-1 font-mono ${emvOk ? 'text-emerald-600' : 'text-rose-600'}`}>Đáp án: {formatVnNumber(dssExpected.maxEmv)}</div>}
            </div>
            <div>
              <label className="text-zinc-500">MinEOL ({dssProblem.unit})</label>
              <input disabled={submitted} value={dssMinEol} onChange={(e) => setDssMinEol(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 font-mono dark:border-zinc-700 dark:bg-zinc-950" />
              {submitted && <div className={`mt-1 font-mono ${eolOk ? 'text-emerald-600' : 'text-rose-600'}`}>Đáp án: {formatVnNumber(dssExpected.minEol)}</div>}
            </div>
            <div>
              <label className="text-zinc-500">EVPI ({dssProblem.unit})</label>
              <input disabled={submitted} value={dssEvpi} onChange={(e) => setDssEvpi(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 font-mono dark:border-zinc-700 dark:bg-zinc-950" />
              {submitted && <div className={`mt-1 font-mono ${evpiOk ? 'text-emerald-600' : 'text-rose-600'}`}>Đáp án: {formatVnNumber(dssExpected.evpi)}</div>}
            </div>
            <div>
              <label className="text-zinc-500">Mua TT giá {formatVnNumber(dssProblem.infoPrice ?? 0)}?</label>
              <select disabled={submitted} value={dssBuy} onChange={(e) => setDssBuy(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950">
                <option value="">-- Chọn --</option>
                <option value="buy">Nên mua</option>
                <option value="nobuy">Không nên mua</option>
              </select>
              {submitted && <div className={`mt-1 ${buyOk ? 'text-emerald-600' : 'text-rose-600'}`}>{dssExpected.shouldBuyInfo ? 'Nên mua' : 'Không nên mua'}</div>}
            </div>
          </div>
        </section>
      )}

      {/* Part 3 */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
          Phần III · Luật vàng DFD (1,5 điểm)
        </h2>
        {dfdBugs.map((bug, i) => (
          <div key={bug.id} className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="text-xs text-zinc-400">{bug.title}</div>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Câu DFD {i + 1}: {bug.question}
            </p>
            <div className="mt-3 space-y-1.5">
              {bug.reasonOptions.map((opt, oi) => {
                const selected = dfdAns[bug.id] === oi;
                let cls = selected ? 'border-zinc-900 bg-zinc-100 font-medium dark:border-zinc-100 dark:bg-zinc-800' : 'border-zinc-200 dark:border-zinc-800';
                if (submitted) {
                  if (oi === bug.correctReasonIndex) cls = 'border-emerald-500 bg-emerald-50/70 font-semibold dark:bg-emerald-950/40';
                  else if (selected) cls = 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40';
                }
                return (
                  <button
                    key={oi}
                    disabled={submitted}
                    onClick={() => setDfdAns((p) => ({ ...p, [bug.id]: oi }))}
                    className={`block w-full rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                  >
                    {String.fromCharCode(65 + oi)}. {opt}
                  </button>
                );
              })}
            </div>
            {submitted && <p className="mt-2 text-xs text-zinc-500">{bug.explanation}</p>}
          </div>
        ))}
      </section>

      {!submitted && (
        <div className="flex justify-center pt-2">
          <button
            onClick={handleSubmit}
            className="rounded-xl bg-zinc-900 px-7 py-3 text-sm font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
          >
            Nộp bài &amp; Chấm điểm
          </button>
        </div>
      )}
    </div>
  );
};
