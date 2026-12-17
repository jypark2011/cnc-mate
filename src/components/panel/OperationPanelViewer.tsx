import { useEffect, useState } from 'react';
import {
  ArrowDown,
  Lock,
  MousePointerClick,
  Sliders,
  ZoomIn,
} from 'lucide-react';
import { getOperationPanelConfig } from '../../data/panelMappings';
import type { MachineId } from '../../types/machine';
import type { PanelButtonRegion } from '../../types/panel';
import { StatusBadge } from '../common/StatusBadge';

interface OperationPanelViewerProps {
  machine: MachineId;
  highlightedButtons: string[];
  isUnverifiedRestricted: boolean;
}

export function OperationPanelViewer({
  machine,
  highlightedButtons,
  isUnverifiedRestricted,
}: OperationPanelViewerProps) {
  const config = getOperationPanelConfig(machine);
  const [inspectedButton, setInspectedButton] =
    useState<PanelButtonRegion | null>(null);

  const activeButtons = config.buttons.filter((btn) =>
    highlightedButtons.includes(btn.id)
  );
  // 강조 순서는 step.highlightedButtons 순서를 유지
  const orderedActiveButtons = highlightedButtons
    .map((id) => config.buttons.find((b) => b.id === id))
    .filter((b): b is PanelButtonRegion => Boolean(b));

  useEffect(() => {
    setInspectedButton(orderedActiveButtons[0] ?? null);
  }, [machine, highlightedButtons.join(',')]);

  const zoomTarget = inspectedButton ?? orderedActiveButtons[0] ?? null;

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* 상단 제목 + 미검증 예시 배지 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <h2 className="text-sm font-bold text-metal-900 sm:text-base">
            {config.title}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {config.isTemporaryExample && (
            <StatusBadge tone="amber" icon="warning" label="미검증 교육용 예시" />
          )}
          {isUnverifiedRestricted && (
            <StatusBadge tone="red" icon="danger" label="실장비 조작 안내 제한" />
          )}
        </div>
      </div>

      {/* 미검증 안내 배너 */}
      <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
        {config.verificationNotice}
      </div>

      {/* 이미지 + 상대 좌표(%) 오버레이 컨테이너 */}
      <div className="relative w-full overflow-hidden rounded-xl border border-metal-300 bg-metal-100 shadow-inner">
        <div className="relative w-full" style={{ aspectRatio: config.aspectRatio }}>
          <img
            src={config.imageSrc}
            alt={`${config.title} 이미지`}
            className="block h-full w-full select-none object-fill"
          />

          {config.buttons.map((btn) => {
            const activeIdx = highlightedButtons.indexOf(btn.id);
            const isHighlighted = activeIdx >= 0;
            const isInspected = zoomTarget?.id === btn.id;

            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setInspectedButton(btn)}
                style={{
                  left: `${btn.xPercent}%`,
                  top: `${btn.yPercent}%`,
                  width: `${btn.widthPercent}%`,
                  height: `${btn.heightPercent}%`,
                }}
                aria-label={`${btn.label} 버튼 설명 보기`}
                title={`${btn.label}: ${btn.roleDescription}`}
                className={`group absolute transition focus:outline-none ${
                  btn.shape === 'circle' ? 'rounded-full' : 'rounded-md'
                } ${
                  isHighlighted
                    ? 'z-10 border-2 border-brand-600 bg-brand-500/15 shadow-[0_0_0_3px_rgba(37,99,235,0.28)] ring-2 ring-amber-400'
                    : isInspected
                      ? 'z-10 border-2 border-brand-500 bg-brand-400/10'
                      : 'border border-transparent hover:border-brand-400 hover:bg-brand-500/10'
                }`}
              >
                {isHighlighted && (
                  <>
                    {/* 화살표 포인터 안내 */}
                    <span className="pointer-events-none absolute -top-6 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-brand-700 px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow">
                      <span>{activeIdx + 1}</span>
                      <ArrowDown className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="pointer-events-none absolute inset-0 animate-pulse rounded-md ring-2 ring-brand-500/60" />
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 강조 버튼 확대 미리보기(Zoom) 및 설명 카드 */}
      <div className="rounded-xl border border-metal-200 bg-metal-50 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-metal-800">
            <ZoomIn className="h-4 w-4 text-brand-600" aria-hidden="true" />
            <span>버튼 확대 및 기능 안내</span>
          </div>
          {orderedActiveButtons.length > 0 && (
            <div className="flex flex-wrap items-center gap-1">
              {orderedActiveButtons.map((btn, idx) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setInspectedButton(btn)}
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold transition ${
                    zoomTarget?.id === btn.id
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-brand-200 bg-white text-brand-800 hover:bg-brand-50'
                  }`}
                >
                  {idx + 1}. {btn.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {zoomTarget ? (
          <div className="mt-2.5 flex items-center gap-3 rounded-lg border border-metal-200 bg-white p-2.5">
            {/* 확대된 버튼 모형 */}
            <div className="flex min-w-[84px] shrink-0 flex-col items-center justify-center rounded-lg border-2 border-brand-600 bg-brand-50 px-3 py-2 text-center shadow-sm">
              <span className="font-mono text-sm font-extrabold text-brand-800">
                {zoomTarget.label}
              </span>
              {activeButtons.some((b) => b.id === zoomTarget.id) && (
                <span className="mt-0.5 text-[10px] font-bold text-amber-700">
                  현재 단계 강조
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1 text-xs leading-relaxed text-metal-700">
              <p className="font-bold text-metal-900">{zoomTarget.label} 키 역할</p>
              <p className="mt-0.5">{zoomTarget.roleDescription}</p>
            </div>
          </div>
        ) : (
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-metal-200 bg-white px-3 py-2.5 text-xs text-metal-600">
            <MousePointerClick className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
            <span>
              현재 단계는 별도 조작 패널 키 입력이 없거나, 패널의 버튼을 클릭해 키 역할을 확인할 수 있습니다.
            </span>
          </div>
        )}

        <div className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-metal-500">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-metal-500" aria-hidden="true" />
          <span>
            실제 장비 사진과 버튼 위치 검증이 완료되기 전까지 실장비 조작용 안내로는 활성화되지 않으며, 앱 버튼은 실제 CNC 장비를 작동시키지 않습니다.
          </span>
        </div>
      </div>
    </div>
  );
}
