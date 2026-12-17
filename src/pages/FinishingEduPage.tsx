import { BookOpen, Sparkles } from 'lucide-react';
import { MACHINE_SPECS } from '../data/educationFlow';
import { FINISHING_TOPICS } from '../data/education/finishingData';
import { MATERIALS_DATA } from '../data/materials/materialsData';
import type { MachineId } from '../types/machine';
import type { MaterialId } from '../types/material';
import type { StageDefinition } from '../types/step';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { StatusBadge } from '../components/common/StatusBadge';
import { FinishingAnimationSvg } from '../components/illustrations/FinishingAnimationSvg';

interface Props {
  selectedMachine: MachineId | null;
  selectedMaterial: MaterialId | null;
  stageDef: StageDefinition;
  onOpenGuidance: () => void;
}

export function FinishingEduPage({
  selectedMachine,
  selectedMaterial,
  stageDef,
  onOpenGuidance,
}: Props) {
  const machineLabel = selectedMachine
    ? MACHINE_SPECS[selectedMachine].name
    : '공통 장비';
  const material = selectedMaterial ? MATERIALS_DATA[selectedMaterial] : null;

  return (
    <div className="space-y-5">
      {/* 상단 카드 */}
      <div className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                {stageDef.order}단계 · {machineLabel}
              </span>
              <StatusBadge tone="green" icon="check" label="정지 상태 안전 마무리" />
            </div>
            <h1 className="text-xl font-bold text-metal-900 sm:text-2xl">
              줄질 및 마무리 교육
            </h1>
            <p className="text-sm leading-relaxed text-metal-600">
              가공 완료 후 장비가 정지하고 공작물이 안전하게 고정된 상태에서 날카로운 버(Burr)를 제거하고 표면을 세척하는 방법을 배웁니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGuidance}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>마무리 안내창 열기</span>
          </button>
        </div>
      </div>

      {/* 정지 상태 버 제거 애니메이션 */}
      <FinishingAnimationSvg />

      {/* 선택 소재 맞춤 마무리 안내 */}
      {material && (
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-brand-900">
            <Sparkles className="h-4 w-4 text-brand-700" aria-hidden="true" />
            <span>선택 소재({material.name}) 마무리 시 유의사항</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-metal-800">
            주요 검사·주의 항목: <strong>{material.inspectionPoints}</strong>.{' '}
            {material.id === 'AL6061' || material.id === 'BRASS'
              ? '연질 금속이므로 바이스 고정 자국과 줄 긁힘에 특히 주의하여 보호 패드를 활용하세요.'
              : material.id === 'SUS304'
                ? '스테인리스 버는 매우 날카로우므로 장갑·보호구 상태에서 전용 디버링 도구나 줄로 조심히 제거하세요.'
                : '세척 후 칩과 유분이 남지 않도록 깨끗이 건조한 뒤 품질 검사를 진행하세요.'}
          </p>
        </div>
      )}

      {/* 8가지 핵심 마무리 교육 항목 */}
      <section className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-metal-900">
          줄질 및 마무리 8대 교육 항목
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FINISHING_TOPICS.map((topic) => (
            <article
              key={topic.id}
              className="flex flex-col justify-between rounded-xl border border-metal-200 bg-metal-50 p-3.5"
            >
              <div>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {topic.order}
                </span>
                <h3 className="mt-2 text-sm font-bold text-metal-900">
                  {topic.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-metal-700">
                  {topic.description}
                </p>
              </div>
              <p className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-medium text-amber-900">
                {topic.caution}
              </p>
            </article>
          ))}
        </div>
      </section>

      <DisclaimerBanner
        tone="danger"
        title="선반·밀링 마무리 작업 절대 안전 수칙"
        message="회전 중인 선반 척·공작물에 줄이나 사포를 대는 행위는 매우 위험하므로 절대 금지됩니다. 반드시 장비 완전 정지 및 별도 바이스·작업대 고정 상태에서 마무리하세요."
      />
    </div>
  );
}
