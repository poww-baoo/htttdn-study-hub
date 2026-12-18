import React, { useMemo, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  RefreshCw,
  Sparkles,
  Wrench,
  XCircle,
} from 'lucide-react';
import {
  calculateMfepDSS,
  calculateRiskDSS,
  calculateUncertaintyDSS,
  formatVnNumber,
  isCloseEnough,
  parseFlexibleNumber,
} from '../../utils/dssCalculator';
import {
  generateRandomMfepProblem,
  generateRandomRiskProblem,
  generateRandomUncertaintyProblem,
} from '../../utils/dssGenerator';
import {
  PRESET_MFEP_PROBLEMS,
  PRESET_RISK_PROBLEMS,
  PRESET_UNCERTAINTY_PROBLEMS,
} from '../../data/practice/dssProblems';
import { MfepProblem, RiskProblem, UncertaintyProblem } from '../../types';
import { useProgress } from '../../context/ProgressContext';

type LabTab = 'risk' | 'mfep' | 'uncertainty' | 'solver';

export const DssLabPage: React.FC = () => {
  const { markDssComplete } = useProgress();
  const [tab, setTab] = useState<LabTab>('risk');

  // ==================== 1. RISK STATE ====================
  const [riskProblem, setRiskProblem] = useState<RiskProblem>(PRESET_RISK_PROBLEMS[0]);
  const [riskInputs, setRiskInputs] = useState<Record<string, string>>({});
  const [riskBestAlt, setRiskBestAlt] = useState<string>('');
  const [riskBuyChoice, setRiskBuyChoice] = useState<string>('');
  const [riskGraded, setRiskGraded] = useState(false);
  const [showRiskSolution, setShowRiskSolution] = useState(false);

  const riskExpected = useMemo(
    () =>
      calculateRiskDSS(
        riskProblem.payoffs,
        riskProblem.probabilities,
        riskProblem.infoPrice
      ),
    [riskProblem]
  );

  const selectRiskProblem = (p: RiskProblem) => {
    setRiskProblem(p);
    setRiskInputs({});
    setRiskBestAlt('');
    setRiskBuyChoice('');
    setRiskGraded(false);
    setShowRiskSolution(false);
  };

  const checkRiskCell = (key: string, expectedVal: number): 'idle' | 'ok' | 'bad' => {
    if (!riskGraded) return 'idle';
    const parsed = parseFlexibleNumber(riskInputs[key] ?? '');
    if (parsed === null) return 'bad';
    return isCloseEnough(parsed, expectedVal, 0.05) ? 'ok' : 'bad';
  };

  const handleGradeRisk = () => {
    setRiskGraded(true);
    // Check if EMV and EOL are all correct to mark complete
    const allEmvOk = riskExpected.emv.every((v, i) => {
      const p = parseFlexibleNumber(riskInputs[`emv-${i}`] ?? '');
      return p !== null && isCloseEnough(p, v, 0.05);
    });
    const allEolOk = riskExpected.eol.every((v, i) => {
      const p = parseFlexibleNumber(riskInputs[`eol-${i}`] ?? '');
      return p !== null && isCloseEnough(p, v, 0.05);
    });
    if (allEmvOk && allEolOk) {
      markDssComplete(riskProblem.id);
    }
  };

  // ==================== 2. MFEP STATE ====================
  const [mfepProblem, setMfepProblem] = useState<MfepProblem>(PRESET_MFEP_PROBLEMS[0]);
  const [mfepInputs, setMfepInputs] = useState<Record<string, string>>({});
  const [mfepBestAlt, setMfepBestAlt] = useState<string>('');
  const [mfepGraded, setMfepGraded] = useState(false);
  const [showMfepSolution, setShowMfepSolution] = useState(false);

  const mfepExpected = useMemo(
    () => calculateMfepDSS(mfepProblem.criteria, mfepProblem.alternatives.length, true),
    [mfepProblem]
  );

  const selectMfepProblem = (p: MfepProblem) => {
    setMfepProblem(p);
    setMfepInputs({});
    setMfepBestAlt('');
    setMfepGraded(false);
    setShowMfepSolution(false);
  };

  const checkMfepCell = (key: string, expectedVal: number): 'idle' | 'ok' | 'bad' => {
    if (!mfepGraded) return 'idle';
    const parsed = parseFlexibleNumber(mfepInputs[key] ?? '');
    if (parsed === null) return 'bad';
    return isCloseEnough(parsed, expectedVal, 0.015) ? 'ok' : 'bad';
  };

  const handleGradeMfep = () => {
    setMfepGraded(true);
    const allTweOk = mfepExpected.twe.every((v, j) => {
      const p = parseFlexibleNumber(mfepInputs[`twe-${j}`] ?? '');
      return p !== null && isCloseEnough(p, v, 0.015);
    });
    if (allTweOk && Number(mfepBestAlt) === mfepExpected.bestIndex) {
      markDssComplete(mfepProblem.id);
    }
  };

  // ==================== 3. UNCERTAINTY STATE ====================
  const [uncProblem, setUncProblem] = useState<UncertaintyProblem>(PRESET_UNCERTAINTY_PROBLEMS[0]);
  const [uncChoices, setUncChoices] = useState<Record<string, string>>({});
  const [uncValues, setUncValues] = useState<Record<string, string>>({});
  const [uncGraded, setUncGraded] = useState(false);

  const uncExpected = useMemo(
    () => calculateUncertaintyDSS(uncProblem.payoffs, uncProblem.alpha),
    [uncProblem]
  );

  const selectUncProblem = (p: UncertaintyProblem) => {
    setUncProblem(p);
    setUncChoices({});
    setUncValues({});
    setUncGraded(false);
  };

  // ==================== 4. CUSTOM SOLVER STATE ====================
  const [solverAlts, setSolverAlts] = useState(['Phương án 1', 'Phương án 2', 'Không làm gì']);
  const [solverStates, setSolverStates] = useState(['Trạng thái S1', 'Trạng thái S2']);
  const [solverProbs, setSolverProbs] = useState(['0.5', '0.5']);
  const [solverPayoffs, setSolverPayoffs] = useState([
    ['500', '-200'],
    ['300', '-100'],
    ['0', '0'],
  ]);
  const [solverInfoPrice, setSolverInfoPrice] = useState('150');
  const [solverAlpha, setSolverAlpha] = useState('0.7');

  const solverComputed = useMemo(() => {
    const probs = solverProbs.map((s) => parseFlexibleNumber(s) ?? 0);
    const payoffs = solverPayoffs.map((row) =>
      row.map((s) => parseFlexibleNumber(s) ?? 0)
    );
    const infoP = parseFlexibleNumber(solverInfoPrice) ?? undefined;
    const alpha = Math.min(0.99, Math.max(0.01, parseFlexibleNumber(solverAlpha) ?? 0.5));
    const probSum = probs.reduce((a, b) => a + b, 0);
    return {
      probSum,
      risk: calculateRiskDSS(payoffs, probs, infoP),
      unc: calculateUncertaintyDSS(payoffs, alpha),
      alpha,
      infoP,
    };
  }, [solverProbs, solverPayoffs, solverInfoPrice, solverAlpha]);

  const inputBoxClass = (status: 'idle' | 'ok' | 'bad') => {
    if (status === 'ok')
      return 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
    if (status === 'bad')
      return 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
    return 'border-slate-300 bg-white text-slate-900 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white';
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
          <Calculator className="h-3.5 w-3.5" />
          PHÒNG LUYỆN TÍNH TOÁN DSS TƯƠNG TÁC (CHƯƠNG 2)
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          Thực hành giải MaxEMV, MinEOL, EVPI, MFEP &amp; Không chắc chắn
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Nhập số theo định dạng Việt Nam (<code>32.500</code>, <code>0,754</code>) hay chuẩn quốc tế (<code>32500</code>, <code>0.754</code>) đều được chấm chính xác.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'risk' as const, label: '1. Rủi ro (MaxEMV, MinEOL, EVPI)' },
          { id: 'mfep' as const, label: '2. Nhiều yếu tố (MFEP)' },
          { id: 'uncertainty' as const, label: '3. Không chắc chắn (5 chuẩn)' },
          { id: 'solver' as const, label: '4. Tự nhập đề dò đáp án (Solver)' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === t.id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ===================== TAB 1: RISK ===================== */}
      {tab === 'risk' && (
        <div className="space-y-5">
          {/* Problem Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {PRESET_RISK_PROBLEMS.map((p) => (
              <button
                key={p.id}
                onClick={() => selectRiskProblem(p)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  riskProblem.id === p.id
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {p.title}
              </button>
            ))}
            <button
              onClick={() => selectRiskProblem(generateRandomRiskProblem())}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Sinh đề ngẫu nhiên mới
            </button>
          </div>

          {/* Scenario & Payoff Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{riskProblem.title}</h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{riskProblem.scenario}</p>

            <div className="mt-4 overflow-x-auto">
              <div className="mb-1.5 text-xs font-bold text-slate-500">
                Bảng ước lượng lợi nhuận P<sub>ij</sub> (Đơn vị: {riskProblem.unit}) — Tự điền cột EMV(i):
              </div>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800">
                    <th className="border border-slate-200 px-3 py-2 text-left dark:border-slate-700">Phương án (i)</th>
                    {riskProblem.states.map((st, j) => (
                      <th key={j} className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">
                        {st} (j={j + 1})
                      </th>
                    ))}
                    <th className="border border-slate-200 px-3 py-2 text-center text-blue-600 dark:border-slate-700 dark:text-blue-400">
                      EMV(i) của bạn
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {riskProblem.alternatives.map((alt, i) => {
                    const st = checkRiskCell(`emv-${i}`, riskExpected.emv[i]);
                    return (
                      <tr key={i}>
                        <td className="border border-slate-200 px-3 py-2 font-medium dark:border-slate-700">
                          {i + 1}. {alt}
                        </td>
                        {riskProblem.payoffs[i].map((val, j) => (
                          <td key={j} className="border border-slate-200 px-3 py-2 text-right font-mono dark:border-slate-700">
                            {formatVnNumber(val)}
                          </td>
                        ))}
                        <td className="border border-slate-200 px-2 py-1.5 text-center dark:border-slate-700">
                          <input
                            type="text"
                            value={riskInputs[`emv-${i}`] ?? ''}
                            onChange={(e) =>
                              setRiskInputs((prev) => ({ ...prev, [`emv-${i}`]: e.target.value }))
                            }
                            placeholder="Nhập EMV..."
                            className={`w-32 rounded-lg border px-2.5 py-1 text-right font-mono text-xs outline-none ${inputBoxClass(st)}`}
                          />
                          {st === 'bad' && (
                            <div className="mt-0.5 font-mono text-[10px] font-bold text-rose-600">
                              Đáp án: {formatVnNumber(riskExpected.emv[i])}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-slate-50 font-semibold dark:bg-slate-800/60">
                    <td className="border border-slate-200 px-3 py-2 dark:border-slate-700">
                      Xác suất P(S<sub>j</sub>)
                    </td>
                    {riskProblem.probabilities.map((p, j) => (
                      <td key={j} className="border border-slate-200 px-3 py-2 text-right font-mono dark:border-slate-700">
                        {formatVnNumber(p)}
                      </td>
                    ))}
                    <td className="border border-slate-200 px-3 py-2 text-center text-xs text-slate-400 dark:border-slate-700">
                      ∑P = 1
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Opportunity Loss Matrix OLij & EOL(i) */}
            <div className="mt-6 overflow-x-auto">
              <div className="mb-1.5 text-xs font-bold text-slate-500">
                Bảng thiệt hại cơ hội OL<sub>ij</sub> = Max<sub>k</sub>(P<sub>kj</sub>) − P<sub>ij</sub> và tính EOL(i):
              </div>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800">
                    <th className="border border-slate-200 px-3 py-2 text-left dark:border-slate-700">Phương án (i)</th>
                    {riskProblem.states.map((st, j) => (
                      <th key={j} className="border border-slate-200 px-3 py-2 text-center dark:border-slate-700">
                        OL<sub>i{j + 1}</sub> ({st})
                      </th>
                    ))}
                    <th className="border border-slate-200 px-3 py-2 text-center text-indigo-600 dark:border-slate-700 dark:text-indigo-400">
                      EOL(i) của bạn
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {riskProblem.alternatives.map((alt, i) => {
                    const eolSt = checkRiskCell(`eol-${i}`, riskExpected.eol[i]);
                    return (
                      <tr key={i}>
                        <td className="border border-slate-200 px-3 py-2 font-medium dark:border-slate-700">
                          {i + 1}. {alt}
                        </td>
                        {riskProblem.states.map((_, j) => {
                          const key = `ol-${i}-${j}`;
                          const st = checkRiskCell(key, riskExpected.olMatrix[i][j]);
                          return (
                            <td key={j} className="border border-slate-200 px-2 py-1.5 text-center dark:border-slate-700">
                              <input
                                type="text"
                                value={riskInputs[key] ?? ''}
                                onChange={(e) =>
                                  setRiskInputs((prev) => ({ ...prev, [key]: e.target.value }))
                                }
                                placeholder={`OL${i + 1}${j + 1}`}
                                className={`w-28 rounded-lg border px-2 py-1 text-right font-mono text-xs outline-none ${inputBoxClass(st)}`}
                              />
                              {st === 'bad' && (
                                <div className="mt-0.5 font-mono text-[10px] font-bold text-rose-600">
                                  Đúng: {formatVnNumber(riskExpected.olMatrix[i][j])}
                                </div>
                              )}
                            </td>
                          );
                        })}
                        <td className="border border-slate-200 px-2 py-1.5 text-center dark:border-slate-700">
                          <input
                            type="text"
                            value={riskInputs[`eol-${i}`] ?? ''}
                            onChange={(e) =>
                              setRiskInputs((prev) => ({ ...prev, [`eol-${i}`]: e.target.value }))
                            }
                            placeholder="Nhập EOL..."
                            className={`w-32 rounded-lg border px-2.5 py-1 text-right font-mono text-xs outline-none ${inputBoxClass(eolSt)}`}
                          />
                          {eolSt === 'bad' && (
                            <div className="mt-0.5 font-mono text-[10px] font-bold text-rose-600">
                              Đáp án: {formatVnNumber(riskExpected.eol[i])}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* EVWPI, EVPI & Conclusion */}
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                  EVWPI ({riskProblem.unit})
                </label>
                <input
                  type="text"
                  value={riskInputs['evwpi'] ?? ''}
                  onChange={(e) => setRiskInputs((prev) => ({ ...prev, evwpi: e.target.value }))}
                  placeholder="∑ P(Sj) × Max_i Pij"
                  className={`mt-1 w-full rounded-xl border px-3 py-2 font-mono text-xs outline-none ${inputBoxClass(
                    checkRiskCell('evwpi', riskExpected.evwpi)
                  )}`}
                />
                {checkRiskCell('evwpi', riskExpected.evwpi) === 'bad' && (
                  <p className="mt-1 font-mono text-[11px] font-bold text-rose-600">
                    Đúng: {formatVnNumber(riskExpected.evwpi)}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                  EVPI ({riskProblem.unit})
                </label>
                <input
                  type="text"
                  value={riskInputs['evpi'] ?? ''}
                  onChange={(e) => setRiskInputs((prev) => ({ ...prev, evpi: e.target.value }))}
                  placeholder="EVWPI - MaxEMV"
                  className={`mt-1 w-full rounded-xl border px-3 py-2 font-mono text-xs outline-none ${inputBoxClass(
                    checkRiskCell('evpi', riskExpected.evpi)
                  )}`}
                />
                {checkRiskCell('evpi', riskExpected.evpi) === 'bad' && (
                  <p className="mt-1 font-mono text-[11px] font-bold text-rose-600">
                    Đúng: {formatVnNumber(riskExpected.evpi)} (= MinEOL)
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                  Chọn phương án tối ưu
                </label>
                <select
                  value={riskBestAlt}
                  onChange={(e) => setRiskBestAlt(e.target.value)}
                  className={`mt-1 w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                    !riskGraded
                      ? 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-950'
                      : Number(riskBestAlt) === riskExpected.bestEmvIndex && riskBestAlt !== ''
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                      : 'border-rose-500 bg-rose-50 dark:bg-rose-950/50'
                  }`}
                >
                  <option value="">-- Chọn phương án --</option>
                  {riskProblem.alternatives.map((a, i) => (
                    <option key={i} value={i}>
                      {i + 1}. {a}
                    </option>
                  ))}
                </select>
              </div>

              {riskProblem.infoPrice !== undefined && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                    Mua thông tin giá {formatVnNumber(riskProblem.infoPrice)}?
                  </label>
                  <select
                    value={riskBuyChoice}
                    onChange={(e) => setRiskBuyChoice(e.target.value)}
                    className={`mt-1 w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                      !riskGraded
                        ? 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-950'
                        : (riskBuyChoice === 'buy') === Boolean(riskExpected.shouldBuyInfo) &&
                          riskBuyChoice !== ''
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                        : 'border-rose-500 bg-rose-50 dark:bg-rose-950/50'
                    }`}
                  >
                    <option value="">-- Quyết định --</option>
                    <option value="buy">Nên mua (Giá ≤ EVPI)</option>
                    <option value="nobuy">Không nên mua (Giá &gt; EVPI, Đắt)</option>
                  </select>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                onClick={handleGradeRisk}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-500"
              >
                <CheckCircle2 className="h-4 w-4" />
                Chấm bài từng ô
              </button>
              <button
                onClick={() => setShowRiskSolution((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300"
              >
                {showRiskSolution ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {showRiskSolution ? 'Ẩn lời giải 6 bước' : 'Xem lời giải chuẩn trình bày 6 bước'}
              </button>
              <button
                onClick={() => {
                  setRiskInputs({});
                  setRiskBestAlt('');
                  setRiskBuyChoice('');
                  setRiskGraded(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Làm lại
              </button>
            </div>
          </div>

          {/* Dynamic 6-step solution */}
          {showRiskSolution && (
            <div className="space-y-3 rounded-2xl border border-blue-200 bg-blue-50/40 p-5 text-xs leading-relaxed dark:border-blue-900/50 dark:bg-blue-950/20">
              <div className="text-sm font-bold text-blue-800 dark:text-blue-300">
                Lời giải chuẩn trình bày thi 6 bước — {riskProblem.title}
              </div>
              <p><strong>Bước 1 (Nêu vấn đề):</strong> {riskProblem.problemStatement}</p>
              <p><strong>Bước 2 (Liệt kê phương án):</strong> {riskProblem.alternatives.map((a, i) => `i=${i + 1}: ${a}`).join('; ')}.</p>
              <p><strong>Bước 3 (Trạng thái &amp; Xác suất):</strong> {riskProblem.states.map((s, j) => `S${j + 1}: ${s} (P = ${formatVnNumber(riskProblem.probabilities[j])})`).join('; ')}.</p>
              <div className="rounded-xl bg-white p-3 font-mono dark:bg-slate-900">
                <div><strong>Bước 5a — MaxEMV(i):</strong> EMV(i) = ∑ P(S<sub>j</sub>) × P<sub>ij</sub></div>
                {riskProblem.alternatives.map((a, i) => (
                  <div key={i}>
                    • EMV({i + 1} - {a}) = {riskProblem.payoffs[i].map((p, j) => `${formatVnNumber(riskProblem.probabilities[j])}×(${formatVnNumber(p)})`).join(' + ')} = <strong>{formatVnNumber(riskExpected.emv[i])} {riskProblem.unit}</strong>
                  </div>
                ))}
                <div className="mt-1 text-emerald-700 dark:text-emerald-400">
                  ⇒ MaxEMV = {formatVnNumber(riskExpected.maxEmv)} {riskProblem.unit} → Chọn <strong>{riskProblem.alternatives[riskExpected.bestEmvIndex]}</strong>.
                </div>

                <div className="mt-3"><strong>Bước 5b — MinEOL(i):</strong> Max từng cột = [{riskExpected.colMax.map((v) => formatVnNumber(v)).join('; ')}]</div>
                {riskProblem.alternatives.map((a, i) => (
                  <div key={i}>
                    • Hàng {i + 1}: OL = [{riskExpected.olMatrix[i].map((v) => formatVnNumber(v)).join('; ')}] ⇒ EOL({i + 1}) = <strong>{formatVnNumber(riskExpected.eol[i])} {riskProblem.unit}</strong>
                  </div>
                ))}
                <div className="mt-1 text-emerald-700 dark:text-emerald-400">
                  ⇒ MinEOL = {formatVnNumber(riskExpected.minEol)} {riskProblem.unit} → Chọn <strong>{riskProblem.alternatives[riskExpected.bestEolIndex]}</strong>.
                </div>

                <div className="mt-3"><strong>Bước 5c — Thông tin hoàn hảo (EVWPI &amp; EVPI):</strong></div>
                <div>• EVWPI = {riskExpected.colMax.map((m, j) => `${formatVnNumber(riskProblem.probabilities[j])}×(${formatVnNumber(m)})`).join(' + ')} = <strong>{formatVnNumber(riskExpected.evwpi)} {riskProblem.unit}</strong></div>
                <div>• EVPI = {formatVnNumber(riskExpected.evwpi)} − {formatVnNumber(riskExpected.maxEmv)} = <strong>{formatVnNumber(riskExpected.evpi)} {riskProblem.unit}</strong> (Khớp MinEOL!)</div>
                {riskProblem.infoPrice !== undefined && (
                  <div className="mt-1 text-amber-700 dark:text-amber-300">
                    • Giá chào bán {formatVnNumber(riskProblem.infoPrice)} {riskExpected.shouldBuyInfo ? '≤' : '>'} EVPI ({formatVnNumber(riskExpected.evpi)}) ⇒{' '}
                    <strong>{riskExpected.shouldBuyInfo ? 'NÊN MUA' : 'KHÔNG NÊN MUA (ĐẮT)'}</strong>. Giá hợp lý ≤ {formatVnNumber(riskExpected.evpi)} {riskProblem.unit}.
                  </div>
                )}
              </div>
              <p><strong>Bước 6 (Kết luận):</strong> Cả MaxEMV và MinEOL đều thống nhất chọn phương án <strong>{riskProblem.alternatives[riskExpected.bestEmvIndex]}</strong>.</p>
            </div>
          )}
        </div>
      )}

      {/* ===================== TAB 2: MFEP ===================== */}
      {tab === 'mfep' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {PRESET_MFEP_PROBLEMS.map((p) => (
              <button
                key={p.id}
                onClick={() => selectMfepProblem(p)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  mfepProblem.id === p.id
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {p.title}
              </button>
            ))}
            <button
              onClick={() => selectMfepProblem(generateRandomMfepProblem())}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Sinh đề MFEP ngẫu nhiên
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{mfepProblem.title}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{mfepProblem.scenario}</p>

            <div className="mt-4 overflow-x-auto">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <HelpCircle className="h-3.5 w-3.5" />
                Nhắc quy tắc chuẩn thi: Với 3 tiêu chí định lượng, tính FE<sub>ij</sub> = số nhỏ ÷ số lớn (làm tròn 2–3 chữ số thập phân).
              </div>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800">
                    <th className="border border-slate-200 px-3 py-2 text-left dark:border-slate-700">Tiêu chí (i)</th>
                    <th className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">Yêu cầu DN</th>
                    <th className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">FW<sub>i</sub></th>
                    {mfepProblem.alternatives.map((alt, j) => (
                      <th key={j} className="border border-slate-200 px-3 py-2 text-center dark:border-slate-700">
                        {alt} (Đề / FE)
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mfepProblem.criteria.map((c, i) => (
                    <tr key={i}>
                      <td className="border border-slate-200 px-3 py-2 font-medium dark:border-slate-700">
                        {i + 1}. {c.name}
                      </td>
                      <td className="border border-slate-200 px-3 py-2 text-right font-mono text-xs dark:border-slate-700">
                        {c.requirement !== undefined ? `${formatVnNumber(c.requirement)} ${c.unit ?? ''}` : 'Định tính [0;1]'}
                      </td>
                      <td className="border border-slate-200 px-3 py-2 text-right font-mono font-bold text-indigo-600 dark:border-slate-700 dark:text-indigo-400">
                        {formatVnNumber(c.weight)}
                      </td>
                      {mfepProblem.alternatives.map((_, j) => {
                        if (c.type === 'qualitative') {
                          return (
                            <td key={j} className="border border-slate-200 px-3 py-2 text-center font-mono text-xs font-bold dark:border-slate-700">
                              {formatVnNumber(c.feValues[j])} (cho sẵn)
                            </td>
                          );
                        }
                        const key = `fe-${i}-${j}`;
                        const st = checkMfepCell(key, mfepExpected.feMatrix[i][j]);
                        return (
                          <td key={j} className="border border-slate-200 px-2 py-1.5 text-center dark:border-slate-700">
                            <div className="mb-1 font-mono text-[11px] text-slate-500">
                              Chào: {formatVnNumber(c.rawValues![j])}
                            </div>
                            <input
                              type="text"
                              value={mfepInputs[key] ?? ''}
                              onChange={(e) =>
                                setMfepInputs((prev) => ({ ...prev, [key]: e.target.value }))
                              }
                              placeholder={`FE${i + 1}${j + 1}`}
                              className={`w-24 rounded-lg border px-2 py-1 text-right font-mono text-xs outline-none ${inputBoxClass(st)}`}
                            />
                            {st === 'bad' && (
                              <div className="mt-0.5 font-mono text-[10px] font-bold text-rose-600">
                                Đúng: {formatVnNumber(mfepExpected.feMatrix[i][j])}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* TWE Row */}
                  <tr className="bg-indigo-50/50 dark:bg-indigo-950/20">
                    <td className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700" colSpan={2}>
                      Tổng lượng giá trọng số TWE(j) = ∑ FW<sub>i</sub> × FE<sub>ij</sub>
                    </td>
                    <td className="border border-slate-200 px-3 py-2 text-right font-mono text-xs font-bold dark:border-slate-700">
                      ∑ = {formatVnNumber(mfepExpected.totalWeight)}
                    </td>
                    {mfepProblem.alternatives.map((_, j) => {
                      const key = `twe-${j}`;
                      const st = checkMfepCell(key, mfepExpected.twe[j]);
                      return (
                        <td key={j} className="border border-slate-200 px-2 py-2 text-center dark:border-slate-700">
                          <input
                            type="text"
                            value={mfepInputs[key] ?? ''}
                            onChange={(e) =>
                              setMfepInputs((prev) => ({ ...prev, [key]: e.target.value }))
                            }
                            placeholder={`TWE(${j + 1})`}
                            className={`w-28 rounded-lg border px-2 py-1 text-right font-mono text-xs font-bold outline-none ${inputBoxClass(st)}`}
                          />
                          {st === 'bad' && (
                            <div className="mt-0.5 font-mono text-[10px] font-bold text-rose-600">
                              Đúng: {formatVnNumber(mfepExpected.twe[j])}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Chọn hệ thống tối ưu:</span>
                <select
                  value={mfepBestAlt}
                  onChange={(e) => setMfepBestAlt(e.target.value)}
                  className={`rounded-xl border px-3 py-2 text-xs outline-none ${
                    !mfepGraded
                      ? 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-950'
                      : Number(mfepBestAlt) === mfepExpected.bestIndex && mfepBestAlt !== ''
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                      : 'border-rose-500 bg-rose-50 dark:bg-rose-950/50'
                  }`}
                >
                  <option value="">-- Chọn phương án --</option>
                  {mfepProblem.alternatives.map((a, j) => (
                    <option key={j} value={j}>{a}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleGradeMfep}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
              >
                <CheckCircle2 className="h-4 w-4" />
                Chấm bài MFEP
              </button>

              <button
                onClick={() => setShowMfepSolution((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300"
              >
                {showMfepSolution ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {showMfepSolution ? 'Ẩn lời giải' : 'Xem lời giải chi tiết'}
              </button>
            </div>

            {showMfepSolution && (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4 font-mono text-xs leading-relaxed dark:border-blue-900/50 dark:bg-blue-950/20">
                {mfepProblem.alternatives.map((alt, j) => (
                  <div key={j}>
                    • TWE({alt}) ={' '}
                    {mfepProblem.criteria
                      .map((c, i) => `(${formatVnNumber(c.weight)} × ${formatVnNumber(mfepExpected.feMatrix[i][j])})`)
                      .join(' + ')}{' '}
                    = <strong>{formatVnNumber(mfepExpected.twe[j])}</strong>
                  </div>
                ))}
                <div className="mt-2 font-sans text-emerald-700 dark:text-emerald-400">
                  ⇒ MaxTWE = <strong>{formatVnNumber(mfepExpected.maxTwe)}</strong> → Chọn{' '}
                  <strong>{mfepProblem.alternatives[mfepExpected.bestIndex]}</strong>.
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================== TAB 3: UNCERTAINTY ===================== */}
      {tab === 'uncertainty' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {PRESET_UNCERTAINTY_PROBLEMS.map((p) => (
              <button
                key={p.id}
                onClick={() => selectUncProblem(p)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  uncProblem.id === p.id
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {p.title}
              </button>
            ))}
            <button
              onClick={() => selectUncProblem(generateRandomUncertaintyProblem())}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Sinh đề mới
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">{uncProblem.title}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{uncProblem.scenario}</p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800">
                    <th className="border border-slate-200 px-3 py-2 text-left dark:border-slate-700">Phương án</th>
                    {uncProblem.states.map((s, j) => (
                      <th key={j} className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">{s}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {uncProblem.alternatives.map((alt, i) => (
                    <tr key={i}>
                      <td className="border border-slate-200 px-3 py-2 font-sans font-medium dark:border-slate-700">
                        {i + 1}. {alt}
                      </td>
                      {uncProblem.payoffs[i].map((val, j) => (
                        <td key={j} className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">
                          {formatVnNumber(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {[
                { key: 'maximax', name: '1. Maximax (Lạc quan)', exp: uncExpected.maximax },
                { key: 'maximin', name: '2. Maximin (Bi quan)', exp: uncExpected.maximin },
                { key: 'eq', name: '3. Đồng đều ngẫu nhiên', exp: { value: uncExpected.equallyLikely.value, bestIndex: uncExpected.equallyLikely.bestIndex } },
                { key: 'hurwicz', name: `4. Hurwicz (α = ${formatVnNumber(uncProblem.alpha)})`, exp: { value: uncExpected.hurwicz.value, bestIndex: uncExpected.hurwicz.bestIndex } },
                { key: 'regret', name: '5. Minimax (Tiếc nuối)', exp: { value: uncExpected.minimaxRegret.value, bestIndex: uncExpected.minimaxRegret.bestIndex } },
              ].map((item) => {
                const parsedVal = parseFlexibleNumber(uncValues[item.key] ?? '');
                const valOk = parsedVal !== null && isCloseEnough(parsedVal, item.exp.value, 0.05);
                // Allow ties for minimax regret or maximax/maximin
                const chosenIdx = uncChoices[item.key] !== undefined && uncChoices[item.key] !== '' ? Number(uncChoices[item.key]) : -1;
                const altOk =
                  chosenIdx === item.exp.bestIndex ||
                  (item.key === 'regret' &&
                    chosenIdx >= 0 &&
                    uncExpected.minimaxRegret.maxRegrets[chosenIdx] === item.exp.value);

                return (
                  <div
                    key={item.key}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-950/40"
                  >
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{item.name}</div>
                    <div className="mt-2 space-y-2">
                      <input
                        type="text"
                        value={uncValues[item.key] ?? ''}
                        onChange={(e) => setUncValues((p) => ({ ...p, [item.key]: e.target.value }))}
                        placeholder={`Giá trị tối ưu (${uncProblem.unit})`}
                        className={`w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs outline-none ${inputBoxClass(
                          !uncGraded ? 'idle' : valOk ? 'ok' : 'bad'
                        )}`}
                      />
                      <select
                        value={uncChoices[item.key] ?? ''}
                        onChange={(e) => setUncChoices((p) => ({ ...p, [item.key]: e.target.value }))}
                        className={`w-full rounded-lg border px-2.5 py-1.5 text-xs outline-none ${
                          !uncGraded
                            ? 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                            : altOk
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                            : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                        }`}
                      >
                        <option value="">-- Chọn phương án --</option>
                        {uncProblem.alternatives.map((a, idx) => (
                          <option key={idx} value={idx}>{a}</option>
                        ))}
                      </select>
                      {uncGraded && (!valOk || !altOk) && (
                        <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                          Đáp án: {formatVnNumber(item.exp.value)} ({uncProblem.alternatives[item.exp.bestIndex]})
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => {
                  setUncGraded(true);
                  markDssComplete(uncProblem.id);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
              >
                <CheckCircle2 className="h-4 w-4" />
                Chấm cả 5 tiêu chuẩn
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB 4: CUSTOM SOLVER ===================== */}
      {tab === 'solver' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                <Wrench className="h-4 w-4 text-indigo-600" />
                Công cụ tự nhập ma trận đề thi để dò lại đáp án làm tay
              </h2>
              <p className="text-xs text-slate-500">
                Nhập số liệu bảng P<sub>ij</sub>, xác suất P(S<sub>j</sub>), giá mua thông tin &amp; α — kết quả tự cập nhật tức thì.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setSolverAlts((a) => [...a, `Phương án ${a.length + 1}`]);
                  setSolverPayoffs((p) => [...p, solverStates.map(() => '0')]);
                }}
                disabled={solverAlts.length >= 5}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700"
              >
                + Thêm phương án
              </button>
              <button
                onClick={() => {
                  setSolverStates((s) => [...s, `Trạng thái S${s.length + 1}`]);
                  setSolverProbs((pr) => [...pr, '0']);
                  setSolverPayoffs((p) => p.map((row) => [...row, '0']));
                }}
                disabled={solverStates.length >= 4}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700"
              >
                + Thêm trạng thái
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="border border-slate-200 px-2 py-2 dark:border-slate-700">Phương án</th>
                  {solverStates.map((st, j) => (
                    <th key={j} className="border border-slate-200 px-2 py-2 dark:border-slate-700">
                      <input
                        value={st}
                        onChange={(e) => {
                          const next = [...solverStates];
                          next[j] = e.target.value;
                          setSolverStates(next);
                        }}
                        className="w-full bg-transparent text-center font-bold outline-none"
                      />
                    </th>
                  ))}
                  <th className="border border-slate-200 px-2 py-2 text-blue-600 dark:border-slate-700">EMV(i)</th>
                  <th className="border border-slate-200 px-2 py-2 text-indigo-600 dark:border-slate-700">EOL(i)</th>
                </tr>
              </thead>
              <tbody>
                {solverAlts.map((alt, i) => (
                  <tr key={i}>
                    <td className="border border-slate-200 px-2 py-1.5 dark:border-slate-700">
                      <input
                        value={alt}
                        onChange={(e) => {
                          const next = [...solverAlts];
                          next[i] = e.target.value;
                          setSolverAlts(next);
                        }}
                        className="w-36 bg-transparent font-medium outline-none"
                      />
                    </td>
                    {solverStates.map((_, j) => (
                      <td key={j} className="border border-slate-200 px-2 py-1.5 dark:border-slate-700">
                        <input
                          value={solverPayoffs[i][j]}
                          onChange={(e) => {
                            const next = solverPayoffs.map((r) => [...r]);
                            next[i][j] = e.target.value;
                            setSolverPayoffs(next);
                          }}
                          className="w-24 rounded border border-slate-200 px-2 py-1 text-right font-mono dark:border-slate-700 dark:bg-slate-950"
                        />
                      </td>
                    ))}
                    <td className="border border-slate-200 px-3 py-1.5 text-right font-mono font-bold text-blue-700 dark:border-slate-700 dark:text-blue-400">
                      {formatVnNumber(solverComputed.risk.emv[i])}
                    </td>
                    <td className="border border-slate-200 px-3 py-1.5 text-right font-mono font-bold text-indigo-700 dark:border-slate-700 dark:text-indigo-400">
                      {formatVnNumber(solverComputed.risk.eol[i])}
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-50 dark:bg-slate-800/60">
                  <td className="border border-slate-200 px-2 py-1.5 font-bold dark:border-slate-700">
                    Xác suất P(S<sub>j</sub>)
                  </td>
                  {solverProbs.map((pr, j) => (
                    <td key={j} className="border border-slate-200 px-2 py-1.5 dark:border-slate-700">
                      <input
                        value={pr}
                        onChange={(e) => {
                          const next = [...solverProbs];
                          next[j] = e.target.value;
                          setSolverProbs(next);
                        }}
                        className="w-24 rounded border border-slate-200 px-2 py-1 text-right font-mono dark:border-slate-700 dark:bg-slate-950"
                      />
                    </td>
                  ))}
                  <td colSpan={2} className="border border-slate-200 px-3 py-1.5 font-mono dark:border-slate-700">
                    ∑P ={' '}
                    <span
                      className={
                        Math.abs(solverComputed.probSum - 1) < 0.001
                          ? 'font-bold text-emerald-600'
                          : 'font-bold text-rose-600'
                      }
                    >
                      {formatVnNumber(solverComputed.probSum)}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-4 text-xs">
            <label className="flex items-center gap-2 font-semibold">
              Giá chào bán thông tin:
              <input
                value={solverInfoPrice}
                onChange={(e) => setSolverInfoPrice(e.target.value)}
                className="w-28 rounded-lg border border-slate-300 px-2.5 py-1 font-mono dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="flex items-center gap-2 font-semibold">
              Hệ số Hurwicz α:
              <input
                value={solverAlpha}
                onChange={(e) => setSolverAlpha(e.target.value)}
                className="w-20 rounded-lg border border-slate-300 px-2.5 py-1 font-mono dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
              <div className="font-bold text-blue-700 dark:text-blue-300">Kết quả Điều kiện Rủi ro</div>
              <ul className="mt-2 space-y-1 font-mono">
                <li>• MaxEMV = <strong>{formatVnNumber(solverComputed.risk.maxEmv)}</strong> ({solverAlts[solverComputed.risk.bestEmvIndex]})</li>
                <li>• MinEOL = <strong>{formatVnNumber(solverComputed.risk.minEol)}</strong> ({solverAlts[solverComputed.risk.bestEolIndex]})</li>
                <li>• EVWPI = <strong>{formatVnNumber(solverComputed.risk.evwpi)}</strong></li>
                <li>• EVPI = <strong>{formatVnNumber(solverComputed.risk.evpi)}</strong></li>
                {solverComputed.infoP !== undefined && (
                  <li className="font-sans">
                    • Mua thông tin giá {formatVnNumber(solverComputed.infoP)}:{' '}
                    {solverComputed.risk.shouldBuyInfo ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> NÊN MUA (≤ EVPI)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400">
                        <XCircle className="h-3.5 w-3.5" /> KHÔNG NÊN MUA (Đắt)
                      </span>
                    )}
                  </li>
                )}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
              <div className="font-bold text-amber-700 dark:text-amber-300">
                Kết quả 5 tiêu chuẩn Không chắc chắn
              </div>
              <ul className="mt-2 space-y-1 font-mono">
                <li>• Maximax: <strong>{formatVnNumber(solverComputed.unc.maximax.value)}</strong> ({solverAlts[solverComputed.unc.maximax.bestIndex]})</li>
                <li>• Maximin: <strong>{formatVnNumber(solverComputed.unc.maximin.value)}</strong> ({solverAlts[solverComputed.unc.maximin.bestIndex]})</li>
                <li>• Đồng đều: <strong>{formatVnNumber(solverComputed.unc.equallyLikely.value)}</strong> ({solverAlts[solverComputed.unc.equallyLikely.bestIndex]})</li>
                <li>• Hurwicz ({solverComputed.alpha}): <strong>{formatVnNumber(solverComputed.unc.hurwicz.value)}</strong> ({solverAlts[solverComputed.unc.hurwicz.bestIndex]})</li>
                <li>• Minimax tiếc nuối: <strong>{formatVnNumber(solverComputed.unc.minimaxRegret.value)}</strong> ({solverAlts[solverComputed.unc.minimaxRegret.bestIndex]})</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
