import { BookOpen, ShieldCheck } from 'lucide-react';
import { MACHINE_SPECS } from '../data/educationFlow';
import { SAFETY_ITEMS } from '../data/education/safetyData';
import type { MachineId } from '../types/machine';
import type { StageDefinition } from '../types/step';
import { SafetyIllustration } from '../components/illustrations/SafetyIllustrations';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { StatusBadge } from '../components/common/StatusBadge';

interface Props {
  selectedMachine: MachineId | null;
  stageDef: StageDefinition;
  onOpenGuidance: () => void;
}

export function SafetyEducationPage({
  selectedMachine,
  stageDef,
  onOpenGuidance,
}: Props) {
  const machineLabel = selectedMachine
    ? MACHINE_SPECS[selectedMachine].name
    : '공통 실습';

  return (
    <div className="space-y-5">
      {/* 상단 제목 카드 */}
      <div className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                {stageDef.order}단계 · {machineLabel}
              </span>
              <StatusBadge tone="green" icon="check" label="필수 안전교육 (9항목)" />
            </div>
            <h1 className="text-xl font-bold text-metal-900 sm:text-2xl">
              CNC 실습실 안전교육
            </h1>
            <p className="text-sm leading-relaxed text-metal-600">
              장비를 만지기 전, 반드시 확인해야 할 9가지 산업안전 수칙입니다. 그림과 핵심 규칙을 차례대로 살펴보세요.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGuidance}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>안전 안내창 다시 열기</span>
          </button>
        </div>
      </div>

      {/* 9대 안전교육 카드 그리드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SAFETY_ITEMS.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-metal-200 bg-white p-4 shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {item.order}
                  </span>
                  <span>안전 수칙 {item.order}</span>
                </span>
                <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              </div>

              <SafetyIllustration id={item.illustrationId} />

              <div>
                <h2 className="text-base font-bold text-metal-900">
                  {item.title}
                </h2>
                <p className="mt-1 inline-block rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900">
                  {item.shortRule}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-metal-700">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-metal-100 bg-metal-50 px-3 py-2 text-xs leading-relaxed text-metal-600">
              <span className="font-bold text-metal-800">이유: </span>
              <span>{item.whyImportant}</span>
            </div>
          </article>
        ))}
      </div>

      <DisclaimerBanner
        tone="warning"
        title="지도자 감독 및 안전규정 준수 안내"
        message="실제 장비 작업은 반드시 담당 지도자의 감독과 학교 안전규정 및 장비 매뉴얼에 따라 진행해야 합니다. 위험한 작업을 임의로 시도하지 마세요."
      />
    </div>
  );
}
