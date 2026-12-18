import { MfepProblem, RiskProblem, UncertaintyProblem } from '../../types';

export const PRESET_RISK_PROBLEMS: RiskProblem[] = [
  {
    id: 'pdf-risk-1',
    title: 'Bài 1 (Chuẩn thi PDF): Mở rộng chi nhánh (TP.HCM / Cần Thơ)',
    isFromPdf: true,
    scenario:
      'Giám đốc doanh nghiệp X cần quyết định nên mở rộng chi nhánh ở TP.HCM, ở Cần Thơ, hay không làm gì cả. Nếu thị trường tốt, mở ở TP.HCM lãi 500 triệu đồng, ở Cần Thơ lãi 300 triệu đồng. Nếu thị trường xấu, mở ở TP.HCM lỗ 200 triệu đồng, ở Cần Thơ lỗ 100 triệu đồng. Xác suất xảy ra thị trường tốt và xấu như nhau (bằng 0,5). Một công ty tư vấn đề nghị bán thông tin về thị trường với giá 150 triệu đồng.',
    problemStatement: 'Có nên đầu tư xây dựng thêm chi nhánh mới cho doanh nghiệp hay không?',
    unit: 'triệu đồng',
    alternatives: ['Xây chi nhánh ở TP.HCM', 'Xây chi nhánh ở Cần Thơ', 'Không làm gì cả'],
    states: ['Thị trường tốt', 'Thị trường xấu'],
    probabilities: [0.5, 0.5],
    payoffs: [
      [500, -200],
      [300, -100],
      [0, 0],
    ],
    infoPrice: 150,
    infoPrompt:
      'Công ty tư vấn đề nghị bán thông tin thị trường giá 150 triệu đồng: Có nên mua không? Giá đó đắt hay rẻ? Giá mua bao nhiêu là hợp lý?',
  },
  {
    id: 'pdf-risk-2',
    title: 'Bài 2 (Chuẩn thi PDF): Đầu tư xây dựng Bệnh viện (Lớn / Nhỏ)',
    isFromPdf: true,
    scenario:
      'Nhà đầu tư cân nhắc 2 phương án: xây dựng Bệnh viện lớn hoặc Bệnh viện nhỏ. Nếu dân số tăng, BV lớn lãi 150.000 USD, BV nhỏ lãi 60.000 USD. Nếu dân số không tăng, BV lớn lỗ 85.000 USD, BV nhỏ lỗ 45.000 USD. Xác suất dân số tăng và không tăng đều bằng 0,5. (Lưu ý: Giữ đúng dữ liệu 2 phương án từ file ôn; nếu đề thi có thêm "Không làm gì" thì bổ sung hàng i = 3).',
    problemStatement: 'Nên xây dựng bệnh viện quy mô lớn hay bệnh viện quy mô nhỏ?',
    unit: 'USD',
    alternatives: ['Xây dựng BV lớn', 'Xây dựng BV nhỏ'],
    states: ['Dân số tăng', 'Dân số không tăng'],
    probabilities: [0.5, 0.5],
    payoffs: [
      [150000, -85000],
      [60000, -45000],
    ],
    infoPrice: 25000,
    infoPrompt:
      '(Mở rộng tự luyện EVPI) Giả sử đơn vị khảo sát chào bán thông tin dự báo dân số giá 25.000 USD — có nên mua không?',
  },
];

export const PRESET_MFEP_PROBLEMS: MfepProblem[] = [
  {
    id: 'pdf-mfep-3',
    title: 'Bài 3 (Chuẩn thi PDF): Lựa chọn HTTT cho Doanh nghiệp X (CRM, SCM, ERP)',
    isFromPdf: true,
    scenario:
      'Doanh nghiệp X cân nhắc triển khai 1 trong 3 hệ thống thông tin là CRM, SCM hoặc ERP. Thứ tự mức độ quan trọng của các tiêu chí: Giá thành đầu tư (0,4) > Lợi nhuận mỗi năm (0,3) > Thời gian hoàn thành (0,2) > Khả năng chuyển đổi (0,1). Áp dụng quy tắc số nhỏ chia số lớn cho các yếu tố định lượng để 0 < FEij ≤ 1.',
    problemStatement:
      'Nên chọn xây dựng hệ thống thông tin nào (CRM, SCM hay ERP) phù hợp nhất với các tiêu chí của doanh nghiệp?',
    alternatives: ['CRM', 'SCM', 'ERP'],
    criteria: [
      {
        name: 'Giá thành đầu tư',
        type: 'cost',
        requirement: 20000,
        unit: 'USD',
        weight: 0.4,
        rawValues: [22000, 28000, 50000],
        feValues: [0.91, 0.71, 0.4],
      },
      {
        name: 'Lợi nhuận mỗi năm',
        type: 'benefit',
        requirement: 7500,
        unit: 'USD',
        weight: 0.3,
        rawValues: [4500, 4800, 7000],
        feValues: [0.6, 0.64, 0.93],
      },
      {
        name: 'Thời gian hoàn thành',
        type: 'time',
        requirement: 3,
        unit: 'tháng',
        weight: 0.2,
        rawValues: [5, 8, 12],
        feValues: [0.6, 0.375, 0.25],
      },
      {
        name: 'Khả năng chuyển đổi',
        type: 'qualitative',
        weight: 0.1,
        feValues: [0.9, 0.8, 0.7],
      },
    ],
  },
];

export const PRESET_UNCERTAINTY_PROBLEMS: UncertaintyProblem[] = [
  {
    id: 'unc-preset-1',
    title: 'Bài tập luyện 5 tiêu chuẩn: Mở rộng chi nhánh (Chưa biết xác suất)',
    scenario:
      'Dựa trên bảng ước lượng lợi nhuận của Bài 1 nhưng giả sử Giám đốc CHƯA BIẾT xác suất thị trường tốt/xấu. Hãy áp dụng 5 mô hình trong điều kiện không chắc chắn: Maximax, Maximin, Đồng đều ngẫu nhiên, Hurwicz (α = 0,7) và Minimax tiếc nuối.',
    unit: 'triệu đồng',
    alpha: 0.7,
    alternatives: ['Xây chi nhánh TP.HCM', 'Xây chi nhánh Cần Thơ', 'Không làm gì cả'],
    states: ['Thị trường tốt', 'Thị trường xấu'],
    payoffs: [
      [500, -200],
      [300, -100],
      [0, 0],
    ],
  },
  {
    id: 'unc-preset-2',
    title: 'Bài tập luyện 5 tiêu chuẩn: Đầu tư kho vận 3 trạng thái',
    scenario:
      'Công ty logistics cân nhắc 3 phương án đầu tư kho hàng với 3 trạng thái nhu cầu (Cao, Trung bình, Thấp) chưa biết xác suất. Cho hệ số lạc quan Hurwicz α = 0,6.',
    unit: 'triệu đồng',
    alpha: 0.6,
    alternatives: ['Thuê kho lớn', 'Thuê kho vừa', 'Thuê kho nhỏ'],
    states: ['Nhu cầu cao', 'Nhu cầu trung bình', 'Nhu cầu thấp'],
    payoffs: [
      [800, 300, -300],
      [500, 350, -100],
      [250, 200, 100],
    ],
  },
];
