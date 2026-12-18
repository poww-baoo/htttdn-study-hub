import { MfepProblem, RiskProblem, UncertaintyProblem } from '../types';
import { computeMfepFe, roundNum } from './dssCalculator';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

export function generateRandomRiskProblem(): RiskProblem {
  const templates = [
    {
      title: 'Đầu tư mở rộng nhà máy sản xuất (Đề ngẫu nhiên)',
      problemStatement: 'Doanh nghiệp nên xây nhà máy quy mô lớn, quy mô vừa hay không đầu tư?',
      unit: 'triệu đồng',
      alternatives: ['Xây nhà máy lớn', 'Xây nhà máy vừa', 'Không làm gì cả'],
      states: ['Nhu cầu cao', 'Nhu cầu thấp'],
    },
    {
      title: 'Phát triển chuỗi cửa hàng bán lẻ (Đề ngẫu nhiên)',
      problemStatement: 'Công ty nên mở cửa hàng tại Hà Nội, Đà Nẵng hay giữ nguyên hiện trạng?',
      unit: 'triệu đồng',
      alternatives: ['Mở chi nhánh Hà Nội', 'Mở chi nhánh Đà Nẵng', 'Không làm gì cả'],
      states: ['Thị trường thuận lợi', 'Thị trường suy giảm'],
    },
    {
      title: 'Triển khai dây chuyền đóng gói tự động (Đề ngẫu nhiên)',
      problemStatement: 'Ban giám đốc nên mua dây chuyền tự động hoàn toàn, bán tự động hay giữ nguyên thủ công?',
      unit: 'triệu đồng',
      alternatives: ['Dây chuyền tự động', 'Dây chuyền bán tự động', 'Không đầu tư'],
      states: ['Đơn hàng tăng mạnh', 'Đơn hàng giảm'],
    },
  ];

  const tpl = pick(templates);
  const p1 = pick([0.4, 0.5, 0.6, 0.7]);
  const p2 = roundNum(1 - p1, 2);

  const bigWin = randInt(4, 9) * 100;
  const bigLose = -randInt(2, 4) * 100;
  const smallWin = Math.max(150, bigWin - randInt(15, 30) * 10);
  const smallLose = -randInt(5, 15) * 10;

  // Estimate reasonable EVPI to generate a realistic consulting fee
  const emv1 = p1 * bigWin + p2 * bigLose;
  const emv2 = p1 * smallWin + p2 * smallLose;
  const maxEmv = Math.max(emv1, emv2, 0);
  const evwpi = p1 * Math.max(bigWin, smallWin, 0) + p2 * 0;
  const evpi = Math.max(10, Math.round(evwpi - maxEmv));
  const delta = pick([-40, -20, 30, 50, 70]);
  const infoPrice = Math.max(20, Math.round((evpi + delta) / 10) * 10);

  return {
    id: `risk-gen-${Date.now()}`,
    title: tpl.title,
    scenario: `Doanh nghiệp xem xét 3 phương án: ${tpl.alternatives.join(', ')}. Nếu ${tpl.states[0].toLowerCase()} (xác suất ${p1}), ${tpl.alternatives[0]} lãi ${bigWin} ${tpl.unit}, ${tpl.alternatives[1]} lãi ${smallWin} ${tpl.unit}. Nếu ${tpl.states[1].toLowerCase()} (xác suất ${p2}), ${tpl.alternatives[0]} lỗ ${Math.abs(bigLose)} ${tpl.unit}, ${tpl.alternatives[1]} lỗ ${Math.abs(smallLose)} ${tpl.unit}. Một đơn vị tư vấn chào bán thông tin dự báo thị trường với giá ${infoPrice} ${tpl.unit}.`,
    problemStatement: tpl.problemStatement,
    unit: tpl.unit,
    alternatives: tpl.alternatives,
    states: tpl.states,
    probabilities: [p1, p2],
    payoffs: [
      [bigWin, bigLose],
      [smallWin, smallLose],
      [0, 0],
    ],
    infoPrice,
    infoPrompt: `Đơn vị tư vấn chào bán thông tin thị trường với giá ${infoPrice} ${tpl.unit}: Có nên mua không? Đắt hay rẻ? Giá bao nhiêu là hợp lý?`,
  };
}

export function generateRandomMfepProblem(): MfepProblem {
  const weightSets = [
    [0.4, 0.3, 0.2, 0.1],
    [0.35, 0.3, 0.2, 0.15],
    [0.4, 0.25, 0.2, 0.15],
  ];
  const weights = pick(weightSets);

  const reqCost = pick([20000, 25000, 30000]);
  const costs = [
    reqCost + randInt(2, 6) * 1000,
    reqCost + randInt(7, 15) * 1000,
    reqCost + randInt(18, 30) * 1000,
  ];

  const reqProfit = pick([8000, 9000, 10000]);
  const profits = [
    reqProfit - randInt(25, 40) * 100,
    reqProfit - randInt(15, 24) * 100,
    reqProfit - randInt(4, 12) * 100,
  ];

  const reqTime = pick([3, 4]);
  const times = [reqTime + randInt(1, 2), reqTime + randInt(3, 5), reqTime + randInt(6, 9)];

  const qualScores = [
    pick([0.85, 0.9]),
    pick([0.75, 0.8]),
    pick([0.65, 0.7]),
  ];

  const alternatives = ['Gói giải pháp A (CRM)', 'Gói giải pháp B (SCM)', 'Gói giải pháp C (ERP)'];

  return {
    id: `mfep-gen-${Date.now()}`,
    title: 'Lựa chọn phần mềm quản trị doanh nghiệp (Đề ngẫu nhiên)',
    scenario: `Doanh nghiệp cần chọn 1 trong 3 gói giải pháp HTTT theo thứ tự ưu tiên: Giá thành đầu tư (${weights[0]}) > Lợi nhuận mỗi năm (${weights[1]}) > Thời gian hoàn thành (${weights[2]}) > Khả năng chuyển đổi (${weights[3]}). Áp dụng quy tắc số nhỏ chia số lớn cho 3 tiêu chí định lượng.`,
    problemStatement: 'Nên lựa chọn gói giải pháp hệ thống thông tin nào phù hợp nhất với các tiêu chí của doanh nghiệp?',
    alternatives,
    criteria: [
      {
        name: 'Giá thành đầu tư',
        type: 'cost',
        requirement: reqCost,
        unit: 'USD',
        weight: weights[0],
        rawValues: costs,
        feValues: costs.map((v) => computeMfepFe(reqCost, v)),
      },
      {
        name: 'Lợi nhuận mỗi năm',
        type: 'benefit',
        requirement: reqProfit,
        unit: 'USD',
        weight: weights[1],
        rawValues: profits,
        feValues: profits.map((v) => computeMfepFe(reqProfit, v)),
      },
      {
        name: 'Thời gian hoàn thành',
        type: 'time',
        requirement: reqTime,
        unit: 'tháng',
        weight: weights[2],
        rawValues: times,
        feValues: times.map((v) => computeMfepFe(reqTime, v)),
      },
      {
        name: 'Khả năng chuyển đổi',
        type: 'qualitative',
        weight: weights[3],
        feValues: qualScores,
      },
    ],
  };
}

export function generateRandomUncertaintyProblem(): UncertaintyProblem {
  const alpha = pick([0.6, 0.7, 0.8]);
  const a1 = [randInt(5, 9) * 100, randInt(1, 3) * 100, -randInt(2, 4) * 100];
  const a2 = [randInt(3, 5) * 100, randInt(2, 4) * 100, -randInt(5, 15) * 10];
  const a3 = [randInt(1, 2) * 100, randInt(1, 2) * 100, randInt(5, 10) * 10];

  return {
    id: `unc-gen-${Date.now()}`,
    title: 'Lựa chọn phương án sản xuất chưa rõ xác suất thị trường (Đề ngẫu nhiên)',
    scenario: `Một doanh nghiệp dự định sản xuất dòng sản phẩm mới theo 3 quy mô (Lớn, Trung bình, Nhỏ) nhưng chưa biết xác suất xảy ra của 3 trạng thái thị trường (Tốt, Trung bình, Xấu). Hãy ra quyết định theo 5 tiêu chuẩn trong điều kiện không chắc chắn (hệ số lạc quan Hurwicz α = ${alpha}).`,
    unit: 'triệu đồng',
    alpha,
    alternatives: ['Quy mô lớn', 'Quy mô trung bình', 'Quy mô nhỏ'],
    states: ['Thị trường tốt', 'Thị trường trung bình', 'Thị trường xấu'],
    payoffs: [a1, a2, a3],
  };
}
