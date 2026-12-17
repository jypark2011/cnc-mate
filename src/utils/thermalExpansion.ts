/**
 * 탄소강 대표 선팽창계수(α ≈ 11.5 × 10^-6 /°C)를 이용한
 * 교육용 단순 열팽창 개념 계산 유틸리티.
 * 실제 가공 오차 예측이나 정밀 보정 용도로 사용하지 않습니다.
 */
export const CARBON_STEEL_EXPANSION_COEFF = 11.5e-6;

export interface ThermalExpansionResult {
  isValid: boolean;
  errorMessage?: string;
  deltaLengthMm?: number;
  deltaLengthMicron?: number;
  estimatedLengthMm?: number;
}

export function calculateCarbonSteelExpansion(
  lengthMmStr: string,
  deltaTempCStr: string
): ThermalExpansionResult {
  const lengthMm = Number(lengthMmStr);
  const deltaTempC = Number(deltaTempCStr);

  if (
    lengthMmStr.trim() === '' ||
    deltaTempCStr.trim() === '' ||
    Number.isNaN(lengthMm) ||
    Number.isNaN(deltaTempC)
  ) {
    return {
      isValid: false,
      errorMessage: '기준 길이(mm)와 온도 변화(°C)를 올바른 숫자로 입력하세요.',
    };
  }

  if (lengthMm <= 0 || lengthMm > 2000) {
    return {
      isValid: false,
      errorMessage: '기준 길이는 0 초과 2000mm 이하로 입력하세요.',
    };
  }

  if (deltaTempC < -50 || deltaTempC > 500) {
    return {
      isValid: false,
      errorMessage: '온도 변화는 -50°C ~ 500°C 범위로 입력하세요.',
    };
  }

  const deltaLengthMm = lengthMm * CARBON_STEEL_EXPANSION_COEFF * deltaTempC;
  return {
    isValid: true,
    deltaLengthMm,
    deltaLengthMicron: deltaLengthMm * 1000,
    estimatedLengthMm: lengthMm + deltaLengthMm,
  };
}
