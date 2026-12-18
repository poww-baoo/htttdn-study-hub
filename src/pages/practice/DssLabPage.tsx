import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
  Sparkles,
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

  // 1. RISK
  const [riskProblem, setRiskProblem] = useState<RiskProblem>(PRESET_RISK_PROBLEMS[0]);
  const [riskInputs, setRiskInputs] = useState<Record<string, string>>({});
  const [riskBestAlt, setRiskBestAlt] = useState<string>('');
  const [riskBuyChoice, setRiskBuyChoice] = useState<string>('');
  const [riskGraded, setRiskGraded] = useState(false);
  const [showRiskSolution, setShowRiskSolution] = useState(false);

  const riskExpected = useMemo(
    () => calculateRiskDSS(riskProblem.payoffs, riskProblem.probabilities, riskProblem.infoPrice),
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
    const allEmvOk = riskExpected.emv.every((v, i) => {
      const p = parseFlexibleNumber(riskInputs[`emv-${i}`] ?? '');
      return p !== null && isCloseEnough(p, v, 0.05);
    });
    const allEolOk = riskExpected.eol.every((v, i) => {
      const p = parseFlexibleNumber(riskInputs[`eol-${i}`] ?? '');
      return p !== null && isCloseEnough(p, v, 0.05);
    });
    if (allEmvOk && allEolOk) markDssComplete(riskProblem.id);
  };

  // 2. MFEP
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

  // 3. UNCERTAINTY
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

  // 4. SOLVER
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
    const payoffs = solverPayoffs.map((row) => row.map((s) => parseFlexibleNumber(s) ?? 0));
    const infoP = parseFlexibleNumber(solverInfoPrice) ?? undefined;
    const alpha = Math.min(0.99, Math.max(0.01, parseFlexibleNumber(solverAlpha) ?? 0.5));
    return {
      probSum: probs.reduce((a, b) => a + b, 0),
      risk: calculateRiskDSS(payoffs, probs, infoP),
      unc: calculateUncertaintyDSS(payoffs, alpha),
      alpha,
      infoP,
    };
  }, [solverProbs, solverPayoffs, solverInfoPrice, solverAlpha]);

  const inputBoxClass = (status: 'idle' | 'ok' | 'bad') => {
    if (status === 'ok')
      return 'border-emerald-500 bg-emerald-50/70 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
    if (status === 'bad')
      return 'border-rose-400 bg-rose-50/70 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
    return 'border-zinc-200 bg-white text-zinc-900 focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-300';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
          Phòng luyện tính toán DSS
        </h1>
        <p className="mt-1 text-xs text-zinc-500">
          Nhập số dạng Việt Nam (<code>32.500</code>, <code>0,754</code>) hoặc quốc tế (<code>32500</code>, <code>0.754</code>) đều hợp lệ.
        </p>
      </div>

      {/* Clean Mode Selector */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'risk' as const, label: '1. Rủi ro (EMV, EOL, EVPI)' },
          { id: 'mfep' as const, label: '2. Nhiều yếu tố (MFEP)' },
          { id: 'uncertainty' as const, label: '3. Không chắc chắn' },
          { id: 'solver' as const, label: '4. Solver tự nhập đề' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
              tab === t.id
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ===================== TAB 1: RISK ===================== */}
      {tab === 'risk' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESET_RISK_PROBLEMS.map((p) => (
              <button
                key={p.id}
                onClick={() => selectRiskProblem(p)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  riskProblem.id === p.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {p.title.replace(' (Chuẩn thi PDF)', '')}
              </button>
            ))}
            <button
              onClick={() => selectRiskProblem(generateRandomRiskProblem())}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Sinh đề mới
            </button>
          </div>

          <div className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">{riskProblem.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {riskProblem.scenario}
              </p>
            </div>

            {/* Step A: EMV */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-500">
                Bước A · Bảng lợi nhuận P<sub>ij</sub> ({riskProblem.unit}) &amp; điền EMV(i)
              </div>
              <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-xs">
                  <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60">
                    <tr>
                      <th className="px-3.5 py-2.5 text-left font-semibold">Phương án</th>
                      {riskProblem.states.map((st, j) => (
                        <th key={j} className="px-3.5 py-2.5 text-right font-semibold">{st}</th>
                      ))}
                      <th className="px-3.5 py-2.5 text-right font-semibold text-zinc-900 dark:text-zinc-100">EMV(i)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                    {riskProblem.alternatives.map((alt, i) => {
                      const st = checkRiskCell(`emv-${i}`, riskExpected.emv[i]);
                      return (
                        <tr key={i}>
                          <td className="px-3.5 py-2.5 font-medium">{i + 1}. {alt}</td>
                          {riskProblem.payoffs[i].map((val, j) => (
                            <td key={j} className="px-3.5 py-2.5 text-right font-mono">{formatVnNumber(val)}</td>
                          ))}
                          <td className="px-3.5 py-2 text-right">
                            <input
                              type="text"
                              value={riskInputs[`emv-${i}`] ?? ''}
                              onChange={(e) => setRiskInputs((prev) => ({ ...prev, [`emv-${i}`]: e.target.value }))}
                              placeholder="Nhập..."
                              className={`w-28 rounded-lg border px-2.5 py-1.5 text-right font-mono text-xs outline-none ${inputBoxClass(st)}`}
                            />
                            {st === 'bad' && (
                              <div className="mt-0.5 font-mono text-[10px] text-rose-600">
                                Đúng: {formatVnNumber(riskExpected.emv[i])}
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="bg-zinc-50 font-semibold dark:bg-zinc-950/60">
                      <td className="px-3.5 py-2">Xác suất P(S<sub>j</sub>)</td>
                      {riskProblem.probabilities.map((p, j) => (
                        <td key={j} className="px-3.5 py-2 text-right font-mono">{formatVnNumber(p)}</td>
                      ))}
                      <td className="px-3.5 py-2 text-right font-mono text-zinc-400">∑P = 1</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Step B: OL & EOL */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-500">
                Bước B · Điền bảng thiệt hại cơ hội OL<sub>ij</sub> = Max<sub>k</sub> P<sub>kj</sub> − P<sub>ij</sub> &amp; tính EOL(i)
              </div>
              <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-xs">
                  <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60">
                    <tr>
                      <th className="px-3.5 py-2.5 text-left font-semibold">Phương án</th>
                      {riskProblem.states.map((st, j) => (
                        <th key={j} className="px-3.5 py-2.5 text-right font-semibold">OL ({st})</th>
                      ))}
                      <th className="px-3.5 py-2.5 text-right font-semibold text-zinc-900 dark:text-zinc-100">EOL(i)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                    {riskProblem.alternatives.map((alt, i) => {
                      const eolSt = checkRiskCell(`eol-${i}`, riskExpected.eol[i]);
                      return (
                        <tr key={i}>
                          <td className="px-3.5 py-2.5 font-medium">{i + 1}. {alt}</td>
                          {riskProblem.states.map((_, j) => {
                            const key = `ol-${i}-${j}`;
                            const st = checkRiskCell(key, riskExpected.olMatrix[i][j]);
                            return (
                              <td key={j} className="px-3.5 py-2 text-right">
                                <input
                                  type="text"
                                  value={riskInputs[key] ?? ''}
                                  onChange={(e) => setRiskInputs((prev) => ({ ...prev, [key]: e.target.value }))}
                                  placeholder={`OL${i + 1}${j + 1}`}
                                  className={`w-24 rounded-lg border px-2 py-1.5 text-right font-mono text-xs outline-none ${inputBoxClass(st)}`}
                                />
                                {st === 'bad' && (
                                  <div className="mt-0.5 font-mono text-[10px] text-rose-600">
                                    {formatVnNumber(riskExpected.olMatrix[i][j])}
                                  </div>
                                )}
                              </td>
                            );
                          })}
                          <td className="px-3.5 py-2 text-right">
                            <input
                              type="text"
                              value={riskInputs[`eol-${i}`] ?? ''}
                              onChange={(e) => setRiskInputs((prev) => ({ ...prev, [`eol-${i}`]: e.target.value }))}
                              placeholder="Nhập..."
                              className={`w-28 rounded-lg border px-2.5 py-1.5 text-right font-mono text-xs outline-none ${inputBoxClass(eolSt)}`}
                            />
                            {eolSt === 'bad' && (
                              <div className="mt-0.5 font-mono text-[10px] text-rose-600">
                                Đúng: {formatVnNumber(riskExpected.eol[i])}
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Step C: EVWPI, EVPI & Decision */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-zinc-500">
                Bước C · EVWPI, EVPI và Kết luận cuối cùng
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                <div>
                  <label className="text-zinc-500">EVWPI ({riskProblem.unit})</label>
                  <input
                    type="text"
                    value={riskInputs['evwpi'] ?? ''}
                    onChange={(e) => setRiskInputs((prev) => ({ ...prev, evwpi: e.target.value }))}
                    placeholder="Nhập EVWPI..."
                    className={`mt-1 w-full rounded-lg border px-3 py-2 font-mono outline-none ${inputBoxClass(checkRiskCell('evwpi', riskExpected.evwpi))}`}
                  />
                  {checkRiskCell('evwpi', riskExpected.evwpi) === 'bad' && (
                    <div className="mt-0.5 font-mono text-[11px] text-rose-600">Đúng: {formatVnNumber(riskExpected.evwpi)}</div>
                  )}
                </div>

                <div>
                  <label className="text-zinc-500">EVPI ({riskProblem.unit})</label>
                  <input
                    type="text"
                    value={riskInputs['evpi'] ?? ''}
                    onChange={(e) => setRiskInputs((prev) => ({ ...prev, evpi: e.target.value }))}
                    placeholder="EVWPI − MaxEMV"
                    className={`mt-1 w-full rounded-lg border px-3 py-2 font-mono outline-none ${inputBoxClass(checkRiskCell('evpi', riskExpected.evpi))}`}
                  />
                  {checkRiskCell('evpi', riskExpected.evpi) === 'bad' && (
                    <div className="mt-0.5 font-mono text-[11px] text-rose-600">Đúng: {formatVnNumber(riskExpected.evpi)}</div>
                  )}
                </div>

                <div>
                  <label className="text-zinc-500">Phương án tối ưu</label>
                  <select
                    value={riskBestAlt}
                    onChange={(e) => setRiskBestAlt(e.target.value)}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none ${
                      !riskGraded
                        ? 'border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950'
                        : Number(riskBestAlt) === riskExpected.bestEmvIndex && riskBestAlt !== ''
                        ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                        : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40'
                    }`}
                  >
                    <option value="">-- Chọn --</option>
                    {riskProblem.alternatives.map((a, i) => (
                      <option key={i} value={i}>{a}</option>
                    ))}
                  </select>
                </div>

                {riskProblem.infoPrice !== undefined && (
                  <div>
                    <label className="text-zinc-500">Mua TT giá {formatVnNumber(riskProblem.infoPrice)}?</label>
                    <select
                      value={riskBuyChoice}
                      onChange={(e) => setRiskBuyChoice(e.target.value)}
                      className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none ${
                        !riskGraded
                          ? 'border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950'
                          : (riskBuyChoice === 'buy') === Boolean(riskExpected.shouldBuyInfo) && riskBuyChoice !== ''
                          ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                          : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40'
                      }`}
                    >
                      <option value="">-- Chọn --</option>
                      <option value="buy">Nên mua (≤ EVPI)</option>
                      <option value="nobuy">Không nên mua (Đắt)</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
              <button
                onClick={handleGradeRisk}
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Chấm bài
              </button>
              <button
                onClick={() => setShowRiskSolution((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
              >
                {showRiskSolution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showRiskSolution ? 'Ẩn lời giải' : 'Lời giải 6 bước'}
              </button>
              <button
                onClick={() => {
                  setRiskInputs({});
                  setRiskBestAlt('');
                  setRiskBuyChoice('');
                  setRiskGraded(false);
                }}
                className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Xóa nhập
              </button>
            </div>
          </div>

          {showRiskSolution && (
            <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-xs leading-relaxed dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">Lời giải chuẩn 6 bước</div>
              <p><strong>Bước 1–3:</strong> {riskProblem.problemStatement} · P(S) = [{riskProblem.probabilities.map((p) => formatVnNumber(p)).join('; ')}].</p>
              <div className="rounded-xl bg-white p-3.5 font-mono dark:bg-zinc-950">
                <div><strong>MaxEMV:</strong> {riskExpected.emv.map((v, i) => `EMV(${i + 1})=${formatVnNumber(v)}`).join(' · ')} ⇒ <strong>{formatVnNumber(riskExpected.maxEmv)}</strong> ({riskProblem.alternatives[riskExpected.bestEmvIndex]})</div>
                <div className="mt-1"><strong>MinEOL:</strong> {riskExpected.eol.map((v, i) => `EOL(${i + 1})=${formatVnNumber(v)}`).join(' · ')} ⇒ <strong>{formatVnNumber(riskExpected.minEol)}</strong> ({riskProblem.alternatives[riskExpected.bestEolIndex]})</div>
                <div className="mt-1"><strong>EVWPI:</strong> {formatVnNumber(riskExpected.evwpi)} · <strong>EVPI:</strong> {formatVnNumber(riskExpected.evpi)} (= MinEOL)</div>
              </div>
              {riskProblem.infoPrice !== undefined && (
                <p>
                  <strong>Kết luận mua TT:</strong> Giá {formatVnNumber(riskProblem.infoPrice)} {riskExpected.shouldBuyInfo ? '≤' : '>'} EVPI ({formatVnNumber(riskExpected.evpi)}) ⇒{' '}
                  <strong>{riskExpected.shouldBuyInfo ? 'NÊN MUA' : 'KHÔNG NÊN MUA (ĐẮT)'}</strong> (giá hợp lý ≤ {formatVnNumber(riskExpected.evpi)} {riskProblem.unit}).
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ===================== TAB 2: MFEP ===================== */}
      {tab === 'mfep' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESET_MFEP_PROBLEMS.map((p) => (
              <button
                key={p.id}
                onClick={() => selectMfepProblem(p)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  mfepProblem.id === p.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {p.title.replace(' (Chuẩn thi PDF)', '')}
              </button>
            ))}
            <button
              onClick={() => selectMfepProblem(generateRandomMfepProblem())}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Sinh đề mới
            </button>
          </div>

          <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">{mfepProblem.title}</h2>
              <p className="mt-1 text-xs text-zinc-500">{mfepProblem.scenario}</p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-xs">
                <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60">
                  <tr>
                    <th className="px-3 py-2.5 text-left">Tiêu chí</th>
                    <th className="px-3 py-2.5 text-right">Yêu cầu</th>
                    <th className="px-3 py-2.5 text-right">FW<sub>i</sub></th>
                    {mfepProblem.alternatives.map((alt, j) => (
                      <th key={j} className="px-3 py-2.5 text-center">{alt}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                  {mfepProblem.criteria.map((c, i) => (
                    <tr key={i}>
                      <td className="px-3 py-2.5 font-medium">{c.name}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-zinc-500">
                        {c.requirement !== undefined ? `${formatVnNumber(c.requirement)}` : 'Định tính'}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono font-semibold">{formatVnNumber(c.weight)}</td>
                      {mfepProblem.alternatives.map((_, j) => {
                        if (c.type === 'qualitative') {
                          return (
                            <td key={j} className="px-3 py-2.5 text-center font-mono">
                              {formatVnNumber(c.feValues[j])}
                            </td>
                          );
                        }
                        const key = `fe-${i}-${j}`;
                        const st = checkMfepCell(key, mfepExpected.feMatrix[i][j]);
                        return (
                          <td key={j} className="px-2 py-2 text-center">
                            <div className="mb-1 font-mono text-[10px] text-zinc-400">
                              Chào: {formatVnNumber(c.rawValues![j])}
                            </div>
                            <input
                              type="text"
                              value={mfepInputs[key] ?? ''}
                              onChange={(e) => setMfepInputs((p) => ({ ...p, [key]: e.target.value }))}
                              placeholder={`FE${i + 1}${j + 1}`}
                              className={`w-20 rounded-lg border px-2 py-1 text-right font-mono text-xs outline-none ${inputBoxClass(st)}`}
                            />
                            {st === 'bad' && (
                              <div className="mt-0.5 font-mono text-[10px] text-rose-600">
                                {formatVnNumber(mfepExpected.feMatrix[i][j])}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  <tr className="bg-zinc-50 font-semibold dark:bg-zinc-950/60">
                    <td className="px-3 py-2.5" colSpan={2}>TWE(j) = ∑ FW<sub>i</sub> × FE<sub>ij</sub></td>
                    <td className="px-3 py-2.5 text-right font-mono">1,0</td>
                    {mfepProblem.alternatives.map((_, j) => {
                      const key = `twe-${j}`;
                      const st = checkMfepCell(key, mfepExpected.twe[j]);
                      return (
                        <td key={j} className="px-2 py-2 text-center">
                          <input
                            type="text"
                            value={mfepInputs[key] ?? ''}
                            onChange={(e) => setMfepInputs((p) => ({ ...p, [key]: e.target.value }))}
                            placeholder="TWE"
                            className={`w-24 rounded-lg border px-2 py-1 text-right font-mono text-xs font-bold outline-none ${inputBoxClass(st)}`}
                          />
                          {st === 'bad' && (
                            <div className="mt-0.5 font-mono text-[10px] text-rose-600">
                              {formatVnNumber(mfepExpected.twe[j])}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={mfepBestAlt}
                onChange={(e) => setMfepBestAlt(e.target.value)}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-700 dark:bg-zinc-950"
              >
                <option value="">-- Chọn hệ thống tối ưu --</option>
                {mfepProblem.alternatives.map((a, j) => (
                  <option key={j} value={j}>{a}</option>
                ))}
              </select>
              <button
                onClick={handleGradeMfep}
                className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
              >
                Chấm bài MFEP
              </button>
              <button
                onClick={() => setShowMfepSolution((v) => !v)}
                className="rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
              >
                {showMfepSolution ? 'Ẩn lời giải' : 'Xem lời giải'}
              </button>
            </div>

            {showMfepSolution && (
              <div className="rounded-xl bg-zinc-50 p-4 font-mono text-xs leading-relaxed dark:bg-zinc-950/60">
                {mfepProblem.alternatives.map((alt, j) => (
                  <div key={j}>
                    • TWE({alt}) = <strong>{formatVnNumber(mfepExpected.twe[j])}</strong>
                  </div>
                ))}
                <div className="mt-1 font-sans text-emerald-700 dark:text-emerald-400">
                  ⇒ Chọn <strong>{mfepProblem.alternatives[mfepExpected.bestIndex]}</strong> ({formatVnNumber(mfepExpected.maxTwe)}).
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================== TAB 3: UNCERTAINTY ===================== */}
      {tab === 'uncertainty' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESET_UNCERTAINTY_PROBLEMS.map((p) => (
              <button
                key={p.id}
                onClick={() => selectUncProblem(p)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  uncProblem.id === p.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {p.title.replace('Bài tập luyện 5 tiêu chuẩn: ', '')}
              </button>
            ))}
            <button
              onClick={() => selectUncProblem(generateRandomUncertaintyProblem())}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Sinh đề mới
            </button>
          </div>

          <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <p className="text-xs text-zinc-600 dark:text-zinc-400">{uncProblem.scenario}</p>

            <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-xs">
                <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60">
                  <tr>
                    <th className="px-3.5 py-2.5 text-left">Phương án</th>
                    {uncProblem.states.map((s, j) => (
                      <th key={j} className="px-3.5 py-2.5 text-right">{s}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/80 font-mono dark:divide-zinc-800">
                  {uncProblem.alternatives.map((alt, i) => (
                    <tr key={i}>
                      <td className="px-3.5 py-2.5 font-sans font-medium">{alt}</td>
                      {uncProblem.payoffs[i].map((val, j) => (
                        <td key={j} className="px-3.5 py-2.5 text-right">{formatVnNumber(val)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
              {[
                { key: 'maximax', name: '1. Maximax (Lạc quan)', exp: uncExpected.maximax },
                { key: 'maximin', name: '2. Maximin (Bi quan)', exp: uncExpected.maximin },
                { key: 'eq', name: '3. Đồng đều ngẫu nhiên', exp: { value: uncExpected.equallyLikely.value, bestIndex: uncExpected.equallyLikely.bestIndex } },
                { key: 'hurwicz', name: `4. Hurwicz (α = ${formatVnNumber(uncProblem.alpha)})`, exp: { value: uncExpected.hurwicz.value, bestIndex: uncExpected.hurwicz.bestIndex } },
                { key: 'regret', name: '5. Minimax tiếc nuối', exp: { value: uncExpected.minimaxRegret.value, bestIndex: uncExpected.minimaxRegret.bestIndex } },
              ].map((item) => {
                const parsedVal = parseFlexibleNumber(uncValues[item.key] ?? '');
                const valOk = parsedVal !== null && isCloseEnough(parsedVal, item.exp.value, 0.05);
                const chosenIdx = uncChoices[item.key] !== undefined && uncChoices[item.key] !== '' ? Number(uncChoices[item.key]) : -1;
                const altOk =
                  chosenIdx === item.exp.bestIndex ||
                  (item.key === 'regret' && chosenIdx >= 0 && uncExpected.minimaxRegret.maxRegrets[chosenIdx] === item.exp.value);

                return (
                  <div key={item.key} className="space-y-2 rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
                    <div className="font-semibold text-zinc-900 dark:text-zinc-100">{item.name}</div>
                    <input
                      type="text"
                      value={uncValues[item.key] ?? ''}
                      onChange={(e) => setUncValues((p) => ({ ...p, [item.key]: e.target.value }))}
                      placeholder="Giá trị tối ưu"
                      className={`w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs outline-none ${inputBoxClass(!uncGraded ? 'idle' : valOk ? 'ok' : 'bad')}`}
                    />
                    <select
                      value={uncChoices[item.key] ?? ''}
                      onChange={(e) => setUncChoices((p) => ({ ...p, [item.key]: e.target.value }))}
                      className={`w-full rounded-lg border px-2.5 py-1.5 text-xs outline-none ${
                        !uncGraded ? 'border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900' : altOk ? 'border-emerald-500 bg-emerald-50/70' : 'border-rose-400 bg-rose-50/70'
                      }`}
                    >
                      <option value="">-- Chọn phương án --</option>
                      {uncProblem.alternatives.map((a, idx) => (
                        <option key={idx} value={idx}>{a}</option>
                      ))}
                    </select>
                    {uncGraded && (!valOk || !altOk) && (
                      <div className="text-[11px] text-rose-600">
                        Đúng: {formatVnNumber(item.exp.value)} ({uncProblem.alternatives[item.exp.bestIndex]})
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                setUncGraded(true);
                markDssComplete(uncProblem.id);
              }}
              className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
            >
              Chấm cả 5 tiêu chuẩn
            </button>
          </div>
        </div>
      )}

      {/* ===================== TAB 4: SOLVER ===================== */}
      {tab === 'solver' && (
        <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Tự nhập ma trận đề để dò đáp án làm tay
              </h2>
              <p className="text-xs text-zinc-500">Số liệu cập nhật kết quả tức thì.</p>
            </div>
            <div className="flex gap-1.5 text-xs">
              <button
                onClick={() => {
                  setSolverAlts((a) => [...a, `PA ${a.length + 1}`]);
                  setSolverPayoffs((p) => [...p, solverStates.map(() => '0')]);
                }}
                disabled={solverAlts.length >= 5}
                className="rounded-lg border border-zinc-200 px-2.5 py-1 disabled:opacity-40 dark:border-zinc-700"
              >
                + Hàng
              </button>
              <button
                onClick={() => {
                  setSolverStates((s) => [...s, `S${s.length + 1}`]);
                  setSolverProbs((pr) => [...pr, '0']);
                  setSolverPayoffs((p) => p.map((r) => [...r, '0']));
                }}
                disabled={solverStates.length >= 4}
                className="rounded-lg border border-zinc-200 px-2.5 py-1 disabled:opacity-40 dark:border-zinc-700"
              >
                + Cột
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-xs">
              <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60">
                <tr>
                  <th className="px-2.5 py-2 text-left">Phương án</th>
                  {solverStates.map((st, j) => (
                    <th key={j} className="px-2 py-2 text-right">{st}</th>
                  ))}
                  <th className="px-3 py-2 text-right">EMV</th>
                  <th className="px-3 py-2 text-right">EOL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                {solverAlts.map((alt, i) => (
                  <tr key={i}>
                    <td className="px-2.5 py-1.5">
                      <input
                        value={alt}
                        onChange={(e) => {
                          const next = [...solverAlts];
                          next[i] = e.target.value;
                          setSolverAlts(next);
                        }}
                        className="w-32 bg-transparent font-medium outline-none"
                      />
                    </td>
                    {solverStates.map((_, j) => (
                      <td key={j} className="px-2 py-1.5 text-right">
                        <input
                          value={solverPayoffs[i][j]}
                          onChange={(e) => {
                            const next = solverPayoffs.map((r) => [...r]);
                            next[i][j] = e.target.value;
                            setSolverPayoffs(next);
                          }}
                          className="w-20 rounded border border-zinc-200 px-2 py-1 text-right font-mono dark:border-zinc-700 dark:bg-zinc-950"
                        />
                      </td>
                    ))}
                    <td className="px-3 py-1.5 text-right font-mono font-semibold">{formatVnNumber(solverComputed.risk.emv[i])}</td>
                    <td className="px-3 py-1.5 text-right font-mono font-semibold">{formatVnNumber(solverComputed.risk.eol[i])}</td>
                  </tr>
                ))}
                <tr className="bg-zinc-50 dark:bg-zinc-950/60">
                  <td className="px-2.5 py-1.5 font-semibold">Xác suất P(S<sub>j</sub>)</td>
                  {solverProbs.map((pr, j) => (
                    <td key={j} className="px-2 py-1.5 text-right">
                      <input
                        value={pr}
                        onChange={(e) => {
                          const next = [...solverProbs];
                          next[j] = e.target.value;
                          setSolverProbs(next);
                        }}
                        className="w-20 rounded border border-zinc-200 px-2 py-1 text-right font-mono dark:border-zinc-700 dark:bg-zinc-950"
                      />
                    </td>
                  ))}
                  <td colSpan={2} className="px-3 py-1.5 text-right font-mono">
                    ∑P = <span className={Math.abs(solverComputed.probSum - 1) < 0.001 ? 'text-emerald-600' : 'text-rose-600'}>{formatVnNumber(solverComputed.probSum)}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-zinc-600 dark:text-zinc-400">
            <label className="flex items-center gap-2">
              Giá thông tin:
              <input value={solverInfoPrice} onChange={(e) => setSolverInfoPrice(e.target.value)} className="w-24 rounded-lg border border-zinc-200 px-2 py-1 font-mono dark:border-zinc-700 dark:bg-zinc-950" />
            </label>
            <label className="flex items-center gap-2">
              Hurwicz α:
              <input value={solverAlpha} onChange={(e) => setSolverAlpha(e.target.value)} className="w-16 rounded-lg border border-zinc-200 px-2 py-1 font-mono dark:border-zinc-700 dark:bg-zinc-950" />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-xl bg-zinc-50 p-4 font-mono space-y-1 dark:bg-zinc-950/60">
              <div className="font-sans font-bold text-zinc-900 dark:text-zinc-100">Điều kiện Rủi ro</div>
              <div>MaxEMV = <strong>{formatVnNumber(solverComputed.risk.maxEmv)}</strong> ({solverAlts[solverComputed.risk.bestEmvIndex]})</div>
              <div>MinEOL = <strong>{formatVnNumber(solverComputed.risk.minEol)}</strong> ({solverAlts[solverComputed.risk.bestEolIndex]})</div>
              <div>EVWPI = <strong>{formatVnNumber(solverComputed.risk.evwpi)}</strong> · EVPI = <strong>{formatVnNumber(solverComputed.risk.evpi)}</strong></div>
              {solverComputed.infoP !== undefined && (
                <div className="font-sans">
                  Mua TT ({formatVnNumber(solverComputed.infoP)}): <strong>{solverComputed.risk.shouldBuyInfo ? 'Nên mua' : 'Không nên mua (Đắt)'}</strong>
                </div>
              )}
            </div>
            <div className="rounded-xl bg-zinc-50 p-4 font-mono space-y-1 dark:bg-zinc-950/60">
              <div className="font-sans font-bold text-zinc-900 dark:text-zinc-100">5 chuẩn Không chắc chắn</div>
              <div>Maximax: <strong>{formatVnNumber(solverComputed.unc.maximax.value)}</strong> ({solverAlts[solverComputed.unc.maximax.bestIndex]})</div>
              <div>Maximin: <strong>{formatVnNumber(solverComputed.unc.maximin.value)}</strong> ({solverAlts[solverComputed.unc.maximin.bestIndex]})</div>
              <div>Đồng đều: <strong>{formatVnNumber(solverComputed.unc.equallyLikely.value)}</strong> ({solverAlts[solverComputed.unc.equallyLikely.bestIndex]})</div>
              <div>Hurwicz ({solverComputed.alpha}): <strong>{formatVnNumber(solverComputed.unc.hurwicz.value)}</strong> ({solverAlts[solverComputed.unc.hurwicz.bestIndex]})</div>
              <div>Minimax: <strong>{formatVnNumber(solverComputed.unc.minimaxRegret.value)}</strong> ({solverAlts[solverComputed.unc.minimaxRegret.bestIndex]})</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
