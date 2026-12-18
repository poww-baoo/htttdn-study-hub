import React from 'react';
import { Printer } from 'lucide-react';

export const CheatSheetView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            TÓM TẮT 1 TRANG TRƯỚC GIỜ THI
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Cheat-Sheet Công Thức DSS, Ký Pháp DFD &amp; Con Số Trọng Tâm
          </h1>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <Printer className="h-4 w-4" />
          In / Lưu PDF
        </button>
      </div>

      {/* Block 1: DSS Formulas */}
      <section className="rounded-2xl border border-indigo-200 bg-white p-5 dark:border-indigo-900/50 dark:bg-slate-900">
        <h2 className="text-base font-bold text-indigo-700 dark:text-indigo-400">
          1. Công thức Mô hình Toán DSS (Chương 2) — Trình bày đủ 6 bước!
        </h2>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-indigo-50/70 p-4 dark:bg-indigo-950/40">
            <div className="text-xs font-bold uppercase text-indigo-700 dark:text-indigo-300">
              A. Điều kiện Rủi ro (có P(Sj))
            </div>
            <ul className="mt-2 space-y-2 font-mono text-xs text-slate-800 dark:text-slate-200">
              <li>
                <strong>MaxEMV(i):</strong> EMV(i) = ∑ P(S<sub>j</sub>) × P<sub>ij</sub>
                <div className="font-sans text-[11px] text-slate-500">→ Chọn EMV lớn nhất</div>
              </li>
              <li>
                <strong>MinEOL(i):</strong> OL<sub>ij</sub> = Max<sub>k</sub>(P<sub>kj</sub>) − P<sub>ij</sub>
                <br />
                EOL(i) = ∑ P(S<sub>j</sub>) × OL<sub>ij</sub>
                <div className="font-sans text-[11px] text-slate-500">→ Chọn EOL nhỏ nhất (chú ý dấu âm!)</div>
              </li>
              <li>
                <strong>Thông tin hoàn hảo:</strong>
                <br />
                EVWPI = ∑ P(S<sub>j</sub>) × Max<sub>i</sub>(P<sub>ij</sub>)
                <br />
                EVPI = EVWPI − MaxEMV(i) = MinEOL(i*)
                <div className="font-sans text-[11px] text-emerald-700 dark:text-emerald-400">
                  → Chỉ mua nếu Giá mua ≤ EVPI
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-xl bg-emerald-50/70 p-4 dark:bg-emerald-950/40">
            <div className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">
              B. Nhiều yếu tố (MFEP)
            </div>
            <ul className="mt-2 space-y-2 font-mono text-xs text-slate-800 dark:text-slate-200">
              <li>
                <strong>Trọng số:</strong> 0 &lt; FW<sub>i</sub> &lt; 1 và ∑FW<sub>i</sub> = 1
              </li>
              <li>
                <strong>Lượng giá FE<sub>ij</sub>:</strong> 0 &lt; FE<sub>ij</sub> ≤ 1
                <div className="font-sans text-[11px] text-slate-600 dark:text-slate-400">
                  Định lượng: quy tắc <strong>số nhỏ ÷ số lớn</strong> (so giữa Yêu cầu DN và phương án).
                </div>
              </li>
              <li>
                <strong>Tổng lượng giá:</strong>
                <br />
                TWE(j) = ∑ FW<sub>i</sub> × FE<sub>ij</sub>
                <div className="font-sans text-[11px] text-emerald-700 dark:text-emerald-400">
                  → Chọn phương án có MaxTWE(j)
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-xl bg-amber-50/70 p-4 dark:bg-amber-950/40">
            <div className="text-xs font-bold uppercase text-amber-700 dark:text-amber-300">
              C. Điều kiện Không chắc chắn
            </div>
            <ul className="mt-2 space-y-1.5 font-mono text-xs text-slate-800 dark:text-slate-200">
              <li>• <strong>Maximax (lạc quan):</strong> Max<sub>i</sub>(Max<sub>j</sub> P<sub>ij</sub>)</li>
              <li>• <strong>Maximin (bi quan):</strong> Max<sub>i</sub>(Min<sub>j</sub> P<sub>ij</sub>)</li>
              <li>• <strong>Đồng đều:</strong> Max<sub>i</sub>([∑P<sub>ij</sub>] / m)</li>
              <li>• <strong>Hurwicz (α):</strong> Max<sub>i</sub>[α·Max<sub>j</sub> + (1−α)·Min<sub>j</sub>]</li>
              <li>• <strong>Minimax tiếc nuối:</strong> Min<sub>i</sub>(Max<sub>j</sub> OL<sub>ij</sub>)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Block 2: DFD Golden Rules & 3 Levels */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-rose-200 bg-white p-5 dark:border-rose-900/50 dark:bg-slate-900">
          <h2 className="text-base font-bold text-rose-700 dark:text-rose-400">
            2. Luật vàng BFD / DFD (Chương 5)
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>• <strong>BFD/DFB</strong>: Hình chữ nhật, <strong>Động từ + bổ ngữ</strong>, đoạn thẳng <strong>KHÔNG mũi tên</strong>.</li>
            <li>• <strong>Nhãn DFD</strong>: Tiến trình &amp; Tác nhân trong = <strong>Động từ</strong>; Luồng, Kho, Tác nhân ngoài = <strong>Danh từ</strong>.</li>
            <li>• <strong>3 đường CẤM nối trực tiếp</strong>: Kho ↔ Kho | Tác nhân ↔ Tác nhân | Tác nhân ↔ Kho.</li>
            <li>• <strong>Cân bằng</strong>: Mọi Tiến trình &amp; Kho phải có cả luồng vào lẫn luồng ra.</li>
            <li>• <strong>Ngữ cảnh</strong>: 1 hình tròn <code>0</code> duy nhất, <strong>KHÔNG kho dữ liệu</strong>.</li>
            <li>• <strong>Đỉnh / Dưới đỉnh</strong>: Bảo toàn 100% tác nhân ngoài &amp; luồng biên mức trên.</li>
            <li>• <strong>IFD</strong>: Bảng động theo thời gian — <strong>Cột = Tác nhân</strong>, <strong>Dòng = Thời điểm</strong>.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-white p-5 dark:border-emerald-900/50 dark:bg-slate-900">
          <h2 className="text-base font-bold text-emerald-700 dark:text-emerald-400">
            3. Con số &amp; Bảng liên kết hay hỏi trắc nghiệm
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>• <strong>Dự án HTTT (Ch.1)</strong>: Hoàn thành <strong>16%</strong> · Chậm <strong>53%</strong> · Hủy <strong>31%</strong>.</li>
            <li>• <strong>HTTT (Ch.1)</strong>: 5 chức năng · 5 thành phần · 3 tầng vai trò · 3 dạng QTTT (BI, DIP, Data Mining).</li>
            <li>• <strong>4 cấp ứng dụng (Ch.2)</strong>: Tác nghiệp (TPS) · Tri thức (OAS, KWS) · Quản lý (MIS, DSS) · Chiến lược (ESS).</li>
            <li>• <strong>Tiến hóa ERP (Ch.3)</strong>: MRP (1970) → MRP II (1980) → ERP (1990) → ERP II (2000, tích hợp SCM/CRM).</li>
            <li>• <strong>Liên kết TMĐT (Ch.4)</strong>: B2B ↔ <strong>SCM</strong> | B2C ↔ <strong>CRM</strong> | Nội bộ ↔ <strong>ERP</strong> (9 mô hình B/C/G).</li>
            <li>• <strong>Bảo mật (Ch.4)</strong>: 6 yêu cầu cốt lõi · 4 nhóm giải pháp (Virus/Firewall/IDS, Mã hóa, Chứng chỉ, Chữ ký số).</li>
            <li>• <strong>Công ty XYZ (Ch.6)</strong>: 3 bộ phận · 3 nhóm nghiệp vụ · <strong>11 hồ sơ dữ liệu</strong> (Thủ kho kiểm SL, BPVT kiểm CL).</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
