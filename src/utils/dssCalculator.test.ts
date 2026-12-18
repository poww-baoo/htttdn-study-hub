import { describe, expect, it } from 'vitest';
import {
  calculateMfepDSS,
  calculateRiskDSS,
  calculateUncertaintyDSS,
  computeMfepFe,
  parseFlexibleNumber,
} from './dssCalculator';
import {
  PRESET_MFEP_PROBLEMS,
  PRESET_RISK_PROBLEMS,
  PRESET_UNCERTAINTY_PROBLEMS,
} from '../data/practice/dssProblems';

describe('DSS Calculator — Kiểm chứng khớp 100% đáp án trong PDF chuẩn thi', () => {
  it('Bài 1 (TP.HCM / Cần Thơ): khớp MaxEMV, MinEOL, EVWPI, EVPI và quyết định mua thông tin', () => {
    const p1 = PRESET_RISK_PROBLEMS[0];
    const res = calculateRiskDSS(p1.payoffs, p1.probabilities, p1.infoPrice);

    expect(res.emv).toEqual([150, 100, 0]);
    expect(res.maxEmv).toBe(150);
    expect(res.bestEmvIndex).toBe(0);

    expect(res.colMax).toEqual([500, 0]);
    expect(res.olMatrix).toEqual([
      [0, 200],
      [200, 100],
      [500, 0],
    ]);
    expect(res.eol).toEqual([100, 150, 250]);
    expect(res.minEol).toBe(100);
    expect(res.bestEolIndex).toBe(0);

    expect(res.evwpi).toBe(250);
    expect(res.evpi).toBe(100);
    expect(res.evpi).toBe(res.minEol);
    expect(res.shouldBuyInfo).toBe(false);
    expect(res.priceVerdict).toBe('expensive');
  });

  it('Bài 2 (Bệnh viện lớn / nhỏ): khớp MaxEMV = 32.500 và MinEOL = 20.000', () => {
    const p2 = PRESET_RISK_PROBLEMS[1];
    const res = calculateRiskDSS(p2.payoffs, p2.probabilities);

    expect(res.emv).toEqual([32500, 7500]);
    expect(res.maxEmv).toBe(32500);
    expect(res.bestEmvIndex).toBe(0);

    expect(res.colMax).toEqual([150000, -45000]);
    expect(res.olMatrix).toEqual([
      [0, 40000],
      [90000, 0],
    ]);
    expect(res.eol).toEqual([20000, 45000]);
    expect(res.minEol).toBe(20000);
    expect(res.bestEolIndex).toBe(0);
    expect(res.evwpi).toBe(52500);
    expect(res.evpi).toBe(20000);
  });

  it('Bài 3 (MFEP chọn CRM / SCM / ERP): khớp FEij và TWE = 0,754 / 0,631 / 0,559', () => {
    const p3 = PRESET_MFEP_PROBLEMS[0];
    // Verify auto-computed FE matches PDF rule (số nhỏ chia số lớn)
    expect(computeMfepFe(20000, 22000)).toBe(0.91);
    expect(computeMfepFe(20000, 28000)).toBe(0.71);
    expect(computeMfepFe(20000, 50000)).toBe(0.4);
    expect(computeMfepFe(7500, 4500)).toBe(0.6);
    expect(computeMfepFe(7500, 4800)).toBe(0.64);
    expect(computeMfepFe(7500, 7000)).toBe(0.93);
    expect(computeMfepFe(3, 5)).toBe(0.6);
    expect(computeMfepFe(3, 8)).toBe(0.375);
    expect(computeMfepFe(3, 12)).toBe(0.25);

    const res = calculateMfepDSS(p3.criteria, p3.alternatives.length, false);
    expect(res.totalWeight).toBe(1);
    expect(res.twe).toEqual([0.754, 0.631, 0.559]);
    expect(res.bestIndex).toBe(0);
    expect(res.maxTwe).toBe(0.754);
  });

  it('Điều kiện không chắc chắn: tính đúng 5 tiêu chuẩn (Maximax, Maximin, Đồng đều, Hurwicz, Minimax)', () => {
    const u1 = PRESET_UNCERTAINTY_PROBLEMS[0];
    const res = calculateUncertaintyDSS(u1.payoffs, u1.alpha);

    expect(res.maximax).toEqual({ value: 500, bestIndex: 0 });
    expect(res.maximin).toEqual({ value: 0, bestIndex: 2 });
    expect(res.equallyLikely.averages).toEqual([150, 100, 0]);
    expect(res.equallyLikely.bestIndex).toBe(0);
    // Hurwicz alpha=0.7: [0.7*500 + 0.3*(-200) = 290, 0.7*300 + 0.3*(-100) = 180, 0]
    expect(res.hurwicz.values).toEqual([290, 180, 0]);
    expect(res.hurwicz.bestIndex).toBe(0);
    // Minimax regret: maxRegrets = [200, 200, 500] -> value 200
    expect(res.minimaxRegret.maxRegrets).toEqual([200, 200, 500]);
    expect(res.minimaxRegret.value).toBe(200);
  });

  it('parseFlexibleNumber hỗ trợ định dạng số Việt Nam lẫn chuẩn quốc tế', () => {
    expect(parseFlexibleNumber('32.500')).toBe(32500);
    expect(parseFlexibleNumber('0,754')).toBe(0.754);
    expect(parseFlexibleNumber('-42.500')).toBe(-42500);
    expect(parseFlexibleNumber('150')).toBe(150);
    expect(parseFlexibleNumber('0.375')).toBe(0.375);
  });
});
