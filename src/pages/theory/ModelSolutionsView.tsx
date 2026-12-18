import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { SalesDfdDiagrams } from '../../components/diagrams/SalesDfdDiagrams';

interface ModelSolutionsViewProps {
  onGoToDssLab: () => void;
  onGoToDfdDrill: () => void;
}

export const ModelSolutionsView: React.FC<ModelSolutionsViewProps> = ({
  onGoToDssLab,
  onGoToDfdDrill,
}) => {
  const [activeProblem, setActiveProblem] = useState<'b1' | 'b2' | 'b3' | 'b4' | 'lib'>('b1');

  const tabs = [
    { id: 'b1' as const, label: 'Bài 1 · Chi nhánh' },
    { id: 'b2' as const, label: 'Bài 2 · Bệnh viện' },
    { id: 'b3' as const, label: 'Bài 3 · MFEP' },
    { id: 'b4' as const, label: 'Bài 4 · DFB & DFD' },
    { id: 'lib' as const, label: 'DFD Thư viện' },
  ];

  return (
    <div className="space-y-6">
      <header className="border-b border-zinc-200 pb-5 dark:border-zinc-800">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
          Trích chuẩn từ file bài tập ôn thi
        </p>
        <h1 className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          4 Bài Giải Mẫu Chuẩn Trình Bày (6 bước &amp; Sơ đồ 3 mức)
        </h1>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveProblem(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              activeProblem === t.id
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeProblem === 'b1' && (
        <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 text-sm dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Bài 1: Mở rộng chi nhánh (TP.HCM / Cần Thơ)
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Thị trường tốt (0,5): TP.HCM +500, Cần Thơ +300. Thị trường xấu (0,5): TP.HCM −200, Cần Thơ −100. Không làm gì (0; 0). Tư vấn chào bán TT giá 150 triệu đồng.
              </p>
            </div>
            <button
              onClick={onGoToDssLab}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
            >
              Tự giải trong DSS Lab
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
            <p><strong className="text-zinc-900 dark:text-zinc-100">Bước 1:</strong> Có nên đầu tư xây dựng thêm chi nhánh mới cho doanh nghiệp hay không?</p>
            <p><strong className="text-zinc-900 dark:text-zinc-100">Bước 2:</strong> i=1: TP.HCM · i=2: Cần Thơ · i=3: Không làm gì cả.</p>
            <p><strong className="text-zinc-900 dark:text-zinc-100">Bước 3:</strong> S<sub>1</sub> (Tốt, P=0,5) · S<sub>2</sub> (Xấu, P=0,5).</p>
          </div>

          <div className="rounded-xl bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200">
            <div><strong>Bước 4 &amp; 5a — MaxEMV(i) = ∑ P(S<sub>j</sub>) × P<sub>ij</sub> (triệu đồng):</strong></div>
            <div>• EMV(1) = 0,5×500 + 0,5×(−200) = <strong>150</strong> ★ | EMV(2) = <strong>100</strong> | EMV(3) = <strong>0</strong></div>
            <div className="mt-2"><strong>Bước 5b — MinEOL(i):</strong> Cột S<sub>1</sub> Max = 500; Cột S<sub>2</sub> Max = 0</div>
            <div>• OL: Hàng 1 [0; 200] → EOL(1) = <strong>100</strong> ★ | Hàng 2 [200; 100] → EOL(2) = <strong>150</strong> | Hàng 3 [500; 0] → EOL(3) = <strong>250</strong></div>
            <div className="mt-2"><strong>Bước 5c — Mua thông tin:</strong> EVWPI = 0,5×500 + 0,5×0 = <strong>250</strong> ⇒ EVPI = 250 − 150 = <strong>100</strong> (= MinEOL!)</div>
          </div>

          <p className="text-xs text-zinc-700 dark:text-zinc-300">
            <strong>Bước 6 (Kết luận):</strong> Chọn <strong>Xây chi nhánh TP.HCM</strong>. Giá chào bán 150 triệu &gt; EVPI (100 triệu) ⇒ <strong>KHÔNG NÊN MUA (ĐẮT)</strong>; giá hợp lý phải <strong>≤ 100 triệu đồng</strong>.
          </p>
        </div>
      )}

      {activeProblem === 'b2' && (
        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 text-sm dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Bài 2: Đầu tư xây dựng Bệnh viện (Quy mô lớn / nhỏ)
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                ĐVT: USD. Dân số tăng (0,5): BV lớn +150.000, BV nhỏ +60.000. Không tăng (0,5): BV lớn −85.000, BV nhỏ −45.000.
              </p>
            </div>
            <button
              onClick={onGoToDssLab}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
            >
              Tự giải trong DSS Lab
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>

          <div className="rounded-xl bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200">
            <div>• EMV(1 — BV lớn) = 0,5×150.000 + 0,5×(−85.000) = 75.000 − 42.500 = <strong>32.500 USD</strong> ★</div>
            <div>• EMV(2 — BV nhỏ) = 0,5×60.000 + 0,5×(−45.000) = 30.000 − 22.500 = <strong>7.500 USD</strong></div>
            <div className="mt-2">• OL cột S<sub>1</sub> (Max=150.000): [0; 90.000] | OL cột S<sub>2</sub> (Max=−45.000): [40.000; 0]</div>
            <div>• EOL(1) = <strong>20.000 USD</strong> ★ | EOL(2) = <strong>45.000 USD</strong></div>
          </div>

          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            <strong>Kết luận Bước 6:</strong> Cả MaxEMV và MinEOL đều thống nhất chọn <strong>Xây dựng bệnh viện lớn</strong>.
          </p>
        </div>
      )}

      {activeProblem === 'b3' && (
        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 text-sm dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Bài 3: Mô hình MFEP — Chọn CRM, SCM hay ERP
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Trọng số FW: Giá thành (0,4) &gt; Lợi nhuận (0,3) &gt; Thời gian (0,2) &gt; Khả năng chuyển đổi (0,1). Quy tắc số nhỏ chia số lớn.
              </p>
            </div>
            <button
              onClick={onGoToDssLab}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
            >
              Tự giải MFEP
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-xs">
              <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60">
                <tr>
                  <th className="px-3 py-2 text-left">Tiêu chí</th>
                  <th className="px-3 py-2 text-right">Yêu cầu</th>
                  <th className="px-3 py-2 text-right">CRM (FE)</th>
                  <th className="px-3 py-2 text-right">SCM (FE)</th>
                  <th className="px-3 py-2 text-right">ERP (FE)</th>
                  <th className="px-3 py-2 text-right">FW<sub>i</sub></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/80 font-mono dark:divide-zinc-800">
                <tr>
                  <td className="px-3 py-2 font-sans">Giá thành đầu tư</td>
                  <td className="px-3 py-2 text-right">20.000</td>
                  <td className="px-3 py-2 text-right">0,91</td>
                  <td className="px-3 py-2 text-right">0,71</td>
                  <td className="px-3 py-2 text-right">0,40</td>
                  <td className="px-3 py-2 text-right">0,4</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-sans">Lợi nhuận/năm</td>
                  <td className="px-3 py-2 text-right">7.500</td>
                  <td className="px-3 py-2 text-right">0,60</td>
                  <td className="px-3 py-2 text-right">0,64</td>
                  <td className="px-3 py-2 text-right">0,93</td>
                  <td className="px-3 py-2 text-right">0,3</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-sans">Thời gian (tháng)</td>
                  <td className="px-3 py-2 text-right">3</td>
                  <td className="px-3 py-2 text-right">0,60</td>
                  <td className="px-3 py-2 text-right">0,375</td>
                  <td className="px-3 py-2 text-right">0,25</td>
                  <td className="px-3 py-2 text-right">0,2</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-sans">Khả năng chuyển đổi</td>
                  <td className="px-3 py-2 text-right font-sans">Định tính</td>
                  <td className="px-3 py-2 text-right">0,90</td>
                  <td className="px-3 py-2 text-right">0,80</td>
                  <td className="px-3 py-2 text-right">0,70</td>
                  <td className="px-3 py-2 text-right">0,1</td>
                </tr>
                <tr className="bg-zinc-50 font-bold dark:bg-zinc-950/60">
                  <td className="px-3 py-2.5 font-sans" colSpan={2}>Tổng trọng số TWE(j)</td>
                  <td className="px-3 py-2.5 text-right text-emerald-700 dark:text-emerald-400">0,754 ★</td>
                  <td className="px-3 py-2.5 text-right">0,631</td>
                  <td className="px-3 py-2.5 text-right">0,559</td>
                  <td className="px-3 py-2.5 text-right">1,0</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            <strong>Kết luận Bước 6:</strong> MaxTWE = 0,754 ⇒ Chọn xây dựng hệ thống <strong>CRM</strong>.
          </p>
        </div>
      )}

      {activeProblem === 'b4' && (
        <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Bài 4: Quản lý bán hàng (Công ty X) — DFB &amp; DFD 3 mức
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                3 Tác nhân ngoài (KH, NCC, BGĐ) · 4 Tiến trình (1.0–4.0) · 3 Kho (D1, D2, D3).
              </p>
            </div>
            <button
              onClick={onGoToDfdDrill}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
            >
              Luyện bắt lỗi DFD
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>
          <SalesDfdDiagrams />
        </div>
      )}

      {activeProblem === 'lib' && (
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
            <figcaption className="mb-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              1. DFD Mức Đỉnh — Quản lý Thư viện
            </figcaption>
            <img
              src="/images/dfd-muc-dinh-thu-vien.png"
              alt="DFD mức đỉnh thư viện"
              className="w-full rounded-xl border border-zinc-200 bg-white dark:border-zinc-800"
            />
          </figure>
          <figure className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
            <figcaption className="mb-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              2. DFD Mức Dưới đỉnh — Quản lý Thư viện
            </figcaption>
            <img
              src="/images/dfd-muc-duoi-dinh-thu-vien.png"
              alt="DFD mức dưới đỉnh thư viện"
              className="w-full rounded-xl border border-zinc-200 bg-white dark:border-zinc-800"
            />
          </figure>
        </div>
      )}
    </div>
  );
};
