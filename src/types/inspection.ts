export type MeasuringToolId = 'vernier' | 'micrometer' | 'gauge_block';

export type VernierMeasureMode = 'od' | 'id' | 'depth';

export interface ToleranceInput {
  target: string;
  upperDeviation: string;
  lowerDeviation: string;
  measured: string;
}

export interface ToleranceEvaluation {
  isValid: boolean;
  errorMessage?: string;
  minAllowed?: number;
  maxAllowed?: number;
  measuredValue?: number;
  isPass?: boolean;
}
