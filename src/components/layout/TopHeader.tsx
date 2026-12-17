import {
  AlertOctagon,
  BookOpen,
  Cpu,
  Home,
  ListChecks,
} from 'lucide-react';
import { MACHINE_SPECS } from '../../data/educationFlow';
import type { MachineId } from '../../types/machine';
import type { StageDefinition } from '../../types/step';

interface TopHeaderProps {
  selectedMachine: MachineId | null;
  currentStage: StageDefinition;
  currentStageIndex: number;
  totalStages: number;
  progressPercent: number;
  hasGuidance: boolean;
  onGoHome: () => void;
  onOpenGuidance: () => void;
  onOpenIncident: () => void;
  onOpenPreview?: () => void;
}

export function TopHeader({
  selectedMachine,
  currentStage,
  currentStageIndex,
  totalStages,
  progressPercent,
  hasGuidance,
  onGoHome,
  onOpenGuidance,
  onOpenIncident,
  onOpenPreview,
}: TopHeaderProps) {
  const machineLabel = selectedMachine
    ? MACHINE_SPECS[selectedMachine].name
    : '장비 미선택';

  return (
    <header className="sticky top-0 z-30 border-b border-metal-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-3 py-2.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* 왼쪽: 앱 이름 + 현재 장비 */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-left transition hover:bg-metal-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              title="메인 화면으로 이동 (진행 상태는 저장됩니다)"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-extrabold text-white">
                CM
              </span>
              <span className="truncate text-base font-bold text-metal-900">
                CNC Mate
              </span>
            </button>

            <span className="hidden h-5 w-px bg-metal-200 sm:inline-block" />

            <div className="inline-flex items-center gap-1.5 rounded-md border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-800">
              <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{machineLabel}</span>
            </div>
          </div>

          {/* 오른쪽: 전체 순서 미리보기 + 실무 교육 안내창 + 상시 돌발 상황(!) 버튼 */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {onOpenPreview && (
              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-metal-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-metal-700 transition hover:bg-metal-100"
                title="전체 작업 순서 미리보기"
              >
                <ListChecks className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <span className="hidden md:inline">전체 순서</span>
              </button>
            )}

            {hasGuidance && (
              <button
                type="button"
                onClick={onOpenGuidance}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-100"
                title="현재 단계 실무 교육 안내창 다시 열기"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">교육 안내</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenIncident}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-red-300 bg-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
              aria-label="돌발 상황 대응 안내 열기"
            >
              <AlertOctagon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>! 돌발 상황</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-metal-200 bg-white p-2 text-metal-600 transition hover:bg-metal-100 sm:hidden"
              aria-label="메인 화면"
              title="메인 화면"
            >
              <Home className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 현재 단계 및 전체 진행률 바 */}
        <div className="mt-2.5 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
            <span className="shrink-0 rounded bg-brand-600 px-2 py-0.5 text-xs font-bold text-white">
              {currentStageIndex + 1} / {totalStages}단계
            </span>
            <span className="truncate font-bold text-metal-900">
              {currentStage.title}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:w-64">
            <div
              className="h-2 flex-1 overflow-hidden rounded-full bg-metal-200"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="전체 실습 진행률"
            >
              <div
                className="h-full rounded-full bg-brand-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="w-10 text-right text-xs font-bold text-brand-700">
              {progressPercent}%
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
