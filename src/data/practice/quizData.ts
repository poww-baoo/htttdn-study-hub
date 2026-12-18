import { QuizQuestion } from '../../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==================== CHƯƠNG 1 (12 câu) ====================
  {
    id: 'q1-1',
    chapter: 1,
    sectionId: 'c1-1',
    question: 'Trình tự đúng của quá trình tạo thông tin và ra quyết định là gì?',
    options: [
      'Thông tin → Dữ liệu → Xử lý → Tri thức → Ra quyết định',
      'Dữ liệu → Quá trình xử lý → Thông tin → Tri thức → Ra quyết định',
      'Dữ liệu → Tri thức → Thông tin → Xử lý → Ra quyết định',
      'Tri thức → Dữ liệu → Quá trình xử lý → Thông tin → Ra quyết định',
    ],
    correctIndex: 1,
    explanation:
      'Dữ liệu (số liệu, ký tự thô chưa định dạng) qua quá trình xử lý trở thành Thông tin (có ngữ cảnh và giá trị), kết hợp kinh nghiệm & quy luật thành Tri thức để phục vụ Ra quyết định.',
  },
  {
    id: 'q1-2',
    chapter: 1,
    sectionId: 'c1-1',
    question: 'Nội dung nào sau đây KHÔNG thuộc nguồn thông tin bên ngoài doanh nghiệp?',
    options: [
      'Khách hàng và đối thủ cạnh tranh',
      'Nhà cung cấp và cơ quan chính phủ',
      'Sổ sách, báo cáo kinh doanh thường kỳ',
      'Doanh nghiệp liên quan',
    ],
    correctIndex: 2,
    explanation:
      'Sổ sách và báo cáo kinh doanh thường kỳ là nguồn thông tin BÊN TRONG doanh nghiệp; các đối tượng còn lại là nguồn bên ngoài.',
  },
  {
    id: 'q1-3',
    chapter: 1,
    sectionId: 'c1-1',
    question: 'Trong quản trị tri thức, viết tắt DIP có nghĩa là gì?',
    options: [
      'Data Integration Platform – Nền tảng tích hợp dữ liệu',
      'Document Image Processing – Số hóa tài liệu in ấn',
      'Decision Information Process – Quy trình thông tin quyết định',
      'Digital Infrastructure Protocol – Giao thức hạ tầng số',
    ],
    correctIndex: 1,
    explanation:
      'Ba dạng quản trị tri thức trong đề cương: BI (Business Intelligence), DIP (Document Image Processing – Số hóa tài liệu in ấn) và Data Mining (Khai thác dữ liệu).',
  },
  {
    id: 'q1-4',
    chapter: 1,
    sectionId: 'c1-1',
    question: 'Phân loại thông tin theo cấp quản lý bao gồm những cấp nào?',
    options: [
      'Chiến lược, chiến thuật, điều hành/tác nghiệp',
      'Kế hoạch, đầu tư, lao động tiền lương, lợi nhuận',
      'Kinh tế trong sản xuất và kinh tế trong quản lý',
      'Bên trong và bên ngoài',
    ],
    correctIndex: 0,
    explanation:
      'Theo cấp quản lý, thông tin chia thành 3 mức: Chiến lược, Chiến thuật và Điều hành/Tác nghiệp.',
  },
  {
    id: 'q1-5',
    chapter: 1,
    sectionId: 'c1-2',
    question: 'Hệ thống thông tin (HTTT) thực hiện bao nhiêu chức năng chính?',
    options: [
      '3 chức năng (Nhập – Xử lý – Xuất)',
      '4 chức năng (Nhập – Xử lý – Xuất – Lưu trữ)',
      '5 chức năng (Nhập – Xử lý – Xuất – Lưu trữ & điều khiển – Cung cấp thông tin phản hồi)',
      '6 chức năng',
    ],
    correctIndex: 2,
    explanation:
      'HTTT thực hiện 5 chức năng chính: Nhập (thu thập) → Xử lý → Xuất (phân phối) → Lưu trữ & điều khiển → Cung cấp thông tin phản hồi.',
  },
  {
    id: 'q1-6',
    chapter: 1,
    sectionId: 'c1-2',
    question: '5 thành phần (nguồn lực) cấu thành nên một HTTT gồm những gì?',
    options: [
      'Phần cứng, Phần mềm, Dữ liệu, Mạng, Con người',
      'Phần cứng, Phần mềm, Quy trình, Tài chính, Con người',
      'Máy chủ, Internet, CSDL, Quản trị viên, Khách hàng',
      'Phần cứng, CSDL, ERP, CRM, Người dùng cuối',
    ],
    correctIndex: 0,
    explanation:
      '5 thành phần của HTTT là: Phần cứng, Phần mềm, Dữ liệu, Mạng và Con người.',
  },
  {
    id: 'q1-7',
    chapter: 1,
    sectionId: 'c1-2',
    question: 'Ai chịu trách nhiệm hiệu quả tổng thể và quản lý tài nguyên thông tin trong bộ máy nhân sự HTTT?',
    options: [
      'Lập trình viên',
      'Quản trị cơ sở dữ liệu (DBA)',
      'Giám đốc thông tin (CIO)',
      'Người dùng cuối',
    ],
    correctIndex: 2,
    explanation:
      'Giám đốc thông tin (CIO) chịu trách nhiệm hiệu quả tổng thể và quản lý tài nguyên thông tin của doanh nghiệp.',
  },
  {
    id: 'q1-8',
    chapter: 1,
    sectionId: 'c1-3',
    question: '3 tầng vai trò cốt lõi của HTTT theo thứ tự từ nền tảng lên đỉnh là gì?',
    options: [
      'Hỗ trợ chiến lược → Hỗ trợ ra quyết định → Hỗ trợ tác nghiệp',
      'Hỗ trợ quá trình kinh doanh hàng ngày → Hỗ trợ ra quyết định kinh doanh → Hỗ trợ chiến lược cạnh tranh',
      'Thu thập dữ liệu → Phân tích dữ liệu → Bảo mật dữ liệu',
      'Tự động hóa văn phòng → Quản lý bán hàng → Thương mại điện tử',
    ],
    correctIndex: 1,
    explanation:
      '3 tầng vai trò: (1) Hỗ trợ quá trình kinh doanh & hoạt động hàng ngày; (2) Hỗ trợ ra quyết định kinh doanh; (3) Hỗ trợ chiến lược cạnh tranh.',
  },
  {
    id: 'q1-9',
    chapter: 1,
    sectionId: 'c1-3',
    question: 'Theo số liệu thách thức dự án HTTT trong đề cương, tỷ lệ dự án Hoàn thành / Chậm tiến độ / Hủy bỏ lần lượt là bao nhiêu?',
    options: [
      '53% Hoàn thành – 31% Chậm tiến độ – 16% Hủy bỏ',
      '31% Hoàn thành – 53% Chậm tiến độ – 16% Hủy bỏ',
      '16% Hoàn thành – 53% Chậm tiến độ – 31% Hủy bỏ',
      '20% Hoàn thành – 50% Chậm tiến độ – 30% Hủy bỏ',
    ],
    correctIndex: 2,
    explanation:
      'Tỷ lệ rủi ro dự án HTTT rất cao: chỉ 16% Hoàn thành, 53% Chậm tiến độ và tới 31% bị Hủy bỏ.',
  },
  {
    id: 'q1-10',
    chapter: 1,
    sectionId: 'c1-3',
    question: 'Khái niệm "sức ỳ của tổ chức" trong thách thức triển khai HTTT có nghĩa là gì?',
    options: [
      'Tốc độ mạng nội bộ chậm',
      'Xu hướng chống lại sự thay đổi trong tổ chức',
      'Phần cứng cũ không tương thích phần mềm mới',
      'Thiếu ngân sách đầu tư ban đầu',
    ],
    correctIndex: 1,
    explanation:
      'Sức ỳ của tổ chức là xu hướng ngại và chống lại sự thay đổi khi chuyển sang quy trình/hệ thống mới.',
  },

  // ==================== CHƯƠNG 2 (14 câu) ====================
  {
    id: 'q2-1',
    chapter: 2,
    sectionId: 'c2-1',
    question: 'Hệ thống nào thuộc cấp Tác nghiệp, tự động hóa giao dịch lặp lại hàng ngày và cung cấp dữ liệu đầu vào cho MIS?',
    options: ['OAS', 'TPS', 'KWS', 'ESS'],
    correctIndex: 1,
    explanation:
      'TPS (Transaction Processing System – Xử lý giao dịch) thuộc cấp tác nghiệp, xử lý giao dịch hàng ngày (đơn hàng, thu/chi, trả lương) và cung cấp đầu vào cho MIS.',
  },
  {
    id: 'q2-2',
    chapter: 2,
    sectionId: 'c2-1',
    question: 'Hai hệ thống thuộc Cấp Tri thức là gì?',
    options: [
      'TPS và MIS',
      'MIS và DSS',
      'OAS và KWS',
      'DSS và ESS',
    ],
    correctIndex: 2,
    explanation:
      'Cấp tri thức gồm OAS (Tự động hóa văn phòng – nhân viên văn phòng) và KWS (Quản lý tri thức – chuyên gia, nhân viên kỹ thuật).',
  },
  {
    id: 'q2-3',
    chapter: 2,
    sectionId: 'c2-1',
    question: 'Hệ thống CAD, hệ chuyên gia, hệ thống ảo đòi hỏi phần cứng mạnh thuộc loại HTTT nào?',
    options: ['OAS', 'KWS', 'TPS', 'MIS'],
    correctIndex: 1,
    explanation:
      'KWS (Knowledge Work System – Quản lý tri thức) phục vụ chuyên gia và kỹ thuật viên, ví dụ CAD, hệ chuyên gia, hệ thống ảo.',
  },
  {
    id: 'q2-4',
    chapter: 2,
    sectionId: 'c2-1',
    question: 'Hệ thống nào tổng hợp dữ liệu từ TPS để lập kế hoạch, giám sát và xuất báo cáo định kỳ, bất thường, ngoại lệ?',
    options: ['TPS', 'OAS', 'MIS', 'ESS'],
    correctIndex: 2,
    explanation:
      'MIS (HTTT quản lý) phục vụ nhà quản lý cấp trung, tổng hợp dữ liệu từ TPS trên CSDL hợp nhất để xuất các loại báo cáo.',
  },
  {
    id: 'q2-5',
    chapter: 2,
    sectionId: 'c2-1',
    question: 'DSS hỗ trợ loại quyết định nào và gồm mấy thành phần chính?',
    options: [
      'Quyết định có cấu trúc; gồm 3 thành phần',
      'Quyết định nửa cấu trúc và phi cấu trúc; gồm 4 thành phần',
      'Chỉ quyết định tác nghiệp lặp lại; gồm 5 thành phần',
      'Chỉ quyết định chiến lược dài hạn; gồm 2 thành phần',
    ],
    correctIndex: 1,
    explanation:
      'DSS hỗ trợ ra quyết định nửa cấu trúc và phi cấu trúc, gồm 4 thành phần: Quản lý dữ liệu, Quản lý mô hình, Quản lý dựa vào tri thức, Quản lý giao diện.',
  },
  {
    id: 'q2-6',
    chapter: 2,
    sectionId: 'c2-1',
    question: 'Hệ thống hỗ trợ điều hành ESS phục vụ đối tượng nào và tổng hợp dữ liệu từ đâu?',
    options: [
      'Nhân viên văn phòng; tổng hợp từ TPS',
      'Nhà quản lý cấp trung; tổng hợp từ KWS',
      'Lãnh đạo cấp cao; tổng hợp từ OAS, MIS, DSS và bên ngoài',
      'Khách hàng; tổng hợp từ Internet',
    ],
    correctIndex: 2,
    explanation:
      'ESS thuộc cấp chiến lược, phục vụ lãnh đạo cấp cao, tổng hợp dữ liệu từ OAS, MIS, DSS và nguồn bên ngoài qua đồ họa linh hoạt.',
  },
  {
    id: 'q2-7',
    chapter: 2,
    sectionId: 'c2-2',
    question: 'Trong điều kiện rủi ro, mối quan hệ luôn đúng giữa EVPI và MinEOL(i*) là gì?',
    options: [
      'EVPI = MaxEMV(i)',
      'EVPI = MinEOL(i*)',
      'EVPI = EVWPI + MaxEMV(i)',
      'EVPI luôn lớn hơn EVWPI',
    ],
    correctIndex: 1,
    explanation:
      'Ta luôn có EVPI = EVWPI − MaxEMV(i) = MinEOL(i*). Đây là phép kiểm tra chéo cực hữu ích khi làm bài thi tự luận!',
  },
  {
    id: 'q2-8',
    chapter: 2,
    sectionId: 'c2-2',
    question: 'Nếu EVPI = 100 triệu đồng và công ty tư vấn chào bán thông tin thị trường giá 150 triệu đồng, kết luận nào đúng?',
    options: [
      'Nên mua thông tin vì 150 > 100',
      'Không nên mua thông tin vì giá mua (150) > EVPI (100); giá hợp lý phải ≤ 100 triệu đồng',
      'Nên mua nếu xác suất thị trường tốt > 0,5',
      'Chưa đủ dữ kiện để kết luận',
    ],
    correctIndex: 1,
    explanation:
      'Chỉ mua thông tin nếu Giá mua ≤ EVPI. Với giá 150 triệu > EVPI (100 triệu) thì mức giá là ĐẮT và KHÔNG NÊN MUA.',
  },
  {
    id: 'q2-9',
    chapter: 2,
    sectionId: 'c2-2',
    question: 'Công thức tính thiệt hại cơ hội OLij trong mô hình MinEOL(i) là gì?',
    options: [
      'OLij = Pij − Min(Pij theo cột j)',
      'OLij = Max(Pkj theo cột j) − Pij',
      'OLij = Max(Pij theo hàng i) − Pij',
      'OLij = P(Sj) × Pij',
    ],
    correctIndex: 1,
    explanation:
      'Với mỗi trạng thái cột j, tìm giá trị lớn nhất cột Max_k Pkj, sau đó tính OLij = Max_k Pkj − Pij (chú ý dấu trừ với số âm!).',
  },
  {
    id: 'q2-10',
    chapter: 2,
    sectionId: 'c2-2',
    question: 'Trong mô hình MFEP, tổng trọng số các tiêu chí ∑FWi phải thỏa mãn điều kiện nào?',
    options: [
      '∑FWi = 100',
      '0 < FWi < 1 và ∑FWi = 1',
      'FWi > 1 cho mọi tiêu chí',
      '∑FWi ≤ số phương án',
    ],
    correctIndex: 1,
    explanation:
      'Mô hình MFEP yêu cầu gán trọng số 0 < FWi < 1 sao cho ∑FWi = 1, lượng giá 0 < FEij ≤ 1 và chọn phương án có TWE(j) = ∑ FWi × FEij lớn nhất.',
  },
  {
    id: 'q2-11',
    chapter: 2,
    sectionId: 'c2-2',
    question: 'Trong điều kiện KHÔNG chắc chắn, tiêu chuẩn Maximin thể hiện quan điểm của người ra quyết định nào?',
    options: [
      'Người lạc quan (Maximax)',
      'Người bi quan / thận trọng (chọn phương án có kết quả xấu nhất là tốt nhất)',
      'Người trung lập (Đồng đều ngẫu nhiên)',
      'Người sợ tiếc nuối nhất (Minimax)',
    ],
    correctIndex: 1,
    explanation:
      'Maximin = Max_i(Min_j Pij) là tiêu chuẩn bi quan (bảo thủ), trái ngược với Maximax (lạc quan).',
  },
  {
    id: 'q2-12',
    chapter: 2,
    sectionId: 'c2-2',
    question: 'Công thức tiêu chuẩn trung bình có trọng số (Hurwicz) với hệ số α ∈ (0,1) là gì?',
    options: [
      'Max_i [ α × Max_j Pij + (1 − α) × Min_j Pij ]',
      'Min_i [ α × Max_j Pij + (1 − α) × Min_j Pij ]',
      'Max_i [ (∑ Pij) / số trạng thái ]',
      'Min_i (Max_j OLij)',
    ],
    correctIndex: 0,
    explanation:
      'Hurwicz cân bằng giữa lạc quan (α) và bi quan (1 − α): chọn Max_i [ α × Max_j Pij + (1 − α) × Min_j Pij ].',
  },
  {
    id: 'q2-13',
    chapter: 2,
    sectionId: 'c2-3',
    question: 'Trong phân loại HTTT theo chức năng Sản xuất, MRP và Just-In-Time (JIT) thuộc cấp quản lý nào?',
    options: [
      'Cấp chiến lược',
      'Cấp sách lược / chiến thuật',
      'Cấp tác nghiệp',
      'Cấp tri thức',
    ],
    correctIndex: 1,
    explanation:
      'Ở chức năng Sản xuất: Kiểm soát dự trữ, MRP, Just-In-Time (JIT), hoạch định năng lực & điều độ SX thuộc Cấp sách lược / chiến thuật.',
  },
  {
    id: 'q2-14',
    chapter: 2,
    sectionId: 'c2-3',
    question: 'Kế toán tự động ở cấp tác nghiệp của chức năng Tài chính – Kế toán gồm 4 chu trình nào?',
    options: [
      'Tiêu thụ, Cung cấp, Sản xuất, Tài chính',
      'Tuyển dụng, Đào tạo, Lương thưởng, Bảo hiểm',
      'Định giá, Xúc tiến, Phân phối, Tín dụng',
      'Ngân sách, Dự toán vốn, Đầu tư, Phân tích dài hạn',
    ],
    correctIndex: 0,
    explanation:
      'Kế toán tự động gồm 4 chu trình: Tiêu thụ, Cung cấp, Sản xuất và Tài chính.',
  },

  // ==================== CHƯƠNG 3 (14 câu) ====================
  {
    id: 'q3-1',
    chapter: 3,
    sectionId: 'c3-1',
    question: 'Hệ thống nào hoạt động đa phân hệ trên 1 CSDL chung, tạo "một nguồn sự thật duy nhất" đồng bộ mọi phòng ban?',
    options: ['CRM', 'SCM', 'ERP', 'FRM'],
    correctIndex: 2,
    explanation:
      'ERP (Enterprise Resource Planning) là hệ thống hoạch định nguồn lực doanh nghiệp đa phân hệ trên 1 CSDL chung, tạo "một nguồn sự thật duy nhất".',
  },
  {
    id: 'q3-2',
    chapter: 3,
    sectionId: 'c3-1',
    question: 'FRM trong nhóm HTTT tích hợp là viết tắt của hệ thống nào?',
    options: [
      'Quản lý nguồn nhân lực',
      'Quản trị nguồn lực tài chính',
      'Hoạch định nhu cầu vật tư',
      'Quản lý quan hệ khách hàng',
    ],
    correctIndex: 1,
    explanation:
      'FRM (Financial Resource Management) là Quản trị nguồn lực tài chính, phản ánh chính xác tình trạng tài chính để lập kế hoạch kinh doanh và sử dụng vốn.',
  },
  {
    id: 'q3-3',
    chapter: 3,
    sectionId: 'c3-2',
    question: 'Tầng nào trong kiến trúc 3 tầng của CRM có nhiệm vụ tự động hóa marketing, bán hàng và dịch vụ?',
    options: [
      'Analytical CRM (Phân tích)',
      'Operative CRM (Hoạt động)',
      'Collaborative CRM (Liên kết)',
      'Strategic CRM (Chiến lược)',
    ],
    correctIndex: 1,
    explanation:
      'Operative CRM (Hoạt động) tự động hóa marketing, bán hàng và dịch vụ; Analytical CRM lưu trữ & phân tích dữ liệu KH; Collaborative CRM tương tác đa kênh (web, email, call center).',
  },
  {
    id: 'q3-4',
    chapter: 3,
    sectionId: 'c3-2',
    question: 'Trong 5 bước triển khai CRM, bước nào tốn nhiều thời gian nhất?',
    options: [
      'Đặt yêu cầu chi tiết cho từng bộ phận',
      'Thiết kế và tích hợp hệ thống',
      'Kiểm thử (Test) hệ thống',
      'Đào tạo nhân viên',
    ],
    correctIndex: 1,
    explanation:
      'Theo đề cương Chương 3.2: Thiết kế và tích hợp hệ thống là bước tốn nhiều thời gian nhất trong 5 bước triển khai CRM.',
  },
  {
    id: 'q3-5',
    chapter: 3,
    sectionId: 'c3-2',
    question: 'Trong CRM, nhóm người sử dụng nào nhập liệu khách hàng, theo dõi cơ hội, báo giá và hợp đồng?',
    options: [
      'Quản trị hệ thống',
      'Nhà quản lý',
      'Nhân viên',
      'Nhà cung cấp',
    ],
    correctIndex: 2,
    explanation:
      '3 nhóm người dùng CRM: Quản trị hệ thống (cài đặt, phân quyền), Nhà quản lý (thống kê, lập chiến dịch, giám sát NV), Nhân viên (nhập liệu KH, cơ hội, báo giá, hợp đồng).',
  },
  {
    id: 'q3-6',
    chapter: 3,
    sectionId: 'c3-3',
    question: 'Cấu trúc tối thiểu (3 yếu tố) của một chuỗi cung ứng (SCM) là gì?',
    options: [
      'Phần cứng → Phần mềm → Mạng',
      'Nhà cung cấp → Đơn vị sản xuất → Khách hàng',
      'Kế toán → Kho → Bán hàng',
      'Tiếp thị → Bán hàng → Chăm sóc khách hàng',
    ],
    correctIndex: 1,
    explanation:
      'Cấu trúc tối thiểu của SCM gồm 3 yếu tố: Nhà cung cấp (đầu vào) → Đơn vị sản xuất (tạo thành phẩm) → Khách hàng (người sử dụng).',
  },
  {
    id: 'q3-7',
    chapter: 3,
    sectionId: 'c3-3',
    question: '5 thành phần cơ bản của SCM gồm Sản xuất, Vận chuyển, Tồn kho, Định vị và thành phần thứ 5 nào?',
    options: ['Tài chính', 'Thông tin (cơ sở ra quyết định)', 'Nhân sự', 'Tiếp thị'],
    correctIndex: 1,
    explanation:
      '5 thành phần cơ bản của SCM là: Sản xuất, Vận chuyển, Tồn kho, Định vị và Thông tin (cơ sở ra quyết định).',
  },
  {
    id: 'q3-8',
    chapter: 3,
    sectionId: 'c3-3',
    question: 'Bước thứ 5 cuối cùng trong 5 bước triển khai SCM là gì?',
    options: [
      'Kế hoạch',
      'Giao nhận (hậu cần)',
      'Hoàn lại (xử lý hàng lỗi/trả về)',
      'Đánh giá nhà cung cấp',
    ],
    correctIndex: 2,
    explanation:
      '5 bước triển khai SCM: (1) Kế hoạch → (2) Nguồn cung cấp → (3) Sản xuất → (4) Giao nhận (hậu cần) → (5) Hoàn lại (xử lý hàng lỗi/trả về).',
  },
  {
    id: 'q3-9',
    chapter: 3,
    sectionId: 'c3-3',
    question: 'Đâu KHÔNG phải là yếu tố được GIẢM nhờ ứng dụng SCM?',
    options: [
      'Lượng lưu kho',
      'Thời gian đặt hàng và hàng hỏng',
      'Chi phí điều hành chung',
      'Tốc độ đáp ứng đơn hàng',
    ],
    correctIndex: 3,
    explanation:
      'SCM giúp TĂNG tốc độ đáp ứng đơn hàng, hiệu quả giao hàng, doanh thu, chất lượng dịch vụ; và GIẢM lưu kho, thời gian đặt hàng, hàng hỏng, chi phí điều hành chung.',
  },
  {
    id: 'q3-10',
    chapter: 3,
    sectionId: 'c3-4',
    question: 'Trong tiến hóa 4 giai đoạn ERP, giai đoạn nào bắt đầu tối ưu cả nội bộ lẫn bên ngoài, tích hợp SCM và CRM qua Internet?',
    options: [
      'MRP (1970)',
      'MRP II (1980)',
      'ERP (1990)',
      'ERP II (2000)',
    ],
    correctIndex: 3,
    explanation:
      'ERP (1990) mới chỉ tích hợp đa chức năng nội bộ (chưa tích hợp SCM/CRM). Đến ERP II (2000) mới tối ưu cả nội bộ lẫn bên ngoài, tích hợp SCM & CRM qua Internet.',
  },
  {
    id: 'q3-11',
    chapter: 3,
    sectionId: 'c3-4',
    question: 'Giai đoạn MRP (1970) có hạn chế chính nào so với MRP II (1980)?',
    options: [
      'Chỉ điều khiển dòng vật chất, chưa điều khiển sản xuất',
      'Không có máy tính để chạy',
      'Chỉ quản lý tài chính và nhân sự',
      'Đã tích hợp CRM nhưng chưa tích hợp SCM',
    ],
    correctIndex: 0,
    explanation:
      'MRP (1970) chỉ điều khiển dòng vật chất, chưa điều khiển SX. MRP II (1980) điều khiển & tích hợp SX nhưng chưa nối tài chính/nhân sự/tiếp thị.',
  },
  {
    id: 'q3-12',
    chapter: 3,
    sectionId: 'c3-4',
    question: 'Trong Quy trình Phân phối & Bán hàng của ERP, bước ngay sau "Nhập đơn hàng (kiểm tra hạn mức công nợ)" là gì?',
    options: [
      'Hạch toán sổ cái',
      'Giữ hàng',
      'Đối chiếu ngân hàng',
      'Tạo hóa đơn tự động',
    ],
    correctIndex: 1,
    explanation:
      'Quy trình ERP: Nhập đơn hàng (kiểm tra hạn mức công nợ) → Giữ hàng → Xuất kho & Giao hàng → Tạo hóa đơn tự động & Thu tiền → Đối chiếu ngân hàng & Hạch toán sổ cái.',
  },

  // ==================== CHƯƠNG 4 (12 câu) ====================
  {
    id: 'q4-1',
    chapter: 4,
    sectionId: 'c4-1',
    question: 'Nhận định nào đúng về mối quan hệ giữa Kinh doanh điện tử (EB) và Thương mại điện tử (EC)?',
    options: [
      'EC rộng hơn EB',
      'EB rộng hơn EC, bao trùm toàn bộ chuỗi giá trị và cả giao dịch điện tử nội bộ',
      'EB và EC hoàn toàn đồng nghĩa',
      'EB chỉ sử dụng Internet công cộng, không dùng Intranet hay Extranet',
    ],
    correctIndex: 1,
    explanation:
      'EB (E-business) rộng hơn EC (E-commerce), bao trùm toàn bộ chuỗi giá trị (mua bán trực tuyến, SCM, xử lý đơn hàng, dịch vụ KH, cộng tác đối tác, giao dịch nội bộ) qua Web, Internet, Intranet và Extranet.',
  },
  {
    id: 'q4-2',
    chapter: 4,
    sectionId: 'c4-1',
    question: 'Mô hình kinh doanh TMĐT kết hợp giữa bán hàng trực tuyến (online) và cửa hàng truyền thống gọi là gì?',
    options: [
      'Nhà bán lẻ trực tuyến thuần túy',
      'Clicks-and-bricks',
      'E-auction',
      'Dropshipping',
    ],
    correctIndex: 1,
    explanation:
      'Clicks-and-bricks là mô hình kết hợp kênh online ("clicks") và cửa hàng vật lý truyền thống ("bricks").',
  },
  {
    id: 'q4-3',
    chapter: 4,
    sectionId: 'c4-1',
    question: 'Ma trận 3 chủ thể Doanh nghiệp (B) – Người tiêu dùng (C) – Chính phủ (G) tạo ra bao nhiêu mô hình loại hình TMĐT?',
    options: ['4 mô hình', '6 mô hình', '9 mô hình', '12 mô hình'],
    correctIndex: 2,
    explanation:
      'Ma trận 3×3 tạo thành 9 mô hình: B2B, B2C, B2G, C2B, C2C, C2G, G2B, G2C, G2G.',
  },
  {
    id: 'q4-4',
    chapter: 4,
    sectionId: 'c4-1',
    question: 'Cặp liên kết nào giữa loại hình TMĐT và HTTT tích hợp là CHÍNH XÁC theo đề cương?',
    options: [
      'B2B ↔ CRM | B2C ↔ SCM | Nội bộ ↔ ERP',
      'B2B ↔ SCM | B2C ↔ CRM | Nội bộ ↔ ERP',
      'B2B ↔ ERP | B2C ↔ SCM | Nội bộ ↔ CRM',
      'B2G ↔ CRM | C2C ↔ ERP | B2B ↔ HRM',
    ],
    correctIndex: 1,
    explanation:
      'B2B gắn với SCM (tích hợp đối tác cung ứng), B2C gắn với CRM (tích hợp khách hàng) và nội bộ doanh nghiệp gắn với ERP.',
  },
  {
    id: 'q4-5',
    chapter: 4,
    sectionId: 'c4-2',
    question: 'Yêu cầu bảo mật "thông tin nhận được phải giống hệt thông tin gửi đi" gọi là gì?',
    options: [
      'Tính xác thực',
      'Tính riêng tư và bảo mật',
      'Tính toàn vẹn dữ liệu',
      'Tính không phủ nhận',
    ],
    correctIndex: 2,
    explanation:
      'Tính toàn vẹn dữ liệu đảm bảo thông tin nhận được giống hệt thông tin gửi đi, không bị sửa đổi trái phép trên đường truyền.',
  },
  {
    id: 'q4-6',
    chapter: 4,
    sectionId: 'c4-2',
    question: 'Yêu cầu bảo mật "có bằng chứng không thể chối bỏ giao dịch đã thực hiện" gọi là gì?',
    options: [
      'Tính sẵn sàng',
      'Tính không phủ nhận',
      'Kiểm soát truy cập',
      'Tính xác thực',
    ],
    correctIndex: 1,
    explanation:
      'Tính không phủ nhận (Non-repudiation) đảm bảo các bên có bằng chứng xác thực và không thể chối bỏ giao dịch đã thực hiện.',
  },
  {
    id: 'q4-7',
    chapter: 4,
    sectionId: 'c4-2',
    question: 'Hệ thống dò tìm xâm nhập (IDS) có kỹ thuật đặc trưng nào được nêu trong đề cương?',
    options: [
      'Thay thế tên đăng nhập và mật khẩu',
      'Đặt "điểm nóng" / bẫy để phát hiện xâm nhập',
      'Chuyển văn bản thành mã không đọc được',
      'Sao lưu dữ liệu ra đĩa quang',
    ],
    correctIndex: 1,
    explanation:
      'IDS thuộc nhóm Bảo vệ truy cập & toàn vẹn (cùng phần mềm diệt virus, Firewall), thường đặt các "điểm nóng"/bẫy (honeypot) để phát hiện xâm nhập.',
  },
  {
    id: 'q4-8',
    chapter: 4,
    sectionId: 'c4-2',
    question: 'Giải pháp nào giúp nhận dạng chủ sở hữu tài liệu và có thể thay thế tên đăng nhập & mật khẩu?',
    options: [
      'Tường lửa (Firewall)',
      'Chứng chỉ điện tử',
      'Hệ thống IDS',
      'Phần mềm diệt virus',
    ],
    correctIndex: 1,
    explanation:
      'Chứng chỉ điện tử dùng để nhận dạng chủ sở hữu tài liệu và có thể thay thế tên đăng nhập/mật khẩu; còn Chữ ký điện tử giúp phát hiện ngay lập tức nếu văn bản bị chỉnh sửa.',
  },
  {
    id: 'q4-9',
    chapter: 4,
    sectionId: 'c4-2',
    question: 'Giải pháp bảo mật nào đảm bảo nếu văn bản bị chỉnh sửa sẽ bị phát hiện ngay lập tức?',
    options: [
      'Chữ ký điện tử',
      'Tường lửa (Firewall)',
      'Intranet',
      'E-auction',
    ],
    correctIndex: 0,
    explanation:
      'Chữ ký điện tử gắn với nội dung văn bản, đảm bảo nếu văn bản bị chỉnh sửa dù rất nhỏ sẽ bị phát hiện ngay lập tức.',
  },

  // ==================== CHƯƠNG 5 (14 câu) ====================
  {
    id: 'q5-1',
    chapter: 5,
    sectionId: 'c5-1',
    question: 'Thứ tự đúng của 5 công đoạn trong quy trình xây dựng HTTT là gì?',
    options: [
      'Phân tích → Khảo sát → Thiết kế → Cài đặt → Vận hành & bảo trì',
      'Khảo sát → Phân tích → Thiết kế → Cài đặt → Vận hành & bảo trì',
      'Khảo sát → Thiết kế → Phân tích → Kiểm thử → Bảo trì',
      'Thiết kế → Khảo sát → Cài đặt → Phân tích → Vận hành',
    ],
    correctIndex: 1,
    explanation:
      '5 công đoạn chuẩn: (1) Khảo sát → (2) Phân tích → (3) Thiết kế → (4) Cài đặt → (5) Vận hành & bảo trì.',
  },
  {
    id: 'q5-2',
    chapter: 5,
    sectionId: 'c5-1',
    question: 'Nghiên cứu 5 tính khả thi (kỹ thuật, kinh tế, thời gian, pháp lý, hoạt động) được thực hiện ở công đoạn nào?',
    options: ['Khảo sát', 'Phân tích', 'Thiết kế', 'Cài đặt'],
    correctIndex: 0,
    explanation:
      'Công đoạn 1 (Khảo sát): Hoạch định HTTT, xác định lý do, phạm vi, ước lượng thời gian/nguồn lực và nghiên cứu 5 tính khả thi.',
  },
  {
    id: 'q5-3',
    chapter: 5,
    sectionId: 'c5-1',
    question: 'Mô hình hóa dữ liệu (mức quan niệm) và mô hình hóa xử lý (mức logic) thuộc công đoạn nào?',
    options: ['Khảo sát', 'Phân tích', 'Cài đặt', 'Vận hành & bảo trì'],
    correctIndex: 1,
    explanation:
      'Công đoạn 2 (Phân tích): Tìm hiểu nhu cầu người dùng, xác định đầu vào–xử lý–đầu ra, mô hình hóa dữ liệu (quan niệm) và xử lý (logic).',
  },
  {
    id: 'q5-4',
    chapter: 5,
    sectionId: 'c5-2',
    question: 'Sơ đồ phân cấp chức năng (BFD/DFB) dùng để trả lời câu hỏi nào và dùng ký pháp gì?',
    options: [
      'Hệ thống làm NHƯ THẾ NÀO; dùng hình tròn và mũi tên',
      'Hệ thống LÀM GÌ (không nêu làm như thế nào); dùng hình chữ nhật (Động từ + bổ ngữ) nối bằng đoạn thẳng không mũi tên',
      'Dữ liệu lưu ở đâu; dùng hình chữ nhật hở 2 đầu',
      'Tài liệu di chuyển theo thời điểm nào; lập bảng cột và dòng',
    ],
    correctIndex: 1,
    explanation:
      'BFD phân rã thứ bậc xác định hệ thống LÀM GÌ, ký pháp là hình chữ nhật ghi Động từ + bổ ngữ, nối bằng đoạn thẳng phân cấp (KHÔNG có mũi tên).',
  },
  {
    id: 'q5-5',
    chapter: 5,
    sectionId: 'c5-3',
    question: 'Trong DFD, thành phần nào có quy tắc đặt nhãn là ĐỘNG TỪ (+ bổ ngữ)?',
    options: [
      'Luồng dữ liệu và Kho dữ liệu',
      'Tác nhân ngoài và Kho dữ liệu',
      'Chức năng/Tiến trình và Tác nhân trong',
      'Tất cả 5 thành phần của DFD',
    ],
    correctIndex: 2,
    explanation:
      'Chức năng/Tiến trình (hình tròn) và Tác nhân trong (HCN hở 1 phía) đặt nhãn Động từ (+ bổ ngữ). Còn Luồng dữ liệu, Kho dữ liệu và Tác nhân ngoài đặt nhãn Danh từ!',
  },
  {
    id: 'q5-6',
    chapter: 5,
    sectionId: 'c5-3',
    question: 'Trong DFD, ký hiệu Hình chữ nhật kín và nhãn Danh từ biểu diễn thành phần nào?',
    options: [
      'Chức năng / Tiến trình',
      'Kho dữ liệu',
      'Tác nhân ngoài',
      'Tác nhân trong',
    ],
    correctIndex: 2,
    explanation:
      'Tác nhân ngoài là người/tổ chức ngoài hệ thống có trao đổi thông tin với hệ thống, ký hiệu hình chữ nhật kín, nhãn Danh từ.',
  },
  {
    id: 'q5-7',
    chapter: 5,
    sectionId: 'c5-3',
    question: 'Đường nối nào sau đây ĐƯỢC PHÉP trong Sơ đồ luồng dữ liệu (DFD)?',
    options: [
      'Kho dữ liệu D1 → Kho dữ liệu D2',
      'Tác nhân ngoài A → Tác nhân ngoài B',
      'Tác nhân ngoài A → Kho dữ liệu D1',
      'Tiến trình 1.0 → Kho dữ liệu D1',
    ],
    correctIndex: 3,
    explanation:
      'Luật vàng DFD: mọi trao đổi phải đi qua Tiến trình. Cấm nối trực tiếp Kho–Kho, Tác nhân–Tác nhân, Tác nhân–Kho.',
  },
  {
    id: 'q5-8',
    chapter: 5,
    sectionId: 'c5-3',
    question: 'Đặc điểm bắt buộc của DFD Mức Ngữ cảnh là gì?',
    options: [
      'Gồm 3–5 tiến trình chính và đầy đủ kho dữ liệu',
      'Cả hệ thống là 1 chức năng duy nhất (0) nối với các tác nhân ngoài; KHÔNG vẽ kho dữ liệu',
      'Chỉ vẽ các kho dữ liệu và luồng nội bộ',
      'Không vẽ tác nhân ngoài',
    ],
    correctIndex: 1,
    explanation:
      'DFD Mức Ngữ cảnh: duy nhất 1 hình tròn tiến trình 0 nối với các tác nhân ngoài và TUYỆT ĐỐI KHÔNG vẽ kho dữ liệu.',
  },
  {
    id: 'q5-9',
    chapter: 5,
    sectionId: 'c5-3',
    question: 'Khi phân rã từ DFD Mức Ngữ cảnh xuống DFD Mức Đỉnh (Level 0), quy tắc bảo toàn luồng yêu cầu gì?',
    options: [
      'Bỏ bớt các tác nhân ngoài ít quan trọng',
      'Bảo toàn đầy đủ 100% các tác nhân ngoài và luồng dữ liệu biên, đồng thời xuất hiện kho dữ liệu',
      'Giữ nguyên duy nhất 1 tiến trình 0',
      'Mỗi tác nhân ngoài chỉ được giữ lại 1 mũi tên',
    ],
    correctIndex: 1,
    explanation:
      'Mức Đỉnh phân rã 0 thành 1.0, 2.0..., bắt buộc bảo toàn đủ tác nhân ngoài và luồng biên từ mức Ngữ cảnh, đồng thời bổ sung các kho dữ liệu.',
  },
  {
    id: 'q5-10',
    chapter: 5,
    sectionId: 'c5-4',
    question: 'Trong Sơ đồ luồng thông tin (IFD), cách bố trí bảng sơ đồ theo quy tắc nào?',
    options: [
      'Cột là thời điểm, dòng là tác nhân',
      'Cột là tác nhân, dòng là thời điểm',
      'Cột là kho dữ liệu, dòng là chức năng',
      'Vẽ tự do dạng cây từ trên xuống',
    ],
    correctIndex: 1,
    explanation:
      'IFD mô tả HTTT theo cách thức động; quy tắc lập bảng sơ đồ là CỘT là tác nhân, DÒNG là thời điểm.',
  },
  {
    id: 'q5-11',
    chapter: 5,
    sectionId: 'c5-4',
    question: 'Ký pháp Xử lý trong sơ đồ IFD được phân thành 3 loại nào?',
    options: [
      'Ngữ cảnh, Đỉnh, Dưới đỉnh',
      'Thủ công, Giao tác người – máy, Tin học hóa hoàn toàn',
      'Đọc, Ghi, Cập nhật',
      'Chiến lược, Chiến thuật, Tác nghiệp',
    ],
    correctIndex: 1,
    explanation:
      'Ký pháp chính của IFD phân biệt Xử lý gồm 3 mức: Thủ công, Giao tác người – máy, và Tin học hóa hoàn toàn (cùng Kho thủ công / Kho tin học hóa).',
  },

  // ==================== CHƯƠNG 6 (9 câu) ====================
  {
    id: 'q6-1',
    chapter: 6,
    sectionId: 'c6-1',
    question: 'Trong bài toán Quản lý vật tư Công ty XYZ, 3 bộ phận đảm nhiệm nghiệp vụ chính là gì?',
    options: [
      'Bộ phận Marketing, Bộ phận Nhân sự, Bộ phận IT',
      'Bộ phận vật tư (BPVT), Bộ phận kho, Kế toán nguyên vật liệu',
      'Ban giám đốc, Nhà cung cấp, Khách hàng',
      'Bộ phận sản xuất, Bộ phận vận chuyển, Bộ phận bảo hành',
    ],
    correctIndex: 1,
    explanation:
      '3 bộ phận tại Công ty XYZ: Bộ phận vật tư (BPVT), Bộ phận kho và Kế toán nguyên vật liệu.',
  },
  {
    id: 'q6-2',
    chapter: 6,
    sectionId: 'c6-1',
    question: 'Bộ phận nào tại Công ty XYZ lập kế hoạch cung ứng, tìm & đánh giá NCC/KH và thực hiện mua bán hàng?',
    options: [
      'Bộ phận vật tư (BPVT)',
      'Bộ phận kho',
      'Kế toán nguyên vật liệu',
      'Bộ phận sản xuất',
    ],
    correctIndex: 0,
    explanation:
      'BPVT đảm nhiệm lập kế hoạch cung ứng, tìm & đánh giá NCC/KH, thực hiện mua và bán hàng.',
  },
  {
    id: 'q6-3',
    chapter: 6,
    sectionId: 'c6-2',
    question: 'Khi NCC giao nguyên vật liệu về kho Công ty XYZ, ai kiểm số lượng và ai kiểm chất lượng?',
    options: [
      'Kế toán kiểm số lượng, Thủ kho kiểm chất lượng',
      'Thủ kho kiểm số lượng, BPVT kiểm chất lượng',
      'BPVT kiểm cả số lượng và chất lượng',
      'NCC tự kiểm cả hai',
    ],
    correctIndex: 1,
    explanation:
      'Thủ kho kiểm số lượng, BPVT kiểm chất lượng; sau đó Thủ kho viết phiếu nhập kho, ghi thẻ kho và chuyển phiếu cho kế toán.',
  },
  {
    id: 'q6-4',
    chapter: 6,
    sectionId: 'c6-2',
    question: 'Khi Khách hàng mua NVL tại Công ty XYZ và thanh toán bằng chuyển khoản ngoại tệ, kế toán xử lý thế nào?',
    options: [
      'Từ chối thanh toán ngoại tệ',
      'Quy đổi theo tỷ giá thực tế',
      'Viết phiếu thu tiền mặt',
      'Chỉ ghi vào thẻ kho',
    ],
    correctIndex: 1,
    explanation:
      'Khách hàng thanh toán xuất bán theo 3 hình thức: tiền mặt (viết phiếu thu), chuyển khoản VNĐ/ngoại tệ (quy đổi theo tỷ giá thực tế), hoặc ghi nợ để kế toán theo dõi.',
  },
  {
    id: 'q6-5',
    chapter: 6,
    sectionId: 'c6-2',
    question: 'Cuối kỳ tổng kết tại Công ty XYZ, bộ phận nào đánh giá lại giá trị vật tư và lập báo cáo hàng hóa, công nợ?',
    options: [
      'Thủ kho',
      'Bộ phận vật tư',
      'Kế toán nguyên vật liệu',
      'Bộ phận sản xuất',
    ],
    correctIndex: 2,
    explanation:
      'Cuối kỳ: Thủ kho kiểm kê số lượng, BPVT kiểm tra chất lượng, Kế toán đánh giá lại giá trị vật tư và báo cáo tình hình hàng hóa, công nợ cho lãnh đạo.',
  },
  {
    id: 'q6-6',
    chapter: 6,
    sectionId: 'c6-2',
    question: 'Hệ thống Quản lý Vật tư Công ty XYZ thu thập tổng cộng bao nhiêu hồ sơ dữ liệu?',
    options: ['7 hồ sơ', '9 hồ sơ', '11 hồ sơ', '15 hồ sơ'],
    correctIndex: 2,
    explanation:
      '11 hồ sơ dữ liệu: Đơn đặt hàng, Phiếu nhập kho, Phiếu xuất kho, Phiếu thu, Phiếu chi, Thẻ kho, Hóa đơn thanh toán, Phiếu đánh giá NCC, Hợp đồng kinh tế, Đơn đề nghị xuất bán, Báo cáo.',
  },
  {
    id: 'q6-7',
    chapter: 6,
    sectionId: 'c6-2',
    question: 'Hồ sơ nào sau đây KHÔNG nằm trong danh sách 11 hồ sơ dữ liệu của bài toán Quản lý Vật tư XYZ?',
    options: [
      'Phiếu đánh giá NCC',
      'Đơn đề nghị xuất bán',
      'Thẻ kho',
      'Bảng chấm công nhân viên',
    ],
    correctIndex: 3,
    explanation:
      'Bảng chấm công thuộc quản trị nhân lực (HRM), không nằm trong 11 hồ sơ dữ liệu quản lý vật tư của Công ty XYZ.',
  },
  {
    id: 'q6-8',
    chapter: 6,
    sectionId: 'c6-3',
    question: 'Đâu là lý do khiến Kế toán khó sửa sai trong hệ thống quản lý vật tư thủ công hiện tại của Công ty XYZ?',
    options: [
      'Do phần mềm bị lỗi định dạng',
      'Do thực hiện trên giấy tờ, chứng từ kế toán không được tẩy xóa',
      'Do không có mạng Internet',
      'Do thiếu nhà cung cấp',
    ],
    correctIndex: 1,
    explanation:
      '4 hạn chế thủ công: khó tìm thông tin KH/NCC; kế toán khó sửa sai do không được tẩy xóa; khó quản lý đơn vị phân tán; khó tổng kết báo cáo kịp thời.',
  },
];
