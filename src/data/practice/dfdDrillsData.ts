export interface DfdBugScenario {
  id: string;
  title: string;
  level: 'Mức Ngữ cảnh' | 'Mức Đỉnh (Level 0)' | 'Mức Dưới đỉnh (Level 1)';
  description: string;
  nodes: Array<{
    id: string;
    type: 'entity' | 'process' | 'store';
    label: string;
    x: number;
    y: number;
    isBug?: boolean;
  }>;
  edges: Array<{
    id: string;
    from: string;
    to: string;
    label: string;
    isBug?: boolean;
  }>;
  bugTargetId: string;
  bugTargetKind: 'node' | 'edge';
  question: string;
  reasonOptions: string[];
  correctReasonIndex: number;
  explanation: string;
}

export interface DfdAnalysisDrill {
  id: string;
  title: string;
  sourceLabel: string;
  prompt: string;
  items: Array<{
    id: string;
    text: string;
    category: 'entity' | 'process' | 'store' | 'flow';
  }>;
  conservationQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const DFD_BUG_SCENARIOS: DfdBugScenario[] = [
  {
    id: 'dfd-bug-1',
    title: 'Bẫy 1: Lỗi cấm nối ở Mức Đỉnh (Quản lý bán hàng)',
    level: 'Mức Đỉnh (Level 0)',
    description: 'Quan sát đoạn trích DFD mức Đỉnh bên dưới. Có MỘT mũi tên vi phạm "Luật vàng DFD". Hãy bấm chọn đúng mũi tên bị lỗi và giải thích lý do.',
    nodes: [
      { id: 'kh', type: 'entity', label: 'Khách hàng', x: 100, y: 120 },
      { id: 'p1', type: 'process', label: '1.0 Tiếp nhận ĐH', x: 320, y: 80 },
      { id: 'd1', type: 'store', label: 'D1: Khách hàng', x: 320, y: 210 },
      { id: 'd2', type: 'store', label: 'D2: Hàng hóa', x: 560, y: 140 },
    ],
    edges: [
      { id: 'e1', from: 'kh', to: 'p1', label: 'Đơn đặt hàng' },
      { id: 'e2', from: 'kh', to: 'd1', label: 'TT cá nhân KH', isBug: true },
      { id: 'e3', from: 'p1', to: 'd1', label: 'Cập nhật KH' },
      { id: 'e4', from: 'd2', to: 'p1', label: 'TT tồn kho' },
    ],
    bugTargetId: 'e2',
    bugTargetKind: 'edge',
    question: 'Vì sao đối tượng/mũi tên này vi phạm quy tắc vẽ DFD?',
    reasonOptions: [
      'Tác nhân ngoài (Khách hàng) không được nối trực tiếp vào Kho dữ liệu (D1) mà phải đi qua Tiến trình xử lý.',
      'Nhãn mũi tên phải là động từ thay vì danh từ.',
      'Mức Đỉnh không được phép vẽ kho dữ liệu.',
      'Tiến trình 1.0 không được đọc từ kho D2: Hàng hóa.',
    ],
    correctReasonIndex: 0,
    explanation:
      'Theo Luật vàng DFD: Mọi mũi tên phải có ít nhất 1 đầu chạm vào Hình tròn (Tiến trình). Tuyệt đối cấm nối thẳng Tác nhân ngoài ↔ Kho dữ liệu!',
  },
  {
    id: 'dfd-bug-2',
    title: 'Bẫy 2: Lỗi thiết kế Mức Ngữ cảnh',
    level: 'Mức Ngữ cảnh',
    description: 'Sinh viên vẽ DFD Mức Ngữ cảnh cho hệ thống Quản lý bán hàng như hình dưới. Hãy tìm thành phần KHÔNG ĐƯỢC PHÉP xuất hiện ở mức này.',
    nodes: [
      { id: 'kh', type: 'entity', label: 'Khách hàng', x: 100, y: 120 },
      { id: 'p0', type: 'process', label: '0. Quản lý bán hàng', x: 340, y: 120 },
      { id: 'bgd', type: 'entity', label: 'Ban giám đốc', x: 580, y: 75 },
      { id: 'd2', type: 'store', label: 'D2: Hàng hóa', x: 580, y: 195, isBug: true },
    ],
    edges: [
      { id: 'e1', from: 'kh', to: 'p0', label: 'Đơn đặt hàng' },
      { id: 'e2', from: 'p0', to: 'kh', label: 'Hóa đơn bán hàng' },
      { id: 'e3', from: 'p0', to: 'bgd', label: 'BC doanh thu' },
      { id: 'e4', from: 'p0', to: 'd2', label: 'Cập nhật tồn kho' },
    ],
    bugTargetId: 'd2',
    bugTargetKind: 'node',
    question: 'Lỗi sai nghiêm trọng trong DFD Mức Ngữ cảnh trên là gì?',
    reasonOptions: [
      'Mức Ngữ cảnh chỉ được có 1 tác nhân ngoài duy nhất.',
      'DFD Mức Ngữ cảnh TUYỆT ĐỐI KHÔNG được vẽ Kho dữ liệu (D2: Hàng hóa).',
      'Tiến trình 0 không được đặt ở giữa sơ đồ.',
      'Tác nhân Khách hàng không được có cả luồng vào và luồng ra.',
    ],
    correctReasonIndex: 1,
    explanation:
      'DFD Mức Ngữ cảnh chỉ gồm duy nhất 1 hình tròn tiến trình 0 nối với các tác nhân ngoài để thể hiện biên hệ thống — KHÔNG vẽ kho dữ liệu (kho chỉ xuất hiện từ Mức Đỉnh trở xuống).',
  },
  {
    id: 'dfd-bug-3',
    title: 'Bẫy 3: Lỗi nối trực tiếp giữa hai Kho dữ liệu',
    level: 'Mức Đỉnh (Level 0)',
    description: 'Trong hệ thống Quản lý vật tư, sơ đồ mức Đỉnh có một đường truyền dữ liệu sai quy tắc. Hãy bấm chọn mũi tên vi phạm.',
    nodes: [
      { id: 'ncc', type: 'entity', label: 'Nhà cung cấp', x: 95, y: 110 },
      { id: 'p3', type: 'process', label: '3.0 Quản lý nhập kho', x: 325, y: 75 },
      { id: 'd2', type: 'store', label: 'D2: Vật tư / Thẻ kho', x: 325, y: 205 },
      { id: 'd3', type: 'store', label: 'D3: Công nợ & Thu chi', x: 575, y: 205 },
    ],
    edges: [
      { id: 'e1', from: 'ncc', to: 'p3', label: 'Hàng & HĐ nhập' },
      { id: 'e2', from: 'p3', to: 'd2', label: 'Phiếu nhập kho' },
      { id: 'e3', from: 'd2', to: 'd3', label: 'Dữ liệu giá trị nhập', isBug: true },
      { id: 'e4', from: 'p3', to: 'ncc', label: 'Đơn đặt mua' },
    ],
    bugTargetId: 'e3',
    bugTargetKind: 'edge',
    question: 'Tại sao mũi tên giữa D2 và D3 là sai?',
    reasonOptions: [
      'Kho dữ liệu không thể tự chuyển dữ liệu sang Kho dữ liệu khác — hai kho KHÔNG được nối trực tiếp mà phải đi qua một Tiến trình xử lý.',
      'Hai kho dữ liệu không được nằm cùng hàng ngang.',
      'Tên kho không được chứa ký tự số D2, D3.',
      'Kho dữ liệu chỉ được có luồng ra, không được có luồng vào.',
    ],
    correctReasonIndex: 0,
    explanation:
      'Kho dữ liệu là thành phần thụ động (nơi lưu trữ), không tự xử lý được. Muốn đọc từ D2 rồi ghi sang D3 bắt buộc phải qua một Hình tròn Tiến trình (ví dụ: 4.0 Kế toán & lập báo cáo).',
  },
  {
    id: 'dfd-bug-4',
    title: 'Bẫy 4: Lỗi đặt nhãn Luồng dữ liệu & Tác nhân nối nhau',
    level: 'Mức Đỉnh (Level 0)',
    description: 'Kiểm tra sơ đồ thanh toán dưới đây — phát hiện mũi tên vi phạm luật cấm nối giữa hai Tác nhân ngoài.',
    nodes: [
      { id: 'kh', type: 'entity', label: 'Khách hàng', x: 100, y: 80 },
      { id: 'ncc', type: 'entity', label: 'Nhà cung cấp', x: 100, y: 205 },
      { id: 'p2', type: 'process', label: '2.0 Lập HĐ & thu tiền', x: 375, y: 80 },
      { id: 'd3', type: 'store', label: 'D3: Hóa đơn & Thu chi', x: 590, y: 150 },
    ],
    edges: [
      { id: 'e1', from: 'kh', to: 'p2', label: 'TT thanh toán' },
      { id: 'e2', from: 'p2', to: 'kh', label: 'Phiếu thu' },
      { id: 'e3', from: 'p2', to: 'd3', label: 'Lưu HĐ, thu chi' },
      { id: 'e4', from: 'kh', to: 'ncc', label: 'Phản hồi chất lượng', isBug: true },
    ],
    bugTargetId: 'e4',
    bugTargetKind: 'edge',
    question: 'Lỗi sai của mũi tên nối giữa Khách hàng và Nhà cung cấp là gì?',
    reasonOptions: [
      'Tác nhân ngoài không được nối trực tiếp với Tác nhân ngoài khác vì trao đổi đó nằm ngoài phạm vi xử lý của hệ thống.',
      'Nhà cung cấp phải vẽ bằng hình tròn thay vì hình chữ nhật.',
      'Mũi tên phải hướng từ Nhà cung cấp sang Khách hàng.',
      'Hóa đơn & Thu chi không cần lưu ở kho D3.',
    ],
    correctReasonIndex: 0,
    explanation:
      'Trong DFD, cấm nối trực tiếp Tác nhân ngoài ↔ Tác nhân ngoài. Nếu họ trao đổi trực tiếp ngoài hệ thống thì không vẽ trong DFD; nếu đi qua hệ thống thì phải nối qua Tiến trình.',
  },
  {
    id: 'dfd-bug-5',
    title: 'Bẫy 5: Tiến trình "hố đen" (thiếu luồng ra)',
    level: 'Mức Dưới đỉnh (Level 1)',
    description: 'Quan sát sơ đồ phân rã chức năng 2.0 (Lập hóa đơn & thu tiền). Có MỘT tiến trình bị thiếu luồng ra (vi phạm cân bằng vào/ra). Hãy bấm chọn tiến trình đó.',
    nodes: [
      { id: 'p21', type: 'process', label: '2.1 Lập hóa đơn', x: 140, y: 120 },
      { id: 'p22', type: 'process', label: '2.2 Cập nhật xuất kho', x: 370, y: 65, isBug: true },
      { id: 'p23', type: 'process', label: '2.3 Thu tiền & phiếu thu', x: 370, y: 195 },
      { id: 'kh', type: 'entity', label: 'Khách hàng', x: 595, y: 195 },
    ],
    edges: [
      { id: 'e1', from: 'p21', to: 'p22', label: 'TT xuất hàng' },
      { id: 'e2', from: 'p21', to: 'p23', label: 'TT hóa đơn' },
      { id: 'e3', from: 'kh', to: 'p23', label: 'TT thanh toán' },
      { id: 'e4', from: 'p23', to: 'kh', label: 'Phiếu thu' },
    ],
    bugTargetId: 'p22',
    bugTargetKind: 'node',
    question: 'Tiến trình 2.2 (Cập nhật xuất kho) đang mắc lỗi gì?',
    reasonOptions: [
      'Chỉ có luồng dữ liệu đi VÀO mà KHÔNG có luồng dữ liệu đi RA (thiếu luồng "Cập nhật giảm tồn" vào kho D2: Hàng hóa).',
      'Đặt tên sai quy tắc vì chứa động từ "Cập nhật".',
      'Tiến trình con mức Dưới đỉnh không được đánh số 2.2.',
      'Không được nối mũi tên giữa hai tiến trình con 2.1 và 2.2.',
    ],
    correctReasonIndex: 0,
    explanation:
      'Mọi Tiến trình và Kho dữ liệu trong DFD đều phải có cả luồng vào lẫn luồng ra. Tiến trình 2.2 nhận "TT xuất hàng" nhưng không đẩy dữ liệu ra (thiếu mũi tên cập nhật giảm tồn sang D2: Hàng hóa) — đây là lỗi "hố đen" rất hay mất điểm!',
  },
];

export const DFD_ANALYSIS_DRILLS: DfdAnalysisDrill[] = [
  {
    id: 'dfd-drill-sales',
    title: 'Bài 4 (Chuẩn thi PDF): Hệ thống Quản lý bán hàng — Công ty X',
    sourceLabel: 'bài tập ôn - chuẩn thi.pdf (Trang 5–6)',
    prompt:
      'Khi Khách hàng gửi Đơn đặt hàng, bộ phận bán hàng tiếp nhận đơn, kiểm tra thông tin từ kho Khách hàng (và cập nhật nếu là khách mới) cùng số lượng tồn trong kho Hàng hóa; nếu hợp lệ chuyển sang khâu Lập hóa đơn & thu tiền (xuất Hóa đơn bán hàng, giảm tồn kho, lưu kho Hóa đơn & Thu chi, nhận TT thanh toán và lập Phiếu thu). Khi hàng sắp hết, gửi Đơn nhập hàng cho Nhà cung cấp, nhận Hàng & HĐ nhập để tăng tồn kho. Cuối kỳ tổng hợp lập BC doanh thu & tồn kho gửi Ban giám đốc.',
    items: [
      { id: 'i1', text: 'Khách hàng', category: 'entity' },
      { id: 'i2', text: 'Nhà cung cấp', category: 'entity' },
      { id: 'i3', text: 'Ban giám đốc', category: 'entity' },
      { id: 'i4', text: '1.0 Tiếp nhận & xử lý ĐH', category: 'process' },
      { id: 'i5', text: '2.0 Lập hóa đơn & thu tiền', category: 'process' },
      { id: 'i6', text: '3.0 Quản lý nhập kho', category: 'process' },
      { id: 'i7', text: '4.0 Lập báo cáo thống kê', category: 'process' },
      { id: 'i8', text: 'D1: Khách hàng', category: 'store' },
      { id: 'i9', text: 'D2: Hàng hóa', category: 'store' },
      { id: 'i10', text: 'D3: Hóa đơn & Thu chi', category: 'store' },
      { id: 'i11', text: 'Đơn đặt hàng / Hóa đơn bán hàng', category: 'flow' },
      { id: 'i12', text: 'BC doanh thu & tồn kho', category: 'flow' },
    ],
    conservationQuestion: {
      question:
        'Ở DFD Mức Ngữ cảnh của Bài 4 (Quản lý bán hàng), có tổng cộng bao nhiêu luồng biên nối giữa tiến trình 0 với 3 Tác nhân ngoài (cần bảo toàn đủ 100% ở Mức Đỉnh)?',
      options: [
        '5 luồng biên',
        '7 luồng biên (Khách hàng: 4; Nhà cung cấp: 2; Ban giám đốc: 1)',
        '9 luồng biên',
        '4 luồng biên',
      ],
      correctIndex: 1,
      explanation:
        'Đúng 7 luồng biên: Khách hàng (Đơn đặt hàng, TT thanh toán vào; Hóa đơn bán hàng, Phiếu thu ra = 4); Nhà cung cấp (Đơn nhập hàng ra; Hàng & HĐ nhập vào = 2); Ban giám đốc (BC doanh thu & tồn kho ra = 1).',
    },
  },
  {
    id: 'dfd-drill-xyz',
    title: 'Chương 6 (Đề cương): Hệ thống Quản lý Vật tư — Công ty XYZ',
    sourceLabel: 'Đề cương Chương 6 (Trang 7–8)',
    prompt:
      'Công ty XYZ quản lý vật tư gồm 3 nhóm hoạt động: Mua NVL nhập kho (BPVT đánh giá NCC, ký hợp đồng, gửi đơn mua, NCC giao hàng, Thủ kho viết phiếu nhập & ghi thẻ kho, Kế toán thanh toán/công nợ); Xuất NVL (xuất cho Bộ phận SX theo nhu cầu & xuất bán cho Khách hàng kèm hóa đơn, phiếu thu/công nợ); Cuối kỳ kiểm kê và lập Báo cáo gửi Lãnh đạo.',
    items: [
      { id: 'x1', text: 'Nhà cung cấp (NCC)', category: 'entity' },
      { id: 'x2', text: 'Khách hàng', category: 'entity' },
      { id: 'x3', text: 'Bộ phận sản xuất', category: 'entity' },
      { id: 'x4', text: 'Ban lãnh đạo', category: 'entity' },
      { id: 'x5', text: '1.0 Mua NVL & Nhập kho', category: 'process' },
      { id: 'x6', text: '2.0 Xuất NVL (SX & Bán)', category: 'process' },
      { id: 'x7', text: '3.0 Thanh toán & Công nợ', category: 'process' },
      { id: 'x8', text: '4.0 Kiểm kê & Báo cáo', category: 'process' },
      { id: 'x9', text: 'D1: Thẻ kho / Vật tư', category: 'store' },
      { id: 'x10', text: 'D2: Hồ sơ NCC & Hợp đồng', category: 'store' },
      { id: 'x11', text: 'Phiếu nhập kho / Phiếu xuất kho', category: 'flow' },
      { id: 'x12', text: 'Đơn đề nghị xuất bán', category: 'flow' },
    ],
    conservationQuestion: {
      question:
        'Trong hoạt động Mua NVL về nhập kho tại Công ty XYZ, bộ phận nào kiểm tra SỐ LƯỢNG và bộ phận nào kiểm tra CHẤT LƯỢNG?',
      options: [
        'BPVT kiểm cả số lượng và chất lượng',
        'Thủ kho kiểm số lượng; Bộ phận vật tư (BPVT) kiểm chất lượng',
        'Kế toán kiểm số lượng; Thủ kho kiểm chất lượng',
        'Thủ kho kiểm cả số lượng và chất lượng',
      ],
      correctIndex: 1,
      explanation:
        'Theo Mục 6.2A Đề cương: Khi NCC giao hàng và BPVT báo kho nhận, Thủ kho kiểm số lượng, BPVT kiểm chất lượng, sau đó Thủ kho viết phiếu nhập kho, ghi thẻ kho và chuyển phiếu cho kế toán.',
    },
  },
];
