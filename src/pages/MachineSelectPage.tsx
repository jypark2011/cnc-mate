import { ArrowRight, CheckCircle2, Cpu, ListChecks } from 'lucide-react';
import { MACHINE_SPECS } from '../data/educationFlow';
import type { MachineId } from '../types/machine';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { VerificationBadge } from '../components/common/StatusBadge';

interface MachineSelectPageProps {
  selectedMachine: MachineId | null;
  onSelectMachine: (machine: MachineId, proceedToSafety?: boolean) => void;
  onOpenSequencePreview: () => void;
}

export function MachineSelectPage({
  selectedMachine,
  onSelectMachine,
  onOpenSequencePreview,
}: MachineSelectPageProps) {
  const machines: MachineId[] = ['lathe', 'milling'];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-metal-900 sm:text-2xl">
              실습할 CNC 장비를 선택하세요
            </h1>
            <p className="mt-1 text-sm text-metal-600">
              장비를 선택하면 해당 장비의 안전교육, 지정 공구 교육 및 작업 순서로 이어집니다.
            </p>
          </div>
          <VerificationBadge status="미검증" />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {machines.map((machineId) => {
          const spec = MACHINE_SPECS[machineId];
          const isSelected = selectedMachine === machineId;

          return (
            <div
              key={spec.id}
              className={`flex flex-col justify-between rounded-2xl border-2 bg-white p-5 shadow-sm transition sm:p-6 ${
                isSelected
                  ? 'border-brand-600 ring-2 ring-brand-100'
                  : 'border-metal-200 hover:border-brand-300'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isSelected
                          ? 'bg-brand-600 text-white'
                          : 'bg-brand-50 text-brand-700'
                      }`}
                    >
                      <Cpu className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-metal-900">
                        {spec.name}
                      </h2>
                      <p className="text-xs font-medium text-metal-500">
                        {spec.controllerNote}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>선택됨</span>
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-metal-700">
                  {spec.description}
                </p>

                <dl className="grid gap-2 rounded-xl border border-metal-200 bg-metal-50 p-3.5 text-xs">
                  <div className="flex flex-wrap justify-between gap-1">
                    <dt className="font-bold text-metal-700">기본 공작물</dt>
                    <dd className="font-medium text-metal-900">
                      {spec.defaultDimensionsLabel}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-1">
                    <dt className="font-bold text-metal-700">주요 축</dt>
                    <dd className="font-medium text-metal-900">
                      {spec.axes.join(' · ')}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-1">
                    <dt className="font-bold text-metal-700">지정 공구</dt>
                    <dd className="font-medium text-metal-900">
                      {spec.toolSummary}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-1">
                    <dt className="font-bold text-metal-700">실습 절차 초안</dt>
                    <dd className="font-medium text-metal-900">
                      총 {spec.totalDraftSteps}단계
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onSelectMachine(spec.id, true)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700"
                >
                  <span>{spec.shortName} 선택 및 안전교육 시작</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedMachine && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3">
          <p className="text-xs font-semibold text-brand-900 sm:text-sm">
            실습에 들어가기 전에 전체 작업 순서를 먼저 훑어보시겠습니까? (선택 사항)
          </p>
          <button
            type="button"
            onClick={onOpenSequencePreview}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-brand-300 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
          >
            <ListChecks className="h-4 w-4" aria-hidden="true" />
            <span>전체 작업 순서 미리보기</span>
          </button>
        </div>
      )}

      <DisclaimerBanner
        tone="warning"
        title="장비별 작업 절차 미검증 안내"
        message="각 장비의 세부 작업 절차 및 조작 패널 배열은 학교 보유 장비·컨트롤러 모델과 지도자 확인을 거쳐 검증 완료 상태로 전환할 수 있습니다."
      />
    </div>
  );
}
