import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Home,
  RotateCcw,
} from 'lucide-react';
import { EDUCATION_STAGES, MACHINE_SPECS } from '../data/educationFlow';
import { PRE_MACHINING_CHECKLIST } from '../data/education/dimensionData';
import { MATERIALS_DATA } from '../data/materials/materialsData';
import type { MachineId, WorkpieceDimensions } from '../types/machine';
import type { MaterialId } from '../types/material';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

interface CompletionPageProps {
  selectedMachine: MachineId | null;
  selectedMaterial: MaterialId | null;
  workpieceDimensions: WorkpieceDimensions;
  preCheckItems: Record<string, boolean>;
  seenModalIds: string[];
  onStartNew: () => void;
  onGoHome: () => void;
}

export function CompletionPage({
  selectedMachine,
  selectedMaterial,
  workpieceDimensions,
  preCheckItems,
  seenModalIds,
  onStartNew,
  onGoHome,
}: CompletionPageProps) {
  const machineSpec = selectedMachine ? MACHINE_SPECS[selectedMachine] : null;
  const machineName = machineSpec ? machineSpec.name : '미선택';
  const materialName = selectedMaterial
    ? MATERIALS_DATA[selectedMaterial].name
    : '미선택';
  const dimsText =
    selectedMachine === 'milling'
      ? `${workpieceDimensions.milling.width} × ${workpieceDimensions.milling.depth} × ${workpieceDimensions.milling.height}mm`
      : `직경 ${workpieceDimensions.lathe.diameter}mm × 길이 ${workpieceDimensions.lathe.length}mm`;

  const preCheckedCount = PRE_MACHINING_CHECKLIST.filter(
    (item) => Boolean(preCheckItems[item.id])
  ).length;

  const reviewedTopics = [
    {
      label: '안전교육 (9항목)',
      status: '열람 완료',
    },
    {
      label:
        selectedMachine === 'milling'
          ? '공구 관리 교육 (밀링 7종)'
          : '공구 관리 교육 (선반 4종)',
      status: '열람 완료',
    },
    {
      label: '소재 고정 관리 교육',
      status: seenModalIds.some((id) => id.startsWith('modal-clamping-'))
        ? '안내창 확인'
        : '단계 열람',
    },
    {
      label: '가공 직전 실무 교육 (칩 · 절삭열 · 치수)',
      status: '열람 완료',
    },
    {
      label: '가공 시작 전 안전 체크리스트',
      status: `사용자 확인 ${preCheckedCount} / ${PRE_MACHINING_CHECKLIST.length}`,
    },
    {
      label: '줄질 및 마무리 · 품질 검사 교육',
      status: '열람 완료',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Award className="h-9 w-9" aria-hidden="true" />
          </div>

          <h1 className="mt-4 text-2xl font-extrabold text-metal-900">
            CNC Mate 실습 교육 과정을 마쳤습니다
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-metal-600">
            장비 선택부터 안전·공구·소재 관리, 기본 조작, 가공 전 실무 점검, 줄질 및 마무리, 품질 검사까지의 학습 흐름을 모두 확인했습니다.
          </p>
        </div>

        {/* 요약 정보 카드 4종 */}
        <div className="mx-auto mt-6 grid max-w-4xl gap-3 rounded-xl border border-metal-200 bg-metal-50 p-4 text-left text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-white p-3 ring-1 ring-metal-200">
            <span className="block text-xs font-semibold text-metal-500">
              학습 장비
            </span>
            <span className="mt-0.5 block font-bold text-metal-900">
              {machineName}
            </span>
          </div>
          <div className="rounded-lg bg-white p-3 ring-1 ring-metal-200">
            <span className="block text-xs font-semibold text-metal-500">
              선택 소재 · 규격
            </span>
            <span className="mt-0.5 block font-bold text-metal-900">
              {materialName}
            </span>
            <span className="block text-xs text-metal-600">{dimsText}</span>
          </div>
          <div className="rounded-lg bg-white p-3 ring-1 ring-metal-200">
            <span className="block text-xs font-semibold text-metal-500">
              완료 단계 수
            </span>
            <span className="mt-0.5 block font-bold text-brand-700">
              교육 흐름 {EDUCATION_STAGES.length} / {EDUCATION_STAGES.length}단계
            </span>
            <span className="block text-xs text-metal-600">
              {machineSpec
                ? `장비 원본 절차 ${machineSpec.totalDraftSteps}단계 포함`
                : ''}
            </span>
          </div>
          <div className="rounded-lg bg-white p-3 ring-1 ring-metal-200">
            <span className="block text-xs font-semibold text-metal-500">
              가공 전 안전 체크리스트
            </span>
            <span className="mt-0.5 block font-bold text-emerald-800">
              {preCheckedCount} / {PRE_MACHINING_CHECKLIST.length} 항목 확인
            </span>
          </div>
        </div>

        {/* 확인한 교육 항목 요약 */}
        <div className="mx-auto mt-6 max-w-4xl rounded-xl border border-metal-200 bg-metal-50 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-metal-900">
            <ClipboardList className="h-4 w-4 text-brand-600" aria-hidden="true" />
            <span>확인한 교육 항목 요약</span>
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {reviewedTopics.map((topic) => (
              <li
                key={topic.label}
                className="flex items-center justify-between gap-2 rounded-lg border border-metal-200 bg-white px-3 py-2 text-xs"
              >
                <span className="flex items-center gap-1.5 font-semibold text-metal-800">
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{topic.label}</span>
                </span>
                <span className="shrink-0 rounded bg-brand-50 px-1.5 py-0.5 text-[11px] font-bold text-brand-700">
                  {topic.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 이동 버튼 */}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onStartNew}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>다시 실습하기</span>
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-metal-300 bg-white px-5 py-2.5 text-sm font-bold text-metal-800 transition hover:bg-metal-100"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>처음으로 돌아가기</span>
          </button>
        </div>
      </div>

      <DisclaimerBanner
        tone="warning"
        title="실습 완료 및 인증 제한 안내"
        message="본 앱의 완료 화면은 디지털 실습 교재 열람을 마쳤음을 기록하는 화면입니다. 사용자의 실제 CNC 가공 능력, 실제 장비의 안전성, 또는 가공된 제품의 품질을 인증하지 않으며, 실제 현장 작업 시에는 반드시 지도자의 감독과 장비 매뉴얼을 따르십시오."
      />
      <div className="flex items-center justify-center gap-1.5 text-xs text-metal-500">
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        <span>필요시 상단 &lsquo;! 돌발 상황&rsquo; 또는 &lsquo;전체 순서&rsquo;를 언제든 다시 열람할 수 있습니다.</span>
      </div>
    </div>
  );
}
