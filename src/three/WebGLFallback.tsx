import { AlertTriangle, Cpu } from 'lucide-react';
import type { MachineId, WorkpieceDimensions } from '../types/machine';

interface WebGLFallbackProps {
  machine: MachineId;
  dimensions: WorkpieceDimensions;
  activeToolLabel: string | null;
  reason?: string;
}

export function WebGLFallback({
  machine,
  dimensions,
  activeToolLabel,
  reason = '현재 브라우저 또는 기기에서 3D WebGL 가속을 사용할 수 없어 정적 교육용 도식으로 표시합니다.',
}: WebGLFallbackProps) {
  return (
    <div className="flex h-full min-h-[280px] flex-col justify-between rounded-xl border border-metal-200 bg-metal-50 p-4">
      <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{reason}</span>
      </div>

      <div className="my-3 flex flex-1 items-center justify-center">
        {machine === 'lathe' ? (
          <svg
            viewBox="0 0 420 220"
            className="w-full max-w-md rounded-lg border border-metal-200 bg-white"
            role="img"
            aria-label="선반 가상 기계 정적 대체 도식"
          >
            <rect width="420" height="220" fill="#F8FAFC" />
            {/* 척 및 조 */}
            <rect x="44" y="54" width="46" height="106" rx="4" fill="#64748B" stroke="#334155" strokeWidth="2" />
            <rect x="90" y="66" width="26" height="18" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <rect x="90" y="130" width="26" height="18" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            {/* 공작물 */}
            <rect x="102" y="84" width="128" height="46" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
            <text x="166" y="111" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
              Ø{dimensions.lathe.diameter} × {dimensions.lathe.length}mm
            </text>
            {/* 터릿 & 4종 바이트 */}
            <rect x="278" y="118" width="76" height="60" rx="8" fill="#475569" stroke="#1E293B" strokeWidth="2" />
            <polygon points="244,126 278,126 278,142 238,136" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
            <text x="316" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
              터릿 (1·3·5·7번)
            </text>
            {/* X/Z축 */}
            <line x1="230" y1="42" x2="290" y2="42" stroke="#2563EB" strokeWidth="2.5" />
            <polygon points="290,42 282,37 282,47" fill="#2563EB" />
            <text x="304" y="46" fontSize="11" fontWeight="800" fill="#1D4ED8">+Z</text>
            <line x1="230" y1="42" x2="230" y2="12" stroke="#DC2626" strokeWidth="2.5" />
            <polygon points="230,12 225,20 235,20" fill="#DC2626" />
            <text x="242" y="20" fontSize="11" fontWeight="800" fill="#DC2626">+X</text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 420 220"
            className="w-full max-w-md rounded-lg border border-metal-200 bg-white"
            role="img"
            aria-label="밀링 가상 기계 정적 대체 도식"
          >
            <rect width="420" height="220" fill="#F8FAFC" />
            {/* 테이블 */}
            <rect x="44" y="168" width="332" height="22" rx="4" fill="#64748B" stroke="#334155" strokeWidth="2" />
            {/* 바이스 및 조, 핸들 */}
            <rect x="108" y="148" width="200" height="20" fill="#475569" />
            <rect x="116" y="106" width="26" height="42" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
            <rect x="274" y="106" width="26" height="42" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <line x1="300" y1="128" x2="344" y2="128" stroke="#334155" strokeWidth="4" />
            <circle cx="348" cy="128" r="7" fill="#1D4ED8" />
            {/* 평행대 & 공작물 */}
            <rect x="148" y="136" width="16" height="12" fill="#F59E0B" />
            <rect x="252" y="136" width="16" height="12" fill="#F59E0B" />
            <rect x="142" y="96" width="132" height="40" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
            <text x="208" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
              {dimensions.milling.width}×{dimensions.milling.depth}×{dimensions.milling.height}mm
            </text>
            {/* 스핀들 */}
            <rect x="188" y="16" width="40" height="36" rx="4" fill="#475569" />
            <rect x="201" y="52" width="14" height="32" fill="#94A3B8" stroke="#1E3A8A" strokeWidth="1.5" />
            {/* X/Y/Z축 */}
            <line x1="34" y1="68" x2="78" y2="68" stroke="#DC2626" strokeWidth="2.5" />
            <text x="84" y="72" fontSize="10" fontWeight="800" fill="#DC2626">+X</text>
            <line x1="34" y1="68" x2="54" y2="50" stroke="#059669" strokeWidth="2.5" />
            <text x="58" y="48" fontSize="10" fontWeight="800" fill="#059669">+Y</text>
            <line x1="34" y1="68" x2="34" y2="26" stroke="#2563EB" strokeWidth="2.5" />
            <text x="38" y="28" fontSize="10" fontWeight="800" fill="#1D4ED8">+Z</text>
          </svg>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-metal-600">
        <span className="inline-flex items-center gap-1.5 font-semibold text-metal-800">
          <Cpu className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <span>{machine === 'lathe' ? '현대위아 CNC 선반 (대체 도식)' : '두산 MCT 밀링 (대체 도식)'}</span>
        </span>
        {activeToolLabel && (
          <span className="rounded bg-white px-2 py-0.5 font-semibold text-brand-700">
            현재 공구: {activeToolLabel}
          </span>
        )}
      </div>
    </div>
  );
}
