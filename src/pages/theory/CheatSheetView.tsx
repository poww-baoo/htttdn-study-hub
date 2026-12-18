import React from 'react';
import { Printer } from 'lucide-react';

export const CheatSheetView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-zinc-200 pb-5 dark:border-zinc-800">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            Tóm tắt 1 trang
          </p>
          <h1 className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Cheat-Sheet Công Thức &amp; Ký Pháp
          </h1>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        >
          <Printer className="h-3.5 w-3.5" />
          In / Lưu PDF
        </button>
      </div>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
          1. Công thức Mô hình Toán DSS (Chương 2 — Trình bày đủ 6 bước)
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3 text-xs">
          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">A. Điều kiện Rủi ro</div>
            <ul className="mt-2 space-y-1.5 font-mono text-[11.5px] text-zinc-700 dark:text-zinc-300">
              <li>EMV(i) = ∑ P(S<sub>j</sub>) × P<sub>ij</sub> → Max</li>
              <li>OL<sub>ij</sub> = Max<sub>k</sub> P<sub>kj</sub> − P<sub>ij</sub></li>
              <li>EOL(i) = ∑ P(S<sub>j</sub>) × OL<sub>ij</sub> → Min</li>
              <li>EVWPI = ∑ P(S<sub>j</sub>) × Max<sub>i</sub> P<sub>ij</sub></li>
              <li>EVPI = EVWPI − MaxEMV = MinEOL</li>
            </ul>
            <p className="mt-2 text-[11px] text-zinc-500">Chỉ mua thông tin nếu Giá ≤ EVPI.</p>
          </div>

          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">B. Nhiều yếu tố (MFEP)</div>
            <ul className="mt-2 space-y-1.5 font-mono text-[11.5px] text-zinc-700 dark:text-zinc-300">
              <li>0 &lt; FW<sub>i</sub> &lt; 1, ∑FW<sub>i</sub> = 1</li>
              <li>0 &lt; FE<sub>ij</sub> ≤ 1 (số nhỏ ÷ số lớn)</li>
              <li>TWE(j) = ∑ FW<sub>i</sub> × FE<sub>ij</sub> → Max</li>
            </ul>
          </div>

          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">C. Không chắc chắn</div>
            <ul className="mt-2 space-y-1.5 font-mono text-[11.5px] text-zinc-700 dark:text-zinc-300">
              <li>Maximax: Max<sub>i</sub>(Max<sub>j</sub> P<sub>ij</sub>)</li>
              <li>Maximin: Max<sub>i</sub>(Min<sub>j</sub> P<sub>ij</sub>)</li>
              <li>Đồng đều: Max<sub>i</sub>([∑P<sub>ij</sub>] / m)</li>
              <li>Hurwicz: Max<sub>i</sub>[α·Max + (1−α)·Min]</li>
              <li>Minimax: Min<sub>i</sub>(Max<sub>j</sub> OL<sub>ij</sub>)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 text-xs">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
            2. Luật vàng BFD / DFD / IFD (Chương 5)
          </h2>
          <ul className="mt-3 space-y-1.5 text-zinc-600 dark:text-zinc-400">
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">BFD:</strong> HCN, Động từ + bổ ngữ, đoạn thẳng KHÔNG mũi tên.</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">Nhãn DFD:</strong> Tiến trình &amp; Tác nhân trong = Động từ; Luồng, Kho, Tác nhân ngoài = Danh từ.</li>
            <li>• <strong className="text-rose-600 dark:text-rose-400">Cấm nối thẳng:</strong> Kho↔Kho · Tác nhân↔Tác nhân · Tác nhân↔Kho.</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">Ngữ cảnh:</strong> 1 hình tròn <code>0</code>, KHÔNG có kho dữ liệu.</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">Đỉnh / Dưới đỉnh:</strong> Bảo toàn 100% luồng biên của mức trên.</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">IFD:</strong> Bảng động — Cột = Tác nhân, Dòng = Thời điểm.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
            3. Con số &amp; Liên kết hay hỏi trắc nghiệm
          </h2>
          <ul className="mt-3 space-y-1.5 text-zinc-600 dark:text-zinc-400">
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">Dự án HTTT:</strong> Hoàn thành 16% · Chậm 53% · Hủy 31%.</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">4 cấp ứng dụng:</strong> TPS | OAS, KWS | MIS, DSS | ESS.</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">ERP:</strong> MRP (1970) → MRP II (1980) → ERP (1990) → ERP II (2000).</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">TMĐT:</strong> 9 mô hình B/C/G; B2B↔SCM · B2C↔CRM · Nội bộ↔ERP.</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">Bảo mật:</strong> 6 yêu cầu cốt lõi · 4 nhóm giải pháp.</li>
            <li>• <strong className="text-zinc-900 dark:text-zinc-100">Công ty XYZ:</strong> 3 bộ phận · 11 hồ sơ (Thủ kho kiểm SL, BPVT kiểm CL).</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
