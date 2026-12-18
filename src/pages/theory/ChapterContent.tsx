import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { DfdSymbolsTable } from '../../components/diagrams/DfdSymbolsSvg';

interface SectionHeaderProps {
  id: string;
  code: string;
  title: string;
}

const SectionCard: React.FC<SectionHeaderProps & { children: React.ReactNode }> = ({
  id,
  code,
  title,
  children,
}) => {
  const { state, toggleSectionComplete } = useProgress();
  const done = state.completedSections.includes(id);

  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-blue-100 px-2.5 py-1 font-mono text-xs font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            {code}
          </span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
        </div>

        <button
          onClick={() => toggleSectionComplete(id)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            done
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
              : 'border border-slate-200 text-slate-500 hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-400'
          }`}
        >
          {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
          {done ? 'Đã học xong' : 'Đánh dấu đã học'}
        </button>
      </div>
      <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {children}
      </div>
    </section>
  );
};

export const ChapterContent: React.FC<{ chapterId: number }> = ({ chapterId }) => {
  const [selectedEcCell, setSelectedEcCell] = useState<string>('B2B');
  const [funcFilter, setFuncFilter] = useState<string>('all');
  const [xyzTab, setXyzTab] = useState<'buy' | 'export' | 'report'>('buy');

  if (chapterId === 1) {
    return (
      <div className="space-y-6">
        <SectionCard id="c1-1" code="1.1" title="Dữ liệu, Thông tin và Tri thức">
          {/* Flow chain */}
          <div className="rounded-2xl bg-blue-50/70 p-4 dark:bg-blue-950/30">
            <div className="mb-2 text-xs font-bold uppercase text-blue-700 dark:text-blue-300">
              Quá trình tạo thông tin
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              {[
                { label: 'Dữ liệu', sub: 'Số liệu, ký tự thô chưa định dạng' },
                { label: 'Quá trình xử lý', sub: 'Phân loại, sắp xếp, tổng hợp, tính toán, chọn lựa' },
                { label: 'Thông tin', sub: 'Trong ngữ cảnh, có định dạng & giá trị' },
                { label: 'Tri thức', sub: 'Thông tin + kinh nghiệm, quy luật' },
                { label: 'Ra quyết định', sub: 'Hành động quản trị' },
              ].map((step, i, arr) => (
                <React.Fragment key={step.label}>
                  <div className="rounded-xl border border-blue-200 bg-white px-3 py-2 dark:border-blue-900 dark:bg-slate-900">
                    <div className="text-blue-700 dark:text-blue-300">{step.label}</div>
                    <div className="mt-0.5 text-[11px] font-normal text-slate-500 dark:text-slate-400">
                      {step.sub}
                    </div>
                  </div>
                  {i < arr.length - 1 && <ArrowRight className="h-4 w-4 text-blue-400" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">Phân loại thông tin (3 tiêu chí)</h3>
              <ul className="mt-2 space-y-1.5 text-xs">
                <li>• <strong>Theo lĩnh vực hoạt động:</strong> Kinh tế trong sản xuất, kinh tế trong quản lý.</li>
                <li>• <strong>Theo nội dung phản ánh:</strong> Kế hoạch, đầu tư, lao động tiền lương, lợi nhuận.</li>
                <li>• <strong>Theo cấp quản lý:</strong> Chiến lược, chiến thuật, điều hành/tác nghiệp.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">Nguồn thông tin</h3>
              <ul className="mt-2 space-y-1.5 text-xs">
                <li>• <strong>Bên ngoài:</strong> Khách hàng, đối thủ cạnh tranh, nhà cung cấp, doanh nghiệp liên quan, cơ quan chính phủ.</li>
                <li>• <strong>Bên trong:</strong> Sổ sách, báo cáo kinh doanh thường kỳ.</li>
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
            <h3 className="font-bold text-indigo-800 dark:text-indigo-300">3 dạng quản trị tri thức</h3>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {[
                ['BI (Business Intelligence)', 'Kinh doanh thông minh'],
                ['DIP (Document Image Processing)', 'Số hóa tài liệu in ấn'],
                ['Data Mining', 'Khai thác dữ liệu'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-white p-2.5 text-xs shadow-2xs dark:bg-slate-900">
                  <div className="font-bold text-indigo-700 dark:text-indigo-300">{k}</div>
                  <div className="mt-0.5 text-slate-600 dark:text-slate-400">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard id="c1-2" code="1.2" title="Khái niệm, chức năng và thành phần của HTTT">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">5 chức năng chính của HTTT</h3>
            <div className="mt-2 grid gap-2 sm:grid-cols-5">
              {[
                '1. Nhập (thu thập) dữ liệu',
                '2. Xử lý dữ liệu',
                '3. Xuất (phân phối) thông tin',
                '4. Lưu trữ & điều khiển dữ liệu',
                '5. Cung cấp thông tin phản hồi',
              ].map((fn) => (
                <div
                  key={fn}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  {fn}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">5 thành phần (nguồn lực) của HTTT</h3>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-5">
              {[
                ['Phần cứng', 'Máy móc, phương tiện'],
                ['Phần mềm', 'Chương trình, thủ tục'],
                ['Dữ liệu', 'CSDL, cơ sở tri thức'],
                ['Mạng', 'Phương thức truyền thông'],
                ['Con người', 'Nhân sự vận hành & sử dụng'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-3 text-xs dark:border-blue-900/50 dark:bg-blue-950/20">
                  <div className="font-bold text-blue-700 dark:text-blue-300">{t}</div>
                  <div className="mt-1 text-slate-600 dark:text-slate-400">{d}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-white">Bộ máy nhân sự HTTT (3 nhóm)</h3>
            <ul className="mt-2 space-y-1.5 text-xs">
              <li>• <strong>Giám đốc thông tin (CIO):</strong> Chịu trách nhiệm hiệu quả tổng thể và quản lý tài nguyên thông tin.</li>
              <li>• <strong>Chuyên gia HTTT:</strong> Phân tích hệ thống, lập trình viên, quản trị mạng, quản trị CSDL...</li>
              <li>• <strong>Người dùng cuối:</strong> Các cấp quản lý và nhân viên tác nghiệp.</li>
            </ul>
          </div>
        </SectionCard>

        <SectionCard id="c1-3" code="1.3" title="Vai trò, xu hướng và thách thức của HTTT">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <h3 className="font-bold text-emerald-800 dark:text-emerald-300">3 tầng vai trò cốt lõi</h3>
              <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs">
                <li>Hỗ trợ quá trình kinh doanh và hoạt động hàng ngày.</li>
                <li>Hỗ trợ ra quyết định kinh doanh.</li>
                <li>Hỗ trợ chiến lược cạnh tranh (cải thiện dịch vụ KH, đổi mới, nâng cao hiệu quả nhân viên).</li>
              </ol>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">Xu hướng phát triển</h3>
              <ul className="mt-2 space-y-1.5 text-xs">
                <li>• Phần cứng nhanh – nhỏ – rẻ hơn.</li>
                <li>• Phần mềm chuẩn hóa, tích hợp đa kênh qua Internet.</li>
                <li>• Mạng băng thông rộng, không dây, toàn cầu.</li>
                <li>• Phát triển mạnh kinh doanh điện tử và thương mại điện tử.</li>
              </ul>
            </div>
          </div>

          {/* Risk stats visual bar */}
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
            <h3 className="font-bold text-rose-800 dark:text-rose-300">
              Thách thức &amp; Tỷ lệ rủi ro dự án HTTT
            </h3>
            <div className="mt-3 flex h-8 overflow-hidden rounded-xl font-mono text-xs font-bold text-white">
              <div className="flex items-center justify-center bg-emerald-600" style={{ width: '16%' }}>
                16%
              </div>
              <div className="flex items-center justify-center bg-amber-500" style={{ width: '53%' }}>
                Chậm tiến độ 53%
              </div>
              <div className="flex items-center justify-center bg-rose-600" style={{ width: '31%' }}>
                Hủy bỏ 31%
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-slate-600 dark:text-slate-400">
              <span>🟢 Hoàn thành: <strong>16%</strong></span>
              <span>🟡 Chậm tiến độ: <strong>53%</strong></span>
              <span>🔴 Hủy bỏ: <strong>31%</strong></span>
            </div>
            <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
              <strong>Nguyên nhân chính:</strong> Thiết kế tồi, dữ liệu thiếu chính xác, chi phí vượt trội; <strong>sức ỳ của tổ chức</strong> (xu hướng chống lại sự thay đổi); thiếu kinh nghiệm của người sử dụng.
            </p>
          </div>
        </SectionCard>
      </div>
    );
  }

  if (chapterId === 2) {
    const functionalRows = [
      {
        fn: 'Sản xuất',
        strategic: 'Định vị DN, đánh giá công nghệ, quy trình thiết kế SP.',
        tactical: 'Kiểm soát dự trữ, MRP, Just-In-Time (JIT), hoạch định năng lực & điều độ SX.',
        operational: 'Mua hàng, nhận hàng, kiểm tra chất lượng, giao hàng, kế toán giá thành.',
      },
      {
        fn: 'Tài chính – Kế toán',
        strategic: 'Phân tích tài chính, dự báo dài hạn, xác định mục tiêu đầu tư.',
        tactical: 'Ngân sách, quản lý vốn bằng tiền, dự toán vốn, quản trị đầu tư.',
        operational: 'Kế toán tự động (4 chu trình: tiêu thụ, cung cấp, sản xuất, tài chính).',
      },
      {
        fn: 'Quản trị nhân lực',
        strategic: 'Dự báo cung và cầu nguồn nhân lực.',
        tactical: 'Phân tích thiết kế công việc, tuyển chọn, lương thưởng & bảo hiểm, đào tạo.',
        operational: 'Quản lý lương, vị trí làm việc, hồ sơ lao động, đánh giá hiệu suất, báo cáo.',
      },
      {
        fn: 'Marketing & Sales',
        strategic: 'Dự báo bán hàng, lập kế hoạch và phát triển sản phẩm mới.',
        tactical: 'Quản lý bán hàng, định giá sản phẩm, xúc tiến bán hàng, phân phối.',
        operational: 'Liên hệ KH, xử lý khiếu nại, phân phối, xử lý đơn hàng, tồn kho, tín dụng.',
      },
    ];

    const visibleFuncRows =
      funcFilter === 'all' ? functionalRows : functionalRows.filter((r) => r.fn === funcFilter);

    return (
      <div className="space-y-6">
        <SectionCard id="c2-1" code="2.1" title="Phân loại HTTT theo cấp ứng dụng (4 cấp – 6 hệ thống)">
          {/* Visual Pyramid */}
          <div className="mx-auto max-w-2xl space-y-1.5 py-2 text-center text-xs font-bold text-white">
            <div className="mx-auto w-[48%] rounded-t-2xl bg-violet-600 px-3 py-2">
              Cấp Chiến lược: ESS (Lãnh đạo cấp cao)
            </div>
            <div className="mx-auto w-[68%] bg-indigo-600 px-3 py-2">
              Cấp Quản lý: MIS &amp; DSS (Quản lý cấp trung &amp; chức năng)
            </div>
            <div className="mx-auto w-[84%] bg-blue-600 px-3 py-2">
              Cấp Tri thức: OAS (Văn phòng) &amp; KWS (Chuyên gia, kỹ thuật)
            </div>
            <div className="mx-auto w-full rounded-b-2xl bg-sky-600 px-3 py-2">
              Cấp Tác nghiệp: TPS (Nhân viên tác nghiệp, giám sát — đầu vào cho MIS)
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-xs uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2.5">Cấp ứng dụng</th>
                  <th className="px-3 py-2.5">Hệ thống</th>
                  <th className="px-3 py-2.5">Đối tượng phục vụ</th>
                  <th className="px-3 py-2.5">Chức năng &amp; Đặc điểm chính</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  ['Cấp tác nghiệp', 'TPS (Xử lý giao dịch)', 'Nhân viên tác nghiệp, trưởng phòng/giám sát', 'Tự động hóa giao dịch lặp lại hàng ngày (đơn hàng, thu/chi, trả lương); tốc độ cao, chính xác; cung cấp dữ liệu đầu vào cho MIS.'],
                  ['Cấp tri thức', 'OAS (Tự động hóa VP)', 'Nhân viên văn phòng', 'Thu thập, xử lý, lưu trữ, gửi tài liệu hướng tới văn phòng "không giấy" (xử lý văn bản, lịch điện tử, email, quản lý dự án).'],
                  ['Cấp tri thức', 'KWS (Quản lý tri thức)', 'Chuyên gia, nhân viên kỹ thuật', 'Hỗ trợ chia sẻ, tạo mới và mô hình hóa tri thức (CAD, hệ chuyên gia, hệ thống ảo); đòi hỏi phần cứng mạnh và kết nối nguồn tin bên ngoài.'],
                  ['Cấp quản lý', 'MIS (HTTT quản lý)', 'Nhà quản lý cấp trung', 'Tổng hợp dữ liệu từ TPS để lập kế hoạch, giám sát và xuất báo cáo (định kỳ, bất thường, ngoại lệ) trên CSDL hợp nhất.'],
                  ['Cấp quản lý', 'DSS (Hỗ trợ ra QĐ)', 'Nhà quản lý cấp trung & chức năng', 'Kết hợp tri thức con người và máy tính hỗ trợ ra quyết định nửa cấu trúc và phi cấu trúc. Gồm 4 thành phần: Quản lý dữ liệu, Quản lý mô hình, Quản lý dựa vào tri thức, Quản lý giao diện.'],
                  ['Cấp chiến lược', 'ESS (Hỗ trợ điều hành)', 'Lãnh đạo cấp cao', 'Tổng hợp dữ liệu từ OAS, MIS, DSS và bên ngoài để lập kế hoạch dài hạn, phân tích xu hướng, kiểm soát chiến lược qua đồ họa linh hoạt.'],
                ].map((r) => (
                  <tr key={r[1]}>
                    <td className="px-3 py-2.5 font-semibold text-indigo-700 dark:text-indigo-400">{r[0]}</td>
                    <td className="px-3 py-2.5 font-bold text-slate-900 dark:text-white">{r[1]}</td>
                    <td className="px-3 py-2.5">{r[2]}</td>
                    <td className="px-3 py-2.5">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard id="c2-2" code="2.2" title="Các mô hình toán hỗ trợ ra quyết định (DSS)">
          <div className="rounded-xl bg-indigo-50/70 p-4 dark:bg-indigo-950/30">
            <div className="text-xs font-bold uppercase text-indigo-700 dark:text-indigo-300">
              Quy trình 6 bước ra quyết định (bắt buộc trình bày đủ khi thi tự luận)
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
              {[
                '(1) Xác định vấn đề',
                '(2) Liệt kê phương án',
                '(3) Nhận diện trạng thái',
                '(4) Ước lượng lợi ích/chi phí',
                '(5) Chọn mô hình DSS',
                '(6) Áp dụng & ra quyết định',
              ].map((s) => (
                <span key={s} className="rounded-lg bg-white px-2.5 py-1.5 text-indigo-800 shadow-2xs dark:bg-slate-900 dark:text-indigo-300">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-blue-200 p-4 dark:border-blue-900/50">
              <h3 className="font-bold text-blue-700 dark:text-blue-400">1. Điều kiện Rủi ro (biết P(S<sub>j</sub>))</h3>
              <ul className="mt-2 space-y-2 font-mono text-xs">
                <li><strong>MaxEMV(i):</strong> EMV(i) = ∑ P(S<sub>j</sub>) × P<sub>ij</sub> → Chọn lớn nhất.</li>
                <li><strong>MinEOL(i):</strong> OL<sub>ij</sub> = Max(P<sub>kj</sub> cột j) − P<sub>ij</sub>; EOL(i) = ∑ P(S<sub>j</sub>) × OL<sub>ij</sub> → Chọn nhỏ nhất.</li>
                <li><strong>Thông tin hoàn hảo:</strong> EVWPI = ∑ P(S<sub>j</sub>) × Max(P<sub>ij</sub> cột j); EVPI = EVWPI − MaxEMV(i). Chỉ mua nếu Giá ≤ EVPI.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-200 p-4 dark:border-emerald-900/50">
              <h3 className="font-bold text-emerald-700 dark:text-emerald-400">2. Nhiều yếu tố (Mô hình MFEP)</h3>
              <ul className="mt-2 space-y-2 font-mono text-xs">
                <li>Gán trọng số FW<sub>i</sub> (0 &lt; FW<sub>i</sub> &lt; 1, ∑FW<sub>i</sub> = 1).</li>
                <li>Lượng giá FE<sub>ij</sub> ∈ (0, 1] (định lượng: số nhỏ ÷ số lớn).</li>
                <li><strong>TWE(j) = ∑ FW<sub>i</sub> × FE<sub>ij</sub></strong> → Chọn TWE lớn nhất.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 p-4 dark:border-amber-900/50">
              <h3 className="font-bold text-amber-700 dark:text-amber-400">3. Không chắc chắn (chưa biết P)</h3>
              <ul className="mt-2 space-y-1.5 font-mono text-xs">
                <li>• <strong>Maximax:</strong> Max<sub>i</sub>(Max<sub>j</sub> P<sub>ij</sub>)</li>
                <li>• <strong>Maximin:</strong> Max<sub>i</sub>(Min<sub>j</sub> P<sub>ij</sub>)</li>
                <li>• <strong>Đồng đều:</strong> Max<sub>i</sub>([∑ P<sub>ij</sub>] / số trạng thái)</li>
                <li>• <strong>Hurwicz (α):</strong> Max<sub>i</sub>[α·Max<sub>j</sub> + (1−α)·Min<sub>j</sub>]</li>
                <li>• <strong>Minimax tiếc nuối:</strong> Min<sub>i</sub>(Max<sub>j</sub> OL<sub>ij</sub>)</li>
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="c2-3" code="2.3" title="Phân loại HTTT theo chức năng nghiệp vụ">
          <div className="flex flex-wrap gap-1.5">
            {['all', ...functionalRows.map((r) => r.fn)].map((f) => (
              <button
                key={f}
                onClick={() => setFuncFilter(f)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  funcFilter === f
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {f === 'all' ? 'Tất cả 4 chức năng' : f}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-xs uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2.5">Chức năng</th>
                  <th className="px-3 py-2.5">Cấp chiến lược</th>
                  <th className="px-3 py-2.5">Cấp sách lược / chiến thuật</th>
                  <th className="px-3 py-2.5">Cấp tác nghiệp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {visibleFuncRows.map((r) => (
                  <tr key={r.fn}>
                    <td className="px-3 py-2.5 font-bold text-slate-900 dark:text-white">{r.fn}</td>
                    <td className="px-3 py-2.5">{r.strategic}</td>
                    <td className="px-3 py-2.5">{r.tactical}</td>
                    <td className="px-3 py-2.5">{r.operational}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>
    );
  }

  if (chapterId === 3) {
    return (
      <div className="space-y-6">
        <SectionCard id="c3-1" code="3.1" title="Tổng quan 6 Hệ thống thông tin tích hợp">
          <p>
            HTTT tích hợp sử dụng mạng nội bộ, công nghệ web và phần mềm ứng dụng để trao đổi thông tin trong và ngoài doanh nghiệp; mang tính <strong>đa cấp, xuyên chức năng và hướng quy trình</strong>.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['CRM', 'Quản lý quan hệ khách hàng (chiến lược + quy trình + công nghệ)', 'Quản lý và liên kết toàn diện quan hệ KH đa kênh, cá nhân hóa dịch vụ, giảm chi phí, tăng uy tín.'],
              ['SCM', 'Quản lý chuỗi cung ứng (liên kết NCC – Sản xuất – Khách hàng)', 'Tối ưu mua nguyên liệu, sản xuất, kho và giao hàng; tăng tốc đáp ứng đơn hàng, giảm lưu kho, tạo lợi thế cạnh tranh.'],
              ['ERP', 'Hoạch định nguồn lực DN đa phân hệ trên 1 CSDL chung', 'Đồng bộ mọi phòng ban theo quy trình khép kín; tạo "một nguồn sự thật duy nhất", tối ưu nguồn lực & hỗ trợ ra QĐ.'],
              ['MRP', 'Hoạch định nhu cầu vật tư / Quản lý sản xuất', 'Hoạch định quá trình sản xuất và nguyên vật liệu, xây dựng hệ thống tiêu chuẩn quản lý sản xuất.'],
              ['HRM', 'Quản lý nguồn nhân lực', 'Quản lý tài sản con người hiệu quả từ tuyển dụng, đào tạo, hồ sơ đến chấm công, tính lương.'],
              ['FRM', 'Quản trị nguồn lực tài chính', 'Phản ánh chính xác tình trạng tài chính để phân tích điểm mạnh/yếu, lập kế hoạch kinh doanh và sử dụng vốn.'],
            ].map(([code, def, role]) => (
              <div key={code} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="inline-block rounded-lg bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                  {code}
                </div>
                <div className="mt-2 text-xs font-bold text-slate-900 dark:text-white">{def}</div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{role}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard id="c3-2" code="3.2" title="Quản lý quan hệ khách hàng (CRM)">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">Kiến trúc 3 tầng của CRM</h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 text-xs dark:border-blue-900/50 dark:bg-blue-950/30">
                <div className="font-bold text-blue-700 dark:text-blue-300">1. Analytical CRM (Phân tích)</div>
                <p className="mt-1">Lưu trữ, phân tích dữ liệu KH để nhận diện nhu cầu, tiềm năng và rủi ro.</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/30">
                <div className="font-bold text-emerald-700 dark:text-emerald-300">2. Operative CRM (Hoạt động)</div>
                <p className="mt-1">Tự động hóa marketing, bán hàng và dịch vụ.</p>
              </div>
              <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-3.5 text-xs dark:border-violet-900/50 dark:bg-violet-950/30">
                <div className="font-bold text-violet-700 dark:text-violet-300">3. Collaborative CRM (Liên kết)</div>
                <p className="mt-1">Kết hợp con người – quy trình – công nghệ (web, email, call center) tương tác đa kênh với KH &amp; đối tác.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">5 bước triển khai CRM</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-4">
                <li>Đặt yêu cầu chi tiết cho từng bộ phận.</li>
                <li><strong>Thiết kế và tích hợp hệ thống</strong> <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">Tốn nhiều thời gian nhất</span></li>
                <li>Kiểm thử (Test) hệ thống.</li>
                <li>Đào tạo nhân viên.</li>
                <li>Thu thập phản hồi (NV &amp; KH) để đánh giá.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">3 nhóm người sử dụng CRM</h3>
              <ul className="mt-2 space-y-1.5">
                <li>• <strong>Quản trị hệ thống:</strong> Cài đặt, phân quyền.</li>
                <li>• <strong>Nhà quản lý:</strong> Thống kê, lập chiến dịch, giám sát NV.</li>
                <li>• <strong>Nhân viên:</strong> Nhập liệu KH, theo dõi cơ hội, báo giá, hợp đồng.</li>
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="c3-3" code="3.3" title="Quản lý chuỗi cung ứng (SCM)">
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-3 text-xs font-bold dark:bg-slate-800/70">
            <span className="text-slate-500">Cấu trúc tối thiểu (3 yếu tố):</span>
            <span className="rounded-lg bg-white px-3 py-1.5 text-emerald-700 shadow-2xs dark:bg-slate-900 dark:text-emerald-400">Nhà cung cấp (đầu vào)</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <span className="rounded-lg bg-white px-3 py-1.5 text-emerald-700 shadow-2xs dark:bg-slate-900 dark:text-emerald-400">Đơn vị sản xuất (thành phẩm)</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <span className="rounded-lg bg-white px-3 py-1.5 text-emerald-700 shadow-2xs dark:bg-slate-900 dark:text-emerald-400">Khách hàng (sử dụng)</span>
          </div>

          <p className="text-xs">
            <strong>5 thành phần cơ bản:</strong> Sản xuất, Vận chuyển, Tồn kho, Định vị, và <strong>Thông tin</strong> (cơ sở ra quyết định).
          </p>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <div className="font-bold text-emerald-700 dark:text-emerald-300">▲ Lợi ích TĂNG</div>
              <p className="mt-1">Tốc độ đáp ứng đơn hàng, hiệu quả giao hàng, doanh thu, chất lượng dịch vụ.</p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-3.5 text-xs dark:border-sky-900/50 dark:bg-sky-950/20">
              <div className="font-bold text-sky-700 dark:text-sky-300">▼ Lợi ích GIẢM</div>
              <p className="mt-1">Lưu kho, thời gian đặt hàng, hàng hỏng, chi phí điều hành chung.</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-3.5 text-xs dark:border-slate-800">
            <strong>5 bước triển khai SCM:</strong> (1) Kế hoạch → (2) Nguồn cung cấp → (3) Sản xuất → (4) Giao nhận (hậu cần) → (5) Hoàn lại (xử lý hàng lỗi/trả về).
          </div>
        </SectionCard>

        <SectionCard id="c3-4" code="3.4" title="Hoạch định nguồn lực doanh nghiệp (ERP) & MRP">
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-xl bg-blue-50/70 p-3 dark:bg-blue-950/30">
              <strong className="text-blue-700 dark:text-blue-300">E — Enterprise:</strong> Tích hợp toàn bộ phòng ban vào 1 hệ thống duy nhất.
            </div>
            <div className="rounded-xl bg-indigo-50/70 p-3 dark:bg-indigo-950/30">
              <strong className="text-indigo-700 dark:text-indigo-300">R — Resource:</strong> Biến nguồn lực thành tài nguyên dùng chung qua chuẩn hóa dữ liệu.
            </div>
            <div className="rounded-xl bg-violet-50/70 p-3 dark:bg-violet-950/30">
              <strong className="text-violet-700 dark:text-violet-300">P — Planning:</strong> Tính toán, dự báo cung ứng, giảm tồn kho đọng vốn và sai sót.
            </div>
          </div>

          {/* Timeline 4 stages */}
          <div>
            <h3 className="mb-2 font-bold text-slate-900 dark:text-white">4 giai đoạn phát triển (1970 – 2000)</h3>
            <div className="grid gap-3 sm:grid-cols-4">
              {[
                ['1970', 'MRP', 'Chỉ điều khiển dòng vật chất, chưa điều khiển SX.'],
                ['1980', 'MRP II', 'Điều khiển & tích hợp SX, chưa nối tài chính/nhân sự/tiếp thị.'],
                ['1990', 'ERP', 'Tích hợp đa chức năng nội bộ (chưa tích hợp SCM/CRM).'],
                ['2000', 'ERP II', 'Tối ưu cả nội bộ lẫn bên ngoài, tích hợp SCM, CRM qua Internet.'],
              ].map(([yr, name, desc]) => (
                <div key={name} className="rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800">
                  <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">{yr}</span>
                  <div className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">{name}</div>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">4 đặc điểm của ERP</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-4">
                <li>Tính phân hệ và tích hợp.</li>
                <li>CSDL quản lý tập trung, không trùng lặp.</li>
                <li>Hoạch định toàn bộ 3 nguồn lực (tài chính, nhân lực, vật lực).</li>
                <li>Ghi nhận và xử lý tuần tự theo quy trình nghiệp vụ.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">5 vai trò chính &amp; Thách thức</h3>
              <p className="mt-1.5"><strong>5 vai trò:</strong> Tích hợp TT tài chính; Tích hợp đơn đặt hàng; Chuẩn hóa &amp; tăng hiệu quả SX; Giảm tồn kho; Chuẩn hóa TT nhân sự.</p>
              <p className="mt-1.5 text-rose-700 dark:text-rose-400"><strong>Thách thức:</strong> Chi phí/thời gian/công sức lớn; phải thay đổi văn hóa &amp; phương thức hoạt động; phức tạp khi thay thế nếu lạc hậu.</p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <strong>Quy trình Phân phối &amp; Bán hàng trong ERP:</strong> Nhập đơn hàng (kiểm tra hạn mức công nợ) → Giữ hàng → Xuất kho &amp; Giao hàng → Tạo hóa đơn tự động &amp; Thu tiền (Kế toán phải thu) → Đối chiếu ngân hàng &amp; Hạch toán sổ cái.
          </div>
        </SectionCard>
      </div>
    );
  }

  if (chapterId === 4) {
    const matrixInfo: Record<string, { title: string; desc: string; link?: string }> = {
      B2B: { title: 'Business-to-Business', desc: 'Giao dịch giữa Doanh nghiệp với Doanh nghiệp (nhà cung cấp, đại lý, đối tác sản xuất).', link: 'Gắn chặt với SCM' },
      B2C: { title: 'Business-to-Consumer', desc: 'Doanh nghiệp bán hàng hóa/dịch vụ trực tiếp cho Người tiêu dùng cuối.', link: 'Gắn chặt với CRM' },
      B2G: { title: 'Business-to-Government', desc: 'Doanh nghiệp cung cấp hàng hóa/dịch vụ hoặc đấu thầu cho cơ quan Chính phủ.' },
      C2B: { title: 'Consumer-to-Business', desc: 'Người tiêu dùng chủ động đưa yêu cầu/sản phẩm/dịch vụ để Doanh nghiệp mua hoặc đấu giá ngược.' },
      C2C: { title: 'Consumer-to-Consumer', desc: 'Người tiêu dùng giao dịch trực tiếp với nhau qua sàn trung gian (rao vặt, đấu giá).' },
      C2G: { title: 'Consumer-to-Government', desc: 'Công dân tương tác, nộp thuế, đóng phí dịch vụ công cho Chính phủ.' },
      G2B: { title: 'Government-to-Business', desc: 'Chính phủ cung cấp thông tin, đăng ký kinh doanh, khai thuế điện tử cho Doanh nghiệp.' },
      G2C: { title: 'Government-to-Consumer', desc: 'Chính phủ cung cấp dịch vụ công trực tuyến cho công dân.' },
      G2G: { title: 'Government-to-Government', desc: 'Trao đổi dữ liệu, phối hợp giữa các cơ quan nhà nước với nhau.' },
    };

    const actors = ['B', 'C', 'G'];

    return (
      <div className="space-y-6">
        <SectionCard id="c4-1" code="4.1" title="Thương mại điện tử (EC) và Kinh doanh điện tử (EB)">
          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
              <div className="text-sm font-bold text-amber-800 dark:text-amber-300">Thương mại điện tử (E-commerce – EC)</div>
              <p className="mt-1.5">Hoạt động giao dịch của doanh nghiệp với bên ngoài qua Internet (gồm TMĐT bên mua và TMĐT bên bán).</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
              <div className="text-sm font-bold text-blue-800 dark:text-blue-300">Kinh doanh điện tử (E-business – EB) — RỘNG HƠN EC</div>
              <p className="mt-1.5">Bao trùm toàn bộ chuỗi giá trị (mua bán trực tuyến, SCM, xử lý đơn hàng, dịch vụ KH, cộng tác đối tác và giao dịch điện tử nội bộ) sử dụng Web, Internet, <strong>Intranet</strong> và <strong>Extranet</strong>.</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
            <strong>3 mô hình kinh doanh TMĐT tiêu biểu:</strong> (1) <strong>Nhà bán lẻ trực tuyến</strong> (bán thuần online); (2) <strong>Clicks-and-bricks</strong> (kết hợp online và cửa hàng truyền thống); (3) <strong>E-auction</strong> (đấu giá trực tuyến).
          </div>

          {/* Interactive 3x3 Matrix */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Ma trận tương tác 9 loại hình TMĐT (B – C – G)
              </h3>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                B2B ↔ SCM · B2C ↔ CRM · Nội bộ DN ↔ ERP
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid grid-cols-3 gap-2">
                {actors.map((from) =>
                  actors.map((to) => {
                    const key = `${from}2${to}`;
                    const isSpecial = key === 'B2B' || key === 'B2C';
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedEcCell(key)}
                        className={`rounded-xl border p-3 text-center font-mono text-sm font-extrabold transition ${
                          selectedEcCell === key
                            ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                            : isSpecial
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:border-emerald-500 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-blue-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
                    {selectedEcCell}
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {matrixInfo[selectedEcCell].title}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  {matrixInfo[selectedEcCell].desc}
                </p>
                {matrixInfo[selectedEcCell].link && (
                  <div className="mt-2 inline-block w-fit rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                    Liên kết HTTT: {matrixInfo[selectedEcCell].link}
                  </div>
                )}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="c4-2" code="4.2" title="An toàn và bảo mật trong kinh doanh điện tử">
          <div>
            <h3 className="mb-2 flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              6 yêu cầu bảo mật cốt lõi
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
              {[
                ['1. Tính riêng tư & bảo mật', 'Chỉ người có thẩm quyền mới được truy cập.'],
                ['2. Tính xác thực', 'Xác minh đúng chủ thể tham gia giao dịch.'],
                ['3. Tính toàn vẹn dữ liệu', 'Thông tin nhận được giống hệt thông tin gửi đi.'],
                ['4. Tính không phủ nhận', 'Có bằng chứng không thể chối bỏ giao dịch.'],
                ['5. Kiểm soát truy cập', 'Bảo vệ mạng nội bộ trước truy cập trái phép.'],
                ['6. Tính sẵn sàng', 'Hệ thống luôn đáp ứng kịp thời khi cần.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white">{t}</div>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">{d}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-bold text-slate-900 dark:text-white">4 nhóm giải pháp bảo mật</h3>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                <strong>1. Bảo vệ truy cập &amp; toàn vẹn:</strong> Phần mềm diệt virus, Tường lửa (Firewall), Hệ thống dò tìm xâm nhập (<strong>IDS</strong>, đặt "điểm nóng"/bẫy).
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                <strong>2. Mã hóa:</strong> Chuyển đổi văn bản thành mã không đọc được và giải mã bằng khóa định danh riêng.
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                <strong>3. Chứng chỉ điện tử:</strong> Nhận dạng chủ sở hữu tài liệu, có thể <strong>thay thế tên đăng nhập và mật khẩu</strong>.
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                <strong>4. Chữ ký điện tử:</strong> Đảm bảo nếu văn bản bị chỉnh sửa sẽ bị <strong>phát hiện ngay lập tức</strong>.
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    );
  }

  if (chapterId === 5) {
    return (
      <div className="space-y-6">
        <SectionCard id="c5-1" code="5.1" title="Quy trình xây dựng HTTT (5 công đoạn) & 6 tiêu chí đánh giá">
          <div className="grid gap-2.5 sm:grid-cols-5 text-xs">
            {[
              ['1. Khảo sát', 'Hoạch định, lý do, phạm vi, ước lượng & 5 tính khả thi (kỹ thuật, kinh tế, thời gian, pháp lý, hoạt động).'],
              ['2. Phân tích', 'Nhu cầu người dùng, vào–xử lý–ra; mô hình hóa dữ liệu (quan niệm) & xử lý (logic).'],
              ['3. Thiết kế', 'Đặc tả chi tiết phần cứng, phần mềm, nhân lực, dữ liệu và sản phẩm thông tin.'],
              ['4. Cài đặt', 'Mua/phát triển phần cứng–phần mềm, kiểm thử, huấn luyện nhân lực & chuyển đổi hệ thống.'],
              ['5. Vận hành & bảo trì', 'Đưa vào sử dụng ổn định và nâng cấp.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-violet-200 bg-violet-50/40 p-3 dark:border-violet-900/50 dark:bg-violet-950/20">
                <div className="font-bold text-violet-700 dark:text-violet-300">{t}</div>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{d}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
            <strong>6 tiêu chí đánh giá HTTT hiệu quả:</strong> (1) Đạt mục tiêu thiết kế; (2) Chi phí vận hành chấp nhận được; (3) Tin cậy/đạt chuẩn; (4) Thông tin đầu ra có giá trị; (5) Dễ học – dễ nhớ – dễ sử dụng; (6) Mềm dẻo, dễ bảo trì.
          </div>
        </SectionCard>

        <SectionCard id="c5-2" code="5.2" title="Sơ đồ phân cấp chức năng (BFD / DFB)">
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>• <strong>Khái niệm:</strong> Phân rã có thứ bậc (từ trên xuống) các chức năng nghiệp vụ mức cao thành chức năng chi tiết (cây chức năng) để xác định hệ thống <strong>LÀM GÌ</strong> (không nêu làm như thế nào).</li>
            <li>• <strong>Ký pháp:</strong> Hình chữ nhật ghi nhãn <strong>Động từ + bổ ngữ</strong>, nối bằng đoạn thẳng phân cấp cha – con (<strong>KHÔNG có mũi tên</strong>).</li>
            <li>• <strong>Nguyên tắc xây dựng:</strong> Cùng lĩnh vực đặt chung 1 chức năng cha; tổng chức năng con đảm bảo thực hiện được chức năng cha; chức năng lá chỉ có 1 nhiệm vụ rõ ràng; không chia quá nhiều mức; bố trí cân đối.</li>
          </ul>
        </SectionCard>

        <SectionCard id="c5-3" code="5.3" title="Sơ đồ luồng dữ liệu (DFD) & Quy trình 4 bước vẽ chuẩn thi">
          <p className="text-xs sm:text-sm">
            DFD mô hình hóa tiến trình thu thập, xử lý, lưu trữ và phân phối dữ liệu; trợ giúp 4 hoạt động: <strong>Phân tích, Thiết kế, Biểu đạt, Tài liệu</strong>.
          </p>

          <DfdSymbolsTable />

          <div className="rounded-2xl border-2 border-rose-300 bg-rose-50/70 p-4 dark:border-rose-900 dark:bg-rose-950/30">
            <div className="flex items-center gap-2 text-sm font-bold text-rose-700 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4" />
              Luật vàng bắt buộc chống mất điểm DFD
            </div>
            <ul className="mt-2 space-y-1 text-xs text-slate-800 dark:text-slate-200">
              <li>1. Mọi mũi tên bắt buộc <strong>ít nhất 1 đầu phải chạm vào Hình tròn (Tiến trình)</strong>.</li>
              <li>2. <strong>CẤM nối trực tiếp:</strong> Kho ↔ Kho · Tác nhân ngoài ↔ Tác nhân ngoài · Tác nhân ngoài ↔ Kho dữ liệu.</li>
              <li>3. Mọi <strong>Tiến trình</strong> và <strong>Kho dữ liệu</strong> đều phải có <strong>cả luồng đi vào lẫn luồng đi ra</strong>.</li>
            </ul>
          </div>

          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
              <div className="font-bold text-blue-700 dark:text-blue-400">Bước 1: Mức Ngữ cảnh</div>
              <p className="mt-1">1 hình tròn <code>0</code> duy nhất nối với các Tác nhân ngoài. <strong>Tuyệt đối KHÔNG vẽ kho dữ liệu.</strong> Đếm chốt tổng số mũi tên của từng tác nhân.</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
              <div className="font-bold text-indigo-700 dark:text-indigo-400">Bước 2: Mức Đỉnh (Level 0)</div>
              <p className="mt-1">Bê tầng 1 BFD xuống làm <code>1.0, 2.0...</code>, thêm kho <code>D1, D2...</code>. Nối theo 3 lớp: <strong>(1) Luồng biên</strong> (bảo toàn 100% Ngữ cảnh) → <strong>(2) Tiến trình ↔ Kho</strong> → <strong>(3) Tiến trình → Tiến trình</strong>.</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
              <div className="font-bold text-violet-700 dark:text-violet-400">Bước 3: Mức Dưới đỉnh (Level 1)</div>
              <p className="mt-1">Phóng to 1 tiến trình (vd <code>2.0 → 2.1, 2.2, 2.3</code>). Mọi luồng ra/vào cụm con phải khớp 100% luồng biên của tiến trình cha ở Mức Đỉnh (luồng nội bộ giữa con với con không tính vào đối chiếu).</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="c5-4" code="5.4" title="Sơ đồ luồng thông tin (IFD – Information Flow Diagram)">
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>• <strong>Mục tiêu:</strong> Mô tả HTTT theo cách thức <strong>động</strong> (sự di chuyển của tài liệu, xử lý và lưu trữ theo thời gian).</li>
            <li>• <strong>Ký pháp chính:</strong> Xử lý (thủ công, giao tác người – máy, tin học hóa hoàn toàn), Kho dữ liệu (thủ công, tin học hóa), Dòng thông tin, Điều khiển và Tài liệu.</li>
            <li>• <strong>Quy tắc lập sơ đồ:</strong> Xác định các tác nhân → Xác định tài liệu → Xác định các thời điểm di chuyển tài liệu → Lập bảng sơ đồ (<strong>Cột là tác nhân, Dòng là thời điểm</strong>).</li>
          </ul>
        </SectionCard>
      </div>
    );
  }

  // Chapter 6
  return (
    <div className="space-y-6">
      <SectionCard id="c6-1" code="6.1" title="Giới thiệu bài toán Quản lý Vật tư (Công ty XYZ)">
        <p className="text-xs sm:text-sm">
          Công ty XYZ kinh doanh mua bán nguyên vật liệu (NVL), hiện chưa có HTTT quản lý vật tư. 3 bộ phận đảm nhiệm nghiệp vụ chính:
        </p>
        <div className="grid gap-3 md:grid-cols-3 text-xs">
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
            <div className="font-bold text-rose-700 dark:text-rose-300">1. Bộ phận vật tư (BPVT)</div>
            <p className="mt-1">Lập kế hoạch cung ứng, tìm và đánh giá nhà cung cấp (NCC)/khách hàng, thực hiện mua và bán hàng.</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
            <div className="font-bold text-amber-700 dark:text-amber-300">2. Bộ phận kho</div>
            <p className="mt-1">Quản lý số lượng vật tư, tình hình nhập – xuất và báo cáo tồn kho.</p>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
            <div className="font-bold text-blue-700 dark:text-blue-300">3. Kế toán nguyên vật liệu</div>
            <p className="mt-1">Theo dõi nhập – xuất theo hình thức thanh toán (tiền mặt, chuyển khoản, trả chậm), quản lý tồn kho (số lượng &amp; vốn), in báo cáo và thẻ kho.</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard id="c6-2" code="6.2" title="Ba nhóm hoạt động nghiệp vụ & 11 Hồ sơ dữ liệu">
        <div className="flex flex-wrap gap-2">
          {[
            ['buy', 'A. Mua NVL về nhập kho'],
            ['export', 'B. Xuất NVL (Sản xuất & Bán)'],
            ['report', 'C. Báo cáo, tổng kết cuối kỳ'],
          ].map(([k, label]) => (
            <button
              key={k}
              onClick={() => setXyzTab(k as 'buy' | 'export' | 'report')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                xyzTab === k
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-950/50">
          {xyzTab === 'buy' && (
            <p>
              BPVT chọn &amp; đánh giá NCC → ký hợp đồng → lập đơn mua → NCC giao hàng → BPVT báo kho nhận → <strong>Thủ kho kiểm số lượng, BPVT kiểm chất lượng</strong> → Thủ kho viết phiếu nhập kho, ghi thẻ kho và chuyển phiếu cho kế toán → Kế toán căn cứ phiếu nhập kho &amp; hóa đơn để thanh toán ngay (tiền mặt/chuyển khoản) hoặc theo dõi công nợ NCC.
            </p>
          )}
          {xyzTab === 'export' && (
            <div className="space-y-2">
              <p><strong>• Xuất cho sản xuất:</strong> Bộ phận SX báo nhu cầu cho BPVT → BPVT báo kho → Thủ kho xuất NVL, viết phiếu xuất kho chuyển kế toán.</p>
              <p><strong>• Xuất bán:</strong> KH đặt mua → BPVT lập đơn đề nghị xuất bán báo kho → Thủ kho xuất NVL, viết phiếu xuất kho, ghi thẻ kho, chuyển kế toán → Kế toán viết hóa đơn cho KH → KH thanh toán theo 3 hình thức: <em>tiền mặt (viết phiếu thu)</em>; <em>chuyển khoản VNĐ/ngoại tệ (quy đổi tỷ giá thực tế)</em>; hoặc <em>ghi nợ</em> để kế toán theo dõi.</p>
            </div>
          )}
          {xyzTab === 'report' && (
            <p>
              Cuối kỳ: <strong>Thủ kho</strong> kiểm kê số lượng → <strong>BPVT</strong> kiểm tra chất lượng → <strong>Kế toán</strong> đánh giá lại giá trị vật tư và báo cáo tình hình hàng hóa, công nợ khi lãnh đạo yêu cầu.
            </p>
          )}
        </div>

        <div>
          <h3 className="mb-2 flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
            <Layers className="h-4 w-4 text-rose-600" />
            11 hồ sơ dữ liệu thu thập (rất hay hỏi trắc nghiệm!)
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              '1. Đơn đặt hàng',
              '2. Phiếu nhập kho',
              '3. Phiếu xuất kho',
              '4. Phiếu thu',
              '5. Phiếu chi',
              '6. Thẻ kho',
              '7. Hóa đơn thanh toán',
              '8. Phiếu đánh giá NCC',
              '9. Hợp đồng kinh tế',
              '10. Đơn đề nghị xuất bán',
              '11. Báo cáo',
            ].map((doc) => (
              <span
                key={doc}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {doc}
              </span>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard id="c6-3" code="6.3" title="Hạn chế hiện tại và Giải pháp tin học hóa">
        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
            <div className="text-sm font-bold text-rose-700 dark:text-rose-300">Hạn chế thủ công trên giấy tờ</div>
            <ul className="mt-2 space-y-1.5">
              <li>• Khó tìm kiếm thông tin KH/NCC.</li>
              <li>• Kế toán khó sửa sai do chứng từ giấy không được tẩy xóa.</li>
              <li>• Khó quản lý các đơn vị phân tán.</li>
              <li>• Khó tổng kết báo cáo kịp thời cho lãnh đạo.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300">Giải pháp tin học hóa (HTQL Vật tư)</div>
            <ul className="mt-2 space-y-1.5">
              <li>• <strong>BPVT:</strong> Quản lý dễ dàng NVL / NCC / Khách hàng.</li>
              <li>• <strong>Bộ phận kho:</strong> Kiểm soát chính xác số lượng – chủng loại.</li>
              <li>• <strong>Kế toán:</strong> Thu thập và xử lý dữ liệu nhanh chóng, kịp thời.</li>
            </ul>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
