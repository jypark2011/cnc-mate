import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lock,
  X,
} from 'lucide-react';
import { CLAMPING_GUIDES } from '../../data/education/clampingData';
import type { MachineId } from '../../types/machine';
import {
  LatheClampingComparisonSvg,
  MillingClampingComparisonSvg,
} from '../illustrations/ClampingIllustrations';

interface ClampingModalProps {
  isOpen: boolean;
  machine: MachineId;
  onClose: () => void;
}

export function ClampingModal({
  isOpen,
  machine,
  onClose,
}: ClampingModalProps) {
  const [expanded, setExpanded] = useState(true);

  if (!isOpen) return null;

  const guide = CLAMPING_GUIDES[machine];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-metal-900/50 p-3 backdrop-blur-[2px] sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="clamping-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-metal-200 bg-white shadow-xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-brand-100 bg-brand-50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-brand-700">
                공작물 물림 단계 필수 실무 교육
              </p>
              <h2
                id="clamping-modal-title"
                className="text-base font-bold text-metal-900"
              >
                {guide.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-metal-500 transition hover:bg-brand-100 hover:text-metal-800"
            aria-label="소재 고정 관리 안내창 닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 본문 */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div className="rounded-xl border border-metal-200 bg-metal-50 p-3.5">
            <p className="text-xs font-bold text-brand-700">핵심 요약</p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-metal-900">
              {guide.summary}
            </p>
          </div>

          {/* 비교 그림 */}
          <div className="space-y-2">
            {machine === 'lathe' ? (
              <LatheClampingComparisonSvg />
            ) : (
              <MillingClampingComparisonSvg />
            )}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-900">
                <p className="flex items-center gap-1 font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{guide.comparison.goodTitle}</span>
                </p>
                <p className="mt-1">{guide.comparison.goodDescription}</p>
              </div>
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-relaxed text-red-900">
                <p className="flex items-center gap-1 font-bold">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{guide.comparison.badTitle}</span>
                </p>
                <p className="mt-1">{guide.comparison.badDescription}</p>
              </div>
            </div>
            <p className="rounded-lg border border-metal-200 bg-metal-50 px-3 py-2 text-xs font-medium text-metal-700">
              {guide.comparison.impactNote}
            </p>
          </div>

          {/* 접기/펼치기 상세 점검 항목 */}
          <div className="rounded-xl border border-metal-200 bg-white">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-bold text-metal-800 transition hover:bg-metal-50"
              aria-expanded={expanded}
            >
              <span>세부 고정 점검 항목 ({guide.checkPoints.length}개)</span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {expanded && (
              <ul className="space-y-2 border-t border-metal-100 px-4 py-3 text-xs leading-relaxed text-metal-700 sm:text-sm">
                {guide.checkPoints.map((pt, idx) => (
                  <li key={pt.id} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-700">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="font-bold text-metal-900">{pt.title}: </span>
                      <span>{pt.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <span className="font-bold">주의사항: </span>
              <span>{guide.disclaimer}</span>
            </div>
          </div>
        </div>

        {/* 푸터 */}
        <div className="flex items-center justify-between border-t border-metal-200 bg-metal-50 px-5 py-3">
          <p className="text-xs text-metal-500">
            닫은 후에도 &lsquo;소재 고정 안내&rsquo; 버튼으로 다시 열 수 있습니다.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg bg-brand-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            확인했습니다
          </button>
        </div>
      </div>
    </div>
  );
}
