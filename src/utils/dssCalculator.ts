import {
  MfepCalculationResult,
  MfepCriterion,
  RiskCalculationResult,
  UncertaintyResult,
} from '../types';

export function roundNum(val: number, decimals = 3): number {
  const factor = Math.pow(10, decimals);
  return Math.round((val + Number.EPSILON) * factor) / factor;
}

export function formatVnNumber(val: number, maxDecimals = 3): string {
  const rounded = roundNum(val, maxDecimals);
  return rounded.toLocaleString('vi-VN', {
    maximumFractionDigits: maxDecimals,
  });
}

export function parseFlexibleNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '');
  if (!cleaned) return null;
  // Support Vietnamese format like "32.500" or "0,754" as well as standard "32500" or "0.754"
  let normalized = cleaned;
  if (/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(cleaned)) {
    // e.g. 32.500 or 150.000,5 or -42.500 (never matches 0.375 or 0.754)
    normalized = cleaned.replace(/\./g, '').replace(',', '.');
  } else if (cleaned.includes(',') && !cleaned.includes('.')) {
    normalized = cleaned.replace(',', '.');
  }
  const num = Number(normalized);
  return Number.isFinite(num) ? num : null;
}

export function isCloseEnough(actual: number, expected: number, tolerance = 0.015): boolean {
  const scaledTol = Math.max(tolerance, Math.abs(expected) * 0.002);
  return Math.abs(actual - expected) <= scaledTol;
}

/**
 * Tính toán đầy đủ bài toán Ra quyết định trong điều kiện rủi ro:
 * MaxEMV(i), bảng OLij, MinEOL(i), EVWPI, EVPI và quyết định mua thông tin.
 */
export function calculateRiskDSS(
  payoffs: number[][],
  probabilities: number[],
  infoPrice?: number
): RiskCalculationResult {
  const numAlts = payoffs.length;
  const numStates = probabilities.length;

  const emv = payoffs.map((row) =>
    roundNum(
      row.reduce((sum, pij, j) => sum + probabilities[j] * pij, 0),
      4
    )
  );

  let bestEmvIndex = 0;
  for (let i = 1; i < numAlts; i++) {
    if (emv[i] > emv[bestEmvIndex]) bestEmvIndex = i;
  }
  const maxEmv = emv[bestEmvIndex];

  // Column maximums Max_k P_kj
  const colMax: number[] = [];
  for (let j = 0; j < numStates; j++) {
    let m = -Infinity;
    for (let i = 0; i < numAlts; i++) {
      if (payoffs[i][j] > m) m = payoffs[i][j];
    }
    colMax.push(m);
  }

  // Opportunity Loss OL_ij = Max_k P_kj - P_ij
  const olMatrix = payoffs.map((row) =>
    row.map((pij, j) => roundNum(colMax[j] - pij, 4))
  );

  // EOL(i) = sum_j P(S_j) * OL_ij
  const eol = olMatrix.map((row) =>
    roundNum(
      row.reduce((sum, olij, j) => sum + probabilities[j] * olij, 0),
      4
    )
  );

  let bestEolIndex = 0;
  for (let i = 1; i < numAlts; i++) {
    if (eol[i] < eol[bestEolIndex]) bestEolIndex = i;
  }
  const minEol = eol[bestEolIndex];

  const evwpi = roundNum(
    colMax.reduce((sum, mj, j) => sum + probabilities[j] * mj, 0),
    4
  );
  const evpi = roundNum(evwpi - maxEmv, 4);

  let shouldBuyInfo: boolean | undefined;
  let priceVerdict: 'expensive' | 'cheap' | 'breakeven' | undefined;
  if (typeof infoPrice === 'number') {
    shouldBuyInfo = infoPrice <= evpi;
    if (infoPrice > evpi) priceVerdict = 'expensive';
    else if (infoPrice < evpi) priceVerdict = 'cheap';
    else priceVerdict = 'breakeven';
  }

  return {
    emv,
    bestEmvIndex,
    maxEmv,
    colMax,
    olMatrix,
    eol,
    bestEolIndex,
    minEol,
    evwpi,
    evpi,
    shouldBuyInfo,
    priceVerdict,
  };
}

/**
 * Tính FE_ij theo quy tắc số nhỏ chia số lớn (0 < FE_ij <= 1) cho tiêu chí định lượng.
 */
export function computeMfepFe(requirement: number, value: number): number {
  if (requirement <= 0 || value <= 0) return 0;
  const ratio = Math.min(requirement, value) / Math.max(requirement, value);
  // Keep 3 decimal precision if exact (like 3/8 = 0.375), else round to 2 decimals like standard exam
  const exact3 = roundNum(ratio, 3);
  const exact2 = roundNum(ratio, 2);
  if (Math.abs(ratio - exact3) < 1e-6) return exact3;
  return exact2;
}

/**
 * Tính mô hình MFEP: TWE(j) = sum_i FW_i * FE_ij
 */
export function calculateMfepDSS(
  criteria: MfepCriterion[],
  numAlternatives: number,
  useDirectFe = true
): MfepCalculationResult {
  const feMatrix: number[][] = criteria.map((c) => {
    if (useDirectFe && c.feValues.length === numAlternatives) {
      return c.feValues;
    }
    if (c.type === 'qualitative' || !c.requirement || !c.rawValues) {
      return c.feValues;
    }
    return c.rawValues.map((v) => computeMfepFe(c.requirement!, v));
  });

  const twe: number[] = [];
  for (let j = 0; j < numAlternatives; j++) {
    let sum = 0;
    for (let i = 0; i < criteria.length; i++) {
      sum += criteria[i].weight * feMatrix[i][j];
    }
    twe.push(roundNum(sum, 4));
  }

  let bestIndex = 0;
  for (let j = 1; j < numAlternatives; j++) {
    if (twe[j] > twe[bestIndex]) bestIndex = j;
  }

  const totalWeight = roundNum(
    criteria.reduce((s, c) => s + c.weight, 0),
    4
  );

  return {
    feMatrix,
    twe,
    bestIndex,
    maxTwe: twe[bestIndex],
    totalWeight,
  };
}

/**
 * Tính 5 tiêu chuẩn ra quyết định trong điều kiện không chắc chắn:
 * Maximax, Maximin, Đồng đều ngẫu nhiên, Hurwicz (alpha), Minimax tiếc nuối.
 */
export function calculateUncertaintyDSS(
  payoffs: number[][],
  alpha: number
): UncertaintyResult {
  const numAlts = payoffs.length;
  const numStates = payoffs[0]?.length ?? 0;

  const rowMax = payoffs.map((row) => Math.max(...row));
  const rowMin = payoffs.map((row) => Math.min(...row));

  // 1. Maximax
  let maximaxIdx = 0;
  for (let i = 1; i < numAlts; i++) {
    if (rowMax[i] > rowMax[maximaxIdx]) maximaxIdx = i;
  }

  // 2. Maximin
  let maximinIdx = 0;
  for (let i = 1; i < numAlts; i++) {
    if (rowMin[i] > rowMin[maximinIdx]) maximinIdx = i;
  }

  // 3. Equally Likely (Đồng đều ngẫu nhiên)
  const averages = payoffs.map((row) =>
    roundNum(row.reduce((a, b) => a + b, 0) / numStates, 3)
  );
  let eqIdx = 0;
  for (let i = 1; i < numAlts; i++) {
    if (averages[i] > averages[eqIdx]) eqIdx = i;
  }

  // 4. Hurwicz
  const hurwiczVals = payoffs.map((_, i) =>
    roundNum(alpha * rowMax[i] + (1 - alpha) * rowMin[i], 3)
  );
  let hurIdx = 0;
  for (let i = 1; i < numAlts; i++) {
    if (hurwiczVals[i] > hurwiczVals[hurIdx]) hurIdx = i;
  }

  // 5. Minimax Regret
  const colMax: number[] = [];
  for (let j = 0; j < numStates; j++) {
    let m = -Infinity;
    for (let i = 0; i < numAlts; i++) {
      if (payoffs[i][j] > m) m = payoffs[i][j];
    }
    colMax.push(m);
  }
  const olMatrix = payoffs.map((row) =>
    row.map((pij, j) => roundNum(colMax[j] - pij, 3))
  );
  const maxRegrets = olMatrix.map((row) => Math.max(...row));
  let regretIdx = 0;
  for (let i = 1; i < numAlts; i++) {
    if (maxRegrets[i] < maxRegrets[regretIdx]) regretIdx = i;
  }

  return {
    rowMax,
    rowMin,
    maximax: { value: rowMax[maximaxIdx], bestIndex: maximaxIdx },
    maximin: { value: rowMin[maximinIdx], bestIndex: maximinIdx },
    equallyLikely: {
      averages,
      value: averages[eqIdx],
      bestIndex: eqIdx,
    },
    hurwicz: {
      values: hurwiczVals,
      value: hurwiczVals[hurIdx],
      bestIndex: hurIdx,
    },
    minimaxRegret: {
      olMatrix,
      maxRegrets,
      value: maxRegrets[regretIdx],
      bestIndex: regretIdx,
    },
  };
}
