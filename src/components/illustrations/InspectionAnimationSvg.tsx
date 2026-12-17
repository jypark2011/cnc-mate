import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { MeasuringToolId, VernierMeasureMode } from '../../types/inspection';

interface InspectionAnimationSvgProps {
  toolId: MeasuringToolId;
  vernierMode?: VernierMeasureMode;
}

export function InspectionAnimationSvg({
  toolId,
  vernierMode = 'od',
}: InspectionAnimationSvgProps) {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setProgress(0);
    setIsPlaying(true);
  }, [toolId, vernierMode]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let startTime: number | null = null;
    const duration = 2200;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const p = Math.min(1, (now - startTime) / duration);
      setProgress(p);
      if (p >= 1) {
        setIsPlaying(false);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, toolId, vernierMode]);

  const handleReplay = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  // 부드러운 접촉 이동 (0 -> 1)
  const ease =
    progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

  return (
    <div className="space-y-3 rounded-xl border border-metal-200 bg-metal-50 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-metal-800">
          {toolId === 'vernier'
            ? vernierMode === 'od'
              ? '버니어캘리퍼스 외경 측정 접촉 안내 (도식)'
              : vernierMode === 'id'
                ? '버니어캘리퍼스 상단 내측 조 내경 측정 안내 (도식)'
                : '버니어캘리퍼스 깊이 기준면 및 깊이 측정 바 안내 (도식)'
            : toolId === 'micrometer'
              ? '마이크로미터 접촉 및 래칫 스톱 사용 애니메이션'
              : '게이지 블록 조합 및 비교측정 기준 개념 애니메이션'}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (progress >= 1) {
                handleReplay();
              } else {
                setIsPlaying((prev) => !prev);
              }
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-brand-700"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>일시정지</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>{progress >= 1 ? '다시 보기' : '재생'}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 rounded-lg border border-metal-300 bg-white px-2.5 py-1 text-xs font-semibold text-metal-700 transition hover:bg-metal-100"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>반복</span>
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 560 190"
        className="w-full rounded-lg border border-metal-200 bg-white"
        role="img"
        aria-label={`${toolId} 측정 접촉 및 위치 애니메이션`}
      >
        <rect width="560" height="190" fill="#FFFFFF" />

        {toolId === 'vernier' && vernierMode === 'od' && (
          <g>
            {/* 공작물 */}
            <rect x="200" y="96" width="120" height="44" rx="3" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
            <text x="260" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
              공작물 외경
            </text>

            {/* 어미자 + 고정 조 (좌측 접촉 위치 고정) */}
            <rect x="130" y="54" width="280" height="16" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <polygon points="184,70 200,70 200,152 184,132" fill="#64748B" stroke="#334155" strokeWidth="1.5" />

            {/* 아들자 + 이동 조 (우측에서 320 위치까지 접근 접촉) */}
            <g transform={`translate(${(1 - ease) * 44}, 0)`}>
              <rect x="312" y="50" width="84" height="24" rx="2" fill="#E2E8F0" stroke="#1D4ED8" strokeWidth="1.8" />
              <polygon points="320,74 336,74 336,132 320,152" fill="#CBD5E1" stroke="#1D4ED8" strokeWidth="1.6" />
              <line x1="330" y1="62" x2="386" y2="62" stroke="#1E40AF" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>

            {/* 올바른 접촉 위치 강조 */}
            {ease > 0.85 && (
              <g>
                <circle cx="200" cy="118" r="5" fill="#059669" />
                <circle cx="320" cy="118" r="5" fill="#059669" />
                <text x="260" y="174" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065F46">
                  외측 측정 조 안쪽 평평한 면으로 직각 밀착 · 과도한 측정 압력 금지
                </text>
              </g>
            )}
          </g>
        )}

        {toolId === 'vernier' && vernierMode === 'id' && (
          <g>
            {/* 구멍이 있는 공작물 단면 (내벽: x=220 ~ x=340) */}
            <rect x="160" y="34" width="60" height="58" rx="2" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
            <rect x="340" y="34" width="60" height="58" rx="2" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
            <text x="280" y="24" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1E3A8A">
              구멍 내경 측정 방향 ↔
            </text>
            {/* 1단계: 진입(progress 0~0.45), 2단계: 내측 조 벌어짐(0.45~0.9) */}
            {(() => {
              const enterP = Math.min(1, progress / 0.45);
              const spreadP = Math.max(0, Math.min(1, (progress - 0.45) / 0.45));
              const dy = (1 - enterP) * 28;
              const spreadDx = spreadP * 44;
              return (
                <g transform={`translate(0, ${dy})`}>
                  <rect x="170" y="114" width="240" height="16" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
                  {/* 좌측 고정 내측 조: 외측 측정면 x=220 */}
                  <polygon points="220,114 234,114 234,74 220,56" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
                  {/* 우측 이동 내측 조: 닫힌 296에서 내벽 340까지 벌어짐 */}
                  <g transform={`translate(${spreadDx}, 0)`}>
                    <rect x="282" y="110" width="76" height="24" rx="2" fill="#E2E8F0" stroke="#1D4ED8" strokeWidth="1.8" />
                    <polygon points="282,110 296,110 296,56 282,74" fill="#CBD5E1" stroke="#1D4ED8" strokeWidth="1.6" />
                  </g>
                </g>
              );
            })()}
            {progress > 0.88 && (
              <g>
                <circle cx="220" cy="68" r="5" fill="#059669" />
                <circle cx="340" cy="68" r="5" fill="#059669" />
                <line x1="220" y1="48" x2="340" y2="48" stroke="#059669" strokeWidth="2" strokeDasharray="4 2" />
                <text x="280" y="174" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065F46">
                  상단 내측 조를 구멍 중심선(최대 지름)에 맞춰 양쪽 내벽에 접촉
                </text>
              </g>
            )}
          </g>
        )}

        {toolId === 'vernier' && vernierMode === 'depth' && (
          <g>
            {/* 깊이가 있는 홈/구멍 단면 */}
            <path
              d="M170 86 L236 86 L236 146 L324 146 L324 86 L390 86 L390 162 L170 162 Z"
              fill="#BFDBFE"
              stroke="#1D4ED8"
              strokeWidth="2"
            />
            <text x="203" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
              상면
            </text>
            {/* 깊이 방향 화살표 */}
            <line x1="344" y1="88" x2="344" y2="144" stroke="#2563EB" strokeWidth="2" />
            <text x="366" y="120" fontSize="10" fontWeight="800" fill="#2563EB">
              깊이
            </text>
            {(() => {
              const seatP = Math.min(1, progress / 0.38);
              const rodP = Math.max(0, Math.min(1, (progress - 0.38) / 0.5));
              const bodyY = (1 - seatP) * -18;
              const rodDrop = rodP * 60;
              return (
                <g transform={`translate(0, ${bodyY})`}>
                  {/* 깊이 측정용 바 */}
                  <rect x="277" y={86} width="6" height={rodDrop} fill="#F59E0B" stroke="#92400E" strokeWidth="1" />
                  {/* 어미자 세로 본체 + 하단 기준면(y=86) */}
                  <rect x="268" y="16" width="24" height="70" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
                  <line x1="256" y1="86" x2="304" y2="86" stroke="#059669" strokeWidth="3" />
                </g>
              );
            })()}
            {progress > 0.88 && (
              <g>
                <circle cx="280" cy="146" r="4.5" fill="#059669" />
                <text x="280" y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065F46">
                  어미자 끝 기준면을 상면에 수직 밀착 후 깊이 바를 바닥에 접촉
                </text>
              </g>
            )}
          </g>
        )}

        {toolId === 'micrometer' && (
          <g>
            {/* U자 프레임 & 앤빌 */}
            <path
              d="M170 72 C125 72, 125 148, 220 148 C305 148, 315 110, 315 72"
              fill="none"
              stroke="#475569"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* 고정 앤빌 */}
            <rect x="172" y="64" width="28" height="16" fill="#334155" />

            {/* 공작물 */}
            <rect x="200" y="52" width="76" height="40" rx="2" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
            <text x="238" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
              정밀 외경
            </text>

            {/* 스핀들 + 슬리브 + 심블 + 래칫 스톱 */}
            <rect x="315" y="60" width="90" height="24" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
            <g transform={`translate(${(1 - ease) * 32}, 0)`}>
              {/* 측정 스핀들 축 */}
              <rect x="276" y="66" width="42" height="12" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
              {/* 회전 심블 */}
              <rect x="364" y="56" width="60" height="32" rx="3" fill="#E2E8F0" stroke="#1D4ED8" strokeWidth="1.8" />
              {/* 끝단 래칫 스톱 (강조) */}
              <rect x="424" y="62" width="24" height="20" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
              <text x="436" y="46" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">
                래칫 스톱
              </text>
            </g>

            {ease > 0.85 && (
              <g>
                <circle cx="200" cy="72" r="4.5" fill="#059669" />
                <circle cx="276" cy="72" r="4.5" fill="#059669" />
                <text x="280" y="176" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065F46">
                  접촉 직전부터 래칫 스톱을 2~3회 딸깍거릴 때까지 돌려 일정한 측정력 유지
                </text>
              </g>
            )}
          </g>
        )}

        {toolId === 'gauge_block' && (
          <g>
            {/* 정반 (기준 평면) */}
            <rect x="60" y="144" width="440" height="18" rx="3" fill="#475569" />

            {/* 좌측: 게이지 블록 조합 (기준 길이) */}
            <rect x="130" y="106" width="66" height="38" fill="#FDE68A" stroke="#B45309" strokeWidth="1.8" />
            <rect
              x="130"
              y={78 - (1 - ease) * 20}
              width="66"
              height="28"
              fill="#FCD34D"
              stroke="#B45309"
              strokeWidth="1.8"
            />
            <text x="163" y="130" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#78350F">
              20.00mm
            </text>
            <text x="163" y={96 - (1 - ease) * 20} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#78350F">
              10.05mm
            </text>
            <text x="163" y="50" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">
              기준 게이지 조합 (30.05mm)
            </text>

            {/* 우측: 비교측정 대상 공작물 + 다이얼 게이지(비교기) */}
            <rect x="330" y="78" width="84" height="66" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
            <text x="372" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
              비교 공작물
            </text>

            {/* 비교 측정 스탠드 / 다이얼 지시 */}
            <g transform={`translate(${(1 - ease) * -170}, 0)`}>
              <circle cx="372" cy="36" r="18" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="372" y1="36" x2="372" y2="23" stroke="#DC2626" strokeWidth="2" />
              <line x1="372" y1="54" x2="372" y2="78" stroke="#334155" strokeWidth="3" />
              <circle cx="372" cy="78" r="4" fill="#059669" />
            </g>

            <text x="280" y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E40AF">
              게이지 블록은 직접 자처럼 재는 도구가 아니라, 기준 길이 설정·비교측정·측정기 교정용 기준입니다
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
