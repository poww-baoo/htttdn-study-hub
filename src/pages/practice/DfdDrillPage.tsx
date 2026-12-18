import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import {
  DFD_ANALYSIS_DRILLS,
  DFD_BUG_SCENARIOS,
} from '../../data/practice/dfdDrillsData';
import { useProgress } from '../../context/ProgressContext';

export const DfdDrillPage: React.FC = () => {
  const { state, markDfdComplete } = useProgress();
  const [mode, setMode] = useState<'bugs' | 'analysis'>('bugs');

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
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
          Luyện Bắt lỗi &amp; Nháp DFD
        </h1>
        <p className="mt-1 text-xs text-zinc-500">
          Tìm lỗi vi phạm Luật vàng DFD trên sơ đồ và luyện bước nháp phân loại thành phần.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setMode('bugs')}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
            mode === 'bugs'
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          1. Bắt lỗi DFD ({DFD_BUG_SCENARIOS.length} bẫy)
        </button>
        <button
          onClick={() => setMode('analysis')}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
            mode === 'analysis'
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
              : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          2. Nháp phân loại &amp; Bảo toàn luồng ({DFD_ANALYSIS_DRILLS.length} đề)
        </button>
      </div>

      {mode === 'bugs' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {DFD_BUG_SCENARIOS.map((sc, i) => {
              const done = state.dfdCompletedIds.includes(sc.id);
              return (
                <button
                  key={sc.id}
                  onClick={() => selectScenario(i)}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-medium transition ${
                    bugIdx === i
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                  }`}
                >
                  Bẫy {i + 1}
                  {done && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{scenario.title}</h2>
              <span className="font-mono text-[11px] text-zinc-400">{scenario.level}</span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{scenario.description}</p>

            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-2 text-center text-[11px] font-medium text-zinc-500">
                Bước 1: Bấm trực tiếp vào mũi tên hoặc đối tượng bị sai trên sơ đồ
              </div>
              <svg viewBox="0 0 700 280" className="mx-auto w-full min-w-[560px] max-w-3xl select-none">
                <defs>
                  <marker id="drillArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#52525b" />
                  </marker>
                  <marker id="drillArrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
                  </marker>
                  <marker id="drillArrGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
                  </marker>
                </defs>

                {scenario.edges.map((e) => {
                  const a = getNodePos(e.from);
                  const b = getNodePos(e.to);
                  const dx = b.x - a.x;
                  const dy = b.y - a.y;
                  const len = Math.hypot(dx, dy) || 1;
                  const x1 = a.x + (dx / len) * 54;
                  const y1 = a.y + (dy / len) * 54;
                  const x2 = b.x - (dx / len) * 54;
                  const y2 = b.y - (dy / len) * 54;
                  const mx = (x1 + x2) / 2;
                  const my = (y1 + y2) / 2 - 8;

                  const isSelected = pickedTarget === e.id;
                  const stroke = isSelected ? (e.isBug ? '#059669' : '#e11d48') : '#52525b';
                  const marker = isSelected
                    ? e.isBug
                      ? 'url(#drillArrGreen)'
                      : 'url(#drillArrRed)'
                    : 'url(#drillArr)';

                  return (
                    <g key={e.id} onClick={() => setPickedTarget(e.id)} className="cursor-pointer">
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth="18" />
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={isSelected ? '3.2' : '2'} markerEnd={marker} />
                      <rect
                        x={mx - 48}
                        y={my - 11}
                        width="96"
                        height="16"
                        rx="4"
                        fill={isSelected ? (e.isBug ? '#d1fae5' : '#ffe4e6') : '#ffffff'}
                        stroke={isSelected ? stroke : '#d4d4d8'}
                      />
                      <text x={mx} y={my} textAnchor="middle" fill={stroke} fontSize="10" fontWeight="600">
                        {e.label}
                      </text>
                    </g>
                  );
                })}

                {scenario.nodes.map((n) => {
                  const isSelected = pickedTarget === n.id;
                  const highlightStroke = isSelected ? (n.isBug ? '#059669' : '#e11d48') : undefined;

                  if (n.type === 'entity') {
                    return (
                      <g key={n.id} onClick={() => setPickedTarget(n.id)} className="cursor-pointer">
                        <rect x={n.x - 56} y={n.y - 24} width="112" height="48" rx="4" fill="#fef3c7" stroke={highlightStroke ?? '#d97706'} strokeWidth={isSelected ? '3.2' : '1.8'} />
                        <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#78350f" fontSize="11.5" fontWeight="700">{n.label}</text>
                      </g>
                    );
                  }
                  if (n.type === 'process') {
                    return (
                      <g key={n.id} onClick={() => setPickedTarget(n.id)} className="cursor-pointer">
                        <circle cx={n.x} cy={n.y} r="45" fill="#eff6ff" stroke={highlightStroke ?? '#2563eb'} strokeWidth={isSelected ? '3.2' : '2'} />
                        <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#1e3a8a" fontSize="10.5" fontWeight="700">{n.label}</text>
                      </g>
                    );
                  }
                  return (
                    <g key={n.id} onClick={() => setPickedTarget(n.id)} className="cursor-pointer">
                      <rect x={n.x - 66} y={n.y - 18} width="132" height="36" fill="#ecfdf5" />
                      <line x1={n.x - 66} y1={n.y - 18} x2={n.x + 66} y2={n.y - 18} stroke={highlightStroke ?? '#059669'} strokeWidth={isSelected ? '3.2' : '2'} />
                      <line x1={n.x - 66} y1={n.y + 18} x2={n.x + 66} y2={n.y + 18} stroke={highlightStroke ?? '#059669'} strokeWidth={isSelected ? '3.2' : '2'} />
                      <line x1={n.x - 66} y1={n.y - 18} x2={n.x - 66} y2={n.y + 18} stroke={highlightStroke ?? '#059669'} strokeWidth={isSelected ? '3.2' : '2'} />
                      <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="700">{n.label}</text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {pickedTarget && !targetCorrect && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-xs text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300">
                <XCircle className="h-4 w-4 shrink-0" />
                Chỗ này vẫn hợp lệ — hãy thử bấm vào mũi tên hoặc đối tượng khác nhé.
              </div>
            )}

            {targetCorrect && (
              <div className="space-y-3 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Đúng vị trí lỗi! Bước 2: Chọn lý do vi phạm:
                </div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{scenario.question}</div>
                <div className="space-y-2">
                  {scenario.reasonOptions.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePickReason(idx)}
                      className={`block w-full rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                        pickedReason === null
                          ? 'border-zinc-200 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900'
                          : idx === scenario.correctReasonIndex
                          ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : idx === pickedReason
                          ? 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                          : 'border-zinc-200 opacity-45 dark:border-zinc-800'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  ))}
                </div>
                {pickedReason !== null && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    <strong>{reasonCorrect ? '✓ Chính xác:' : 'Giải thích:'}</strong> {scenario.explanation}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {mode === 'analysis' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {DFD_ANALYSIS_DRILLS.map((d, i) => (
              <button
                key={d.id}
                onClick={() => selectDrill(i)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  drillIdx === i
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {d.title}
              </button>
            ))}
          </div>

          <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div>
              <span className="font-mono text-[11px] text-zinc-400">{drill.sourceLabel}</span>
              <h2 className="mt-0.5 text-base font-bold text-zinc-900 dark:text-zinc-100">{drill.title}</h2>
              <p className="mt-2 rounded-xl bg-zinc-50 p-3.5 text-xs leading-relaxed text-zinc-600 dark:bg-zinc-950/60 dark:text-zinc-400">
                {drill.prompt}
              </p>
            </div>

            <div>
              <div className="mb-2.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                Phân loại 12 đối tượng vào 4 nhóm thành phần DFD:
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
                          ? 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950/40'
                          : ok
                          ? 'border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/20'
                          : 'border-rose-400 bg-rose-50/40 dark:bg-rose-950/20'
                      }`}
                    >
                      <div className="font-semibold text-zinc-900 dark:text-zinc-100">{item.text}</div>
                      <select
                        value={chosen}
                        onChange={(e) => setCatAnswers((p) => ({ ...p, [item.id]: e.target.value }))}
                        className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs outline-none dark:border-zinc-700 dark:bg-zinc-900"
                      >
                        <option value="">-- Chọn loại --</option>
                        <option value="entity">Tác nhân ngoài</option>
                        <option value="process">Tiến trình</option>
                        <option value="store">Kho dữ liệu</option>
                        <option value="flow">Luồng dữ liệu</option>
                      </select>
                      {catGraded && !ok && (
                        <div className="mt-1 text-[11px] font-medium text-rose-600">
                          Đúng: {item.category === 'entity' ? 'Tác nhân ngoài' : item.category === 'process' ? 'Tiến trình' : item.category === 'store' ? 'Kho dữ liệu' : 'Luồng dữ liệu'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => {
                  setCatGraded(true);
                  if (drill.items.every((i) => catAnswers[i.id] === i.category)) markDfdComplete(drill.id);
                }}
                className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
              >
                Kiểm tra phân loại
              </button>
            </div>

            <div className="border-t border-zinc-100 pt-4 dark:border-zinc-800">
              <div className="text-xs font-semibold text-zinc-500">Câu hỏi kiểm tra bảo toàn luồng</div>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {drill.conservationQuestion.question}
              </p>
              <div className="mt-3 space-y-2">
                {drill.conservationQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setConsAnswer(idx)}
                    className={`block w-full rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                      consAnswer === null
                        ? 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800'
                        : idx === drill.conservationQuestion.correctIndex
                        ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : idx === consAnswer
                        ? 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                        : 'border-zinc-200 opacity-45 dark:border-zinc-800'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}. {opt}
                  </button>
                ))}
              </div>
              {consAnswer !== null && (
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <strong>Giải thích:</strong> {drill.conservationQuestion.explanation}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
