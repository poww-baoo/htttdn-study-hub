import React, { useState } from 'react';
import { Award, CheckSquare, ExternalLink, Info } from 'lucide-react';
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
    { id: 'b1' as const, label: 'Bài 1: Chi nhánh (EMV/EOL/EVPI)' },
    { id: 'b2' as const, label: 'Bài 2: Bệnh viện (EMV/EOL)' },
    { id: 'b3' as const, label: 'Bài 3: Chọn HTTT (MFEP)' },
    { id: 'b4' as const, label: 'Bài 4: Quản lý bán hàng (DFB/DFD)' },
    { id: 'lib' as const, label: 'Mẫu thêm: DFD Thư viện' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
          <Award className="h-3.5 w-3.5" />
          TRÍCH CHUẨN TỪ FILE BÀI TẬP ÔN CHUẨN TRÌNH BÀY THI
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          4 Bài Giải Mẫu Chuẩn Form Chấm Thi (Đủ 6 bước &amp; Sơ đồ 3 mức)
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Học thuộc cấu trúc trình bày đủ 6 bước, ghi công thức tổng quát trước khi thay số, đặt hàng xác suất P(S<sub>j</sub>) ở đáy bảng và kiểm tra chéo EVPI = MinEOL(i*).
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveProblem(t.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              activeProblem === t.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* BÀI 1 */}
      {activeProblem === 'b1' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Bài 1: Lựa chọn phương án mở rộng chi nhánh (TP.HCM / Cần Thơ)
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Đề bài: Thị trường tốt (0,5): TP.HCM lãi 500 trđ, Cần Thơ lãi 300 trđ. Thị trường xấu (0,5): TP.HCM lỗ 200 trđ, Cần Thơ lỗ 100 trđ. Có phương án Không làm gì cả (0; 0). Công ty tư vấn chào bán thông tin giá 150 triệu đồng.
              </p>
            </div>
            <button
              onClick={onGoToDssLab}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              Tự giải lại trong DSS Lab
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <p><strong>Bước 1 (Nêu vấn đề):</strong> Có nên đầu tư xây dựng thêm chi nhánh mới cho doanh nghiệp hay không?</p>
            <p><strong>Bước 2 (Liệt kê phương án i):</strong> i = 1: Xây chi nhánh ở TP.HCM; i = 2: Xây chi nhánh ở Cần Thơ; i = 3: Không làm gì cả.</p>
            <p><strong>Bước 3 (Trạng thái &amp; Xác suất):</strong> S<sub>1</sub>: Thị trường tốt, P(S<sub>1</sub>) = 0,5; S<sub>2</sub>: Thị trường xấu, P(S<sub>2</sub>) = 0,5.</p>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Bước 4 &amp; 5a: Bảng lợi nhuận P<sub>ij</sub> và tính MaxEMV(i) (ĐVT: triệu đồng)
            </div>
            <div className="rounded-xl bg-slate-50 px-4 py-2.5 font-mono text-xs text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
              EMV(i) = ∑ P(S<sub>j</sub>) × P<sub>ij</sub>
              <br />• EMV(1) = 0,5 × 500 + 0,5 × (−200) = 250 − 100 = <strong>150</strong>
              <br />• EMV(2) = 0,5 × 300 + 0,5 × (−100) = 150 − 50 = <strong>100</strong>
              <br />• EMV(3) = 0,5 × 0 + 0,5 × 0 = <strong>0</strong>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800">
                    <th className="border border-slate-200 px-3 py-2 text-left dark:border-slate-700">Phương án (i)</th>
                    <th className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">Thị trường tốt (j=1)</th>
                    <th className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">Thị trường xấu (j=2)</th>
                    <th className="border border-slate-200 px-3 py-2 text-right text-blue-600 dark:border-slate-700 dark:text-blue-400">EMV(i)</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  <tr className="bg-emerald-50/50 dark:bg-emerald-950/20">
                    <td className="border border-slate-200 px-3 py-2 font-sans font-semibold dark:border-slate-700">1. Xây chi nhánh TP.HCM ★</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">500</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">-200</td>
                    <td className="border border-slate-200 px-3 py-2 text-right font-bold text-emerald-700 dark:border-slate-700 dark:text-emerald-400">150</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 px-3 py-2 font-sans dark:border-slate-700">2. Xây chi nhánh Cần Thơ</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">300</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">-100</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">100</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 px-3 py-2 font-sans dark:border-slate-700">3. Không làm gì cả</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">0</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">0</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">0</td>
                  </tr>
                  <tr className="bg-slate-50 font-semibold dark:bg-slate-800/60">
                    <td className="border border-slate-200 px-3 py-2 font-sans dark:border-slate-700">Xác suất P(S<sub>j</sub>)</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">0,5</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">0,5</td>
                    <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">Max = 150</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              Bước 5b: Bảng thiệt hại cơ hội OL<sub>ij</sub> và tính MinEOL(i)
            </div>
            <div className="rounded-xl bg-slate-50 px-4 py-2.5 font-mono text-xs text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
              OL<sub>ij</sub> = Max<sub>k</sub> P<sub>kj</sub> − P<sub>ij</sub> | Với S<sub>1</sub>: Max = 500; Với S<sub>2</sub>: Max = Max(−200; −100; 0) = 0
              <br />• OL<sub>12</sub> = 0 − (−200) = <strong>200</strong>; OL<sub>22</sub> = 0 − (−100) = <strong>100</strong>; OL<sub>32</sub> = 0 − 0 = <strong>0</strong>
              <br />• EOL(1) = 0,5×0 + 0,5×200 = <strong>100</strong> | EOL(2) = <strong>150</strong> | EOL(3) = <strong>250</strong> → MinEOL = 100 (TP.HCM)
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm dark:border-amber-900/50 dark:bg-amber-950/30">
            <div className="font-bold text-amber-800 dark:text-amber-300">
              Bước 5c &amp; Bước 6: Bài toán mua thông tin (EVWPI &amp; EVPI) và Kết luận
            </div>
            <ul className="mt-2 space-y-1 text-slate-700 dark:text-slate-300">
              <li>• <strong>EVWPI</strong> = 0,5 × 500 + 0,5 × 0 = <strong>250</strong> (triệu đồng)</li>
              <li>• <strong>EVPI</strong> = 250 − 150 = <strong>100</strong> (triệu đồng) <em>(Khớp MinEOL = 100!)</em></li>
              <li>• <strong>1. Có nên mua?</strong> Giá 150 triệu &gt; EVPI (100 triệu) ⇒ <strong>KHÔNG NÊN MUA</strong>.</li>
              <li>• <strong>2. Đắt hay rẻ?</strong> <strong>ĐẮT</strong> (vượt quá lợi ích tối đa tăng thêm 100 triệu).</li>
              <li>• <strong>3. Giá hợp lý?</strong> Giá mua phải <strong>≤ 100 triệu đồng</strong>.</li>
            </ul>
          </div>
        </div>
      )}

      {/* BÀI 2 */}
      {activeProblem === 'b2' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Bài 2: Quyết định đầu tư xây dựng Bệnh viện (Quy mô lớn / Quy mô nhỏ)
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Đơn vị tính: USD. Dân số tăng (0,5): BV lớn +150.000, BV nhỏ +60.000. Dân số không tăng (0,5): BV lớn −85.000, BV nhỏ −45.000.
              </p>
            </div>
            <button
              onClick={onGoToDssLab}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              Tự giải lại trong DSS Lab
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
            <div><strong>MaxEMV(i):</strong></div>
            <div>• EMV(1 — BV lớn) = 0,5 × 150.000 + 0,5 × (−85.000) = 75.000 − 42.500 = <strong>32.500 USD</strong> ★</div>
            <div>• EMV(2 — BV nhỏ) = 0,5 × 60.000 + 0,5 × (−45.000) = 30.000 − 22.500 = <strong>7.500 USD</strong></div>
            <div className="mt-3"><strong>MinEOL(i):</strong></div>
            <div>• Cột S<sub>1</sub> (Max = 150.000): OL<sub>11</sub> = 0; OL<sub>21</sub> = 90.000</div>
            <div>• Cột S<sub>2</sub> (Max = Max(−85.000; −45.000) = −45.000): OL<sub>12</sub> = −45.000 − (−85.000) = <strong>40.000</strong>; OL<sub>22</sub> = 0</div>
            <div>• EOL(1) = 0,5 × 0 + 0,5 × 40.000 = <strong>20.000 USD</strong> ★ | EOL(2) = 0,5 × 90.000 + 0,5 × 0 = <strong>45.000 USD</strong></div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <strong>Kết luận Bước 6:</strong> Cả hai mô hình MaxEMV (32.500 USD) và MinEOL (20.000 USD) đều thống nhất chọn <strong>Xây dựng bệnh viện lớn</strong>.
              <br />
              <em>Mẹo tránh sai từ file chuẩn thi:</em> Chú ý <code>0,5 × (−85.000) = −42.500</code> (không phải −22.500!) và Max của cột số âm <code>Max(−85.000; −45.000) = −45.000</code>.
            </div>
          </div>
        </div>
      )}

      {/* BÀI 3 */}
      {activeProblem === 'b3' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Bài 3: Ra quyết định nhiều yếu tố (MFEP) — Chọn CRM, SCM hay ERP
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Thứ tự ưu tiên: Giá thành đầu tư (0,4) &gt; Lợi nhuận mỗi năm (0,3) &gt; Thời gian hoàn thành (0,2) &gt; Khả năng chuyển đổi (0,1).
              </p>
            </div>
            <button
              onClick={onGoToDssLab}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              Tự giải MFEP trong DSS Lab
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="border border-slate-200 px-3 py-2 text-left dark:border-slate-700">Tiêu chí (i)</th>
                  <th className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">Yêu cầu DN</th>
                  <th className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">CRM (FE)</th>
                  <th className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">SCM (FE)</th>
                  <th className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">ERP (FE)</th>
                  <th className="border border-slate-200 px-3 py-2 text-right text-indigo-600 dark:border-slate-700 dark:text-indigo-400">Trọng số FW<sub>i</sub></th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs sm:text-sm">
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-sans font-medium dark:border-slate-700">1. Giá thành đầu tư</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">20.000</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">22.000 (<strong>0,91</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">28.000 (<strong>0,71</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">50.000 (<strong>0,40</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right font-bold dark:border-slate-700">0,4</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-sans font-medium dark:border-slate-700">2. Lợi nhuận mỗi năm</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">7.500</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">4.500 (<strong>0,60</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">4.800 (<strong>0,64</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">7.000 (<strong>0,93</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right font-bold dark:border-slate-700">0,3</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-sans font-medium dark:border-slate-700">3. Thời gian hoàn thành</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">3 tháng</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">5 (<strong>0,60</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">8 (<strong>0,375</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">12 (<strong>0,25</strong>)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right font-bold dark:border-slate-700">0,2</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-sans font-medium dark:border-slate-700">4. Khả năng chuyển đổi</td>
                  <td className="border border-slate-200 px-3 py-2 text-right font-sans dark:border-slate-700">Định tính</td>
                  <td className="border border-slate-200 px-3 py-2 text-right font-bold dark:border-slate-700">0,90</td>
                  <td className="border border-slate-200 px-3 py-2 text-right font-bold dark:border-slate-700">0,80</td>
                  <td className="border border-slate-200 px-3 py-2 text-right font-bold dark:border-slate-700">0,70</td>
                  <td className="border border-slate-200 px-3 py-2 text-right font-bold dark:border-slate-700">0,1</td>
                </tr>
                <tr className="bg-emerald-50/70 font-bold dark:bg-emerald-950/30">
                  <td className="border border-slate-200 px-3 py-2 font-sans dark:border-slate-700" colSpan={2}>Tổng lượng giá trọng số TWE(j)</td>
                  <td className="border border-slate-200 px-3 py-2 text-right text-emerald-700 dark:border-slate-700 dark:text-emerald-400">0,754 ★</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">0,631</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">0,559</td>
                  <td className="border border-slate-200 px-3 py-2 text-right dark:border-slate-700">∑ = 1,0</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
            <strong>Quy tắc chuẩn thi tính FE<sub>ij</sub>:</strong> Lấy <strong>số nhỏ chia số lớn</strong> để đảm bảo <code>0 &lt; FEij ≤ 1</code> (ví dụ hàng Lợi nhuận: <code>4.500 / 7.500 = 0,60</code>; hàng Giá thành: <code>20.000 / 22.000 ≈ 0,91</code>).
            <br />
            <strong>Bước 6 (Kết luận):</strong> MaxTWE(j) = Max(0,754; 0,631; 0,559) = <strong>0,754</strong> ⇒ Doanh nghiệp X nên chọn xây dựng hệ thống <strong>CRM</strong>.
          </div>
        </div>
      )}

      {/* BÀI 4 */}
      {activeProblem === 'b4' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Bài 4: Hệ thống Quản lý bán hàng (Công ty X) — DFB &amp; DFD 3 mức
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Bước nháp nhanh ăn trọn điểm: 3 Tác nhân ngoài (Khách hàng, Nhà cung cấp, Ban giám đốc) · 4 Tiến trình mức Đỉnh (1.0–4.0) · 3 Kho dữ liệu (D1: Khách hàng, D2: Hàng hóa, D3: Hóa đơn &amp; Thu chi).
              </p>
            </div>
            <button
              onClick={onGoToDfdDrill}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-violet-500"
            >
              Luyện bắt lỗi DFD ngay
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>

          <SalesDfdDiagrams />

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
              <CheckSquare className="h-4 w-4" />
              Checklist 5 điểm kiểm tra trước khi nộp bài vẽ DFB / DFD
            </div>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
              <li>DFB không có mũi tên, các ô cùng mức nằm cùng hàng ngang.</li>
              <li>DFD Mức Ngữ cảnh chỉ có 1 hình tròn <code>0</code> và KHÔNG vẽ kho dữ liệu.</li>
              <li>Tác nhân ngoài không nối thẳng với tác nhân ngoài khác hoặc nối thẳng vào kho dữ liệu.</li>
              <li>Hai kho dữ liệu không nối thẳng nhau mà phải đi qua hình tròn tiến trình.</li>
              <li>Mọi mũi tên đều có nhãn Danh từ; mọi tiến trình và kho đều có cả luồng vào lẫn luồng ra.</li>
            </ol>
          </div>
        </div>
      )}

      {/* MẪU THÊM: THƯ VIỆN */}
      {activeProblem === 'lib' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Ví dụ tham khảo bổ sung: DFD Hệ thống Quản lý Thư viện
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Tích hợp trực tiếp từ 2 ảnh sơ đồ DFD chuẩn trong thư mục tài liệu của bạn để đối chiếu thêm cách bố cục và bảo toàn luồng ở Mức Đỉnh &amp; Mức Dưới đỉnh.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              <figcaption className="mb-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                1. DFD Mức Đỉnh — Quản lý Thư viện
              </figcaption>
              <img
                src="/images/dfd-muc-dinh-thu-vien.png"
                alt="DFD mức đỉnh quản lý thư viện"
                className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800"
              />
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              <figcaption className="mb-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                2. DFD Mức Dưới đỉnh — Quản lý Thư viện
              </figcaption>
              <img
                src="/images/dfd-muc-duoi-dinh-thu-vien.png"
                alt="DFD mức dưới đỉnh quản lý thư viện"
                className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800"
              />
            </figure>
          </div>
        </div>
      )}
    </div>
  );
};
