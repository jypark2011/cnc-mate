export function ToolConditionComparisonSvg() {
  return (
    <svg
      viewBox="0 0 600 180"
      className="w-full rounded-xl border border-metal-200 bg-metal-50"
      role="img"
      aria-label="정상 공구, 마모 공구, 파손 공구 비교 도식"
    >
      <rect x="0" y="0" width="600" height="180" fill="#F8FAFC" />

      {/* 1. 정상 공구 */}
      <g transform="translate(18, 16)">
        <rect x="0" y="0" width="176" height="148" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
        <rect x="14" y="12" width="68" height="22" rx="6" fill="#D1FAE5" />
        <text x="48" y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065F46">정상 공구</text>
        {/* 예리한 날끝 */}
        <polygon points="48,104 48,60 118,60 132,76 118,104" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        <polygon points="108,60 132,76 112,86" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
        <text x="88" y="128" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">날끝이 예리하고 매끈함</text>
      </g>

      {/* 2. 마모 공구 */}
      <g transform="translate(212, 16)">
        <rect x="0" y="0" width="176" height="148" rx="10" fill="#FFFFFF" stroke="#FCD34D" strokeWidth="2" />
        <rect x="14" y="12" width="68" height="22" rx="6" fill="#FEF3C7" />
        <text x="48" y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">마모 공구</text>
        {/* 둥글어진 날끝 + 마모 band */}
        <polygon points="48,104 48,60 118,60 125,74 118,104" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        <path d="M108 60 Q124 68 122 80 L112 86 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
        <line x1="118" y1="68" x2="128" y2="62" stroke="#D97706" strokeWidth="2" />
        <text x="88" y="128" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#92400E">인선 둥글어짐 · 발열/치수 변함</text>
      </g>

      {/* 3. 파손 공구 */}
      <g transform="translate(406, 16)">
        <rect x="0" y="0" width="176" height="148" rx="10" fill="#FFFFFF" stroke="#FECACA" strokeWidth="2" />
        <rect x="14" y="12" width="68" height="22" rx="6" fill="#FEE2E2" />
        <text x="48" y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill="#991B1B">파손 공구</text>
        {/* 깨진 날끝 */}
        <polygon points="48,104 48,60 110,60 105,70 118,76 112,86 118,104" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        <polygon points="104,60 112,67 104,74 114,82 106,86" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
        <line x1="116" y1="62" x2="132" y2="54" stroke="#DC2626" strokeWidth="2" />
        <line x1="120" y1="74" x2="136" y2="74" stroke="#DC2626" strokeWidth="2" />
        <text x="88" y="128" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#991B1B">날끝 깨짐 · 즉시 교체 필수</text>
      </g>
    </svg>
  );
}

export function ToolShapeSvg({ toolId }: { toolId: string }) {
  return (
    <svg
      viewBox="0 0 140 90"
      className="h-24 w-36 shrink-0 rounded-lg border border-metal-200 bg-metal-50"
      role="img"
      aria-label={`공구 개략 도식: ${toolId}`}
    >
      <rect x="0" y="0" width="140" height="90" fill="#F8FAFC" />

      {/* 선반 공구 */}
      {toolId === 'lathe-t01' && (
        <g>
          <rect x="18" y="42" width="76" height="22" rx="2" fill="#475569" />
          <polygon points="94,42 118,32 108,58 94,64" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
          <polygon points="106,37 120,31 112,48" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
        </g>
      )}
      {toolId === 'lathe-t03' && (
        <g>
          <rect x="18" y="44" width="76" height="20" rx="2" fill="#475569" />
          <polygon points="94,44 122,28 110,56 94,64" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
          <polygon points="110,35 124,26 116,44" fill="#3B82F6" stroke="#1E40AF" strokeWidth="1.2" />
        </g>
      )}
      {toolId === 'lathe-t05' && (
        <g>
          <rect x="18" y="40" width="66" height="24" rx="2" fill="#475569" />
          <rect x="84" y="46" width="38" height="10" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
          <rect x="114" y="45" width="10" height="12" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
        </g>
      )}
      {toolId === 'lathe-t07' && (
        <g>
          <rect x="18" y="44" width="74" height="20" rx="2" fill="#475569" />
          <polygon points="92,44 124,44 114,54 92,64" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
          <polygon points="112,44 125,44 118,34" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
        </g>
      )}

      {/* 밀링 공구 (수직 스핀들 방향) */}
      {toolId === 'milling-t01' && (
        <g>
          <rect x="58" y="10" width="24" height="44" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
          <polygon points="58,54 82,54 74,70 66,70" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
          <polygon points="67,70 73,70 70,80" fill="#1D4ED8" />
        </g>
      )}
      {toolId === 'milling-t02' && (
        <g>
          <rect x="61" y="10" width="18" height="58" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
          <line x1="61" y1="26" x2="79" y2="38" stroke="#334155" strokeWidth="1.8" />
          <line x1="61" y1="42" x2="79" y2="54" stroke="#334155" strokeWidth="1.8" />
          <polygon points="61,68 79,68 70,80" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
        </g>
      )}
      {toolId === 'milling-t03' && (
        <g>
          <rect x="62" y="10" width="16" height="26" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
          <path d="M60 36 L80 40 L60 44 L80 48 L60 52 L80 56 L60 60 L80 64 L70 76 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="1.4" />
        </g>
      )}
      {toolId === 'milling-t04' && (
        <g>
          <rect x="57" y="12" width="26" height="62" fill="#94A3B8" stroke="#1E3A8A" strokeWidth="1.6" />
          <line x1="57" y1="28" x2="83" y2="44" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="57" y1="46" x2="83" y2="62" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="57" y1="74" x2="83" y2="74" stroke="#1E3A8A" strokeWidth="2.5" />
        </g>
      )}
      {toolId === 'milling-t05' && (
        <g>
          <rect x="58" y="12" width="24" height="38" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
          <polygon points="54,50 86,50 70,76" fill="#CBD5E1" stroke="#1D4ED8" strokeWidth="1.8" />
        </g>
      )}
      {toolId === 'milling-t06' && (
        <g>
          <rect x="58" y="12" width="24" height="48" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
          <path d="M58 60 A12 12 0 0 0 82 60 Z" fill="#60A5FA" stroke="#1E40AF" strokeWidth="1.6" />
          <line x1="58" y1="30" x2="82" y2="44" stroke="#334155" strokeWidth="1.8" />
        </g>
      )}
      {toolId === 'milling-t07' && (
        <g>
          <rect x="59" y="10" width="22" height="32" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
          <line x1="70" y1="42" x2="70" y2="54" stroke="#D97706" strokeWidth="3" />
          <rect x="61" y="54" width="18" height="22" rx="3" fill="#E2E8F0" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="70" y="86" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400E">규격 교체 가능</text>
        </g>
      )}
    </svg>
  );
}
