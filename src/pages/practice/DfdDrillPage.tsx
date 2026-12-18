import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Layers,
  XCircle,
} from 'lucide-react';
import {
  DFD_ANALYSIS_DRILLS,
  DFD_BUG_SCENARIOS,
} from '../../data/practice/dfdDrillsData';
import { useProgress } from '../../context/ProgressContext';

export const DfdDrillPage: React.FC = () => {
  const { state, markDfdComplete } = useProgress();
  const [mode, setMode] = useState<'bugs' | 'analysis'>('bugs');

  // ==================== BUG CATCHER STATE ====================
  const [bugIdx, setBugIdx] = useState(0);
  const [pickedTarget, setPickedTarget] = useState<string | null>(null);
  const [pickedReason, setPickedReason] = useState<number | null>(null);

  const scenario = DFD_BUG_SCENARIOS[bugIdx];
  const targetCorrect = pickedTarget === scenario.bugTargetId;
  const reasonCorrect = pickedReason === scenario.correctReasonIndex;

  const selectScenario = (idx: number) => {
    setBugIdx(idx);
    setPickedTarget(null);
    setPickedReason(null);
  };

  const handlePickReason = (idx: number) => {
    setPickedReason(idx);
    if (targetCorrect && idx === scenario.correctReasonIndex) {
      markDfdComplete(scenario.id);
    }
  };

  // ==================== ANALYSIS DRILL STATE ====================
  const [drillIdx, setDrillIdx] = useState(0);
  const [catAnswers, setCatAnswers] = useState<Record<string, string>>({});
  const [catGraded, setCatGraded] = useState(false);
  const [consAnswer, setConsAnswer] = useState<number | null>(null);

  const drill = DFD_ANALYSIS_DRILLS[drillIdx];

  const selectDrill = (idx: number) => {
    setDrillIdx(idx);
    setCatAnswers({});
    setCatGraded(false);
    setConsAnswer(null);
  };

  const getNodePos = (id: string) =>
    scenario.nodes.find((n) => n.id === id) ?? { x: 0, y: 0 };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-100 px-2.5 py-1 text-xs font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
          <GitBranch className="h-3.5 w-3.5" />
          PHÒNG LUYỆN BFD &amp; DFD (CHƯƠNG 5 &amp; 6)
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          Bắt lỗi vi phạm Luật vàng DFD &amp; Nháp phân tích đề thi
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Luyện phản xạ nhận diện các lỗi dễ mất điểm nhất khi vẽ tay sơ đồ BFD/DFD trong phòng thi.
        </p>
      </div>

      {/* Mode switch */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMode('bugs')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
            mode === 'bugs'
              ? 'bg-violet-600 text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <AlertTriangle className="h-4 w-4" />
          1. Trò chơi Bắt lỗi DFD ({DFD_BUG_SCENARIOS.length} bẫy)
        </button>
        <button
          onClick={() => setMode('analysis')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
            mode === 'analysis'
              ? 'bg-violet-600 text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <Layers className="h-4 w-4" />
          2. Luyện Nháp phân loại &amp; Bảo toàn luồng ({DFD_ANALYSIS_DRILLS.length} đề)
        </button>
      </div>

      {/* ==================== MODE 1: SPOT THE BUG ==================== */}
      {mode === 'bugs' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {DFD_BUG_SCENARIOS.map((sc, i) => {
              const done = state.dfdCompletedIds.includes(sc.id);
              return (
                <button
                  key={sc.id}
                  onClick={() => selectScenario(i)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    bugIdx === i
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  Bẫy {i + 1}
                  {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{scenario.title}</h2>
              <span className="rounded-lg bg-violet-100 px-2.5 py-1 text-xs font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                {scenario.level}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">{scenario.description}</p>

            {/* Interactive SVG */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              <div className="mb-2 text-center text-xs font-semibold text-violet-600 dark:text-violet-400">
                👉 Bước 1: Bấm trực tiếp vào MŨI TÊN hoặc ĐỐI TƯỢNG bị sai trên sơ đồ bên dưới
              </div>
              <svg viewBox="0 0 700 280" className="mx-auto w-full min-w-[580px] max-w-5xl select-none">
                <defs>
                  <marker id="drillArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                  </marker>
                  <marker id="drillArrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
                  </marker>
                  <marker id="drillArrGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
                  </marker>
                </defs>

                {/* Edges */}
                {scenario.edges.map((e) => {
                  const a = getNodePos(e.from);
                  const b = getNodePos(e.to);
                  const dx = b.x - a.x;
                  const dy = b.y - a.y;
                  const len = Math.hypot(dx, dy) || 1;
                  const padA = 54;
                  const padB = 54;
                  const x1 = a.x + (dx / len) * padA;
                  const y1 = a.y + (dy / len) * padA;
                  const x2 = b.x - (dx / len) * padB;
                  const y2 = b.y - (dy / len) * padB;
                  const mx = (x1 + x2) / 2;
                  const my = (y1 + y2) / 2 - 8;

                  const isSelected = pickedTarget === e.id;
                  const stroke = isSelected
                    ? e.isBug
                      ? '#059669'
                      : '#e11d48'
                    : '#475569';
                  const marker = isSelected
                    ? e.isBug
                      ? 'url(#drillArrGreen)'
                      : 'url(#drillArrRed)'
                    : 'url(#drillArr)';

                  return (
                    <g
                      key={e.id}
                      onClick={() => setPickedTarget(e.id)}
                      className="cursor-pointer"
                    >
                      {/* Wide invisible click hitbox */}
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth="18" />
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={stroke}
                        strokeWidth={isSelected ? '3.5' : '2.2'}
                        markerEnd={marker}
                      />
                      <rect
                        x={mx - 48}
                        y={my - 11}
                        width="96"
                        height="16"
                        rx="4"
                        fill={isSelected ? (e.isBug ? '#d1fae5' : '#ffe4e6') : '#ffffff'}
                        stroke={isSelected ? stroke : '#cbd5e1'}
                      />
                      <text x={mx} y={my} textAnchor="middle" fill={stroke} fontSize="10" fontWeight="700">
                        {e.label}
                      </text>
                    </g>
                  );
                })}

                {/* Nodes */}
                {scenario.nodes.map((n) => {
                  const isSelected = pickedTarget === n.id;
                  const highlightStroke = isSelected
                    ? n.isBug
                      ? '#059669'
                      : '#e11d48'
                    : undefined;

                  if (n.type === 'entity') {
                    return (
                      <g key={n.id} onClick={() => setPickedTarget(n.id)} className="cursor-pointer">
                        <rect
                          x={n.x - 56}
                          y={n.y - 24}
                          width="112"
                          height="48"
                          rx="4"
                          fill="#fef3c7"
                          stroke={highlightStroke ?? '#d97706'}
                          strokeWidth={isSelected ? '3.5' : '2'}
                        />
                        <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#78350f" fontSize="11.5" fontWeight="700">
                          {n.label}
                        </text>
                      </g>
                    );
                  }
                  if (n.type === 'process') {
                    return (
                      <g key={n.id} onClick={() => setPickedTarget(n.id)} className="cursor-pointer">
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r="45"
                          fill="#eff6ff"
                          stroke={highlightStroke ?? '#2563eb'}
                          strokeWidth={isSelected ? '3.5' : '2.2'}
                        />
                        <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#1e3a8a" fontSize="10.5" fontWeight="700">
                          {n.label}
                        </text>
                      </g>
                    );
                  }
                  // store
                  return (
                    <g key={n.id} onClick={() => setPickedTarget(n.id)} className="cursor-pointer">
                      <rect x={n.x - 66} y={n.y - 18} width="132" height="36" fill="#ecfdf5" />
                      <line x1={n.x - 66} y1={n.y - 18} x2={n.x + 66} y2={n.y - 18} stroke={highlightStroke ?? '#059669'} strokeWidth={isSelected ? '3.5' : '2.2'} />
                      <line x1={n.x - 66} y1={n.y + 18} x2={n.x + 66} y2={n.y + 18} stroke={highlightStroke ?? '#059669'} strokeWidth={isSelected ? '3.5' : '2.2'} />
                      <line x1={n.x - 66} y1={n.y - 18} x2={n.x - 66} y2={n.y + 18} stroke={highlightStroke ?? '#059669'} strokeWidth={isSelected ? '3.5' : '2.2'} />
                      <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="700">
                        {n.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {pickedTarget && !targetCorrect && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                <XCircle className="h-4 w-4 shrink-0" />
                Đối tượng/mũi tên bạn vừa bấm vẫn hợp lệ! Hãy rà lại 3 luật cấm và thử bấm đối tượng khác nhé.
              </div>
            )}

            {targetCorrect && (
              <div className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Chính xác! Bạn đã bắt đúng chỗ bị lỗi. Bước 2: Chọn lý do vi phạm:
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {scenario.question}
                </div>
                <div className="space-y-2">
                  {scenario.reasonOptions.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePickReason(idx)}
                      className={`block w-full rounded-xl border p-3 text-left text-xs transition ${
                        pickedReason === null
                          ? 'border-slate-200 bg-white hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900'
                          : idx === scenario.correctReasonIndex
                          ? 'border-emerald-500 bg-emerald-100 font-bold text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                          : idx === pickedReason
                          ? 'border-rose-500 bg-rose-100 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                          : 'border-slate-200 opacity-50 dark:border-slate-800'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  ))}
                </div>
                {pickedReason !== null && (
                  <div className="rounded-xl bg-white p-3 text-xs text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    <strong>{reasonCorrect ? '✓ Hoàn hảo!' : 'Giải thích chuẩn thi:'}</strong>{' '}
                    {scenario.explanation}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== MODE 2: ANALYSIS DRILL ==================== */}
      {mode === 'analysis' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {DFD_ANALYSIS_DRILLS.map((d, i) => (
              <button
                key={d.id}
                onClick={() => selectDrill(i)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  drillIdx === i
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {d.title}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <span className="text-[11px] font-bold uppercase text-violet-600 dark:text-violet-400">
                {drill.sourceLabel}
              </span>
              <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-white">{drill.title}</h2>
              <p className="mt-1.5 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                {drill.prompt}
              </p>
            </div>

            <div>
              <div className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                Bước nháp 1: Phân loại đúng 12 đối tượng sau vào 4 nhóm thành phần DFD:
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {drill.items.map((item) => {
                  const chosen = catAnswers[item.id] ?? '';
                  const ok = chosen === item.category;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-3 text-xs ${
                        !catGraded
                          ? 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/50'
                          : ok
                          ? 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30'
                          : 'border-rose-400 bg-rose-50/50 dark:bg-rose-950/30'
                      }`}
                    >
                      <div className="font-bold text-slate-900 dark:text-white">{item.text}</div>
                      <select
                        value={chosen}
                        onChange={(e) =>
                          setCatAnswers((p) => ({ ...p, [item.id]: e.target.value }))
                        }
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs outline-none dark:border-slate-700 dark:bg-slate-900"
                      >
                        <option value="">-- Chọn loại DFD --</option>
                        <option value="entity">Tác nhân ngoài (HCN kín)</option>
                        <option value="process">Tiến trình (Hình tròn)</option>
                        <option value="store">Kho dữ liệu (D1, D2...)</option>
                        <option value="flow">Luồng dữ liệu (Mũi tên)</option>
                      </select>
                      {catGraded && !ok && (
                        <div className="mt-1 text-[11px] font-semibold text-rose-600">
                          Đúng:{' '}
                          {item.category === 'entity'
                            ? 'Tác nhân ngoài'
                            : item.category === 'process'
                            ? 'Tiến trình'
                            : item.category === 'store'
                            ? 'Kho dữ liệu'
                            : 'Luồng dữ liệu'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => {
                  setCatGraded(true);
                  const allOk = drill.items.every((i) => catAnswers[i.id] === i.category);
                  if (allOk) markDfdComplete(drill.id);
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
              >
                <CheckCircle2 className="h-4 w-4" />
                Kiểm tra bước nháp phân loại
              </button>
            </div>

            {/* Conservation question */}
            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400">
                Bước nháp 2: Kiểm tra bảo toàn luồng &amp; nghiệp vụ
              </div>
              <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                {drill.conservationQuestion.question}
              </p>
              <div className="mt-3 space-y-2">
                {drill.conservationQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setConsAnswer(idx)}
                    className={`block w-full rounded-xl border p-3 text-left text-xs transition ${
                      consAnswer === null
                        ? 'border-slate-200 hover:border-blue-400 dark:border-slate-700'
                        : idx === drill.conservationQuestion.correctIndex
                        ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : idx === consAnswer
                        ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                        : 'border-slate-200 opacity-50 dark:border-slate-800'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}. {opt}
                  </button>
                ))}
              </div>
              {consAnswer !== null && (
                <div className="mt-3 rounded-xl bg-blue-50/70 p-3 text-xs text-slate-700 dark:bg-blue-950/30 dark:text-slate-300">
                  <strong>Giải thích:</strong> {drill.conservationQuestion.explanation}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
