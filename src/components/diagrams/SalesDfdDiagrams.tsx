import React, { useState } from 'react';

type DiagramLevel = 'dfb' | 'context' | 'level0' | 'level1';

export const SalesDfdDiagrams: React.FC<{ initialTab?: DiagramLevel }> = ({
  initialTab = 'dfb',
}) => {
  const [tab, setTab] = useState<DiagramLevel>(initialTab);
  const [highlightBoundary, setHighlightBoundary] = useState(false);

  const tabs: Array<{ id: DiagramLevel; label: string; badge: string }> = [
    { id: 'dfb', label: '1. Sơ đồ BFD / DFB', badge: 'Cây chức năng' },
    { id: 'context', label: '2. DFD Ngữ cảnh', badge: '1 hình tròn · 7 luồng' },
    { id: 'level0', label: '3. DFD Mức Đỉnh', badge: '4 tiến trình · 3 kho' },
    { id: 'level1', label: '4. DFD Dưới đỉnh (2.0)', badge: 'Phân rã 2.1–2.3' },
  ];

  const boundaryStroke = highlightBoundary ? '#e11d48' : '#2563eb';
  const internalStroke = highlightBoundary ? '#94a3b8' : '#475569';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                tab === t.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {t.label}{' '}
              <span
                className={`ml-1 rounded px-1.5 py-0.5 text-[10px] ${
                  tab === t.id
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                {t.badge}
              </span>
            </button>
          ))}
        </div>

        {(tab === 'context' || tab === 'level0' || tab === 'level1') && (
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300">
            <input
              type="checkbox"
              checked={highlightBoundary}
              onChange={(e) => setHighlightBoundary(e.target.checked)}
              className="accent-rose-600"
            />
            Làm nổi bật luồng biên (kiểm tra bảo toàn luồng)
          </label>
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-950">
        {tab === 'dfb' && (
          <svg viewBox="0 0 920 340" className="mx-auto w-full min-w-[720px] max-w-4xl">
            {/* Root */}
            <rect x="355" y="15" width="210" height="44" rx="6" fill="#1d4ed8" />
            <text x="460" y="42" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
              0. Quản lý bán hàng
            </text>

            {/* Trunk lines */}
            <line x1="460" y1="59" x2="460" y2="85" stroke="#64748b" strokeWidth="2" />
            <line x1="115" y1="85" x2="805" y2="85" stroke="#64748b" strokeWidth="2" />
            {[115, 345, 575, 805].map((x) => (
              <line key={x} x1={x} y1="85" x2={x} y2="110" stroke="#64748b" strokeWidth="2" />
            ))}

            {/* Level 1 */}
            {[
              { x: 25, w: 180, l1: '1. Tiếp nhận &', l2: 'xử lý đơn hàng' },
              { x: 255, w: 180, l1: '2. Lập hóa đơn', l2: '& thu tiền' },
              { x: 485, w: 180, l1: '3. Quản lý', l2: 'nhập kho' },
              { x: 715, w: 180, l1: '4. Lập báo cáo', l2: 'thống kê' },
            ].map((b, i) => (
              <g key={i}>
                <rect
                  x={b.x}
                  y="110"
                  width={b.w}
                  height="52"
                  rx="6"
                  fill="#eff6ff"
                  stroke="#2563eb"
                  strokeWidth="2"
                />
                <text x={b.x + b.w / 2} y="132" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">
                  {b.l1}
                </text>
                <text x={b.x + b.w / 2} y="149" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">
                  {b.l2}
                </text>
              </g>
            ))}

            {/* Branch 1 -> 1.1, 1.2 */}
            <line x1="115" y1="162" x2="115" y2="195" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="65" y1="195" x2="165" y2="195" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="65" y1="195" x2="65" y2="218" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="165" y1="195" x2="165" y2="218" stroke="#94a3b8" strokeWidth="1.7" />

            {/* Branch 2 -> 2.1, 2.2, 2.3 */}
            <line x1="345" y1="162" x2="345" y2="195" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="258" y1="195" x2="432" y2="195" stroke="#94a3b8" strokeWidth="1.7" />
            {[258, 345, 432].map((x) => (
              <line key={x} x1={x} y1="195" x2={x} y2="218" stroke="#94a3b8" strokeWidth="1.7" />
            ))}

            {/* Branch 3 -> 3.1, 3.2 */}
            <line x1="575" y1="162" x2="575" y2="195" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="525" y1="195" x2="625" y2="195" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="525" y1="195" x2="525" y2="218" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="625" y1="195" x2="625" y2="218" stroke="#94a3b8" strokeWidth="1.7" />

            {/* Branch 4 -> 4.1, 4.2 */}
            <line x1="805" y1="162" x2="805" y2="195" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="755" y1="195" x2="855" y2="195" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="755" y1="195" x2="755" y2="218" stroke="#94a3b8" strokeWidth="1.7" />
            <line x1="855" y1="195" x2="855" y2="218" stroke="#94a3b8" strokeWidth="1.7" />

            {/* Level 2 leaves */}
            {[
              { cx: 65, w: 92, lines: ['1.1 Tiếp nhận', 'đơn đặt hàng'] },
              { cx: 165, w: 92, lines: ['1.2 Kiểm tra', 'KH & tồn kho'] },
              { cx: 258, w: 80, lines: ['2.1 Lập HĐ', 'bán hàng'] },
              { cx: 345, w: 80, lines: ['2.2 Cập nhật', 'xuất kho'] },
              { cx: 432, w: 80, lines: ['2.3 Thu tiền', '& phiếu thu'] },
              { cx: 525, w: 92, lines: ['3.1 Lập đơn', 'nhập NCC'] },
              { cx: 625, w: 92, lines: ['3.2 Kiểm tra', '& nhập kho'] },
              { cx: 755, w: 92, lines: ['4.1 Lập BC', 'doanh thu'] },
              { cx: 855, w: 92, lines: ['4.2 Lập BC', 'tồn kho'] },
            ].map((leaf, i) => (
              <g key={i}>
                <rect
                  x={leaf.cx - leaf.w / 2}
                  y="218"
                  width={leaf.w}
                  height="54"
                  rx="5"
                  fill="#f8fafc"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                <text x={leaf.cx} y="241" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="600">
                  {leaf.lines[0]}
                </text>
                <text x={leaf.cx} y="256" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="600">
                  {leaf.lines[1]}
                </text>
              </g>
            ))}

            <text x="460" y="315" textAnchor="middle" fill="#64748b" fontSize="11.5">
              Lưu ý chuẩn thi: DFB dùng hình chữ nhật (Động từ + Bổ ngữ), đoạn thẳng phân cấp KHÔNG có mũi tên, các ô cùng mức thẳng hàng ngang.
            </text>
          </svg>
        )}

        {tab === 'context' && (
          <svg viewBox="0 0 840 340" className="mx-auto w-full min-w-[650px] max-w-4xl">
            <defs>
              <marker id="arrowB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={boundaryStroke} />
              </marker>
            </defs>

            {/* Entities */}
            <rect x="30" y="130" width="135" height="58" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="97" y="164" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="700">Khách hàng</text>

            <rect x="670" y="55" width="140" height="54" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="740" y="87" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="700">Nhà cung cấp</text>

            <rect x="670" y="215" width="140" height="54" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="740" y="247" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="700">Ban giám đốc</text>

            {/* Central Process 0 */}
            <circle cx="420" cy="160" r="68" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" />
            <text x="420" y="142" textAnchor="middle" fill="#1d4ed8" fontSize="15" fontWeight="800">0</text>
            <line x1="358" y1="152" x2="482" y2="152" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="420" y="175" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="700">Quản lý</text>
            <text x="420" y="193" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="700">bán hàng</text>

            {/* 4 flows with Khách hàng */}
            <path d="M 165 138 Q 260 95 358 130" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowB)" />
            <text x="255" y="103" textAnchor="middle" fill={boundaryStroke} fontSize="11" fontWeight="600">1. Đơn đặt hàng</text>

            <path d="M 165 152 L 352 152" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowB)" />
            <text x="258" y="145" textAnchor="middle" fill={boundaryStroke} fontSize="11" fontWeight="600">2. TT thanh toán</text>

            <path d="M 354 172 L 165 172" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowB)" />
            <text x="258" y="187" textAnchor="middle" fill={boundaryStroke} fontSize="11" fontWeight="600">3. Hóa đơn bán hàng</text>

            <path d="M 365 200 Q 265 235 165 186" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowB)" />
            <text x="258" y="232" textAnchor="middle" fill={boundaryStroke} fontSize="11" fontWeight="600">4. Phiếu thu</text>

            {/* 2 flows with Nhà cung cấp */}
            <path d="M 472 115 Q 570 50 668 72" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowB)" />
            <text x="572" y="64" textAnchor="middle" fill={boundaryStroke} fontSize="11" fontWeight="600">5. Đơn nhập hàng</text>

            <path d="M 670 98 Q 575 112 486 138" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowB)" />
            <text x="580" y="130" textAnchor="middle" fill={boundaryStroke} fontSize="11" fontWeight="600">6. Hàng &amp; HĐ nhập</text>

            {/* 1 flow with Ban giám đốc */}
            <path d="M 478 195 Q 570 245 668 242" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowB)" />
            <text x="572" y="255" textAnchor="middle" fill={boundaryStroke} fontSize="11" fontWeight="600">7. BC doanh thu &amp; tồn kho</text>

            <text x="420" y="318" textAnchor="middle" fill="#64748b" fontSize="11.5">
              Chốt bảo toàn: 3 Tác nhân ngoài · 7 luồng biên (KH: 4, NCC: 2, BGĐ: 1) · TUYỆT ĐỐI KHÔNG có Kho dữ liệu.
            </text>
          </svg>
        )}

        {tab === 'level0' && (
          <svg viewBox="0 0 920 450" className="mx-auto w-full min-w-[740px] max-w-5xl">
            <defs>
              <marker id="arrowBound0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={boundaryStroke} />
              </marker>
              <marker id="arrowInt0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={internalStroke} />
              </marker>
            </defs>

            {/* Entities */}
            <rect x="20" y="185" width="115" height="52" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="77" y="216" textAnchor="middle" fill="#78350f" fontSize="12.5" fontWeight="700">Khách hàng</text>

            <rect x="775" y="45" width="125" height="48" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="837" y="74" textAnchor="middle" fill="#78350f" fontSize="12.5" fontWeight="700">Nhà cung cấp</text>

            <rect x="775" y="340" width="125" height="48" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="837" y="369" textAnchor="middle" fill="#78350f" fontSize="12.5" fontWeight="700">Ban giám đốc</text>

            {/* Processes 1.0 - 4.0 */}
            {[
              { cx: 265, cy: 110, id: '1.0', l1: 'Tiếp nhận &', l2: 'xử lý ĐH' },
              { cx: 265, cy: 315, id: '2.0', l1: 'Lập hóa đơn', l2: '& thu tiền' },
              { cx: 615, cy: 95, id: '3.0', l1: 'Quản lý', l2: 'nhập kho' },
              { cx: 615, cy: 335, id: '4.0', l1: 'Lập báo cáo', l2: 'thống kê' },
            ].map((p) => (
              <g key={p.id}>
                <circle cx={p.cx} cy={p.cy} r="48" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.2" />
                <text x={p.cx} y={p.cy - 14} textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="800">{p.id}</text>
                <text x={p.cx} y={p.cy + 5} textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">{p.l1}</text>
                <text x={p.cx} y={p.cy + 20} textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">{p.l2}</text>
              </g>
            ))}

            {/* Data Stores D1, D2, D3 (open right/both ends style) */}
            {[
              { x: 375, y: 24, w: 145, label: 'D1: Khách hàng' },
              { x: 375, y: 196, w: 145, label: 'D2: Hàng hóa' },
              { x: 365, y: 382, w: 175, label: 'D3: Hóa đơn & Thu chi' },
            ].map((d) => (
              <g key={d.label}>
                <rect x={d.x} y={d.y} width={d.w} height="34" fill="#ecfdf5" />
                <line x1={d.x} y1={d.y} x2={d.x + d.w} y2={d.y} stroke="#059669" strokeWidth="2" />
                <line x1={d.x} y1={d.y + 34} x2={d.x + d.w} y2={d.y + 34} stroke="#059669" strokeWidth="2" />
                <line x1={d.x} y1={d.y} x2={d.x} y2={d.y + 34} stroke="#059669" strokeWidth="2" />
                <text x={d.x + d.w / 2} y={d.y + 21} textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="700">
                  {d.label}
                </text>
              </g>
            ))}

            {/* 7 BOUNDARY FLOWS (preserved from Context) */}
            <path d="M 95 185 Q 130 115 215 108" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound0)" />
            <text x="132" y="128" textAnchor="middle" fill={boundaryStroke} fontSize="10.5" fontWeight="600">Đơn đặt hàng</text>

            <path d="M 105 237 Q 150 280 218 298" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound0)" />
            <text x="172" y="266" textAnchor="middle" fill={boundaryStroke} fontSize="10.5" fontWeight="600">TT thanh toán</text>

            <path d="M 218 320 Q 145 315 88 238" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound0)" />
            <text x="148" y="325" textAnchor="middle" fill={boundaryStroke} fontSize="10.5" fontWeight="600">Hóa đơn bán</text>

            <path d="M 230 350 Q 120 375 64 238" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound0)" />
            <text x="115" y="366" textAnchor="middle" fill={boundaryStroke} fontSize="10.5" fontWeight="600">Phiếu thu</text>

            <path d="M 656 70 Q 715 48 773 58" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound0)" />
            <text x="716" y="47" textAnchor="middle" fill={boundaryStroke} fontSize="10.5" fontWeight="600">Đơn nhập hàng</text>

            <path d="M 775 84 Q 715 105 664 102" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound0)" />
            <text x="720" y="114" textAnchor="middle" fill={boundaryStroke} fontSize="10.5" fontWeight="600">Hàng &amp; HĐ nhập</text>

            <path d="M 661 348 L 773 360" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound0)" />
            <text x="718" y="343" textAnchor="middle" fill={boundaryStroke} fontSize="10.5" fontWeight="600">BC doanh thu &amp; tồn</text>

            {/* INTERNAL FLOWS */}
            {/* 1.0 <-> D1 */}
            <path d="M 300 76 Q 335 38 373 38" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="330" y="42" textAnchor="middle" fill={internalStroke} fontSize="9.5">Cập nhật KH</text>
            <path d="M 375 52 Q 345 78 312 94" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="355" y="84" textAnchor="middle" fill={internalStroke} fontSize="9.5">TT KH</text>

            {/* 1.0 -> 2.0 */}
            <line x1="265" y1="158" x2="265" y2="265" stroke={internalStroke} strokeWidth="1.8" markerEnd="url(#arrowInt0)" />
            <text x="272" y="216" fill={internalStroke} fontSize="10" fontWeight="600">Đơn hàng đã duyệt</text>

            {/* D2 -> 1.0 */}
            <path d="M 398 196 Q 355 162 308 134" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="366" y="156" textAnchor="middle" fill={internalStroke} fontSize="9.5">TT tồn kho</text>

            {/* 2.0 -> D2 */}
            <path d="M 308 292 Q 355 256 398 232" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="372" y="275" textAnchor="middle" fill={internalStroke} fontSize="9.5">Cập nhật giảm tồn</text>

            {/* 2.0 -> D3 */}
            <path d="M 298 352 Q 325 390 363 398" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="315" y="395" textAnchor="middle" fill={internalStroke} fontSize="9.5">Lưu HĐ, thu chi</text>

            {/* D2 <-> 3.0 */}
            <path d="M 488 196 Q 535 150 572 122" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="512" y="146" textAnchor="middle" fill={internalStroke} fontSize="9.5">TT hàng sắp hết</text>
            <path d="M 594 138 Q 558 182 522 204" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="582" y="188" textAnchor="middle" fill={internalStroke} fontSize="9.5">Cập nhật nhập kho</text>

            {/* D2 -> 4.0 */}
            <path d="M 495 230 Q 545 270 576 302" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="556" y="264" textAnchor="middle" fill={internalStroke} fontSize="9.5">DL tồn kho</text>

            {/* D3 -> 4.0 */}
            <path d="M 540 398 Q 585 392 602 383" fill="none" stroke={internalStroke} strokeWidth="1.6" markerEnd="url(#arrowInt0)" />
            <text x="598" y="408" textAnchor="middle" fill={internalStroke} fontSize="9.5">DL doanh thu, thu chi</text>

            <text x="460" y="438" textAnchor="middle" fill="#64748b" fontSize="11">
              Bảo toàn 100%: Đủ 7 luồng biên nối 3 Tác nhân ngoài như Mức Ngữ cảnh + bổ sung 3 kho D1, D2, D3.
            </text>
          </svg>
        )}

        {tab === 'level1' && (
          <svg viewBox="0 0 880 390" className="mx-auto w-full min-w-[700px] max-w-4xl">
            <defs>
              <marker id="arrowBound1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={boundaryStroke} />
              </marker>
              <marker id="arrowInt1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={internalStroke} />
              </marker>
            </defs>

            {/* Outer Context Box representing Process 2.0 */}
            <rect
              x="215"
              y="30"
              width="430"
              height="310"
              rx="18"
              fill="none"
              stroke={highlightBoundary ? '#e11d48' : '#cbd5e1'}
              strokeDasharray="6 5"
              strokeWidth="2"
            />
            <text x="430" y="20" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="600">
              Phân rã hộp tiến trình 2.0 (Lập hóa đơn &amp; thu tiền)
            </text>

            {/* External / sibling refs */}
            {/* Tác nhân trong 1.0 */}
            <rect x="20" y="65" width="145" height="46" rx="4" fill="#f1f5f9" stroke="#475569" strokeWidth="1.8" strokeDasharray="4 2" />
            <text x="92" y="85" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="700">1.0 Tiếp nhận &amp;</text>
            <text x="92" y="100" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="700">xử lý đơn hàng</text>

            {/* Khách hàng */}
            <rect x="20" y="220" width="135" height="54" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="87" y="252" textAnchor="middle" fill="#78350f" fontSize="12.5" fontWeight="700">Khách hàng</text>

            {/* D2: Hàng hóa */}
            <g>
              <rect x="705" y="75" width="150" height="36" fill="#ecfdf5" />
              <line x1="705" y1="75" x2="855" y2="75" stroke="#059669" strokeWidth="2" />
              <line x1="705" y1="111" x2="855" y2="111" stroke="#059669" strokeWidth="2" />
              <line x1="705" y1="75" x2="705" y2="111" stroke="#059669" strokeWidth="2" />
              <text x="780" y="98" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="700">D2: Hàng hóa</text>
            </g>

            {/* D3: Hóa đơn & Thu chi */}
            <g>
              <rect x="690" y="235" width="170" height="36" fill="#ecfdf5" />
              <line x1="690" y1="235" x2="860" y2="235" stroke="#059669" strokeWidth="2" />
              <line x1="690" y1="271" x2="860" y2="271" stroke="#059669" strokeWidth="2" />
              <line x1="690" y1="235" x2="690" y2="271" stroke="#059669" strokeWidth="2" />
              <text x="775" y="258" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="700">D3: Hóa đơn &amp; Thu chi</text>
            </g>

            {/* Sub-processes 2.1, 2.2, 2.3 */}
            {[
              { cx: 315, cy: 115, id: '2.1', l1: 'Lập hóa đơn', l2: 'bán hàng' },
              { cx: 545, cy: 95, id: '2.2', l1: 'Cập nhật', l2: 'xuất kho' },
              { cx: 430, cy: 265, id: '2.3', l1: 'Thu tiền &', l2: 'lập phiếu thu' },
            ].map((p) => (
              <g key={p.id}>
                <circle cx={p.cx} cy={p.cy} r="46" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.2" />
                <text x={p.cx} y={p.cy - 13} textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="800">{p.id}</text>
                <text x={p.cx} y={p.cy + 5} textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">{p.l1}</text>
                <text x={p.cx} y={p.cy + 20} textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">{p.l2}</text>
              </g>
            ))}

            {/* Boundary flows of 2.0 */}
            <line x1="165" y1="90" x2="269" y2="108" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound1)" />
            <text x="208" y="84" textAnchor="middle" fill={boundaryStroke} fontSize="10" fontWeight="600">Đơn hàng đã duyệt</text>

            <path d="M 278 143 L 145 220" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound1)" />
            <text x="195" y="176" textAnchor="middle" fill={boundaryStroke} fontSize="10" fontWeight="600">Hóa đơn bán hàng</text>

            <path d="M 155 245 L 383 255" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound1)" />
            <text x="260" y="242" textAnchor="middle" fill={boundaryStroke} fontSize="10" fontWeight="600">TT thanh toán</text>

            <path d="M 386 280 Q 260 305 148 274" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound1)" />
            <text x="260" y="305" textAnchor="middle" fill={boundaryStroke} fontSize="10" fontWeight="600">Phiếu thu</text>

            <line x1="591" y1="95" x2="703" y2="95" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound1)" />
            <text x="647" y="85" textAnchor="middle" fill={boundaryStroke} fontSize="10" fontWeight="600">Cập nhật giảm tồn</text>

            <path d="M 358 134 Q 535 190 688 242" fill="none" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound1)" />
            <text x="555" y="190" textAnchor="middle" fill={boundaryStroke} fontSize="10" fontWeight="600">Lưu hóa đơn</text>

            <line x1="476" y1="265" x2="688" y2="258" stroke={boundaryStroke} strokeWidth="2" markerEnd="url(#arrowBound1)" />
            <text x="595" y="276" textAnchor="middle" fill={boundaryStroke} fontSize="10" fontWeight="600">Lưu thu chi</text>

            {/* Internal sub-flows */}
            <line x1="361" y1="108" x2="497" y2="98" stroke={internalStroke} strokeWidth="1.7" markerEnd="url(#arrowInt1)" />
            <text x="428" y="94" textAnchor="middle" fill={internalStroke} fontSize="10">TT xuất hàng</text>

            <line x1="342" y1="154" x2="404" y2="225" stroke={internalStroke} strokeWidth="1.7" markerEnd="url(#arrowInt1)" />
            <text x="394" y="192" textAnchor="middle" fill={internalStroke} fontSize="10">TT hóa đơn</text>

            <text x="440" y="372" textAnchor="middle" fill="#64748b" fontSize="11">
              Luồng biên ra/vào hộp 2.0 khớp 100% Mức Đỉnh (Lưu HĐ, thu chi tách thành Lưu hóa đơn + Lưu thu chi vào D3).
            </text>
          </svg>
        )}
      </div>
    </div>
  );
};
