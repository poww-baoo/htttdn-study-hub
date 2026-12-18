export interface SectionMeta {
  id: string;
  chapter: number;
  code: string;
  title: string;
  keywords: string[];
  summary: string;
}

export interface ChapterMeta {
  id: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  accent: string;
  sections: SectionMeta[];
}

export const CHAPTERS_META: ChapterMeta[] = [
  {
    id: 1,
    shortTitle: 'Chương 1',
    title: 'Khái quát về Hệ thống thông tin Doanh nghiệp',
    subtitle: 'Dữ liệu – Thông tin – Tri thức, 5 chức năng, 5 thành phần, vai trò & thách thức',
    accent: 'blue',
    sections: [
      {
        id: 'c1-1',
        chapter: 1,
        code: '1.1',
        title: 'Dữ liệu, Thông tin và Tri thức',
        keywords: ['dữ liệu', 'thông tin', 'tri thức', 'BI', 'DIP', 'Data Mining', 'nguồn thông tin', 'phân loại'],
        summary: 'Quá trình tạo thông tin, phân loại thông tin, nguồn bên trong/bên ngoài và 3 dạng quản trị tri thức.',
      },
      {
        id: 'c1-2',
        chapter: 1,
        code: '1.2',
        title: 'Khái niệm, chức năng và thành phần của HTTT',
        keywords: ['5 chức năng', '5 thành phần', 'nguồn lực', 'CIO', 'chuyên gia HTTT', 'người dùng cuối', 'phần cứng', 'phần mềm'],
        summary: '5 chức năng chính, 5 thành phần nguồn lực và bộ máy nhân sự HTTT doanh nghiệp.',
      },
      {
        id: 'c1-3',
        chapter: 1,
        code: '1.3',
        title: 'Vai trò, xu hướng và thách thức của HTTT',
        keywords: ['3 tầng vai trò', 'xu hướng', 'thách thức', '16%', '53%', '31%', 'sức ỳ tổ chức'],
        summary: '3 tầng vai trò cốt lõi, xu hướng công nghệ và thống kê tỷ lệ rủi ro dự án HTTT.',
      },
    ],
  },
  {
    id: 2,
    shortTitle: 'Chương 2',
    title: 'Ứng dụng Hệ thống thông tin Doanh nghiệp',
    subtitle: 'Phân loại theo cấp ứng dụng (TPS–ESS), mô hình toán DSS & phân loại theo chức năng',
    accent: 'indigo',
    sections: [
      {
        id: 'c2-1',
        chapter: 2,
        code: '2.1',
        title: 'Phân loại HTTT theo cấp ứng dụng',
        keywords: ['TPS', 'OAS', 'KWS', 'MIS', 'DSS', 'ESS', 'tác nghiệp', 'tri thức', 'quản lý', 'chiến lược'],
        summary: '4 cấp ứng dụng và 6 hệ thống cốt lõi từ TPS đến ESS cùng đối tượng phục vụ.',
      },
      {
        id: 'c2-2',
        chapter: 2,
        code: '2.2',
        title: 'Các mô hình toán hỗ trợ ra quyết định (DSS)',
        keywords: ['6 bước', 'MaxEMV', 'MinEOL', 'OLij', 'EVWPI', 'EVPI', 'MFEP', 'FWi', 'FEij', 'TWE', 'Maximax', 'Maximin', 'Hurwicz', 'Minimax'],
        summary: 'Quy trình 6 bước và toàn bộ công thức điều kiện rủi ro, nhiều yếu tố MFEP, không chắc chắn.',
      },
      {
        id: 'c2-3',
        chapter: 2,
        code: '2.3',
        title: 'Phân loại HTTT theo chức năng nghiệp vụ',
        keywords: ['sản xuất', 'MRP', 'JIT', 'tài chính kế toán', 'nhân lực', 'marketing', 'sales', '4 chu trình'],
        summary: 'Ma trận 4 chức năng nghiệp vụ × 3 cấp quản lý (Chiến lược, Chiến thuật, Tác nghiệp).',
      },
    ],
  },
  {
    id: 3,
    shortTitle: 'Chương 3',
    title: 'Hệ thống thông tin tích hợp',
    subtitle: 'CRM, SCM, ERP, MRP, HRM, FRM — kiến trúc, tiến hóa và quy trình triển khai',
    accent: 'emerald',
    sections: [
      {
        id: 'c3-1',
        chapter: 3,
        code: '3.1',
        title: 'Tổng quan các HTTT tích hợp',
        keywords: ['CRM', 'SCM', 'ERP', 'MRP', 'HRM', 'FRM', 'xuyên chức năng', 'hướng quy trình'],
        summary: 'Khái niệm ngắn gọn và vai trò cốt lõi của 6 hệ thống tích hợp doanh nghiệp.',
      },
      {
        id: 'c3-2',
        chapter: 3,
        code: '3.2',
        title: 'Quản lý quan hệ khách hàng (CRM)',
        keywords: ['Analytical CRM', 'Operative CRM', 'Collaborative CRM', '5 bước triển khai CRM', 'người sử dụng'],
        summary: 'Kiến trúc 3 tầng CRM, 5 bước triển khai và 3 nhóm người sử dụng.',
      },
      {
        id: 'c3-3',
        chapter: 3,
        code: '3.3',
        title: 'Quản lý chuỗi cung ứng (SCM)',
        keywords: ['SCM', 'nhà cung cấp', '5 thành phần', 'tồn kho', 'định vị', 'lợi ích tăng giảm', '5 bước SCM', 'hoàn lại'],
        summary: 'Cấu trúc 3 yếu tố, 5 thành phần cơ bản, lợi ích Tăng/Giảm và 5 bước triển khai SCM.',
      },
      {
        id: 'c3-4',
        chapter: 3,
        code: '3.4',
        title: 'Hoạch định nguồn lực doanh nghiệp (ERP) & MRP',
        keywords: ['Enterprise', 'Resource', 'Planning', 'MRP 1970', 'MRP II 1980', 'ERP 1990', 'ERP II 2000', '4 đặc điểm', '5 vai trò', 'phân phối bán hàng'],
        summary: 'Ý nghĩa E-R-P, 4 giai đoạn phát triển, đặc điểm, vai trò, thách thức & quy trình bán hàng ERP.',
      },
    ],
  },
  {
    id: 4,
    shortTitle: 'Chương 4',
    title: 'Hệ thống thông tin liên doanh nghiệp',
    subtitle: 'Thương mại điện tử (EC), Kinh doanh điện tử (EB), 9 mô hình B/C/G & Bảo mật',
    accent: 'amber',
    sections: [
      {
        id: 'c4-1',
        chapter: 4,
        code: '4.1',
        title: 'Thương mại điện tử (EC) và Kinh doanh điện tử (EB)',
        keywords: ['EC', 'EB', 'E-commerce', 'E-business', 'Clicks-and-bricks', 'E-auction', 'B2B', 'B2C', 'C2C', 'G2B', 'Intranet', 'Extranet'],
        summary: 'Phân biệt EC và EB, 3 mô hình kinh doanh tiêu biểu, ma trận 9 loại hình B/C/G và liên kết SCM/CRM/ERP.',
      },
      {
        id: 'c4-2',
        chapter: 4,
        code: '4.2',
        title: 'An toàn và bảo mật trong kinh doanh điện tử',
        keywords: ['6 yêu cầu bảo mật', 'riêng tư', 'xác thực', 'toàn vẹn', 'không phủ nhận', 'kiểm soát truy cập', 'sẵn sàng', 'Firewall', 'IDS', 'mã hóa', 'chứng chỉ điện tử', 'chữ ký điện tử'],
        summary: '6 yêu cầu bảo mật cốt lõi và 4 nhóm giải pháp bảo mật trong kinh doanh điện tử.',
      },
    ],
  },
  {
    id: 5,
    shortTitle: 'Chương 5',
    title: 'Phương pháp sưu liệu Hệ thống thông tin',
    subtitle: '5 công đoạn xây dựng HTTT, sơ đồ BFD, DFD 3 mức (luật vàng) & IFD',
    accent: 'violet',
    sections: [
      {
        id: 'c5-1',
        chapter: 5,
        code: '5.1',
        title: 'Quy trình xây dựng HTTT (5 công đoạn) & 6 tiêu chí',
        keywords: ['khảo sát', 'phân tích', 'thiết kế', 'cài đặt', 'vận hành bảo trì', 'khả thi', '6 tiêu chí'],
        summary: '5 công đoạn phát triển hệ thống và 6 tiêu chí đánh giá HTTT hiệu quả.',
      },
      {
        id: 'c5-2',
        chapter: 5,
        code: '5.2',
        title: 'Sơ đồ phân cấp chức năng (BFD / DFB)',
        keywords: ['BFD', 'DFB', 'cây chức năng', 'động từ bổ ngữ', 'hình chữ nhật', 'phân cấp'],
        summary: 'Khái niệm, ký pháp và 5 nguyên tắc xây dựng sơ đồ phân cấp chức năng.',
      },
      {
        id: 'c5-3',
        chapter: 5,
        code: '5.3',
        title: 'Sơ đồ luồng dữ liệu (DFD) & Quy trình vẽ 3 mức',
        keywords: ['DFD', 'tiến trình', 'luồng dữ liệu', 'kho dữ liệu', 'tác nhân ngoài', 'tác nhân trong', 'mức ngữ cảnh', 'mức đỉnh', 'mức dưới đỉnh', 'bảo toàn luồng', 'luật cấm'],
        summary: '5 thành phần DFD, luật vàng cấm nối, 3 mức phân rã và quy trình 4 bước vẽ chuẩn thi.',
      },
      {
        id: 'c5-4',
        chapter: 5,
        code: '5.4',
        title: 'Sơ đồ luồng thông tin (IFD)',
        keywords: ['IFD', 'thông tin động', 'thủ công', 'giao tác người máy', 'tin học hóa', 'cột tác nhân', 'dòng thời điểm'],
        summary: 'Mô tả HTTT động theo thời gian, ký pháp xử lý/kho và quy tắc lập bảng cột–dòng.',
      },
    ],
  },
  {
    id: 6,
    shortTitle: 'Chương 6',
    title: 'Bài tập thực hành — Hệ thống Quản lý Vật tư (XYZ)',
    subtitle: '3 bộ phận, 3 nhóm nghiệp vụ, 11 hồ sơ dữ liệu, hạn chế & giải pháp tin học hóa',
    accent: 'rose',
    sections: [
      {
        id: 'c6-1',
        chapter: 6,
        code: '6.1',
        title: 'Giới thiệu bài toán & 3 bộ phận nghiệp vụ (Công ty XYZ)',
        keywords: ['Công ty XYZ', 'quản lý vật tư', 'BPVT', 'bộ phận kho', 'kế toán nguyên vật liệu', 'NVL'],
        summary: 'Nhiệm vụ cụ thể của Bộ phận vật tư, Bộ phận kho và Kế toán nguyên vật liệu.',
      },
      {
        id: 'c6-2',
        chapter: 6,
        code: '6.2',
        title: 'Ba nhóm hoạt động nghiệp vụ & 11 hồ sơ dữ liệu',
        keywords: ['mua NVL', 'xuất sản xuất', 'xuất bán', 'báo cáo tổng kết', '11 hồ sơ', 'thẻ kho', 'phiếu nhập kho', 'phiếu xuất kho', 'phiếu thu', 'phiếu chi'],
        summary: 'Quy trình chi tiết Mua NVL, Xuất SX/Xuất bán, Báo cáo cuối kỳ và trọn bộ 11 hồ sơ dữ liệu.',
      },
      {
        id: 'c6-3',
        chapter: 6,
        code: '6.3',
        title: 'Hạn chế hiện tại và Giải pháp tin học hóa',
        keywords: ['hạn chế thủ công', 'tẩy xóa', 'đơn vị phân tán', 'giải pháp tin học hóa', 'HTQL Vật tư'],
        summary: 'Các bất cập khi quản lý thủ công trên giấy tờ và lợi ích tin học hóa cho 3 bộ phận.',
      },
    ],
  },
];

export const ALL_SECTIONS: SectionMeta[] = CHAPTERS_META.flatMap((c) => c.sections);
