import { useState } from 'react';
import { AlertTriangle, Calculator, CheckCircle2 } from 'lucide-react';
import type { ToleranceInput } from '../../types/inspection';
import { evaluateTolerance } from '../../utils/tolerance';
import { StatusBadge } from '../common/StatusBadge';

interface PresetOption {
  id: string;
  label: string;
  input: ToleranceInput;
}

const TOLERANCE_PRESETS: PresetOption[] = [
  {
    id: 'symmetric',
    label: '양측 대칭 (±0.05)',
    input: {
      target: '50',
      upperDeviation: '0.05',
      lowerDeviation: '-0.05',
      measured: '50.02',
    },
  },
  {
    id: 'asymmetric',
    label: '비대칭 (+0.03 / -0.01)',
    input: {
      target: '50',
      upperDeviation: '0.03',
      lowerDeviation: '-0.01',
      measured: '50.02',
    },
  },
  {
    id: 'unilateral_pos',
    label: '단측 상한 (+0.05 / 0)',
    input: {
      target: '50',
      upperDeviation: '0.05',
      lowerDeviation: '0',
      measured: '50.04',
    },
  },
  {
    id: 'unilateral_neg',
    label: '단측 하한 (-0.01 / -0.04)',
    input: {
      target: '50',
      upperDeviation: '-0.01',
      lowerDeviation: '-0.04',
      measured: '49.97',
    },
  },
];

export function ToleranceCalculator() {
  const [input, setInput] = useState<ToleranceInput>(TOLERANCE_PRESETS[0].input);
  const evaluation = evaluateTolerance(input);

  // 시각화 바 계산 (허용 범위 양옆에 40% 여유 구간 추가)
  const renderRangeBar = () => {
    if (
      !evaluation.isValid ||
      evaluation.minAllowed === undefined ||
      evaluation.maxAllowed === undefined ||
      evaluation.measuredValue === undefined
    ) {
      return null;
    }

    const min = evaluation.minAllowed;
    const max = evaluation.maxAllowed;
    const targetNum = Number(input.target);
    const measured = evaluation.measuredValue;

    const span = Math.max(0.001, max - min);
    const viewMin = min - span * 0.65;
    const viewMax = max + span * 0.65;
    const totalView = viewMax - viewMin;

    const toPct = (val: number) =>
      Math.min(98, Math.max(2, ((val - viewMin) / totalView) * 100));

    const minPct = toPct(min);
    const maxPct = toPct(max);
    const targetPct = toPct(targetNum);
    const measuredPct = toPct(measured);

    return (
      <div className="space-y-2 rounded-xl border border-metal-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-metal-800">
            허용 치수 범위 및 측정값 위치 시각화
          </span>
          <span className="font-semibold text-metal-600">
            허용 구간: {min.toFixed(4)} ~ {max.toFixed(4)} mm
          </span>
        </div>

        <div className="relative pt-8 pb-7">
          {/* 측정값 마커 핀 */}
          <div
            className="absolute top-0 -translate-x-1/2 text-center"
            style={{ left: `${measuredPct}%` }}
          >
            <span
              className={`inline-block whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow ${
                evaluation.isPass ? 'bg-emerald-700' : 'bg-red-600'
              }`}
            >
              측정 {measured.toFixed(4)}
            </span>
            <div
              className={`mx-auto h-3 w-0.5 ${
                evaluation.isPass ? 'bg-emerald-700' : 'bg-red-600'
              }`}
            />
          </div>

          {/* 전체 트랙 */}
          <div className="relative h-4 w-full overflow-hidden rounded-full bg-red-100 ring-1 ring-metal-200">
            {/* 허용 구간 */}
            <div
              className="absolute top-0 bottom-0 bg-emerald-400/80"
              style={{
                left: `${minPct}%`,
                width: `${Math.max(2, maxPct - minPct)}%`,
              }}
            />
            {/* 목표 치수 기준선 */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-brand-700"
              style={{ left: `${targetPct}%` }}
              title={`목표 치수 ${targetNum}`}
            />
          </div>

          {/* 최소 / 목표 / 최대 눈금 */}
          <div className="relative mt-1.5 h-5 text-[10px] font-bold">
            <span
              className="absolute -translate-x-1/2 whitespace-nowrap text-metal-700"
              style={{ left: `${minPct}%` }}
            >
              최소 {min.toFixed(3)}
            </span>
            <span
              className="absolute -translate-x-1/2 whitespace-nowrap text-metal-700"
              style={{ left: `${maxPct}%` }}
            >
              최대 {max.toFixed(3)}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="space-y-4 rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-brand-600" aria-hidden="true" />
          <h2 className="text-base font-bold text-metal-900 sm:text-lg">
            입력값 기준 공차 판정 계산기
          </h2>
        </div>
        <StatusBadge tone="blue" icon="info" label="양측 · 비대칭 · 단측 공차 지원" />
      </div>

      {/* 공차 유형 예시 프리셋 */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-bold text-metal-600">예시 불러오기:</span>
        {TOLERANCE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => setInput(preset.input)}
            className="rounded-lg border border-metal-300 bg-metal-50 px-2.5 py-1 text-xs font-semibold text-metal-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* 입력 4개 */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block space-y-1">
          <span className="text-xs font-bold text-metal-700">목표 치수 (mm)</span>
          <input
            type="number"
            step="any"
            value={input.target}
            onChange={(e) => setInput({ ...input, target: e.target.value })}
            className="w-full rounded-xl border border-metal-300 px-3 py-2 text-sm font-bold text-metal-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-bold text-metal-700">상한 편차 (mm)</span>
          <input
            type="number"
            step="any"
            value={input.upperDeviation}
            onChange={(e) =>
              setInput({ ...input, upperDeviation: e.target.value })
            }
            className="w-full rounded-xl border border-metal-300 px-3 py-2 text-sm font-bold text-metal-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-bold text-metal-700">하한 편차 (mm)</span>
          <input
            type="number"
            step="any"
            value={input.lowerDeviation}
            onChange={(e) =>
              setInput({ ...input, lowerDeviation: e.target.value })
            }
            className="w-full rounded-xl border border-metal-300 px-3 py-2 text-sm font-bold text-metal-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-bold text-metal-700">실제 측정값 (mm)</span>
          <input
            type="number"
            step="any"
            value={input.measured}
            onChange={(e) => setInput({ ...input, measured: e.target.value })}
            className="w-full rounded-xl border border-metal-300 px-3 py-2 text-sm font-bold text-metal-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </label>
      </div>

      {/* 검증 오류 또는 판정 결과 */}
      {!evaluation.isValid ? (
        <div
          className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-sm font-semibold text-red-900"
          role="alert"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{evaluation.errorMessage}</span>
        </div>
      ) : (
        <div className="space-y-3 rounded-xl border border-metal-200 bg-metal-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
              <div className="rounded-lg border border-metal-200 bg-white px-3 py-1.5">
                <span className="text-metal-500">최소 허용 치수: </span>
                <strong className="text-metal-900">
                  {evaluation.minAllowed?.toFixed(4)} mm
                </strong>
              </div>
              <div className="rounded-lg border border-metal-200 bg-white px-3 py-1.5">
                <span className="text-metal-500">최대 허용 치수: </span>
                <strong className="text-metal-900">
                  {evaluation.maxAllowed?.toFixed(4)} mm
                </strong>
              </div>
            </div>

            {evaluation.isPass ? (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-100 px-4 py-2 text-sm font-extrabold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>입력값 기준 공차 합격</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-red-100 px-4 py-2 text-sm font-extrabold text-red-900">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>입력값 기준 공차 불합격</span>
              </div>
            )}
          </div>

          {renderRangeBar()}
        </div>
      )}

      <p className="text-xs leading-relaxed text-metal-500">
        ※ 본 판정 기능은 사용자가 입력한 수치의 허용 공차 포함 여부를 확인하는 교육용 도구이며, 실제 제품의 전체 품질을 공식 인증하는 기능이 아닙니다.
      </p>
    </section>
  );
}
