import type { ToleranceEvaluation, ToleranceInput } from '../types/inspection';

/**
 * 목표 치수, 상한 편차, 하한 편차, 실제 측정값을 기준으로 공차 합격 여부를 판정합니다.
 * - 양측 대칭 공차 (예: +0.05 / -0.05)
 * - 비대칭 공차 (예: +0.03 / -0.01)
 * - 단측 공차 (예: +0.05 / 0 또는 -0.01 / -0.04) 모두 지원
 * - 부동소수점 오차를 피하기 위해 소수점 이하 6자리 반올림 비교 사용
 */
const roundPrecision = (val: number) => Math.round(val * 1_000_000) / 1_000_000;

export function evaluateTolerance(input: ToleranceInput): ToleranceEvaluation {
  const targetTrim = input.target.trim();
  const upperTrim = input.upperDeviation.trim();
  const lowerTrim = input.lowerDeviation.trim();
  const measuredTrim = input.measured.trim();

  if (!targetTrim || !upperTrim || !lowerTrim || !measuredTrim) {
    return {
      isValid: false,
      errorMessage: '목표 치수, 상한 편차, 하한 편차, 실제 측정값을 모두 입력하세요.',
    };
  }

  const target = Number(targetTrim);
  const upper = Number(upperTrim);
  const lower = Number(lowerTrim);
  const measured = Number(measuredTrim);

  if (
    !Number.isFinite(target) ||
    !Number.isFinite(upper) ||
    !Number.isFinite(lower) ||
    !Number.isFinite(measured)
  ) {
    return {
      isValid: false,
      errorMessage: '올바른 숫자 형식(예: 50, +0.05, -0.02)을 입력하세요.',
    };
  }

  if (target <= 0) {
    return {
      isValid: false,
      errorMessage: '목표 치수는 0보다 큰 양수여야 합니다.',
    };
  }

  if (measured <= 0) {
    return {
      isValid: false,
      errorMessage: '실제 측정값은 0보다 큰 양수여야 합니다.',
    };
  }

  if (upper < lower) {
    return {
      isValid: false,
      errorMessage:
        '상한 편차는 하한 편차보다 작을 수 없습니다. (상하한 역전 입력을 확인하세요)',
    };
  }

  const minAllowed = roundPrecision(target + lower);
  const maxAllowed = roundPrecision(target + upper);
  const measuredValue = roundPrecision(measured);

  if (minAllowed <= 0) {
    return {
      isValid: false,
      errorMessage: '최소 허용 치수가 0 이하가 될 수 없습니다. 하한 편차를 확인하세요.',
    };
  }

  const isPass = measuredValue >= minAllowed && measuredValue <= maxAllowed;

  return {
    isValid: true,
    minAllowed,
    maxAllowed,
    measuredValue,
    isPass,
  };
}
