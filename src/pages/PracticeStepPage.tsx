import {
  AlertTriangle,
  BookOpen,
  Gauge,
  Layers,
  Lock,
  MonitorSmartphone,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { MACHINE_SPECS } from '../data/educationFlow';
import { CLAMPING_GUIDES } from '../data/education/clampingData';
import { MATERIALS_DATA } from '../data/materials/materialsData';
import type { MachineId, WorkpieceDimensions } from '../types/machine';
import type { MaterialId } from '../types/material';
import type { PracticeStep, StageDefinition, WorkMode } from '../types/step';
import { PracticeLayout } from '../components/layout/PracticeLayout';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { MdiCommandBox } from '../components/common/MdiCommandBox';
import { StatusBadge, VerificationBadge } from '../components/common/StatusBadge';
import { OperationPanelViewer } from '../components/panel/OperationPanelViewer';
import { MachineViewport } from '../three/MachineViewport';

interface PracticeStepPageProps {
  selectedMachine: MachineId | null;
  selectedMaterial: MaterialId | null;
  workpieceDimensions: WorkpieceDimensions;
  stageDef: StageDefinition;
  stageSteps: PracticeStep[];
  subStepIndex: number;
  currentStep: PracticeStep | null;
  replaySeq: number;
  onSelectSubStep: (index: number) => void;
  onOpenGuidance: () => void;
  onOpenClampingModal: () => void;
  onOpenStageEdu: (stageId: 'chip_edu' | 'heat_edu' | 'dimension_edu' | 'safety_check') => void;
}

const MODE_LABELS: Record<WorkMode, { text: string; tone: 'blue' | 'amber' | 'green' | 'gray' }> = {
  SETUP: { text: '준비/점검 (SETUP)', tone: 'gray' },
  REF: { text: '원점 복귀 (REF)', tone: 'blue' },
  JOG: { text: '수동 이송 (JOG)', tone: 'blue' },
  MDI: { text: '수동 명령 입력 (MDI)', tone: 'blue' },
  HANDLE: { text: '수동 핸들 (HANDLE)', tone: 'amber' },
  EDIT: { text: '프로그램 편집/전송 (EDIT)', tone: 'blue' },
  MEMORY: { text: '자동 운전 (MEMORY)', tone: 'green' },
  INSPECT: { text: '측정/마무리 (INSPECT)', tone: 'gray' },
};

export function PracticeStepPage({
  selectedMachine,
  selectedMaterial,
  workpieceDimensions,
  stageDef,
  stageSteps,
  subStepIndex,
  currentStep,
  replaySeq,
  onSelectSubStep,
  onOpenGuidance,
  onOpenClampingModal,
  onOpenStageEdu,
}: PracticeStepPageProps) {
  const machine: MachineId = selectedMachine ?? 'lathe';
  const machineSpec = MACHINE_SPECS[machine];
  const materialDetail = selectedMaterial
    ? MATERIALS_DATA[selectedMaterial]
    : null;
  const clampingGuide = CLAMPING_GUIDES[machine];

  const step = currentStep;
  const isUnverifiedRestricted = step
    ? step.verificationStatus !== '검증 완료'
    : true;
  const modeInfo = step ? MODE_LABELS[step.workMode] : MODE_LABELS.SETUP;

  const stepMaterialNote =
    step && selectedMaterial ? step.materialNotes[selectedMaterial] : undefined;

  return (
    <div className="space-y-4">
      {/* 단계 내 세부 순서 선택 바 */}
      {stageSteps.length > 0 && step && (
        <div className="rounded-xl border border-metal-200 bg-white p-3 shadow-sm sm:px-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-brand-600 px-2 py-0.5 font-bold text-white">
                원본 절차 {step.stepNumber}번 / 총 {machineSpec.totalDraftSteps}단계
              </span>
              <span className="font-semibold text-metal-600">
                현재 구간 세부 단계 ({subStepIndex + 1} / {stageSteps.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="substep-select" className="text-xs font-semibold text-metal-600">
                세부 단계 이동:
              </label>
              <select
                id="substep-select"
                value={subStepIndex}
                onChange={(e) => onSelectSubStep(Number(e.target.value))}
                className="max-w-[230px] rounded-lg border border-metal-300 bg-metal-50 px-2.5 py-1.5 text-xs font-semibold text-metal-800 focus:border-brand-600 focus:outline-none sm:max-w-xs"
              >
                {stageSteps.map((s, idx) => (
                  <option key={s.id} value={idx}>
                    {s.stepNumber}. {s.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <PracticeLayout
        virtualMachineSlot={
          <MachineViewport
            machine={machine}
            dimensions={workpieceDimensions}
            materialId={selectedMaterial}
            currentStep={step}
            replaySeq={replaySeq}
            continuousPreview={false}
            autoPlay={true}
          />
        }
        operationPanelSlot={
          <OperationPanelViewer
            machine={machine}
            highlightedButtons={step?.highlightedButtons ?? []}
            isUnverifiedRestricted={isUnverifiedRestricted}
          />
        }
        bottomDetailSlot={
          <div className="grid gap-4 lg:grid-cols-2">
            {/* 왼쪽: 작업 설명 · 모드 · 공구 · 안전/실무 교육 연동 */}
            <div className="space-y-3.5 rounded-xl border border-metal-200 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MonitorSmartphone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-metal-900 sm:text-base">
                    {step ? `${step.stepNumber}. ${step.title}` : stageDef.title}
                  </h3>
                </div>
                <VerificationBadge
                  status={step?.verificationStatus ?? '미검증'}
                />
              </div>

              {/* 현재 작업 모드 + 핸들 배율 + 호출 공구 표시 */}
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="rounded-lg border border-metal-200 bg-metal-50 p-2.5">
                  <span className="flex items-center gap-1 text-[11px] font-bold text-metal-500">
                    <Gauge className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                    <span>현재 작업 모드</span>
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <StatusBadge tone={modeInfo.tone} icon="info" label={modeInfo.text} />
                  </div>
                  {step?.handleMultiplier && (
                    <p className="mt-1.5 rounded bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-900">
                      핸들 배율: {step.handleMultiplier} (축 명칭·스핀들 회전속도 아님 · 핸들 이동량 배율)
                    </p>
                  )}
                </div>

                <div className="rounded-lg border border-metal-200 bg-metal-50 p-2.5">
                  <span className="flex items-center gap-1 text-[11px] font-bold text-metal-500">
                    <Wrench className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                    <span>현재 호출된 공구</span>
                  </span>
                  <p className="mt-1 text-xs font-bold text-metal-900 sm:text-sm">
                    {step?.currentTool ?? '현재 단계 호출 공구 없음'}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-metal-800">
                {step?.description ?? stageDef.description}
              </p>

              {/* 핸들 배율 전환 교육 (X100 → X10 → X1) */}
              {step?.handleMultiplier === 'X100 → X10 → X1' && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
                  <p className="font-extrabold text-amber-900">
                    핸들(MPG) 이동량 배율 전환 안내 (축 이름·스핀들 RPM 아님)
                  </p>
                  <p className="mt-0.5 text-[11px] text-amber-900/90">
                    X100 · X10 · X1은 X축 명칭이나 회전속도가 아니라 핸들 1눈금당 축 이동량 배율입니다. (장비별 실제 이동 단위는 컨트롤러 확인 필요)
                  </p>
                  <ol className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    <li className="rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-amber-200">
                      <span className="font-bold text-brand-700">1. X100 (안전거리):</span>{' '}
                      공작물과 충분히 떨어져 있을 때 큰 배율로 접근
                    </li>
                    <li className="rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-amber-200">
                      <span className="font-bold text-brand-700">2. X10 (근접 이동):</span>{' '}
                      공작물에 가까워지면 배율을 낮춰 충돌 위험 감소
                    </li>
                    <li className="rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-amber-200">
                      <span className="font-bold text-brand-700">3. X1 (미세 접근):</span>{' '}
                      최종 접촉·정밀 위치 맞춤 시 필요에 따라 가장 세밀하게 이동
                    </li>
                    <li className="rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-amber-200">
                      <span className="font-bold text-emerald-700">4. 검증 후 연결:</span>{' '}
                      검증된 기준면 접촉 확인 및 OFFSET 측정 단계로 진행
                    </li>
                  </ol>
                </div>
              )}

              {/* 미검증 절차 실제 실습 사용 제한 안내 */}
              {isUnverifiedRestricted && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>미검증 절차 — 실제 장비 조작용 안내 비활성화</span>
                  </div>
                  <p className="mt-1 leading-relaxed">
                    이 단계는 교육용 초안 미리보기로 열람할 수 있으나, 장비 모델·컨트롤러·지도자 검증이 완료되기 전까지 실제 장비에서 그대로 따라 하는 조작용 안내로 활성화되지 않습니다.
                  </p>
                  {step && step.verificationItems.length > 0 && (
                    <ul className="mt-2 space-y-1 border-t border-red-200 pt-2">
                      {step.verificationItems.map((vItem) => (
                        <li key={vItem} className="font-semibold">
                          • 확인 필요: {vItem}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* 선택 소재 연동 안내 */}
              {materialDetail && (
                <div className="rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs text-brand-900">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>선택 소재({materialDetail.name}) 연동 안내</span>
                  </div>
                  <p className="mt-1 leading-relaxed">
                    {stepMaterialNote ?? `일반 관리 포인트: ${materialDetail.managementPoints}`}
                  </p>
                </div>
              )}

              {/* 안전 주의사항 */}
              {step && step.safetyNotes.length > 0 && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                  <p className="flex items-center gap-1 font-bold">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>단계별 안전 유의사항</span>
                  </p>
                  <ul className="mt-1 space-y-1 leading-relaxed">
                    {step.safetyNotes.map((note) => (
                      <li key={note}>• {note}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 관련 실무 교육 바로 보기 링크 */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-metal-50 px-3 py-2 text-xs text-metal-700">
                <span className="font-semibold">관련 실무 교육:</span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {step?.eduCategory === 'clamping' && (
                    <button
                      type="button"
                      onClick={onOpenClampingModal}
                      className="inline-flex items-center gap-1 font-bold text-brand-700 hover:underline"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{clampingGuide.title} 열기</span>
                    </button>
                  )}
                  {(step?.eduCategory === 'chip' ||
                    step?.eduCategory === 'heat' ||
                    step?.eduCategory === 'dimension' ||
                    step?.eduCategory === 'safety_check') && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenStageEdu(
                          step.eduCategory === 'chip'
                            ? 'chip_edu'
                            : step.eduCategory === 'heat'
                              ? 'heat_edu'
                              : step.eduCategory === 'dimension'
                                ? 'dimension_edu'
                                : 'safety_check'
                        )
                      }
                      className="inline-flex items-center gap-1 font-bold text-brand-700 hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>관련 실무 교육 화면 이동</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenGuidance}
                    className="inline-flex items-center gap-1 font-bold text-brand-700 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>단계 안내창 열기</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 오른쪽: MDI 명령어 표시 영역 + 공통 안전 경고 */}
            <div className="space-y-3">
              <MdiCommandBox command={step?.command ?? null} />
              <DisclaimerBanner
                tone="info"
                title="MDI 명령어 및 작업 순서 보존 안내"
                message="표시된 MDI 명령어와 수치는 교육 자료용으로만 표시되며 앱에서 실행되지 않습니다. MEMORY 단계 진입 전 칩 배출·절삭열·치수 관리와 8대 안전 확인을 반드시 거쳐야 합니다."
              />
              {stageDef.id === 'usb_load' && (
                <div className="flex items-start gap-2 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs text-brand-900">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                  <span>
                    USB 프로그램을 불러온 직후 바로 가공하지 않으며, 다음 단계에서 <strong>칩 배출 → 절삭열 → 치수 관리 → 가공 시작 전 안전 확인</strong> 화면이 차례로 이어집니다.
                  </span>
                </div>
              )}
            </div>
          </div>
        }
      />
    </div>
  );
}
