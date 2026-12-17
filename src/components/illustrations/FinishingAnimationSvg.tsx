import { useEffect, useState } from 'react';
import { Lock, Pause, Play, RotateCcw, ShieldAlert } from 'lucide-react';

export function FinishingAnimationSvg() {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let startTime: number | null = null;
    const duration = 2600;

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
  }, [isPlaying]);

  const handleReplay = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  // 줄(File)의 왕복 이동 (고정된 공작물 모서리 위에서만 가볍게 이동)
  const strokeOffset = Math.sin(progress * Math.PI * 4) * 26;
  const burrOpacity = Math.max(0, 1 - progress * 1.15);
  const chamferClean = progress > 0.7;

  return (
    <div className="space-y-3 rounded-2xl border border-metal-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>장비 완전 정지 · 공작물 안전 고정 상태</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-800">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            <span>회전 중 줄질 절대 금지</span>
          </span>
        </div>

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
            className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand-700"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>일시정지</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{progress >= 1 ? '다시 보기' : '재생'}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 rounded-lg border border-metal-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-metal-700 transition hover:bg-metal-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>반복</span>
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 560 220"
        className="w-full rounded-xl border border-metal-200 bg-metal-50"
        role="img"
        aria-label="정지 및 고정된 공작물 모서리의 버 제거 줄질 애니메이션"
      >
        <rect x="0" y="0" width="560" height="220" fill="#F8FAFC" />

        {/* 작업대 바이스 고정 표현 */}
        <rect x="70" y="166" width="420" height="22" rx="4" fill="#475569" />
        <rect x="130" y="114" width="38" height="52" fill="#64748B" stroke="#334155" strokeWidth="2" />
        <rect x="332" y="114" width="38" height="52" fill="#64748B" stroke="#334155" strokeWidth="2" />

        {/* 완전 정지한 고정 공작물 */}
        <polygon
          points="168,86 318,86 332,100 332,158 168,158"
          fill="#BFDBFE"
          stroke="#1D4ED8"
          strokeWidth="2.2"
        />
        <text
          x="250"
          y="128"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#1E3A8A"
        >
          안전하게 고정된 정지 공작물
        </text>

        {/* 모서리 버(Burr) 강조 (점차 제거됨) */}
        <g opacity={burrOpacity}>
          <path
            d="M316 86 L325 76 L329 86 L337 82 L332 94"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="1.8"
          />
          <circle
            cx="326"
            cy="88"
            r="16"
            fill="none"
            stroke="#D97706"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
          <text
            x="388"
            y="68"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#B45309"
          >
            제거 대상 버(Burr)
          </text>
        </g>

        {/* 버 제거 완료 표시 */}
        {chamferClean && (
          <g>
            <line
              x1="316"
              y1="86"
              x2="332"
              y2="102"
              stroke="#059669"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <text
              x="408"
              y="108"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#065F46"
            >
              모따기 유지 · 버 제거 완료
            </text>
          </g>
        )}

        {/* 수공구 줄(File) 애니메이션 */}
        <g transform={`translate(${strokeOffset}, ${-strokeOffset * 0.45}) rotate(-28 326 76)`}>
          {/* 줄 손잡이 */}
          <rect x="380" y="64" width="66" height="18" rx="7" fill="#1E40AF" stroke="#1E3A8A" strokeWidth="1.5" />
          {/* 줄 몸체 */}
          <rect x="255" y="67" width="125" height="12" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
          <line x1="265" y1="73" x2="370" y2="73" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>

        {/* 하단 설명 */}
        <text x="280" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
          고정된 공작물의 모서리 버만 가볍게 제거하고, 과도한 줄질로 치수를 손상하지 마세요.
        </text>
      </svg>
    </div>
  );
}
