import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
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
      className="scroll-mt-20 rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-3.5 dark:border-zinc-800">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-xs font-semibold text-zinc-400">{code}</span>
          <h2 className="text-base font-bold text-zinc-900 sm:text-lg dark:text-zinc-100">
            {title}
          </h2>
        </div>

        <button
          onClick={() => toggleSectionComplete(id)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
            done
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400'
              : 'text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
          {done ? 'Đã học' : 'Đánh dấu xong'}
        </button>
      </div>
      <div className="space-y-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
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
          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Quá trình tạo thông tin
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {[
                { label: 'Dữ liệu', sub: 'Số liệu, ký tự thô' },
                { label: 'Xử lý', sub: 'Phân loại, tổng hợp, tính toán' },
                { label: 'Thông tin', sub: 'Có ngữ cảnh & giá trị' },
                { label: 'Tri thức', sub: 'Kinh nghiệm & quy luật' },
                { label: 'Ra quyết định', sub: 'Hành động quản trị' },
              ].map((step, i, arr) => (
                <React.Fragment key={step.label}>
                  <div className="rounded-lg border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="font-semibold text-zinc-900 dark:text-zinc-100">{step.label}</div>
                    <div className="mt-0.5 text-[11px] text-zinc-500">{step.sub}</div>
                  </div>
                  {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5 rounded-xl border border-zinc-200/80 p-4 dark:border-zinc-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Phân loại thông tin
              </h3>
              <ul className="space-y-1.5 text-xs">
                <li>• <strong>Lĩnh vực hoạt động:</strong> Kinh tế trong sản xuất, kinh tế trong quản lý.</li>
                <li>• <strong>Nội dung phản ánh:</strong> Kế hoạch, đầu tư, lao động tiền lương, lợi nhuận.</li>
                <li>• <strong>Cấp quản lý:</strong> Chiến lược, chiến thuật, điều hành/tác nghiệp.</li>
              </ul>
            </div>

            <div className="space-y-1.5 rounded-xl border border-zinc-200/80 p-4 dark:border-zinc-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Nguồn thông tin
              </h3>
              <ul className="space-y-1.5 text-xs">
                <li>• <strong>Bên ngoài:</strong> Khách hàng, đối thủ cạnh tranh, nhà cung cấp, DN liên quan, cơ quan chính phủ.</li>
                <li>• <strong>Bên trong:</strong> Sổ sách, báo cáo kinh doanh thường kỳ.</li>
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 p-4 text-xs dark:border-zinc-800">
            <span className="font-bold text-zinc-900 dark:text-zinc-100">3 dạng quản trị tri thức: </span>
            <strong>BI</strong> (Business Intelligence – Kinh doanh thông minh) ·{' '}
            <strong>DIP</strong> (Document Image Processing – Số hóa tài liệu in ấn) ·{' '}
            <strong>Data Mining</strong> (Khai thác dữ liệu).
          </div>
        </SectionCard>

        <SectionCard id="c1-2" code="1.2" title="Khái niệm, chức năng và thành phần của HTTT">
          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100">5 chức năng chính</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-4">
                <li>Nhập (thu thập) dữ liệu</li>
                <li>Xử lý dữ liệu</li>
                <li>Xuất (phân phối) thông tin</li>
                <li>Lưu trữ &amp; điều khiển dữ liệu</li>
                <li>Cung cấp thông tin phản hồi</li>
              </ol>
            </div>
            <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100">5 thành phần (nguồn lực)</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-4">
                <li><strong>Phần cứng:</strong> Máy móc, phương tiện</li>
                <li><strong>Phần mềm:</strong> Chương trình, thủ tục</li>
                <li><strong>Dữ liệu:</strong> CSDL, cơ sở tri thức</li>
                <li><strong>Mạng:</strong> Phương thức truyền thông</li>
                <li><strong>Con người</strong></li>
              </ol>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 p-4 text-xs dark:border-zinc-800">
            <h3 className="font-bold text-zinc-900 dark:text-zinc-100">Bộ máy nhân sự HTTT (3 nhóm)</h3>
            <ul className="mt-2 space-y-1">
              <li>• <strong>Giám đốc thông tin (CIO):</strong> Chịu trách nhiệm hiệu quả tổng thể và quản lý tài nguyên thông tin.</li>
              <li>• <strong>Chuyên gia HTTT:</strong> Phân tích hệ thống, lập trình viên, quản trị mạng, quản trị CSDL...</li>
              <li>• <strong>Người dùng cuối:</strong> Các cấp quản lý và nhân viên tác nghiệp.</li>
            </ul>
          </div>
        </SectionCard>

        <SectionCard id="c1-3" code="1.3" title="Vai trò, xu hướng và thách thức của HTTT">
          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-xl border border-zinc-200/80 p-4 dark:border-zinc-800">
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100">3 tầng vai trò cốt lõi</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-4">
                <li>Hỗ trợ quá trình kinh doanh &amp; hoạt động hàng ngày.</li>
                <li>Hỗ trợ ra quyết định kinh doanh.</li>
                <li>Hỗ trợ chiến lược cạnh tranh (dịch vụ KH, đổi mới, hiệu quả NV).</li>
              </ol>
            </div>
            <div className="rounded-xl border border-zinc-200/80 p-4 dark:border-zinc-800">
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100">Xu hướng phát triển</h3>
              <ul className="mt-2 space-y-1">
                <li>• Phần cứng nhanh – nhỏ – rẻ hơn.</li>
                <li>• Phần mềm chuẩn hóa, tích hợp đa kênh qua Internet.</li>
                <li>• Mạng băng thông rộng, không dây, toàn cầu.</li>
                <li>• Phát triển mạnh kinh doanh điện tử &amp; TMĐT.</li>
              </ul>
            </div>
          </div>

          <div className="rounded-xl bg-zinc-50 p-4 text-xs dark:bg-zinc-950/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-zinc-900 dark:text-zinc-100">
                Tỷ lệ rủi ro dự án HTTT
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                Hoàn thành 16% · Chậm 53% · Hủy 31%
              </span>
            </div>
            <div className="mt-2.5 flex h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="bg-emerald-600" style={{ width: '16%' }} />
              <div className="bg-amber-500" style={{ width: '53%' }} />
              <div className="bg-rose-500" style={{ width: '31%' }} />
            </div>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              <strong>Thách thức chính:</strong> Thiết kế tồi, dữ liệu thiếu chính xác, chi phí vượt trội; <strong>sức ỳ của tổ chức</strong> (chống lại sự thay đổi); thiếu kinh nghiệm của người sử dụng.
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
        <SectionCard id="c2-1" code="2.1" title="Phân loại HTTT theo cấp ứng dụng">
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60 dark:text-zinc-400">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Cấp</th>
                  <th className="px-3.5 py-2.5 font-semibold">Hệ thống</th>
                  <th className="px-3.5 py-2.5 font-semibold">Đối tượng</th>
                  <th className="px-3.5 py-2.5 font-semibold">Chức năng &amp; Đặc điểm chính</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                {[
                  ['Tác nghiệp', 'TPS', 'NV tác nghiệp, giám sát', 'Tự động hóa giao dịch lặp lại hàng ngày (đơn hàng, thu/chi, trả lương); tốc độ cao, chính xác; cung cấp đầu vào cho MIS.'],
                  ['Tri thức', 'OAS', 'NV văn phòng', 'Hướng tới văn phòng "không giấy" (soạn thảo văn bản, lịch điện tử, email, quản lý dự án).'],
                  ['Tri thức', 'KWS', 'Chuyên gia, kỹ thuật', 'Chia sẻ, tạo mới & mô hình hóa tri thức (CAD, hệ chuyên gia, hệ thống ảo); cần phần cứng mạnh & kết nối nguồn ngoài.'],
                  ['Quản lý', 'MIS', 'Quản lý cấp trung', 'Tổng hợp dữ liệu từ TPS lập kế hoạch, giám sát, xuất báo cáo (định kỳ, bất thường, ngoại lệ) trên CSDL hợp nhất.'],
                  ['Quản lý', 'DSS', 'Quản lý cấp trung & chức năng', 'Hỗ trợ ra QĐ nửa cấu trúc & phi cấu trúc. 4 thành phần: QL dữ liệu, QL mô hình, QL dựa vào tri thức, QL giao diện.'],
                  ['Chiến lược', 'ESS', 'Lãnh đạo cấp cao', 'Tổng hợp từ OAS, MIS, DSS & bên ngoài để lập kế hoạch dài hạn, phân tích xu hướng, kiểm soát chiến lược qua đồ họa linh hoạt.'],
                ].map((r) => (
                  <tr key={r[1]}>
                    <td className="px-3.5 py-3 text-zinc-500">{r[0]}</td>
                    <td className="px-3.5 py-3 font-mono font-bold text-zinc-900 dark:text-zinc-100">{r[1]}</td>
                    <td className="px-3.5 py-3 font-medium">{r[2]}</td>
                    <td className="px-3.5 py-3">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard id="c2-2" code="2.2" title="Các mô hình toán hỗ trợ ra quyết định (DSS)">
          <div className="rounded-xl bg-zinc-50 p-4 text-xs dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">Quy trình 6 bước chuẩn trình bày thi</div>
            <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">
              (1) Xác định vấn đề → (2) Liệt kê phương án → (3) Nhận diện trạng thái → (4) Ước lượng lợi ích/chi phí → (5) Chọn mô hình DSS → (6) Áp dụng mô hình &amp; ra quyết định.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3 text-xs">
            <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">1. Điều kiện Rủi ro</div>
              <ul className="mt-2 space-y-2 font-mono text-[11.5px]">
                <li>EMV(i) = ∑ P(S<sub>j</sub>) × P<sub>ij</sub> → Max</li>
                <li>OL<sub>ij</sub> = Max<sub>k</sub> P<sub>kj</sub> − P<sub>ij</sub></li>
                <li>EOL(i) = ∑ P(S<sub>j</sub>) × OL<sub>ij</sub> → Min</li>
                <li>EVWPI = ∑ P(S<sub>j</sub>) × Max<sub>i</sub> P<sub>ij</sub></li>
                <li>EVPI = EVWPI − MaxEMV(i)</li>
              </ul>
              <p className="mt-2 text-[11px] text-zinc-500">Chỉ mua thông tin nếu Giá mua ≤ EVPI.</p>
            </div>

            <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">2. Nhiều yếu tố (MFEP)</div>
              <ul className="mt-2 space-y-2 font-mono text-[11.5px]">
                <li>0 &lt; FW<sub>i</sub> &lt; 1 và ∑FW<sub>i</sub> = 1</li>
                <li>0 &lt; FE<sub>ij</sub> ≤ 1 (nhỏ ÷ lớn)</li>
                <li>TWE(j) = ∑ FW<sub>i</sub> × FE<sub>ij</sub> → Max</li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">3. Không chắc chắn</div>
              <ul className="mt-2 space-y-1.5 font-mono text-[11.5px]">
                <li>Maximax: Max<sub>i</sub>(Max<sub>j</sub> P<sub>ij</sub>)</li>
                <li>Maximin: Max<sub>i</sub>(Min<sub>j</sub> P<sub>ij</sub>)</li>
                <li>Đồng đều: Max<sub>i</sub>([∑P<sub>ij</sub>]/m)</li>
                <li>Hurwicz: Max<sub>i</sub>[α·Max + (1−α)·Min]</li>
                <li>Minimax: Min<sub>i</sub>(Max<sub>j</sub> OL<sub>ij</sub>)</li>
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
                className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                  funcFilter === f
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border border-zinc-200 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-400'
                }`}
              >
                {f === 'all' ? 'Tất cả' : f}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950/60 dark:text-zinc-400">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Chức năng</th>
                  <th className="px-3.5 py-2.5 font-semibold">Chiến lược</th>
                  <th className="px-3.5 py-2.5 font-semibold">Chiến thuật / Sách lược</th>
                  <th className="px-3.5 py-2.5 font-semibold">Tác nghiệp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800">
                {visibleFuncRows.map((r) => (
                  <tr key={r.fn}>
                    <td className="px-3.5 py-3 font-semibold text-zinc-900 dark:text-zinc-100">{r.fn}</td>
                    <td className="px-3.5 py-3">{r.strategic}</td>
                    <td className="px-3.5 py-3">{r.tactical}</td>
                    <td className="px-3.5 py-3">{r.operational}</td>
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
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            HTTT tích hợp mang tính <strong>đa cấp, xuyên chức năng và hướng quy trình</strong>, dùng mạng nội bộ, công nghệ web và phần mềm ứng dụng.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {[
              ['CRM', 'Quản lý quan hệ khách hàng', 'Liên kết toàn diện quan hệ KH đa kênh, cá nhân hóa dịch vụ, giảm chi phí, tăng uy tín.'],
              ['SCM', 'Quản lý chuỗi cung ứng', 'Tối ưu mua NVL, SX, kho & giao hàng; tăng tốc đáp ứng đơn, giảm lưu kho, tạo lợi thế cạnh tranh.'],
              ['ERP', 'Hoạch định nguồn lực DN', 'Đa phân hệ trên 1 CSDL chung ("một nguồn sự thật duy nhất"), đồng bộ phòng ban theo quy trình khép kín.'],
              ['MRP', 'Hoạch định nhu cầu vật tư', 'Hoạch định quá trình sản xuất và nguyên vật liệu, xây dựng tiêu chuẩn quản lý sản xuất.'],
              ['HRM', 'Quản lý nguồn nhân lực', 'Quản lý con người từ tuyển dụng, đào tạo, hồ sơ đến chấm công, tính lương.'],
              ['FRM', 'Quản trị nguồn lực tài chính', 'Phản ánh chính xác tình trạng tài chính để phân tích điểm mạnh/yếu, lập kế hoạch & sử dụng vốn.'],
            ].map(([code, def, role]) => (
              <div key={code} className="rounded-xl border border-zinc-200/80 p-3.5 dark:border-zinc-800">
                <span className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">{code}</span>
                <span className="ml-1.5 text-zinc-500">— {def}</span>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">{role}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard id="c3-2" code="3.2" title="Quản lý quan hệ khách hàng (CRM)">
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">1. Analytical CRM</div>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">Lưu trữ, phân tích dữ liệu KH nhận diện nhu cầu, tiềm năng, rủi ro.</p>
            </div>
            <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">2. Operative CRM</div>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">Tự động hóa marketing, bán hàng và dịch vụ.</p>
            </div>
            <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">3. Collaborative CRM</div>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">Tương tác đa kênh (web, email, call center) với KH &amp; đối tác.</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-xl border border-zinc-200/80 p-4 dark:border-zinc-800">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">5 bước triển khai CRM</div>
              <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">
                (1) Đặt yêu cầu chi tiết → (2) <strong>Thiết kế &amp; tích hợp (tốn nhiều thời gian nhất)</strong> → (3) Kiểm thử → (4) Đào tạo NV → (5) Thu thập phản hồi NV &amp; KH.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200/80 p-4 dark:border-zinc-800">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">3 nhóm người dùng</div>
              <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">
                Quản trị HT (cài đặt, phân quyền) · Nhà quản lý (thống kê, chiến dịch, giám sát) · Nhân viên (nhập liệu KH, cơ hội, báo giá, hợp đồng).
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="c3-3" code="3.3" title="Quản lý chuỗi cung ứng (SCM)">
          <div className="space-y-3 text-xs">
            <p><strong>Cấu trúc 3 yếu tố:</strong> Nhà cung cấp (đầu vào) → Đơn vị sản xuất (thành phẩm) → Khách hàng (sử dụng).</p>
            <p><strong>5 thành phần cơ bản:</strong> Sản xuất · Vận chuyển · Tồn kho · Định vị · Thông tin (cơ sở ra quyết định).</p>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
                <strong className="text-emerald-700 dark:text-emerald-400">▲ Tăng:</strong> Tốc độ đáp ứng đơn hàng, hiệu quả giao hàng, doanh thu, chất lượng dịch vụ.
              </div>
              <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
                <strong className="text-blue-700 dark:text-blue-400">▼ Giảm:</strong> Lưu kho, thời gian đặt hàng, hàng hỏng, chi phí điều hành chung.
              </div>
            </div>
            <p><strong>5 bước triển khai SCM:</strong> (1) Kế hoạch → (2) Nguồn cung cấp → (3) Sản xuất → (4) Giao nhận (hậu cần) → (5) Hoàn lại (xử lý hàng lỗi/trả về).</p>
          </div>
        </SectionCard>

        <SectionCard id="c3-4" code="3.4" title="Hoạch định nguồn lực doanh nghiệp (ERP) & MRP">
          <div className="grid gap-3 sm:grid-cols-4 text-xs">
            {[
              ['1970 · MRP', 'Chỉ điều khiển dòng vật chất, chưa điều khiển SX.'],
              ['1980 · MRP II', 'Điều khiển & tích hợp SX, chưa nối tài chính/nhân sự/tiếp thị.'],
              ['1990 · ERP', 'Tích hợp đa chức năng nội bộ (chưa tích hợp SCM/CRM).'],
              ['2000 · ERP II', 'Tối ưu cả nội bộ lẫn bên ngoài, tích hợp SCM, CRM qua Internet.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-950/60">
                <div className="font-mono font-bold text-zinc-900 dark:text-zinc-100">{t}</div>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{d}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
            <p><strong className="text-zinc-900 dark:text-zinc-100">Ý nghĩa E-R-P:</strong> Enterprise (tích hợp toàn phòng ban vào 1 hệ thống) · Resource (chuẩn hóa dữ liệu thành tài nguyên dùng chung) · Planning (tính toán, dự báo cung ứng, giảm tồn kho).</p>
            <p><strong className="text-zinc-900 dark:text-zinc-100">4 đặc điểm:</strong> (1) Phân hệ &amp; tích hợp; (2) CSDL tập trung không trùng lặp; (3) Hoạch định 3 nguồn lực (tài chính, nhân lực, vật lực); (4) Ghi nhận &amp; xử lý tuần tự theo quy trình.</p>
            <p><strong className="text-zinc-900 dark:text-zinc-100">5 vai trò:</strong> Tích hợp TT tài chính · Tích hợp đơn đặt hàng · Chuẩn hóa &amp; tăng hiệu quả SX · Giảm tồn kho · Chuẩn hóa TT nhân sự.</p>
            <p><strong className="text-zinc-900 dark:text-zinc-100">Thách thức:</strong> Chi phí/thời gian/công sức lớn; phải thay đổi văn hóa &amp; cách hoạt động; phức tạp khi thay thế nếu lạc hậu.</p>
            <p><strong className="text-zinc-900 dark:text-zinc-100">Quy trình Phân phối &amp; Bán hàng:</strong> Nhập đơn hàng (kiểm tra hạn mức công nợ) → Giữ hàng → Xuất kho &amp; Giao hàng → Tạo hóa đơn tự động &amp; Thu tiền → Đối chiếu ngân hàng &amp; Hạch toán sổ cái.</p>
          </div>
        </SectionCard>
      </div>
    );
  }

  if (chapterId === 4) {
    const matrixInfo: Record<string, { title: string; desc: string; link?: string }> = {
      B2B: { title: 'Business-to-Business', desc: 'Giao dịch giữa Doanh nghiệp với Doanh nghiệp (NCC, đại lý, đối tác).', link: 'Gắn với SCM' },
      B2C: { title: 'Business-to-Consumer', desc: 'Doanh nghiệp bán hàng/dịch vụ trực tiếp cho Người tiêu dùng.', link: 'Gắn với CRM' },
      B2G: { title: 'Business-to-Government', desc: 'Doanh nghiệp cung cấp hàng hóa/dịch vụ hoặc đấu thầu cho Chính phủ.' },
      C2B: { title: 'Consumer-to-Business', desc: 'Người tiêu dùng chủ động đưa yêu cầu/dịch vụ cho Doanh nghiệp.' },
      C2C: { title: 'Consumer-to-Consumer', desc: 'Người tiêu dùng giao dịch trực tiếp qua sàn trung gian.' },
      C2G: { title: 'Consumer-to-Government', desc: 'Công dân nộp thuế, đóng phí dịch vụ công cho Chính phủ.' },
      G2B: { title: 'Government-to-Business', desc: 'Chính phủ cung cấp dịch vụ hành chính, khai thuế cho Doanh nghiệp.' },
      G2C: { title: 'Government-to-Consumer', desc: 'Chính phủ cung cấp dịch vụ công trực tuyến cho công dân.' },
      G2G: { title: 'Government-to-Government', desc: 'Trao đổi dữ liệu, phối hợp giữa các cơ quan nhà nước.' },
    };
    const actors = ['B', 'C', 'G'];

    return (
      <div className="space-y-6">
        <SectionCard id="c4-1" code="4.1" title="Thương mại điện tử (EC) và Kinh doanh điện tử (EB)">
          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">Thương mại điện tử (EC)</div>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">Giao dịch của doanh nghiệp với bên ngoài qua Internet (TMĐT bên mua và bên bán).</p>
            </div>
            <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">Kinh doanh điện tử (EB) — Rộng hơn EC</div>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">Bao trùm toàn bộ chuỗi giá trị (mua bán, SCM, đơn hàng, dịch vụ KH, đối tác &amp; nội bộ) dùng Web, Internet, Intranet và Extranet.</p>
            </div>
          </div>

          <p className="text-xs">
            <strong>3 mô hình kinh doanh TMĐT:</strong> Nhà bán lẻ trực tuyến (thuần online) · <strong>Clicks-and-bricks</strong> (online + cửa hàng truyền thống) · <strong>E-auction</strong> (đấu giá trực tuyến).
          </p>

          <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-zinc-900 dark:text-zinc-100">Ma trận 9 loại hình TMĐT (chọn ô để xem)</span>
              <span className="font-mono text-[11px] text-zinc-500">B2B ↔ SCM · B2C ↔ CRM · Nội bộ ↔ ERP</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="grid grid-cols-3 gap-1.5">
                {actors.map((from) =>
                  actors.map((to) => {
                    const key = `${from}2${to}`;
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedEcCell(key)}
                        className={`rounded-lg border py-2.5 font-mono text-xs font-bold transition ${
                          selectedEcCell === key
                            ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })
                )}
              </div>
              <div className="flex flex-col justify-center rounded-xl bg-zinc-50 p-4 text-xs dark:bg-zinc-950/60">
                <div className="font-bold text-zinc-900 dark:text-zinc-100">
                  {selectedEcCell} — {matrixInfo[selectedEcCell].title}
                </div>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">{matrixInfo[selectedEcCell].desc}</p>
                {matrixInfo[selectedEcCell].link && (
                  <p className="mt-2 font-semibold text-emerald-700 dark:text-emerald-400">
                    Liên kết: {matrixInfo[selectedEcCell].link}
                  </p>
                )}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="c4-2" code="4.2" title="An toàn và bảo mật trong kinh doanh điện tử">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {[
              ['1. Riêng tư & bảo mật', 'Chỉ người có thẩm quyền mới được truy cập.'],
              ['2. Tính xác thực', 'Xác minh đúng chủ thể tham gia giao dịch.'],
              ['3. Toàn vẹn dữ liệu', 'Thông tin nhận giống hệt thông tin gửi.'],
              ['4. Không phủ nhận', 'Có bằng chứng không thể chối bỏ giao dịch.'],
              ['5. Kiểm soát truy cập', 'Bảo vệ mạng nội bộ.'],
              ['6. Tính sẵn sàng', 'Hệ thống luôn đáp ứng kịp thời khi cần.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-950/60">
                <div className="font-bold text-zinc-900 dark:text-zinc-100">{t}</div>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{d}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-zinc-200/80 p-4 text-xs space-y-1.5 dark:border-zinc-800">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">4 nhóm giải pháp bảo mật</div>
            <p>• <strong>Bảo vệ truy cập &amp; toàn vẹn:</strong> Diệt virus, Firewall, IDS (đặt "điểm nóng"/bẫy).</p>
            <p>• <strong>Mã hóa:</strong> Chuyển văn bản thành mã không đọc được, giải mã bằng khóa định danh riêng.</p>
            <p>• <strong>Chứng chỉ điện tử:</strong> Nhận dạng chủ sở hữu tài liệu, có thể thay thế tên đăng nhập &amp; mật khẩu.</p>
            <p>• <strong>Chữ ký điện tử:</strong> Đảm bảo nếu văn bản bị chỉnh sửa sẽ bị phát hiện ngay lập tức.</p>
          </div>
        </SectionCard>
      </div>
    );
  }

  if (chapterId === 5) {
    return (
      <div className="space-y-6">
        <SectionCard id="c5-1" code="5.1" title="Quy trình xây dựng HTTT (5 công đoạn) & 6 tiêu chí">
          <ol className="space-y-2 text-xs">
            <li><strong>1. Khảo sát:</strong> Hoạch định, xác định lý do, phạm vi, ước lượng &amp; nghiên cứu 5 tính khả thi (kỹ thuật, kinh tế, thời gian, pháp lý, hoạt động).</li>
            <li><strong>2. Phân tích:</strong> Tìm hiểu nhu cầu người dùng, đầu vào–xử lý–đầu ra; mô hình hóa dữ liệu (quan niệm) và xử lý (logic).</li>
            <li><strong>3. Thiết kế:</strong> Đặc tả chi tiết phần cứng, phần mềm, nhân lực, dữ liệu và sản phẩm thông tin.</li>
            <li><strong>4. Cài đặt:</strong> Mua/phát triển phần cứng–phần mềm, kiểm thử, huấn luyện nhân lực và chuyển đổi hệ thống.</li>
            <li><strong>5. Vận hành &amp; bảo trì:</strong> Đưa vào sử dụng ổn định và nâng cấp.</li>
          </ol>
          <div className="rounded-xl bg-zinc-50 p-3.5 text-xs dark:bg-zinc-950/60">
            <strong>6 tiêu chí đánh giá HTTT hiệu quả:</strong> Đạt mục tiêu thiết kế · Chi phí vận hành chấp nhận được · Tin cậy/đạt chuẩn · Thông tin đầu ra có giá trị · Dễ học–dễ nhớ–dễ dùng · Mềm dẻo, dễ bảo trì.
          </div>
        </SectionCard>

        <SectionCard id="c5-2" code="5.2" title="Sơ đồ phân cấp chức năng (BFD / DFB)">
          <ul className="space-y-1.5 text-xs">
            <li>• <strong>Mục tiêu:</strong> Phân rã thứ bậc (từ trên xuống) xác định hệ thống <strong>LÀM GÌ</strong> (không nêu làm như thế nào).</li>
            <li>• <strong>Ký pháp:</strong> Hình chữ nhật ghi nhãn <strong>Động từ + bổ ngữ</strong>, nối bằng đoạn thẳng phân cấp (<strong>KHÔNG có mũi tên</strong>).</li>
            <li>• <strong>Nguyên tắc:</strong> Cùng lĩnh vực đặt chung chức năng cha; tổng con đủ thực hiện cha; chức năng lá chỉ có 1 nhiệm vụ rõ ràng; không chia quá nhiều mức; bố trí cân đối.</li>
          </ul>
        </SectionCard>

        <SectionCard id="c5-3" code="5.3" title="Sơ đồ luồng dữ liệu (DFD) & Quy trình 3 mức">
          <DfdSymbolsTable />

          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 text-xs dark:border-rose-900/50 dark:bg-rose-950/20">
            <div className="flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-400">
              <AlertTriangle className="h-4 w-4" />
              Luật vàng bắt buộc khi vẽ DFD
            </div>
            <ul className="mt-2 space-y-1 text-zinc-700 dark:text-zinc-300">
              <li>• <strong>CẤM nối trực tiếp:</strong> Kho ↔ Kho · Tác nhân ngoài ↔ Tác nhân ngoài · Tác nhân ngoài ↔ Kho (mọi trao đổi đều phải qua Tiến trình).</li>
              <li>• Mọi Tiến trình và Kho dữ liệu đều phải có <strong>cả luồng vào lẫn luồng ra</strong>.</li>
            </ul>
          </div>

          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">1. Mức Ngữ cảnh</div>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">Duy nhất 1 hình tròn <code>0</code> nối với tác nhân ngoài. <strong>KHÔNG vẽ kho dữ liệu.</strong></p>
            </div>
            <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">2. Mức Đỉnh (Level 0)</div>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">Phân rã thành <code>1.0, 2.0...</code>, bảo toàn 100% tác nhân &amp; luồng biên, thêm kho <code>D1, D2...</code></p>
            </div>
            <div className="rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-950/60">
              <div className="font-bold text-zinc-900 dark:text-zinc-100">3. Mức Dưới đỉnh</div>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">Chi tiết hóa 1 tiến trình (<code>2.1, 2.2...</code>), bảo toàn đủ luồng vào/ra của tiến trình cha.</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="c5-4" code="5.4" title="Sơ đồ luồng thông tin (IFD)">
          <ul className="space-y-1.5 text-xs">
            <li>• <strong>Mục tiêu:</strong> Mô tả HTTT theo cách thức <strong>động</strong> (di chuyển tài liệu, xử lý và lưu trữ theo thời gian).</li>
            <li>• <strong>Ký pháp:</strong> Xử lý (thủ công, giao tác người–máy, tin học hóa), Kho (thủ công, tin học hóa), Dòng thông tin, Điều khiển, Tài liệu.</li>
            <li>• <strong>Quy tắc lập bảng:</strong> <strong>Cột là tác nhân, Dòng là thời điểm</strong>.</li>
          </ul>
        </SectionCard>
      </div>
    );
  }

  // Chapter 6
  return (
    <div className="space-y-6">
      <SectionCard id="c6-1" code="6.1" title="Bài toán Quản lý Vật tư (Công ty XYZ) — 3 bộ phận">
        <div className="grid gap-3 md:grid-cols-3 text-xs">
          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">1. Bộ phận vật tư (BPVT)</div>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">Lập kế hoạch cung ứng, tìm &amp; đánh giá NCC/KH, thực hiện mua và bán hàng.</p>
          </div>
          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">2. Bộ phận kho</div>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">Quản lý số lượng vật tư, tình hình nhập – xuất và báo cáo tồn kho.</p>
          </div>
          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">3. Kế toán nguyên vật liệu</div>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">Theo dõi nhập–xuất theo thanh toán (tiền mặt, CK, trả chậm), tồn kho (số lượng &amp; vốn), in báo cáo &amp; thẻ kho.</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard id="c6-2" code="6.2" title="Ba nhóm nghiệp vụ & 11 Hồ sơ dữ liệu">
        <div className="flex flex-wrap gap-1.5">
          {[
            ['buy', 'A. Mua NVL'],
            ['export', 'B. Xuất NVL'],
            ['report', 'C. Báo cáo cuối kỳ'],
          ].map(([k, label]) => (
            <button
              key={k}
              onClick={() => setXyzTab(k as 'buy' | 'export' | 'report')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                xyzTab === k
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border border-zinc-200 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-zinc-50 p-4 text-xs leading-relaxed dark:bg-zinc-950/60">
          {xyzTab === 'buy' && (
            <p>
              BPVT đánh giá NCC → ký hợp đồng → lập đơn mua → NCC giao hàng → BPVT báo kho → <strong>Thủ kho kiểm số lượng, BPVT kiểm chất lượng</strong> → Thủ kho viết phiếu nhập kho, ghi thẻ kho, chuyển kế toán → Kế toán thanh toán ngay (tiền mặt/CK) hoặc theo dõi công nợ NCC.
            </p>
          )}
          {xyzTab === 'export' && (
            <div className="space-y-2">
              <p><strong>• Xuất sản xuất:</strong> BP SX báo nhu cầu → BPVT báo kho → Thủ kho xuất NVL, viết phiếu xuất kho chuyển kế toán.</p>
              <p><strong>• Xuất bán:</strong> KH đặt mua → BPVT lập đơn đề nghị xuất bán → Thủ kho xuất, ghi thẻ kho, chuyển kế toán → Kế toán viết hóa đơn → KH thanh toán: tiền mặt (phiếu thu), chuyển khoản VNĐ/ngoại tệ (quy đổi tỷ giá thực tế), hoặc ghi nợ.</p>
            </div>
          )}
          {xyzTab === 'report' && (
            <p>
              Cuối kỳ: Thủ kho kiểm kê số lượng → BPVT kiểm tra chất lượng → Kế toán đánh giá lại giá trị vật tư và báo cáo hàng hóa, công nợ cho lãnh đạo.
            </p>
          )}
        </div>

        <div className="text-xs">
          <div className="mb-2 font-bold text-zinc-900 dark:text-zinc-100">11 hồ sơ dữ liệu thu thập:</div>
          <div className="flex flex-wrap gap-1.5">
            {[
              '1. Đơn đặt hàng', '2. Phiếu nhập kho', '3. Phiếu xuất kho', '4. Phiếu thu',
              '5. Phiếu chi', '6. Thẻ kho', '7. Hóa đơn thanh toán', '8. Phiếu đánh giá NCC',
              '9. Hợp đồng kinh tế', '10. Đơn đề nghị xuất bán', '11. Báo cáo',
            ].map((doc) => (
              <span
                key={doc}
                className="rounded-lg border border-zinc-200 px-2.5 py-1 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
              >
                {doc}
              </span>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard id="c6-3" code="6.3" title="Hạn chế hiện tại và Giải pháp tin học hóa">
        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">Hạn chế thủ công</div>
            <ul className="mt-2 space-y-1 text-zinc-600 dark:text-zinc-400">
              <li>• Khó tìm kiếm thông tin KH/NCC.</li>
              <li>• Kế toán khó sửa sai (giấy tờ không được tẩy xóa).</li>
              <li>• Khó quản lý các đơn vị phân tán.</li>
              <li>• Khó tổng kết báo cáo kịp thời cho lãnh đạo.</li>
            </ul>
          </div>
          <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/60">
            <div className="font-bold text-zinc-900 dark:text-zinc-100">Giải pháp tin học hóa</div>
            <ul className="mt-2 space-y-1 text-zinc-600 dark:text-zinc-400">
              <li>• BPVT quản lý dễ dàng NVL / NCC / KH.</li>
              <li>• Bộ phận kho kiểm soát chính xác số lượng – chủng loại.</li>
              <li>• Kế toán thu thập – xử lý dữ liệu nhanh chóng.</li>
            </ul>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
