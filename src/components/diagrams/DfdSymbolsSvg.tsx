import React from 'react';

export const DfdSymbolsTable: React.FC = () => {
  const rows = [
    {
      name: 'Chức năng / Tiến trình',
      def: 'Nhiệm vụ xử lý, biến đổi dữ liệu đầu vào thành thông tin mới.',
      rule: 'Động từ (+ bổ ngữ)',
      ruleColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
      svg: (
        <svg viewBox="0 0 110 56" className="h-12 w-24">
          <circle cx="55" cy="28" r="22" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.2" />
          <text x="55" y="25" textAnchor="middle" fill="#1d4ed8" fontSize="9.5" fontWeight="800">1.0</text>
          <text x="55" y="37" textAnchor="middle" fill="#1e3a8a" fontSize="8.5" fontWeight="600">Xử lý ĐH</text>
        </svg>
      ),
    },
    {
      name: 'Luồng dữ liệu',
      def: 'Thông tin đi vào hoặc đi ra của chức năng, kho, tác nhân.',
      rule: 'Danh từ (+ tính từ)',
      ruleColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
      svg: (
        <svg viewBox="0 0 110 56" className="h-12 w-24">
          <defs>
            <marker id="symArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e" />
            </marker>
          </defs>
          <line x1="12" y1="30" x2="96" y2="30" stroke="#0f766e" strokeWidth="2.2" markerEnd="url(#symArr)" />
          <text x="52" y="21" textAnchor="middle" fill="#0f766e" fontSize="9" fontWeight="600">Đơn đặt hàng</text>
        </svg>
      ),
    },
    {
      name: 'Kho dữ liệu',
      def: 'Nơi lưu trữ thông tin trong một khoảng thời gian (D1, D2...).',
      rule: 'Danh từ (+ tính từ)',
      ruleColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
      svg: (
        <svg viewBox="0 0 110 56" className="h-12 w-24">
          <rect x="12" y="14" width="86" height="28" fill="#ecfdf5" />
          <line x1="12" y1="14" x2="98" y2="14" stroke="#059669" strokeWidth="2.2" />
          <line x1="12" y1="42" x2="98" y2="42" stroke="#059669" strokeWidth="2.2" />
          <line x1="12" y1="14" x2="12" y2="42" stroke="#059669" strokeWidth="2.2" />
          <text x="55" y="32" textAnchor="middle" fill="#065f46" fontSize="9.5" fontWeight="700">D1: Hàng hóa</text>
        </svg>
      ),
    },
    {
      name: 'Tác nhân ngoài',
      def: 'Người/tổ chức ngoài hệ thống có trao đổi thông tin với hệ thống.',
      rule: 'Danh từ',
      ruleColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300',
      svg: (
        <svg viewBox="0 0 110 56" className="h-12 w-24">
          <rect x="14" y="13" width="82" height="30" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
          <text x="55" y="32" textAnchor="middle" fill="#78350f" fontSize="9.5" fontWeight="700">Khách hàng</text>
        </svg>
      ),
    },
    {
      name: 'Tác nhân trong',
      def: 'Chức năng hoặc hệ con của hệ thống mô tả ở trang khác.',
      rule: 'Động từ (+ bổ ngữ)',
      ruleColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
      svg: (
        <svg viewBox="0 0 110 56" className="h-12 w-24">
          <path d="M 96 14 L 14 14 L 14 42 L 96 42" fill="#f1f5f9" stroke="#475569" strokeWidth="2" />
          <text x="53" y="31" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">1.0 Xử lý ĐH</text>
        </svg>
      ),
    },
  ];

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-xs uppercase text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
          <tr>
            <th className="px-4 py-3">Thành phần</th>
            <th className="px-4 py-3">Ký hiệu chuẩn</th>
            <th className="px-4 py-3">Định nghĩa</th>
            <th className="px-4 py-3">Quy tắc đặt nhãn</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{r.name}</td>
              <td className="px-4 py-2">{r.svg}</td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{r.def}</td>
              <td className="px-4 py-3">
                <span className={`inline-block rounded-lg px-2.5 py-1 text-xs font-bold ${r.ruleColor}`}>
                  {r.rule}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
