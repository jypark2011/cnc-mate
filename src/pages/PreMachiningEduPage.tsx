import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  CheckSquare,
  Flame,
  Layers,
  Ruler,
  Scissors,
  Square,
} from 'lucide-react';
import { MACHINE_SPECS } from '../data/educationFlow';
import { CHIP_CORE_ITEMS, CHIP_TYPES } from '../data/education/chipData';
import {
  DIMENSION_CONCEPT_ITEMS,
  PRE_MACHINING_CHECKLIST,
} from '../data/education/dimensionData';
import { HEAT_CONCEPT_ITEMS } from '../data/education/heatData';
import { MATERIALS_DATA } from '../data/materials/materialsData';
import type { MachineId } from '../types/machine';
import type { MaterialId } from '../types/material';
import type { StageDefinition } from '../types/step';
import { calculateCarbonSteelExpansion } from '../utils/thermalExpansion';
import {
  ChipComparisonSvg,
  CuttingHeatSvg,
} from '../components/illustrations/PreMachiningIllustrations';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { StatusBadge } from '../components/common/StatusBadge';

interface Props {
  selectedMachine: MachineId | null;
  selectedMaterial: MaterialId | null;
  stageDef: StageDefinition;
  preCheckItems: Record<string, boolean>;
  onTogglePreCheckItem: (itemKey: string) => void;
  onOpenGuidance: () => void;
}

export function PreMachiningEduPage({
  selectedMachine,
  selectedMaterial,
  stageDef,
  preCheckItems,
  onTogglePreCheckItem,
  onOpenGuidance,
}: Props) {
  const machineLabel = selectedMachine
    ? MACHINE_SPECS[selectedMachine].name
    : '공통 장비';
  const material = selectedMaterial ? MATERIALS_DATA[selectedMaterial] : null;

  // 절삭열 관리 화면용 선택적 단순 열팽창 계산기 상태
  const [calcLength, setCalcLength] = useState('90');
  const [calcDeltaT, setCalcDeltaT] = useState('20');
  const expansionResult = calculateCarbonSteelExpansion(calcLength, calcDeltaT);

  const checkedCount = PRE_MACHINING_CHECKLIST.filter(
    (item) => Boolean(preCheckItems[item.id])
  ).length;

  return (
    <div className="space-y-5">
      {/* 상단 제목 및 현재 선택 소재 배너 */}
      <div className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                {stageDef.order}단계 · {machineLabel}
              </span>
              <StatusBadge
                tone={material ? 'blue' : 'amber'}
                icon={material ? 'info' : 'warning'}
                label={
                  material
                    ? `적용 소재: ${material.name}`
                    : '소재 미선택 (4단계에서 선택 필요)'
                }
              />
            </div>
            <h1 className="text-xl font-bold text-metal-900 sm:text-2xl">
              {stageDef.title}
            </h1>
            <p className="text-sm leading-relaxed text-metal-600">
              {stageDef.description}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGuidance}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>실무 안내창 다시 열기</span>
          </button>
        </div>
      </div>

      {/* 7단계: 칩 배출 관리 교육 */}
      {stageDef.id === 'chip_edu' && (
        <div className="space-y-5">
          {material && (
            <section className="rounded-2xl border-2 border-brand-300 bg-brand-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-brand-700" aria-hidden="true" />
                  <h2 className="text-base font-extrabold text-brand-900">
                    선택 소재({material.name}) 맞춤형 칩 배출 관리
                  </h2>
                </div>
                <StatusBadge tone="blue" icon="info" label="소재 맞춤 강조" />
              </div>
              <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-xl border border-brand-100 bg-white p-3.5">
                  <p className="text-xs font-bold text-brand-700">대표 칩 발생 특성</p>
                  <p className="mt-1 text-metal-800">{material.chipProfile.typicalShape}</p>
                </div>
                <div className="rounded-xl border border-brand-100 bg-white p-3.5">
                  <p className="text-xs font-bold text-brand-700">핵심 강조 사항</p>
                  <p className="mt-1 font-medium text-metal-900">{material.chipProfile.emphasis}</p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                  <p className="text-xs font-bold text-amber-900">주의 포인트</p>
                  <p className="mt-1 text-amber-900">{material.chipProfile.warning}</p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
                  <p className="text-xs font-bold text-emerald-900">현장 관리 행동</p>
                  <p className="mt-1 text-emerald-900">{material.chipProfile.recommendedAction}</p>
                </div>
              </div>
            </section>
          )}

          <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Scissors className="h-5 w-5 text-brand-600" aria-hidden="true" />
              <h2 className="text-base font-bold text-metal-900">
                정상 칩 배출 vs 칩 적체·감김 비교
              </h2>
            </div>
            <ChipComparisonSvg />
          </section>

          <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-metal-900">
              칩의 주요 형태 및 위험성 (5종)
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CHIP_TYPES.map((chip) => (
                <div
                  key={chip.id}
                  className="rounded-xl border border-metal-200 bg-metal-50 p-3.5"
                >
                  <h3 className="text-sm font-bold text-metal-900">{chip.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-metal-700">
                    {chip.description}
                  </p>
                  <p className="mt-2 rounded bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-900">
                    {chip.risk}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {CHIP_CORE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-brand-100 bg-brand-50/60 p-3.5"
                >
                  <h3 className="text-xs font-bold text-brand-800">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-metal-700">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <DisclaimerBanner
            tone="warning"
            title="칩 관찰 시 유의사항"
            message="칩의 색상이나 형태만으로 가공 조건의 양호/불량을 확정하지 마십시오. 칩 제거는 반드시 장비 완전 정지 후 전용 도구를 사용하세요."
          />
        </div>
      )}

      {/* 8단계: 절삭열 관리 교육 */}
      {stageDef.id === 'heat_edu' && (
        <div className="space-y-5">
          {material && (
            <section className="rounded-2xl border-2 border-brand-300 bg-brand-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  <h2 className="text-base font-extrabold text-brand-900">
                    선택 소재({material.name}) 맞춤형 절삭열 관리
                  </h2>
                </div>
                <StatusBadge tone="blue" icon="info" label="소재 맞춤 강조" />
              </div>
              <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-xl border border-brand-100 bg-white p-3.5">
                  <p className="text-xs font-bold text-brand-700">열적 특성</p>
                  <p className="mt-1 text-metal-800">{material.heatProfile.thermalCharacteristic}</p>
                </div>
                <div className="rounded-xl border border-brand-100 bg-white p-3.5">
                  <p className="text-xs font-bold text-amber-800">핵심 관리 포인트</p>
                  <p className="mt-1 font-medium text-metal-900">{material.heatProfile.emphasis}</p>
                </div>
                <div className="rounded-xl border border-brand-100 bg-white p-3.5">
                  <p className="text-xs font-bold text-brand-700">절삭유 및 냉각 안내</p>
                  <p className="mt-1 text-metal-800">{material.heatProfile.coolantNote}</p>
                </div>
              </div>
            </section>
          )}

          <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-base font-bold text-metal-900">
              절삭열 발생 부위 및 절삭유 공급 개념
            </h2>
            <CuttingHeatSvg />
          </section>

          <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-metal-900">
              절삭열 및 절삭유 관리 핵심 항목 (9가지)
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {HEAT_CONCEPT_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-metal-200 bg-metal-50 p-3.5"
                >
                  <p className="text-xs font-bold text-brand-700">
                    {idx + 1}. {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-metal-700">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 선택적 단순 열팽창 계산기 */}
          <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-brand-600" aria-hidden="true" />
                <h2 className="text-base font-bold text-metal-900">
                  단순 열팽창 개념 계산기 (선택 참고용)
                </h2>
              </div>
              <StatusBadge tone="amber" icon="warning" label="탄소강 대표 계수 교육용" />
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr_1.2fr] md:items-end">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-metal-700">기준 길이 (mm)</span>
                <input
                  type="number"
                  value={calcLength}
                  onChange={(e) => setCalcLength(e.target.value)}
                  className="w-full rounded-xl border border-metal-300 px-3 py-2 text-sm font-bold text-metal-900"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-metal-700">온도 상승 ΔT (°C)</span>
                <input
                  type="number"
                  value={calcDeltaT}
                  onChange={(e) => setCalcDeltaT(e.target.value)}
                  className="w-full rounded-xl border border-metal-300 px-3 py-2 text-sm font-bold text-metal-900"
                />
              </label>

              <div className="rounded-xl border border-metal-200 bg-metal-50 p-3 text-xs">
                {expansionResult.isValid ? (
                  <div className="space-y-1">
                    <p className="font-bold text-brand-800">
                      교육용 추정 팽창량: {expansionResult.deltaLengthMm?.toFixed(4)} mm (
                      {expansionResult.deltaLengthMicron?.toFixed(1)} μm)
                    </p>
                    <p className="text-metal-600">
                      팽창 후 개념 길이: {expansionResult.estimatedLengthMm?.toFixed(4)} mm
                    </p>
                  </div>
                ) : (
                  <p className="font-semibold text-red-700">
                    {expansionResult.errorMessage}
                  </p>
                )}
              </div>
            </div>

            <p className="mt-3 text-xs text-metal-500">
              ※ 탄소강 대표 선팽창계수(11.5 × 10⁻⁶ /°C)를 이용한 교육용 단순 계산이며, 실제 가공 오차를 예측하거나 보정값을 결정하는 기능이 아닙니다.
            </p>
          </section>
        </div>
      )}

      {/* 9단계: 치수 관리 교육 */}
      {stageDef.id === 'dimension_edu' && (
        <div className="space-y-5">
          {material && (
            <section className="rounded-2xl border-2 border-brand-300 bg-brand-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Ruler className="h-5 w-5 text-brand-700" aria-hidden="true" />
                  <h2 className="text-base font-extrabold text-brand-900">
                    선택 소재({material.name}) 맞춤형 치수·검사 포인트
                  </h2>
                </div>
                <StatusBadge tone="blue" icon="info" label="소재 맞춤 강조" />
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-brand-100 bg-white p-3.5 text-sm">
                  <p className="text-xs font-bold text-brand-700">측정 시 중점 사항</p>
                  <p className="mt-1 text-metal-800">{material.dimensionProfile.measurementFocus}</p>
                </div>
                <div className="rounded-xl border border-brand-100 bg-white p-3.5 text-sm">
                  <p className="text-xs font-bold text-emerald-800">소재별 필수 확인 항목</p>
                  <ul className="mt-1 space-y-1 text-xs text-metal-700">
                    {material.dimensionProfile.inspectionChecklist.map((chk) => (
                      <li key={chk}>• {chk}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-metal-900">
              치수 관리 핵심 개념 (8가지)
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DIMENSION_CONCEPT_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-metal-200 bg-metal-50 p-3.5"
                >
                  <p className="text-xs font-bold text-brand-700">
                    {idx + 1}. {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-metal-700">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <DisclaimerBanner
            tone="warning"
            title="가공 중 측정 안전 및 보정값 원칙"
            message="실제 가공 중 치수 측정은 반드시 장비가 안전하게 정지한 상태에서 수행해야 합니다. 본 앱은 치수 오차를 이유로 임의의 공구 보정값을 자동 제안하지 않습니다."
          />
        </div>
      )}

      {/* 10단계: 가공 시작 전 최종 안전 확인 (8대 체크리스트) */}
      {stageDef.id === 'safety_check' && (
        <div className="space-y-5">
          <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-metal-900 sm:text-lg">
                MEMORY 모드 진입 직전 8대 안전 점검 체크리스트
              </h2>
              <StatusBadge
                tone={checkedCount === PRE_MACHINING_CHECKLIST.length ? 'green' : 'amber'}
                icon={checkedCount === PRE_MACHINING_CHECKLIST.length ? 'check' : 'pending'}
                label={`사용자 확인 ${checkedCount} / ${PRE_MACHINING_CHECKLIST.length}`}
              />
            </div>

            <div className="mt-4 space-y-2.5">
              {PRE_MACHINING_CHECKLIST.map((item) => {
                const checked = Boolean(preCheckItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onTogglePreCheckItem(item.id)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50/70'
                        : 'border-metal-200 bg-metal-50 hover:bg-metal-100'
                    }`}
                    aria-pressed={checked}
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Square className="mt-0.5 h-5 w-5 shrink-0 text-metal-400" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-metal-900">
                        {item.order}. {item.question}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-metal-600">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <DisclaimerBanner
            tone="danger"
            title="체크리스트 및 SINGLE BLOCK 주의사항"
            message="체크리스트 완료는 사용자가 스스로 점검했다고 표시한 기록이며, 앱이 실제 장비의 안전성을 검증한 것이 아닙니다. 또한 SINGLE BLOCK 모드만으로 충돌이 방지되지는 않습니다."
          />
          <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              실제 가공 실행(MEMORY 모드) 전 반드시 지도자의 최종 확인을 받으세요.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
