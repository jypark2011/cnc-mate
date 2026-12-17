import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react';

interface EduGuidanceModalProps {
  isOpen: boolean;
  title: string;
  summary: string;
  details: string[];
  caution: string;
  onClose: () => void;
}

export function EduGuidanceModal({
  isOpen,
  title,
  summary,
  details,
  caution,
  onClose,
}: EduGuidanceModalProps) {
  const [expanded, setExpanded] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-metal-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edu-modal-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-metal-200 bg-white shadow-xl">
        {/* 헤더: 돌발 상황(!) 버튼과 명확히 구분되는 블루 실무 교육 헤더 */}
        <div className="flex items-center justify-between border-b border-brand-100 bg-brand-50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-brand-700">
                실무 교육 안내
              </p>
              <h2
                id="edu-modal-title"
                className="text-base font-bold text-metal-900"
              >
                {title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-metal-500 transition hover:bg-brand-100 hover:text-metal-800"
            aria-label="실무 교육 안내창 닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 본문: 핵심 요약 우선 + 상세 설명 접기/펼치기 */}
        <div className="space-y-4 px-5 py-4">
          <div className="rounded-xl border border-metal-200 bg-metal-50 p-3.5">
            <p className="text-xs font-bold text-brand-700">핵심 요약</p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-metal-900">
              {summary}
            </p>
          </div>

          {details.length > 0 && (
            <div className="rounded-xl border border-metal-200 bg-white">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-bold text-metal-700 transition hover:bg-metal-50"
                aria-expanded={expanded}
              >
                <span>세부 확인 사항 ({details.length}개)</span>
                {expanded ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              {expanded && (
                <ul className="space-y-2 border-t border-metal-100 px-4 py-3 text-sm leading-relaxed text-metal-700">
                  {details.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <span className="font-bold">주의사항: </span>
              <span>{caution}</span>
            </div>
          </div>
        </div>

        {/* 푸터 */}
        <div className="flex items-center justify-between border-t border-metal-200 bg-metal-50 px-5 py-3">
          <p className="text-xs text-metal-500">
            닫은 후에도 상단 &lsquo;교육 안내&rsquo; 버튼으로 다시 열 수 있습니다.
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
