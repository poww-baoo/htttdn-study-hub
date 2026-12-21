import { EssayQuestion } from '../../types';

export const ESSAY_QUESTIONS: EssayQuestion[] = [
  // ==================== CHƯƠNG 1 (5 câu) ====================
  {
    id: 'e1-1',
    chapter: 1,
    sectionId: 'c1-1',
    title: 'Quá trình tạo thông tin và các dạng quản trị tri thức',
    prompt:
      'Trình bày quá trình tạo thông tin từ dữ liệu đến ra quyết định. Kể tên 3 dạng quản trị tri thức phổ biến trong doanh nghiệp.',
    hint: 'Nhớ chuỗi 5 mắt xích: Dữ liệu → Xử lý → Thông tin → Tri thức → Ra quyết định, và 3 tên viết tắt BI, DIP, Data Mining.',
    modelAnswer: [
      'Quá trình tạo thông tin: Dữ liệu (số liệu, ký tự thô chưa định dạng) → Quá trình xử lý (phân loại, sắp xếp, tổng hợp, tính toán, chọn lựa) → Thông tin (dữ liệu trong ngữ cảnh, có định dạng và giá trị) → Tri thức (thông tin kết hợp kinh nghiệm, quy luật) → Ra quyết định.',
      '3 dạng quản trị tri thức:',
      '• Kinh doanh thông minh (BI – Business Intelligence).',
      '• Số hóa tài liệu in ấn (DIP – Document Image Processing).',
      '• Khai thác dữ liệu (Data Mining).',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng khái niệm Dữ liệu (thô, chưa định dạng) và Quá trình xử lý', keywords: ['dữ liệu', 'thô', 'xử lý'] },
      { id: 'r2', label: 'Nêu đúng Thông tin (ngữ cảnh, giá trị) và Tri thức (kinh nghiệm, quy luật) → Ra quyết định', keywords: ['thông tin', 'tri thức', 'quyết định'] },
      { id: 'r3', label: 'Kể đủ 3 dạng quản trị tri thức: BI, DIP, Data Mining', keywords: ['bi', 'dip', 'data mining', 'khai thác dữ liệu'] },
    ],
  },
  {
    id: 'e1-2',
    chapter: 1,
    sectionId: 'c1-1',
    title: 'Phân loại thông tin và Nguồn thông tin doanh nghiệp',
    prompt:
      'Thông tin trong doanh nghiệp được phân loại theo những tiêu chí nào? Phân biệt nguồn thông tin bên ngoài và bên trong doanh nghiệp.',
    modelAnswer: [
      'Phân loại thông tin theo 3 tiêu chí:',
      '• Theo lĩnh vực hoạt động: kinh tế trong sản xuất, kinh tế trong quản lý.',
      '• Theo nội dung phản ánh: kế hoạch, đầu tư, lao động tiền lương, lợi nhuận.',
      '• Theo cấp quản lý: chiến lược, chiến thuật, điều hành/tác nghiệp.',
      'Nguồn thông tin:',
      '• Bên ngoài: khách hàng, đối thủ cạnh tranh, nhà cung cấp, doanh nghiệp liên quan, cơ quan chính phủ.',
      '• Bên trong: sổ sách, báo cáo kinh doanh thường kỳ.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đủ 3 tiêu chí phân loại (lĩnh vực, nội dung, cấp quản lý)', keywords: ['lĩnh vực', 'nội dung', 'cấp quản lý', 'chiến lược'] },
      { id: 'r2', label: 'Nêu đúng nguồn thông tin bên ngoài (KH, đối thủ, NCC, DN liên quan, chính phủ)', keywords: ['bên ngoài', 'khách hàng', 'đối thủ', 'nhà cung cấp', 'chính phủ'] },
      { id: 'r3', label: 'Nêu đúng nguồn thông tin bên trong (sổ sách, báo cáo thường kỳ)', keywords: ['bên trong', 'sổ sách', 'báo cáo'] },
    ],
  },
  {
    id: 'e1-3',
    chapter: 1,
    sectionId: 'c1-2',
    title: '5 chức năng chính và 5 thành phần (nguồn lực) của HTTT',
    prompt:
      'Trình bày 5 chức năng chính và 5 thành phần (nguồn lực) cấu thành nên một Hệ thống thông tin (HTTT).',
    modelAnswer: [
      '5 chức năng chính của HTTT:',
      '1. Nhập (thu thập) dữ liệu.',
      '2. Xử lý dữ liệu.',
      '3. Xuất (phân phối) thông tin.',
      '4. Lưu trữ & điều khiển dữ liệu.',
      '5. Cung cấp thông tin phản hồi nhằm phục vụ mục đích của con người.',
      '5 thành phần (nguồn lực) của HTTT:',
      '1. Phần cứng (máy móc, phương tiện).',
      '2. Phần mềm (chương trình, thủ tục).',
      '3. Dữ liệu (CSDL, cơ sở tri thức).',
      '4. Mạng (phương thức truyền thông).',
      '5. Con người.',
    ],
    rubric: [
      { id: 'r1', label: 'Trình bày đủ 5 chức năng (Nhập, Xử lý, Xuất, Lưu trữ & điều khiển, Phản hồi)', keywords: ['nhập', 'xử lý', 'xuất', 'lưu trữ', 'phản hồi'] },
      { id: 'r2', label: 'Trình bày đủ 5 thành phần (Phần cứng, Phần mềm, Dữ liệu, Mạng, Con người)', keywords: ['phần cứng', 'phần mềm', 'dữ liệu', 'mạng', 'con người'] },
    ],
  },
  {
    id: 'e1-4',
    chapter: 1,
    sectionId: 'c1-2',
    title: 'Bộ máy nhân sự HTTT trong doanh nghiệp',
    prompt:
      'Trình bày 3 nhóm nhân sự trong bộ máy HTTT doanh nghiệp và nêu rõ trách nhiệm của từng nhóm.',
    modelAnswer: [
      '1. Giám đốc thông tin (CIO): Chịu trách nhiệm hiệu quả tổng thể và quản lý tài nguyên thông tin.',
      '2. Chuyên gia HTTT: Bao gồm chuyên viên phân tích hệ thống, lập trình viên, quản trị mạng, quản trị CSDL...',
      '3. Người dùng cuối: Các cấp quản lý và nhân viên tác nghiệp trực tiếp sử dụng hệ thống.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng vai trò Giám đốc thông tin (CIO)', keywords: ['cio', 'giám đốc thông tin', 'tài nguyên thông tin'] },
      { id: 'r2', label: 'Nêu đúng nhóm Chuyên gia HTTT và ví dụ vị trí', keywords: ['chuyên gia', 'phân tích', 'lập trình', 'quản trị'] },
      { id: 'r3', label: 'Nêu đúng nhóm Người dùng cuối', keywords: ['người dùng cuối', 'quản lý', 'tác nghiệp'] },
    ],
  },
  {
    id: 'e1-5',
    chapter: 1,
    sectionId: 'c1-3',
    title: '3 tầng vai trò, xu hướng phát triển và thách thức của HTTT',
    prompt:
      'Trình bày 3 tầng vai trò cốt lõi, các xu hướng phát triển và những thách thức khi triển khai HTTT (kèm số liệu tỷ lệ rủi ro dự án).',
    modelAnswer: [
      '3 tầng vai trò cốt lõi: (1) Hỗ trợ quá trình kinh doanh & hoạt động hàng ngày; (2) Hỗ trợ ra quyết định kinh doanh; (3) Hỗ trợ chiến lược cạnh tranh (cải thiện dịch vụ KH, đổi mới, nâng cao hiệu quả nhân viên).',
      'Xu hướng phát triển: Phần cứng nhanh – nhỏ – rẻ hơn; phần mềm chuẩn hóa, tích hợp đa kênh qua Internet; mạng băng thông rộng, không dây, toàn cầu; phát triển mạnh kinh doanh điện tử và thương mại điện tử.',
      'Thách thức: Tỷ lệ rủi ro dự án cao (Hoàn thành 16%, Chậm tiến độ 53%, Hủy bỏ 31%); thiết kế tồi, dữ liệu thiếu chính xác, chi phí vượt trội; sức ỳ của tổ chức (xu hướng chống lại sự thay đổi); thiếu kinh nghiệm của người sử dụng.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đủ 3 tầng vai trò cốt lõi của HTTT', keywords: ['hoạt động hàng ngày', 'ra quyết định', 'chiến lược cạnh tranh'] },
      { id: 'r2', label: 'Nêu được các xu hướng về phần cứng, phần mềm, mạng, TMĐT', keywords: ['phần cứng', 'phần mềm', 'mạng', 'thương mại điện tử'] },
      { id: 'r3', label: 'Nêu đúng số liệu rủi ro (16% / 53% / 31%) và thách thức (sức ỳ tổ chức...)', keywords: ['16%', '53%', '31%', 'sức ỳ'] },
    ],
  },

  // ==================== CHƯƠNG 2 (5 câu) ====================
  {
    id: 'e2-1',
    chapter: 2,
    sectionId: 'c2-1',
    title: 'Phân loại HTTT theo 4 cấp ứng dụng (TPS, OAS, KWS, MIS, DSS, ESS)',
    prompt:
      'Trình bày cách phân loại HTTT doanh nghiệp theo 4 cấp ứng dụng (nêu rõ tên 6 hệ thống, đối tượng phục vụ và chức năng đặc trưng của từng hệ thống).',
    hint: 'Trình bày theo thứ tự từ đáy lên đỉnh kim tự tháp: Tác nghiệp (TPS) → Tri thức (OAS, KWS) → Quản lý (MIS, DSS) → Chiến lược (ESS).',
    modelAnswer: [
      '1. Cấp tác nghiệp — TPS (Xử lý giao dịch): Phục vụ NV tác nghiệp, trưởng phòng/giám sát. Tự động hóa giao dịch lặp lại hàng ngày (đơn hàng, thu/chi, trả lương); tốc độ cao, chính xác; cung cấp đầu vào cho MIS.',
      '2. Cấp tri thức:',
      '• OAS (Tự động hóa VP): Phục vụ NV văn phòng; thu thập, xử lý, lưu trữ, gửi tài liệu hướng tới văn phòng "không giấy" (word, lịch, email, QL dự án).',
      '• KWS (Quản lý tri thức): Phục vụ chuyên gia, NV kỹ thuật; chia sẻ, tạo mới & mô hình hóa tri thức (CAD, hệ chuyên gia, hệ thống ảo); cần phần cứng mạnh & kết nối nguồn tin bên ngoài.',
      '3. Cấp quản lý:',
      '• MIS (HTTT quản lý): Phục vụ nhà quản lý cấp trung; tổng hợp dữ liệu từ TPS lập kế hoạch, giám sát và xuất báo cáo (định kỳ, bất thường, ngoại lệ) trên CSDL hợp nhất.',
      '• DSS (Hỗ trợ ra QĐ): Phục vụ quản lý cấp trung & chức năng; kết hợp tri thức con người & máy tính hỗ trợ QĐ nửa cấu trúc và phi cấu trúc (gồm 4 thành phần).',
      '4. Cấp chiến lược — ESS (Hỗ trợ điều hành): Phục vụ lãnh đạo cấp cao; tổng hợp từ OAS, MIS, DSS & bên ngoài để lập kế hoạch dài hạn, phân tích xu hướng, kiểm soát chiến lược qua đồ họa linh hoạt.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng Cấp tác nghiệp (TPS) & mối liên hệ đầu vào cho MIS', keywords: ['tps', 'tác nghiệp', 'giao dịch', 'mis'] },
      { id: 'r2', label: 'Phân biệt đúng OAS (văn phòng không giấy) và KWS (chuyên gia, CAD) ở Cấp tri thức', keywords: ['oas', 'kws', 'không giấy', 'cad', 'chuyên gia'] },
      { id: 'r3', label: 'Phân biệt đúng MIS (3 loại báo cáo) và DSS (nửa cấu trúc/phi cấu trúc) ở Cấp quản lý', keywords: ['mis', 'dss', 'báo cáo', 'nửa cấu trúc', 'phi cấu trúc'] },
      { id: 'r4', label: 'Nêu đúng ESS ở Cấp chiến lược (lãnh đạo cấp cao, đồ họa linh hoạt)', keywords: ['ess', 'chiến lược', 'lãnh đạo', 'đồ họa'] },
    ],
  },
  {
    id: 'e2-2',
    chapter: 2,
    sectionId: 'c2-1',
    title: '4 thành phần của DSS và Quy trình 6 bước ra quyết định',
    prompt:
      'Hệ hỗ trợ ra quyết định (DSS) gồm những thành phần nào? Trình bày đầy đủ quy trình 6 bước ra quyết định bằng mô hình DSS.',
    modelAnswer: [
      '4 thành phần của DSS: (1) Quản lý dữ liệu; (2) Quản lý mô hình; (3) Quản lý dựa vào tri thức; (4) Quản lý giao diện.',
      'Quy trình 6 bước ra quyết định:',
      '• Bước 1: Xác định vấn đề.',
      '• Bước 2: Liệt kê các phương án lựa chọn.',
      '• Bước 3: Nhận diện các trạng thái (và xác suất nếu có).',
      '• Bước 4: Ước lượng lợi ích / chi phí (lập bảng Pij hoặc FEij).',
      '• Bước 5: Chọn mô hình DSS phù hợp.',
      '• Bước 6: Áp dụng mô hình và ra quyết định.',
    ],
    rubric: [
      { id: 'r1', label: 'Kể đủ 4 thành phần của DSS (Dữ liệu, Mô hình, Tri thức, Giao diện)', keywords: ['quản lý dữ liệu', 'mô hình', 'tri thức', 'giao diện'] },
      { id: 'r2', label: 'Trình bày đúng thứ tự đủ 6 bước ra quyết định', keywords: ['vấn đề', 'phương án', 'trạng thái', 'ước lượng', 'mô hình', 'ra quyết định'] },
    ],
  },
  {
    id: 'e2-3',
    chapter: 2,
    sectionId: 'c2-2',
    title: 'Các mô hình toán DSS trong điều kiện Rủi ro & Nhiều yếu tố (MFEP)',
    prompt:
      'Viết công thức và nêu tiêu chuẩn lựa chọn của các mô hình: MaxEMV(i), MinEOL(i), Giá trị thông tin hoàn hảo (EVWPI, EVPI) và Mô hình nhiều yếu tố (MFEP).',
    modelAnswer: [
      '1. Điều kiện rủi ro (đã biết xác suất P(Sj)):',
      '• MaxEMV(i): EMV(i) = ∑ P(Sj) × Pij → Chọn phương án có EMV lớn nhất.',
      '• MinEOL(i): OLij = Max(Pkj theo cột j) − Pij; EOL(i) = ∑ P(Sj) × OLij → Chọn phương án có EOL nhỏ nhất.',
      '• Thông tin hoàn hảo: EVWPI = ∑ P(Sj) × Max(Pij theo cột j); EVPI = EVWPI − MaxEMV(i). Chỉ mua thông tin nếu Giá mua ≤ EVPI (kiểm tra chéo: EVPI = MinEOL(i*)).',
      '2. Nhiều yếu tố (MFEP):',
      '• Gán trọng số FWi (0 < FWi < 1, ∑FWi = 1) và lượng giá FEij (0 < FEij ≤ 1, yếu tố định lượng theo quy tắc số nhỏ chia số lớn).',
      '• Tính TWE(j) = ∑ FWi × FEij → Chọn phương án có TWE lớn nhất.',
    ],
    rubric: [
      { id: 'r1', label: 'Viết đúng công thức MaxEMV(i) và MinEOL(i) (gồm cả OLij)', keywords: ['emv', 'ol', 'eol'] },
      { id: 'r2', label: 'Viết đúng EVWPI, EVPI và điều kiện mua thông tin (Giá ≤ EVPI)', keywords: ['evwpi', 'evpi', 'mua'] },
      { id: 'r3', label: 'Trình bày đúng điều kiện FWi, FEij và công thức TWE(j) của MFEP', keywords: ['mfep', 'fw', 'fe', 'twe'] },
    ],
  },
  {
    id: 'e2-4',
    chapter: 2,
    sectionId: 'c2-2',
    title: '5 tiêu chuẩn ra quyết định trong điều kiện Không chắc chắn',
    prompt:
      'Trình bày 5 tiêu chuẩn toán học hỗ trợ ra quyết định trong điều kiện KHÔNG chắc chắn (chưa biết xác suất các trạng thái).',
    modelAnswer: [
      '1. Maximax (lạc quan): Maxi(Maxj Pij).',
      '2. Maximin (bi quan): Maxi(Minj Pij).',
      '3. Đồng đều ngẫu nhiên: Maxi([∑ Pij] / số trạng thái).',
      '4. Trung bình có trọng số (Hurwicz, hệ số α ∈ (0,1)): Maxi[ α × Maxj Pij + (1 − α) × Minj Pij ].',
      '5. Minimax (tiếc nuối): Mini(Maxj OLij).',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng Maximax (lạc quan) và Maximin (bi quan)', keywords: ['maximax', 'maximin', 'lạc quan', 'bi quan'] },
      { id: 'r2', label: 'Nêu đúng Đồng đều ngẫu nhiên và Hurwicz (hệ số α)', keywords: ['đồng đều', 'hurwicz', 'trọng số'] },
      { id: 'r3', label: 'Nêu đúng Minimax tiếc nuối (dùng bảng OLij)', keywords: ['minimax', 'tiếc nuối', 'ol'] },
    ],
  },
  {
    id: 'e2-5',
    chapter: 2,
    sectionId: 'c2-3',
    title: 'Phân loại HTTT theo 4 chức năng nghiệp vụ × 3 cấp quản lý',
    prompt:
      'Trình bày các ứng dụng HTTT ở 3 cấp quản lý (Chiến lược, Chiến thuật/Sách lược, Tác nghiệp) đối với 4 chức năng nghiệp vụ: Sản xuất, Tài chính – Kế toán, Quản trị nhân lực, Marketing & Sales.',
    modelAnswer: [
      '• Sản xuất: Chiến lược (định vị DN, đánh giá công nghệ, quy trình thiết kế SP) | Chiến thuật (kiểm soát dự trữ, MRP, JIT, hoạch định năng lực & điều độ SX) | Tác nghiệp (mua/nhận hàng, kiểm tra CL, giao hàng, kế toán giá thành).',
      '• Tài chính – Kế toán: Chiến lược (phân tích tài chính, dự báo dài hạn, mục tiêu đầu tư) | Chiến thuật (ngân sách, QL vốn bằng tiền, dự toán vốn, QT đầu tư) | Tác nghiệp (Kế toán tự động 4 chu trình: tiêu thụ, cung cấp, sản xuất, tài chính).',
      '• Quản trị nhân lực: Chiến lược (dự báo cung và cầu nguồn nhân lực) | Chiến thuật (phân tích thiết kế CV, tuyển chọn, lương thưởng & bảo hiểm, đào tạo) | Tác nghiệp (QL lương, vị trí làm việc, hồ sơ lao động, đánh giá hiệu suất, báo cáo).',
      '• Marketing & Sales: Chiến lược (dự báo bán hàng, lập KH & phát triển SP mới) | Chiến thuật (QL bán hàng, định giá SP, xúc tiến bán hàng, phân phối) | Tác nghiệp (liên hệ KH, xử lý khiếu nại, phân phối, xử lý đơn hàng, tồn kho, tín dụng).',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng chức năng Sản xuất (có MRP, JIT ở cấp chiến thuật)', keywords: ['sản xuất', 'mrp', 'jit', 'giá thành'] },
      { id: 'r2', label: 'Nêu đúng Tài chính – Kế toán (có 4 chu trình kế toán tự động)', keywords: ['tài chính', 'ngân sách', 'tiêu thụ', 'cung cấp'] },
      { id: 'r3', label: 'Nêu đúng Quản trị nhân lực và Marketing & Sales ở 3 cấp', keywords: ['nhân lực', 'tuyển chọn', 'marketing', 'định giá', 'đơn hàng'] },
    ],
  },

  // ==================== CHƯƠNG 3 (5 câu) ====================
  {
    id: 'e3-1',
    chapter: 3,
    sectionId: 'c3-1',
    title: 'Tổng quan 6 Hệ thống thông tin tích hợp trong doanh nghiệp',
    prompt:
      'HTTT tích hợp là gì? Trình bày ngắn gọn khái niệm và vai trò cốt lõi của 6 HTTT tích hợp: CRM, SCM, ERP, MRP, HRM, FRM.',
    modelAnswer: [
      'HTTT tích hợp dùng mạng nội bộ, công nghệ web và phần mềm ứng dụng để trao đổi thông tin trong & ngoài DN; mang tính đa cấp, xuyên chức năng và hướng quy trình.',
      '• CRM (Quản lý quan hệ KH): Chiến lược + quy trình + công nghệ; liên kết quan hệ KH đa kênh, cá nhân hóa dịch vụ, giảm chi phí, tăng uy tín.',
      '• SCM (Quản lý chuỗi cung ứng): Liên kết NCC – Sản xuất – Khách hàng; tối ưu mua NVL, SX, kho & giao hàng, giảm lưu kho.',
      '• ERP (Hoạch định nguồn lực DN): Đa phân hệ trên 1 CSDL chung; đồng bộ phòng ban theo quy trình khép kín, tạo "một nguồn sự thật duy nhất".',
      '• MRP (Hoạch định nhu cầu vật tư / QLSX): Hoạch định SX & NVL, xây dựng tiêu chuẩn QLSX.',
      '• HRM (Quản lý nguồn nhân lực): Quản lý con người từ tuyển dụng, đào tạo, hồ sơ đến chấm công, tính lương.',
      '• FRM (Quản trị nguồn lực tài chính): Phản ánh chính xác tình trạng tài chính để lập kế hoạch kinh doanh & sử dụng vốn.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng bản chất HTTT tích hợp (đa cấp, xuyên chức năng, hướng quy trình)', keywords: ['xuyên chức năng', 'hướng quy trình'] },
      { id: 'r2', label: 'Trình bày đúng CRM, SCM và ERP', keywords: ['crm', 'scm', 'erp', 'csdl chung'] },
      { id: 'r3', label: 'Trình bày đúng MRP, HRM và FRM', keywords: ['mrp', 'hrm', 'frm'] },
    ],
  },
  {
    id: 'e3-2',
    chapter: 3,
    sectionId: 'c3-2',
    title: 'Kiến trúc 3 tầng, 5 bước triển khai và 3 nhóm người dùng CRM',
    prompt:
      'Trình bày kiến trúc 3 tầng của CRM, 5 bước triển khai CRM (chỉ rõ bước tốn nhiều thời gian nhất) và 3 nhóm người sử dụng hệ thống CRM.',
    modelAnswer: [
      'Kiến trúc 3 tầng của CRM:',
      '1. Analytical CRM (Phân tích): Lưu trữ, phân tích dữ liệu KH để nhận diện nhu cầu, tiềm năng và rủi ro.',
      '2. Operative CRM (Hoạt động): Tự động hóa marketing, bán hàng và dịch vụ.',
      '3. Collaborative CRM (Liên kết): Kết hợp con người – quy trình – công nghệ (web, email, call center) tương tác đa kênh với KH và đối tác.',
      '5 bước triển khai CRM: (1) Đặt yêu cầu chi tiết cho từng bộ phận → (2) Thiết kế và tích hợp hệ thống (tốn nhiều thời gian nhất) → (3) Kiểm thử (Test) → (4) Đào tạo nhân viên → (5) Thu thập phản hồi (NV & KH) để đánh giá.',
      '3 nhóm người sử dụng: Quản trị hệ thống (cài đặt, phân quyền) · Nhà quản lý (thống kê, lập chiến dịch, giám sát NV) · Nhân viên (nhập liệu KH, cơ hội, báo giá, hợp đồng).',
    ],
    rubric: [
      { id: 'r1', label: 'Trình bày đúng 3 tầng Analytical, Operative và Collaborative CRM', keywords: ['analytical', 'operative', 'collaborative'] },
      { id: 'r2', label: 'Nêu đủ 5 bước triển khai & nhấn mạnh bước Thiết kế tích hợp tốn nhiều thời gian nhất', keywords: ['thiết kế', 'tích hợp', 'nhiều thời gian nhất', 'kiểm thử', 'đào tạo'] },
      { id: 'r3', label: 'Nêu đúng 3 nhóm người dùng (Quản trị, Nhà quản lý, Nhân viên)', keywords: ['quản trị', 'nhà quản lý', 'nhân viên', 'phân quyền'] },
    ],
  },
  {
    id: 'e3-3',
    chapter: 3,
    sectionId: 'c3-3',
    title: 'Cấu trúc, 5 thành phần, Lợi ích và 5 bước triển khai SCM',
    prompt:
      'Trình bày cấu trúc tối thiểu, 5 thành phần cơ bản, lợi ích (Tăng/Giảm) và 5 bước triển khai của Hệ thống Quản lý chuỗi cung ứng (SCM).',
    modelAnswer: [
      'Cấu trúc tối thiểu (3 yếu tố): Nhà cung cấp (đầu vào) → Đơn vị sản xuất (tạo thành phẩm) → Khách hàng (người sử dụng).',
      '5 thành phần cơ bản: Sản xuất, Vận chuyển, Tồn kho, Định vị, Thông tin (cơ sở ra quyết định).',
      'Lợi ích:',
      '• Tăng: tốc độ đáp ứng đơn hàng, hiệu quả giao hàng, doanh thu, chất lượng dịch vụ.',
      '• Giảm: lưu kho, thời gian đặt hàng, hàng hỏng, chi phí điều hành chung.',
      '5 bước triển khai SCM: (1) Kế hoạch → (2) Nguồn cung cấp → (3) Sản xuất → (4) Giao nhận (hậu cần) → (5) Hoàn lại (xử lý hàng lỗi/trả về).',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng cấu trúc 3 yếu tố và 5 thành phần cơ bản của SCM', keywords: ['nhà cung cấp', 'vận chuyển', 'tồn kho', 'định vị', 'thông tin'] },
      { id: 'r2', label: 'Phân tách rõ lợi ích Tăng và lợi ích Giảm', keywords: ['tăng', 'giảm', 'lưu kho', 'hàng hỏng'] },
      { id: 'r3', label: 'Nêu đúng đủ 5 bước triển khai SCM (có bước Hoàn lại)', keywords: ['kế hoạch', 'nguồn cung cấp', 'sản xuất', 'giao nhận', 'hoàn lại'] },
    ],
  },
  {
    id: 'e3-4',
    chapter: 3,
    sectionId: 'c3-4',
    title: 'Ý nghĩa E-R-P và 4 giai đoạn phát triển từ MRP đến ERP II',
    prompt:
      'Giải thích ý nghĩa 3 chữ cái E – R – P trong ERP và trình bày 4 giai đoạn phát triển từ MRP (1970) đến ERP II (2000).',
    modelAnswer: [
      'Ý nghĩa E – R – P:',
      '• Enterprise: Tích hợp toàn bộ phòng ban vào 1 hệ thống duy nhất.',
      '• Resource: Biến nguồn lực thành tài nguyên dùng chung qua chuẩn hóa dữ liệu.',
      '• Planning: Tính toán, dự báo cung ứng, giảm tồn kho đọng vốn và sai sót.',
      '4 giai đoạn phát triển:',
      '1. MRP (1970): Chỉ điều khiển dòng vật chất, chưa điều khiển SX.',
      '2. MRP II (1980): Điều khiển và tích hợp SX nhưng chưa nối với tài chính/nhân sự/tiếp thị.',
      '3. ERP (1990): Tích hợp đa chức năng nội bộ (chưa tích hợp SCM/CRM).',
      '4. ERP II (2000): Tối ưu cả nội bộ lẫn bên ngoài, tích hợp SCM, CRM qua Internet.',
    ],
    rubric: [
      { id: 'r1', label: 'Giải thích đúng cả 3 chữ Enterprise, Resource, Planning', keywords: ['enterprise', 'resource', 'planning'] },
      { id: 'r2', label: 'Trình bày đúng 4 mốc 1970 (MRP), 1980 (MRP II), 1990 (ERP), 2000 (ERP II) và điểm khác biệt', keywords: ['1970', '1980', '1990', '2000', 'erp ii'] },
    ],
  },
  {
    id: 'e3-5',
    chapter: 3,
    sectionId: 'c3-4',
    title: 'Đặc điểm, Vai trò, Thách thức và Quy trình Bán hàng của ERP',
    prompt:
      'Trình bày 4 đặc điểm, 5 vai trò chính, thách thức triển khai và Quy trình Phân phối & Bán hàng trong hệ thống ERP.',
    modelAnswer: [
      '4 đặc điểm của ERP: (1) Tính phân hệ và tích hợp; (2) CSDL quản lý tập trung, không trùng lặp; (3) Hoạch định toàn bộ 3 nguồn lực (tài chính, nhân lực, vật lực); (4) Ghi nhận và xử lý tuần tự theo quy trình nghiệp vụ.',
      '5 vai trò chính: Tích hợp thông tin tài chính; Tích hợp đơn đặt hàng; Chuẩn hóa & tăng hiệu quả SX; Giảm lượng hàng tồn kho; Chuẩn hóa thông tin nhân sự.',
      'Thách thức: Chi phí đầu tư, thời gian và công sức lớn; phải thay đổi văn hóa và phương thức hoạt động; phức tạp khi thay thế nếu lạc hậu.',
      'Quy trình Phân phối & Bán hàng trong ERP: Nhập đơn hàng (kiểm tra hạn mức công nợ) → Giữ hàng → Xuất kho & Giao hàng → Tạo hóa đơn tự động & Thu tiền (Kế toán phải thu) → Đối chiếu ngân hàng & Hạch toán sổ cái.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đủ 4 đặc điểm của ERP', keywords: ['phân hệ', 'tập trung', '3 nguồn lực', 'tuần tự'] },
      { id: 'r2', label: 'Nêu đủ 5 vai trò chính và các thách thức triển khai', keywords: ['tài chính', 'đơn đặt hàng', 'tồn kho', 'văn hóa'] },
      { id: 'r3', label: 'Trình bày đúng trình tự Quy trình Phân phối & Bán hàng trong ERP', keywords: ['hạn mức công nợ', 'giữ hàng', 'xuất kho', 'hóa đơn', 'sổ cái'] },
    ],
  },

  // ==================== CHƯƠNG 4 (3 câu) ====================
  {
    id: 'e4-1',
    chapter: 4,
    sectionId: 'c4-1',
    title: 'Phân biệt EC và EB, 3 mô hình TMĐT & Ma trận 9 loại hình B/C/G',
    prompt:
      'Phân biệt Thương mại điện tử (EC) và Kinh doanh điện tử (EB). Trình bày 3 mô hình kinh doanh TMĐT tiêu biểu, ma trận 9 loại hình TMĐT và sự gắn kết với SCM, CRM, ERP.',
    modelAnswer: [
      '• Thương mại điện tử (EC): Hoạt động giao dịch của doanh nghiệp với bên ngoài qua Internet (TMĐT bên mua & bên bán).',
      '• Kinh doanh điện tử (EB): Khái niệm rộng hơn EC, bao trùm toàn bộ chuỗi giá trị (mua bán trực tuyến, SCM, xử lý đơn hàng, dịch vụ KH, cộng tác đối tác, giao dịch nội bộ) dùng Web, Internet, Intranet và Extranet.',
      '• 3 mô hình kinh doanh tiêu biểu: Nhà bán lẻ trực tuyến (thuần online), Clicks-and-bricks (kết hợp online & cửa hàng truyền thống), E-auction (đấu giá trực tuyến).',
      '• 9 loại hình TMĐT từ ma trận 3 chủ thể B – C – G: B2B, B2C, B2G, C2B, C2C, C2G, G2B, G2C, G2G.',
      '• Gắn kết HTTT: B2B gắn với SCM; B2C gắn với CRM; nội bộ doanh nghiệp gắn với ERP.',
    ],
    rubric: [
      { id: 'r1', label: 'Phân biệt rõ EC và EB (EB rộng hơn, có Intranet/Extranet)', keywords: ['rộng hơn', 'intranet', 'extranet', 'chuỗi giá trị'] },
      { id: 'r2', label: 'Nêu đủ 3 mô hình (bán lẻ trực tuyến, Clicks-and-bricks, E-auction)', keywords: ['clicks-and-bricks', 'e-auction', 'đấu giá'] },
      { id: 'r3', label: 'Liệt kê đủ 9 mô hình B/C/G và nêu đúng liên kết B2B–SCM, B2C–CRM, Nội bộ–ERP', keywords: ['b2b', 'b2c', 'g2g', 'scm', 'crm', 'erp'] },
    ],
  },
  {
    id: 'e4-2',
    chapter: 4,
    sectionId: 'c4-2',
    title: '6 yêu cầu bảo mật cốt lõi trong kinh doanh điện tử',
    prompt:
      'Trình bày và giải thích ngắn gọn 6 yêu cầu bảo mật cốt lõi trong kinh doanh điện tử.',
    modelAnswer: [
      '1. Tính riêng tư và bảo mật: Chỉ người có thẩm quyền mới được truy cập.',
      '2. Tính xác thực: Xác minh đúng chủ thể tham gia giao dịch.',
      '3. Tính toàn vẹn dữ liệu: Thông tin nhận được giống hệt thông tin gửi đi.',
      '4. Tính không phủ nhận: Có bằng chứng không thể chối bỏ giao dịch đã thực hiện.',
      '5. Kiểm soát truy cập: Bảo vệ mạng nội bộ khỏi truy cập trái phép.',
      '6. Tính sẵn sàng: Hệ thống luôn đáp ứng kịp thời khi cần.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng Tính riêng tư, Tính xác thực, Tính toàn vẹn dữ liệu', keywords: ['riêng tư', 'xác thực', 'toàn vẹn'] },
      { id: 'r2', label: 'Nêu đúng Tính không phủ nhận, Kiểm soát truy cập, Tính sẵn sàng', keywords: ['không phủ nhận', 'kiểm soát truy cập', 'sẵn sàng'] },
    ],
  },
  {
    id: 'e4-3',
    chapter: 4,
    sectionId: 'c4-2',
    title: '4 nhóm giải pháp bảo mật (Firewall, IDS, Mã hóa, Chứng chỉ & Chữ ký điện tử)',
    prompt:
      'Trình bày 4 nhóm giải pháp bảo mật trong kinh doanh điện tử. Phân biệt rõ Chứng chỉ điện tử và Chữ ký điện tử.',
    modelAnswer: [
      '1. Bảo vệ truy cập & toàn vẹn: Phần mềm diệt virus, Tường lửa (Firewall), Hệ thống dò tìm xâm nhập (IDS – đặt "điểm nóng"/bẫy).',
      '2. Mã hóa: Chuyển đổi văn bản thành mã không đọc được và giải mã bằng khóa định danh riêng.',
      '3. Chứng chỉ điện tử: Nhận dạng chủ sở hữu tài liệu, có thể thay thế tên đăng nhập và mật khẩu.',
      '4. Chữ ký điện tử: Đảm bảo nếu văn bản bị chỉnh sửa sẽ bị phát hiện ngay lập tức.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng nhóm Bảo vệ truy cập (Virus, Firewall, IDS đặt điểm nóng/bẫy) và Mã hóa', keywords: ['firewall', 'ids', 'mã hóa'] },
      { id: 'r2', label: 'Phân biệt chính xác Chứng chỉ điện tử (nhận dạng, thay thế user/pass) vs Chữ ký điện tử (phát hiện chỉnh sửa)', keywords: ['chứng chỉ điện tử', 'chữ ký điện tử', 'chỉnh sửa'] },
    ],
  },

  // ==================== CHƯƠNG 5 (4 câu) ====================
  {
    id: 'e5-1',
    chapter: 5,
    sectionId: 'c5-1',
    title: '5 công đoạn xây dựng HTTT và 6 tiêu chí đánh giá HTTT hiệu quả',
    prompt:
      'Trình bày 5 công đoạn trong quy trình xây dựng HTTT (nêu rõ 5 khía cạnh nghiên cứu tính khả thi) và 6 tiêu chí đánh giá một HTTT hiệu quả.',
    modelAnswer: [
      '5 công đoạn xây dựng HTTT:',
      '1. Khảo sát: Hoạch định HTTT, xác định lý do, phạm vi, ước lượng thời gian/nguồn lực và nghiên cứu 5 tính khả thi (kỹ thuật, kinh tế, thời gian, pháp lý, hoạt động).',
      '2. Phân tích: Tìm hiểu nhu cầu người dùng, xác định đầu vào – xử lý – đầu ra; mô hình hóa dữ liệu (quan niệm) và xử lý (logic).',
      '3. Thiết kế: Đặc tả chi tiết phần cứng, phần mềm, nhân lực, dữ liệu và sản phẩm thông tin.',
      '4. Cài đặt: Mua/phát triển phần cứng – phần mềm, kiểm thử, huấn luyện nhân lực và chuyển đổi sang hệ thống mới.',
      '5. Vận hành & bảo trì: Đưa vào sử dụng ổn định và nâng cấp.',
      '6 tiêu chí đánh giá HTTT hiệu quả: Đạt mục tiêu thiết kế; chi phí vận hành chấp nhận được; tin cậy/đạt chuẩn; thông tin đầu ra có giá trị; dễ học – dễ nhớ – dễ sử dụng; mềm dẻo, dễ bảo trì.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đủ 5 công đoạn theo đúng thứ tự (Khảo sát → Phân tích → Thiết kế → Cài đặt → Vận hành & bảo trì)', keywords: ['khảo sát', 'phân tích', 'thiết kế', 'cài đặt', 'bảo trì'] },
      { id: 'r2', label: 'Nêu đủ 5 tính khả thi (kỹ thuật, kinh tế, thời gian, pháp lý, hoạt động)', keywords: ['kỹ thuật', 'kinh tế', 'pháp lý', 'hoạt động'] },
      { id: 'r3', label: 'Nêu đủ 6 tiêu chí đánh giá HTTT hiệu quả', keywords: ['mục tiêu', 'chi phí', 'tin cậy', 'dễ sử dụng', 'mềm dẻo'] },
    ],
  },
  {
    id: 'e5-2',
    chapter: 5,
    sectionId: 'c5-2',
    title: 'Sơ đồ phân cấp chức năng (BFD/DFB): Khái niệm, ký pháp và nguyên tắc',
    prompt:
      'Trình bày khái niệm, ký pháp và các nguyên tắc xây dựng Sơ đồ phân cấp chức năng (BFD).',
    modelAnswer: [
      '• Khái niệm: Công cụ phân rã có thứ bậc (từ trên xuống) các chức năng nghiệp vụ mức cao thành chức năng chi tiết (cây chức năng) để xác định hệ thống LÀM GÌ (không nêu làm như thế nào).',
      '• Ký pháp: Hình chữ nhật ghi nhãn (Động từ + bổ ngữ) nối với nhau bằng đoạn thẳng phân cấp cha – con (KHÔNG có mũi tên).',
      '• Nguyên tắc xây dựng: Cùng lĩnh vực đặt chung 1 chức năng cha; tổng các chức năng con đảm bảo thực hiện được chức năng cha; chức năng lá chỉ có 1 nhiệm vụ rõ ràng; không chia quá nhiều mức; bố trí cân đối.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng bản chất phân rã từ trên xuống xác định hệ thống LÀM GÌ', keywords: ['phân rã', 'làm gì'] },
      { id: 'r2', label: 'Nêu đúng ký pháp (Hình chữ nhật, Động từ + bổ ngữ, đoạn thẳng không mũi tên)', keywords: ['hình chữ nhật', 'động từ', 'đoạn thẳng'] },
      { id: 'r3', label: 'Nêu được các nguyên tắc xây dựng BFD', keywords: ['chức năng cha', 'chức năng con', 'chức năng lá', 'cân đối'] },
    ],
  },
  {
    id: 'e5-3',
    chapter: 5,
    sectionId: 'c5-3',
    title: 'Sơ đồ luồng dữ liệu (DFD): 5 thành phần, Luật cấm và 3 mức phân rã',
    prompt:
      'Trình bày 5 thành phần của DFD (ký hiệu & quy tắc đặt nhãn), các quy tắc vẽ bắt buộc (luật cấm) và 3 mức phân rã của DFD.',
    modelAnswer: [
      '5 thành phần DFD:',
      '1. Chức năng / Tiến trình: Hình tròn (hoặc HCN bo góc) — Động từ (+ bổ ngữ).',
      '2. Luồng dữ liệu: Mũi tên có hướng — Danh từ (+ tính từ).',
      '3. Kho dữ liệu: HCN hở 2 đầu (hoặc 1 đầu) — Danh từ (+ tính từ).',
      '4. Tác nhân ngoài: Hình chữ nhật kín — Danh từ.',
      '5. Tác nhân trong: Hình chữ nhật hở 1 phía — Động từ (+ bổ ngữ).',
      'Quy tắc bắt buộc (Luật cấm): Mỗi chức năng và kho phải có đủ luồng vào/ra; KHÔNG nối trực tiếp giữa 2 kho dữ liệu, giữa 2 tác nhân ngoài, hoặc giữa tác nhân ngoài với kho dữ liệu (mọi trao đổi đều phải qua chức năng xử lý).',
      '3 mức phân rã: (1) Mức ngữ cảnh (1 chức năng 0 duy nhất nối tác nhân ngoài, KHÔNG kho); (2) Mức đỉnh (phân rã chức năng chính, bảo toàn tác nhân & luồng biên, xuất hiện kho); (3) Mức dưới đỉnh/sơ cấp (chi tiết hóa từng chức năng đến mức tính toán/giao dịch đơn).',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đủ 5 thành phần, đúng ký hiệu và đúng quy tắc Danh từ / Động từ', keywords: ['hình tròn', 'mũi tên', 'kho dữ liệu', 'tác nhân ngoài', 'tác nhân trong', 'động từ', 'danh từ'] },
      { id: 'r2', label: 'Nêu đúng 3 đường CẤM nối trực tiếp và nguyên tắc đủ luồng vào/ra', keywords: ['không nối trực tiếp', 'luồng vào', 'luồng ra'] },
      { id: 'r3', label: 'Phân biệt rõ 3 mức: Ngữ cảnh, Đỉnh và Dưới đỉnh', keywords: ['ngữ cảnh', 'mức đỉnh', 'dưới đỉnh', 'bảo toàn'] },
    ],
  },
  {
    id: 'e5-4',
    chapter: 5,
    sectionId: 'c5-4',
    title: 'Sơ đồ luồng thông tin (IFD): Mục tiêu, ký pháp và quy tắc lập bảng',
    prompt:
      'Trình bày mục tiêu, các ký pháp chính và quy tắc lập Sơ đồ luồng thông tin (IFD).',
    modelAnswer: [
      '• Mục tiêu: Mô tả HTTT theo cách thức ĐỘNG (sự di chuyển của tài liệu, xử lý và lưu trữ theo thời gian).',
      '• Ký pháp chính: Xử lý (thủ công, giao tác người – máy, tin học hóa hoàn toàn), Kho dữ liệu (thủ công, tin học hóa), Dòng thông tin, Điều khiển và Tài liệu.',
      '• Quy tắc lập sơ đồ: Xác định các tác nhân → Xác định tài liệu → Xác định các thời điểm di chuyển tài liệu → Lập bảng sơ đồ (Cột là tác nhân, Dòng là thời điểm).',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng mục tiêu mô tả HTTT động theo thời gian', keywords: ['động', 'thời gian', 'tài liệu'] },
      { id: 'r2', label: 'Nêu đúng ký pháp Xử lý (3 loại) và Kho dữ liệu (2 loại)', keywords: ['thủ công', 'người – máy', 'tin học hóa'] },
      { id: 'r3', label: 'Nêu đúng quy tắc bảng: Cột là tác nhân, Dòng là thời điểm', keywords: ['cột', 'tác nhân', 'dòng', 'thời điểm'] },
    ],
  },

  // ==================== CHƯƠNG 6 (3 câu) ====================
  {
    id: 'e6-1',
    chapter: 6,
    sectionId: 'c6-1',
    title: '3 bộ phận nghiệp vụ trong Hệ thống Quản lý Vật tư (Công ty XYZ)',
    prompt:
      'Trong bài toán Hệ thống Quản lý Vật tư tại Công ty XYZ, trình bày nhiệm vụ cụ thể của 3 bộ phận đảm nhiệm nghiệp vụ chính.',
    modelAnswer: [
      '1. Bộ phận vật tư (BPVT): Lập kế hoạch cung ứng, tìm và đánh giá nhà cung cấp (NCC)/khách hàng, thực hiện mua và bán hàng.',
      '2. Bộ phận kho: Quản lý số lượng vật tư, tình hình nhập – xuất và báo cáo tồn kho.',
      '3. Kế toán nguyên vật liệu: Theo dõi nhập – xuất theo các hình thức thanh toán (tiền mặt, chuyển khoản, trả chậm), quản lý tồn kho (số lượng & vốn), in báo cáo và thẻ kho.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đúng nhiệm vụ Bộ phận vật tư (BPVT)', keywords: ['vật tư', 'cung ứng', 'đánh giá', 'mua'] },
      { id: 'r2', label: 'Nêu đúng nhiệm vụ Bộ phận kho', keywords: ['kho', 'số lượng', 'nhập', 'xuất', 'tồn kho'] },
      { id: 'r3', label: 'Nêu đúng nhiệm vụ Kế toán nguyên vật liệu', keywords: ['kế toán', 'thanh toán', 'vốn', 'thẻ kho'] },
    ],
  },
  {
    id: 'e6-2',
    chapter: 6,
    sectionId: 'c6-2',
    title: '3 nhóm hoạt động nghiệp vụ & 11 hồ sơ dữ liệu tại Công ty XYZ',
    prompt:
      'Mô tả 3 nhóm hoạt động nghiệp vụ chính (Mua NVL, Xuất NVL cho SX & Xuất bán, Báo cáo cuối kỳ) và liệt kê 11 hồ sơ dữ liệu thu thập của Công ty XYZ.',
    modelAnswer: [
      '• A. Mua NVL về nhập kho: BPVT đánh giá NCC → ký hợp đồng → lập đơn mua → NCC giao hàng → BPVT báo kho → Thủ kho kiểm số lượng, BPVT kiểm chất lượng → Thủ kho viết phiếu nhập kho, ghi thẻ kho, chuyển kế toán → Kế toán thanh toán ngay (tiền mặt/CK) hoặc theo dõi công nợ NCC.',
      '• B. Xuất NVL: (1) Xuất cho SX: BP SX báo nhu cầu → BPVT → Thủ kho xuất, viết phiếu xuất chuyển kế toán. (2) Xuất bán: KH đặt mua → BPVT lập đơn đề nghị xuất bán → Thủ kho xuất, ghi thẻ kho → Kế toán viết hóa đơn → KH thanh toán (tiền mặt viết phiếu thu; chuyển khoản VNĐ/ngoại tệ quy đổi tỷ giá thực tế; hoặc ghi nợ).',
      '• C. Báo cáo tổng kết cuối kỳ: Thủ kho kiểm kê số lượng, BPVT kiểm tra chất lượng, Kế toán đánh giá lại giá trị vật tư và báo cáo hàng hóa, công nợ khi lãnh đạo yêu cầu.',
      '• 11 hồ sơ dữ liệu: (1) Đơn đặt hàng, (2) Phiếu nhập kho, (3) Phiếu xuất kho, (4) Phiếu thu, (5) Phiếu chi, (6) Thẻ kho, (7) Hóa đơn thanh toán, (8) Phiếu đánh giá NCC, (9) Hợp đồng kinh tế, (10) Đơn đề nghị xuất bán, (11) Báo cáo.',
    ],
    rubric: [
      { id: 'r1', label: 'Mô tả đúng quy trình Mua NVL (Thủ kho kiểm SL, BPVT kiểm CL)', keywords: ['thủ kho', 'số lượng', 'chất lượng', 'phiếu nhập kho', 'công nợ'] },
      { id: 'r2', label: 'Mô tả đúng Xuất SX, Xuất bán (3 hình thức thanh toán) & Báo cáo cuối kỳ', keywords: ['xuất bán', 'tỷ giá', 'kiểm kê', 'giá trị vật tư'] },
      { id: 'r3', label: 'Liệt kê đủ 11 hồ sơ dữ liệu thu thập', keywords: ['đơn đặt hàng', 'phiếu xuất kho', 'phiếu thu', 'phiếu chi', 'thẻ kho', 'hợp đồng'] },
    ],
  },
  {
    id: 'e6-3',
    chapter: 6,
    sectionId: 'c6-3',
    title: 'Hạn chế quản lý thủ công & Giải pháp tin học hóa tại Công ty XYZ',
    prompt:
      'Phân tích các hạn chế của hệ thống quản lý vật tư thủ công hiện tại ở Công ty XYZ và nêu lợi ích của giải pháp tin học hóa cho 3 bộ phận.',
    modelAnswer: [
      'Hạn chế hiện tại (thủ công trên giấy tờ):',
      '• Khó tìm kiếm thông tin khách hàng / nhà cung cấp.',
      '• Kế toán khó sửa sai do chứng từ giấy không được tẩy xóa.',
      '• Khó quản lý các đơn vị phân tán.',
      '• Khó tổng kết báo cáo kịp thời cho lãnh đạo.',
      'Giải pháp tin học hóa (HTQL Vật tư):',
      '• Bộ phận vật tư: Quản lý dễ dàng NVL / NCC / Khách hàng.',
      '• Bộ phận kho: Kiểm soát chính xác số lượng – chủng loại.',
      '• Bộ phận kế toán: Thu thập và xử lý dữ liệu nhanh chóng.',
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đủ 4 hạn chế của quản lý thủ công (tìm kiếm, không được tẩy xóa, phân tán, báo cáo chậm)', keywords: ['tìm kiếm', 'tẩy xóa', 'phân tán', 'báo cáo'] },
      { id: 'r2', label: 'Nêu đúng giải pháp tin học hóa cho cả 3 bộ phận (BPVT, Kho, Kế toán)', keywords: ['vật tư', 'kho', 'chủng loại', 'kế toán'] },
    ],
  },
];
