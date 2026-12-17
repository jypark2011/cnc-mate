import type { ReactNode } from 'react';

interface PracticeLayoutProps {
  virtualMachineSlot: ReactNode;
  operationPanelSlot: ReactNode;
  bottomDetailSlot: ReactNode;
}

/**
 * PC 및 태블릿 가로 화면: 가상 기계(약 60%) / 조작 패널(약 40%) 좌우 분할
 * 스마트폰 및 세로 화면: 가상 기계(상단) → 조작 패널(중단) → 작업 설명/안내(하단) 세로 배치
 */
export function PracticeLayout({
  virtualMachineSlot,
  operationPanelSlot,
  bottomDetailSlot,
}: PracticeLayoutProps) {
  return (
    <div className="space-y-4">
      <div className="practice-split-grid">
        <section
          aria-label="가상 기계 화면"
          className="flex min-w-0 flex-col rounded-xl border border-metal-200 bg-white p-3.5 shadow-sm sm:p-4"
        >
          {virtualMachineSlot}
        </section>

        <section
          aria-label="실제 장비 조작 패널 안내"
          className="flex min-w-0 flex-col rounded-xl border border-metal-200 bg-white p-3.5 shadow-sm sm:p-4"
        >
          {operationPanelSlot}
        </section>
      </div>

      <section aria-label="현재 작업 설명 및 실무 교육 안내" className="min-w-0">
        {bottomDetailSlot}
      </section>
    </div>
  );
}
