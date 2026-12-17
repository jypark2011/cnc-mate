import { useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, Info, Ruler, Scale } from 'lucide-react';
import { MACHINE_SPECS } from '../data/educationFlow';
import {
  MEASURING_TOOLS,
  VERNIER_MODE_GUIDES,
  VERNIER_MODE_LIST,
} from '../data/education/inspectionData';
import { MATERIALS_DATA } from '../data/materials/materialsData';
import type { MeasuringToolId, VernierMeasureMode } from '../types/inspection';
import type { MachineId } from '../types/machine';
import type { MaterialId } from '../types/material';
import type { StageDefinition } from '../types/step';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { StatusBadge } from '../components/common/StatusBadge';
import { InspectionAnimationSvg } from '../components/illustrations/InspectionAnimationSvg';
import { ToleranceCalculator } from '../components/inspection/ToleranceCalculator';
import { CaliperInspection3D } from '../three/inspection/CaliperInspection3D';

interface Props {
  selectedMachine: MachineId | null;
  selectedMaterial: MaterialId | null;
  stageDef: StageDefinition;
  onOpenGuidance: () => void;
}

export function QualityInspectPage({
  selectedMachine,
  selectedMaterial,
  stageDef,
  onOpenGuidance,
}: Props) {
  const [selectedToolId, setSelectedToolId] =
    useState<MeasuringToolId>('vernier');
  const [vernierMode, setVernierMode] = useState<VernierMeasureMode>('od');

  const machineLabel = selectedMachine
    ? MACHINE_SPECS[selectedMachine].name
    : '공통 장비';
  const material = selectedMaterial ? MATERIALS_DATA[selectedMaterial] : null;
  const activeTool =
    MEASURING_TOOLS.find((t) => t.id === selectedToolId) ?? MEASURING_TOOLS[0];
  const activeVernierGuide = VERNIER_MODE_GUIDES[vernierMode];

  return (
    <div className="space-y-5">
      {/* 상단 */}
      <div className="rounded-2xl border border-metal-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                {stageDef.order}단계 · {machineLabel}
              </span>
              <StatusBadge tone="blue" icon="info" label="3종 측정기 & 공차 판정" />
            </div>
            <h1 className="text-xl font-bold text-metal-900 sm:text-2xl">
              품질 검사 교육
            </h1>
            <p className="text-sm leading-relaxed text-metal-600">
              버니어캘리퍼스, 마이크로미터, 게이지 블록(기준 게이지)의 올바른 사용법을 익히고 입력값 기준 공차 판정을 연습합니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGuidance}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>품질 검사 안내창</span>
          </button>
        </div>
      </div>

      {/* 선택 소재 검사 포인트 */}
      {material && (
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-brand-900">
              <Ruler className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <span>선택 소재({material.name}) 품질 검사 중점 항목</span>
            </div>
            <StatusBadge tone="blue" icon="info" label="소재 연동 검사 안내" />
          </div>
          <p className="mt-1.5 text-sm text-metal-800">
            <strong>검사 항목:</strong> {material.inspectionPoints} —{' '}
            {material.dimensionProfile.measurementFocus}
          </p>
        </div>
      )}

      {/* 3종 측정기 선택 및 교육 */}
      <section className="space-y-4 rounded-2xl border border-metal-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-metal-900">
              측정 도구별 사용 방법 (3종)
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {MEASURING_TOOLS.map((tool) => {
              const active = tool.id === activeTool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setSelectedToolId(tool.id)}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                      : 'border-metal-300 bg-metal-50 text-metal-800 hover:bg-metal-100'
                  }`}
                >
                  {tool.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 측정기 요약 */}
        <div className="rounded-xl border border-metal-200 bg-metal-50 p-3.5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold text-metal-900">{activeTool.name}</p>
            <StatusBadge
              tone={activeTool.isDirectMeasuringTool ? 'green' : 'amber'}
              icon={activeTool.isDirectMeasuringTool ? 'check' : 'warning'}
              label={
                activeTool.isDirectMeasuringTool
                  ? '직접 치수 측정기'
                  : '비교측정 · 교정용 기준 게이지'
              }
            />
          </div>
          <p className="mt-1 text-metal-700">{activeTool.roleSummary}</p>
        </div>

        {/* 접촉 위치 및 사용법 애니메이션 */}
        {activeTool.id === 'vernier' ? (
          <div className="space-y-3">
            {/* 버니어캘리퍼스 측정 방식 3종 선택 탭 */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-200 bg-brand-50/70 px-3.5 py-2.5">
              <span className="text-xs font-extrabold text-brand-900">
                버니어캘리퍼스 측정 방식 선택
              </span>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="버니어캘리퍼스 측정 방식">
                {VERNIER_MODE_LIST.map((m) => {
                  const selected = vernierMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setVernierMode(m.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                        selected
                          ? 'bg-brand-600 text-white shadow-sm'
                          : 'border border-brand-200 bg-white text-brand-800 hover:bg-brand-50'
                      }`}
                    >
                      {m.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3D 측정 애니메이션 뷰포트 */}
            <CaliperInspection3D mode={vernierMode} />

            {/* 선택된 측정 방식별 핵심 접촉·기울기 안내 */}
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs leading-relaxed text-emerald-950">
                <p className="flex items-center gap-1.5 font-extrabold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{activeVernierGuide.tabLabel} 올바른 접촉 및 측정 방법</span>
                </p>
                <p className="mt-1.5 font-semibold text-emerald-900">
                  • 올바른 접촉 위치: {activeVernierGuide.contactLocation}
                </p>
                <p className="mt-1 text-emerald-900/90">
                  • 측정 방법: {activeVernierGuide.methodSummary}
                </p>
              </div>

              <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950">
                <p className="flex items-center gap-1.5 font-extrabold text-amber-900">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{activeVernierGuide.tabLabel} 기울기 · 접촉 위치 주의사항</span>
                </p>
                <p className="mt-1.5">• 기울기 주의: {activeVernierGuide.tiltCaution}</p>
                <p className="mt-1">• 오접촉 주의: {activeVernierGuide.miscontactCaution}</p>
              </div>
            </div>
          </div>
        ) : (
          <InspectionAnimationSvg toolId={activeTool.id} />
        )}

        {/* 핵심 항목 그리드 */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {activeTool.keyPoints.map((pt) => (
            <div
              key={pt.title}
              className="rounded-xl border border-metal-200 bg-white p-3.5"
            >
              <p className="text-xs font-bold text-brand-700">{pt.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-metal-700">
                {pt.description}
              </p>
            </div>
          ))}
        </div>

        {/* 눈금/기준 개념 및 주의사항 */}
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-brand-200 bg-brand-50 p-3.5 text-xs leading-relaxed text-brand-900">
            <p className="flex items-center gap-1 font-bold">
              <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>눈금 읽기 · 기준 활용 예시</span>
            </p>
            <p className="mt-1">{activeTool.readingGuide}</p>
          </div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
            <p className="font-bold">측정 시 주의사항</p>
            <p className="mt-1">{activeTool.caution}</p>
          </div>
        </div>
      </section>

      {/* 공차 판정 계산기 */}
      <ToleranceCalculator />

      <DisclaimerBanner
        tone="info"
        title="품질 검사 교육 안내"
        message="측정은 반드시 장비가 완전히 정지하고 공작물 세척 및 버 제거를 마친 뒤 수행하십시오. 입력값 기반 공차 판정은 학습 보조 기능입니다."
      />
    </div>
  );
}
