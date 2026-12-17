import { useCallback, useEffect, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  Cpu,
  ListChecks,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { EDUCATION_STAGES, MACHINE_SPECS } from '../data/educationFlow';
import { getAllMachineSteps } from '../data/machines';
import type { MachineId, WorkpieceDimensions } from '../types/machine';
import type { MaterialId } from '../types/material';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { StatusBadge, VerificationBadge } from '../components/common/StatusBadge';
import { MachineViewport } from '../three/MachineViewport';

interface SequencePreviewPageProps {
  selectedMachine: MachineId | null;
  selectedMaterial: MaterialId | null;
  workpieceDimensions: WorkpieceDimensions;
  onBack: () => void;
  onOpenIncident: () => void;
}

export function SequencePreviewPage({
  selectedMachine,
  selectedMaterial,
  workpieceDimensions,
  onBack,
  onOpenIncident,
}: SequencePreviewPageProps) {
  const [previewMachine, setPreviewMachine] = useState<MachineId>(
    selectedMachine ?? 'lathe'
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSequenceRunning, setIsSequenceRunning] = useState(true);
  const [previewReplaySeq, setPreviewReplaySeq] = useState(0);

  const machineSpec = MACHINE_SPECS[previewMachine];
  const steps = getAllMachineSteps(previewMachine);
  const activeStep = steps[activeIndex] ?? steps[0];

  useEffect(() => {
    setActiveIndex(0);
    setIsSequenceRunning(true);
    setPreviewReplaySeq((s) => s + 1);
  }, [previewMachine]);

  const handleStepEnd = useCallback(() => {
    if (!isSequenceRunning) return;
    setActiveIndex((prev) => {
      if (prev + 1 < steps.length) {
        return prev + 1;
      }
      setIsSequenceRunning(false);
      return prev;
    });
  }, [isSequenceRunning, steps.length]);

  const handleRestartSequence = () => {
    setActiveIndex(0);
    setIsSequenceRunning(true);
    setPreviewReplaySeq((s) => s + 1);
  };

  return (
    <div className="min-h-screen bg-metal-50">
      <header className="sticky top-0 z-20 border-b border-metal-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ListChecks className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <div>
              <h1 className="text-base font-bold text-metal-900 sm:text-lg">
                전체 작업 순서 연속 미리보기
              </h1>
              <p className="text-xs text-metal-500">
                {machineSpec.name} · 원본 작업 절차 {steps.length}단계 연속 재생 및 열람
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenIncident}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-300 bg-red-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-700"
            >
              <AlertOctagon className="h-4 w-4" aria-hidden="true" />
              <span>! 돌발 상황</span>
            </button>

            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-700 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>실습 화면으로 돌아가기</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        <DisclaimerBanner
          tone="warning"
          title="교육용 연속 미리보기 및 미검증 절차 안내"
          message="전체 미리보기 모드에서만 단계별 애니메이션이 연속 재생됩니다(실습 모드에서는 다음 버튼을 누르기 전까지 자동 진행하지 않습니다). 미검증 절차는 개념 이해용 미리보기일 뿐 실제 장비에서 그대로 따라 하는 조작용 안내로 활성화되지 않습니다."
        />

        {/* 장비 전환 및 연속 재생 제어 */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-metal-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap gap-2">
            {(['lathe', 'milling'] as const).map((m) => {
              const active = previewMachine === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPreviewMachine(m)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-metal-300 bg-metal-50 text-metal-800 hover:bg-metal-100'
                  }`}
                >
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {MACHINE_SPECS[m].name} ({MACHINE_SPECS[m].totalDraftSteps}단계)
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSequenceRunning((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-brand-700"
            >
              {isSequenceRunning ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>연속 재생 정지</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>연속 재생 시작</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleRestartSequence}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-metal-300 bg-white px-3.5 py-1.5 text-xs font-bold text-metal-700 transition hover:bg-metal-100"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>1번부터 다시 재생</span>
            </button>
          </div>
        </div>

        {/* 3D 연속 미리보기 뷰포트 + 현재 재생 단계 요약 */}
        <section className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
          <div className="rounded-2xl border border-metal-200 bg-white p-4 shadow-sm">
            <MachineViewport
              machine={previewMachine}
              dimensions={workpieceDimensions}
              materialId={selectedMaterial}
              currentStep={activeStep}
              replaySeq={previewReplaySeq}
              continuousPreview={isSequenceRunning}
              autoPlay={isSequenceRunning}
              onContinuousStepEnd={handleStepEnd}
            />
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-metal-200 bg-white p-4 shadow-sm">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusBadge
                  tone={isSequenceRunning ? 'blue' : 'gray'}
                  icon={isSequenceRunning ? 'info' : 'pending'}
                  label={`미리보기 ${activeStep.stepNumber} / ${steps.length}단계`}
                />
                <VerificationBadge status={activeStep.verificationStatus} />
              </div>

              <div>
                <h2 className="text-base font-extrabold text-metal-900 sm:text-lg">
                  {activeStep.stepNumber}. {activeStep.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-metal-700">
                  {activeStep.description}
                </p>
              </div>

              <div className="grid gap-2 rounded-xl border border-metal-200 bg-metal-50 p-3 text-xs">
                <div>
                  <span className="font-bold text-metal-600">작업 모드: </span>
                  <span className="font-bold text-metal-900">{activeStep.workMode}</span>
                  {activeStep.handleMultiplier && (
                    <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-900">
                      배율 {activeStep.handleMultiplier} (축 명칭 아님)
                    </span>
                  )}
                </div>
                <div>
                  <span className="font-bold text-metal-600">호출 공구: </span>
                  <span className="font-semibold text-metal-900">
                    {activeStep.currentTool ?? '없음'}
                  </span>
                </div>
                {activeStep.command && (
                  <div className="rounded bg-metal-900 px-2.5 py-1.5 font-mono text-white">
                    {activeStep.command}
                  </div>
                )}
              </div>
            </div>

            {activeStep.verificationItems.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <p className="font-bold">확인 필요 사항:</p>
                <ul className="mt-1 space-y-0.5">
                  {activeStep.verificationItems.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* 공통 14단계 대분류 */}
        <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-metal-900 sm:text-base">
            공통 14단계 교육 흐름 (장비 선택 ~ 실습 완료)
          </h2>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {EDUCATION_STAGES.map((stage) => (
              <li
                key={stage.id}
                className="flex items-center gap-2 rounded-lg border border-metal-200 bg-metal-50 px-3 py-2 text-xs font-semibold text-metal-800"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                  {stage.order}
                </span>
                <span className="truncate">{stage.title}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 장비별 원본 작업 순서 전체 목록 (클릭 시 해당 단계 미리보기 이동) */}
        <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-metal-900">
              {machineSpec.name} 원본 작업 순서 전체 ({steps.length}단계 · 클릭하여 3D 위치 이동)
            </h2>
            {previewMachine === 'milling' && (
              <span className="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                ※ X100, X10, X1은 축 이름이 아닌 핸들 배율 표기입니다.
              </span>
            )}
          </div>

          <ol className="space-y-2.5">
            {steps.map((step, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <li
                  key={step.id}
                  onClick={() => {
                    setActiveIndex(idx);
                    setPreviewReplaySeq((s) => s + 1);
                  }}
                  className={`cursor-pointer rounded-xl border p-3.5 transition ${
                    isCurrent
                      ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-100'
                      : 'border-metal-200 bg-metal-50 hover:border-brand-300'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                          isCurrent ? 'bg-brand-700' : 'bg-brand-600'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-metal-900">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-metal-700">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded border border-metal-300 bg-white px-2 py-0.5 text-[11px] font-bold text-metal-700">
                        모드: {step.workMode}
                      </span>
                      <VerificationBadge status={step.verificationStatus} />
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px]">
                    {step.currentTool && (
                      <span className="rounded bg-brand-50 px-2 py-0.5 font-semibold text-brand-800">
                        공구: {step.currentTool}
                      </span>
                    )}
                    {step.handleMultiplier && (
                      <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-900">
                        배율: {step.handleMultiplier}
                      </span>
                    )}
                    {step.command && (
                      <span className="inline-flex items-center gap-1 rounded bg-metal-900 px-2 py-0.5 font-mono text-white">
                        <Terminal className="h-3 w-3" aria-hidden="true" />
                        <span>{step.command}</span>
                      </span>
                    )}
                    {step.highlightedButtons.length > 0 && (
                      <span className="rounded bg-white px-2 py-0.5 text-metal-600">
                        강조 버튼: {step.highlightedButtons.join(', ')}
                      </span>
                    )}
                  </div>

                  {step.verificationItems.length > 0 && (
                    <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 py-1.5 text-[11px] text-amber-900">
                      <Lock className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>
                        확인 필요: {step.verificationItems.join(' / ')}
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </main>
    </div>
  );
}
