import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

interface BottomControlsProps {
  canGoPrev: boolean;
  canGoNext: boolean;
  prevLabel?: string;
  nextLabel?: string;
  showReplay?: boolean;
  replayEnabled?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onReplay?: () => void;
}

export function BottomControls({
  canGoPrev,
  canGoNext,
  prevLabel = '이전 단계',
  nextLabel = '다음 단계',
  showReplay = false,
  replayEnabled = false,
  onPrev,
  onNext,
  onReplay,
}: BottomControlsProps) {
  return (
    <footer className="sticky bottom-0 z-20 border-t border-metal-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-5">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-metal-300 bg-white px-3 py-2 text-xs font-semibold text-metal-700 transition hover:bg-metal-100 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-5 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{prevLabel}</span>
        </button>

        {showReplay && (
          <button
            type="button"
            onClick={onReplay}
            disabled={!replayEnabled}
            title={
              replayEnabled
                ? '현재 단계 애니메이션 반복 재생'
                : '현재 단계에는 애니메이션이 없습니다'
            }
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700 transition hover:bg-brand-100 disabled:cursor-not-allowed disabled:opacity-50 sm:gap-1.5 sm:px-4 sm:text-sm"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>반복 재생</span>
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-6 sm:text-sm"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
