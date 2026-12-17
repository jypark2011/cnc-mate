export function ChipComparisonSvg() {
  return (
    <svg
      viewBox="0 0 560 175"
      className="w-full rounded-xl border border-metal-200 bg-metal-50"
      role="img"
      aria-label="정상적인 칩 배출과 칩 적체·감김 비교 도식"
    >
      <rect x="0" y="0" width="560" height="175" fill="#F8FAFC" />

      {/* 정상 배출 */}
      <g transform="translate(16, 14)">
        <rect x="0" y="0" width="256" height="146" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
        <rect x="12" y="10" width="96" height="22" rx="6" fill="#D1FAE5" />
        <text x="60" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065F46">원활한 칩 배출</text>

        <rect x="30" y="48" width="90" height="28" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="124,62 160,52 160,72" fill="#475569" />
        {/* 아래로 떨어지는 끊어진 칩 */}
        <path d="M114 82 Q120 88 112 94" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M126 92 Q132 98 124 104" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M110 104 Q116 110 108 116" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
        <text x="128" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill="#065F46">
          칩이 절삭 영역 밖으로 떨어져 재절삭 없음
        </text>
      </g>

      {/* 칩 쌓임 및 감김 */}
      <g transform="translate(288, 14)">
        <rect x="0" y="0" width="256" height="146" rx="10" fill="#FFFFFF" stroke="#FECACA" strokeWidth="2" />
        <rect x="12" y="10" width="110" height="22" rx="6" fill="#FEE2E2" />
        <text x="67" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#991B1B">칩 적체 및 감김</text>

        <rect x="30" y="48" width="90" height="28" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="124,62 160,52 160,72" fill="#475569" />
        {/* 공구와 공작물 주위에 감긴 칩 */}
        <path
          d="M98 44 C118 34, 148 44, 140 66 C132 88, 96 82, 114 58 C128 40, 166 56, 148 82"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.5"
        />
        <text x="128" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill="#991B1B">
          표면 긁힘·칩 재절삭·공구 파손 위험
        </text>
      </g>
    </svg>
  );
}

export function CuttingHeatSvg() {
  return (
    <svg
      viewBox="0 0 560 185"
      className="w-full rounded-xl border border-metal-200 bg-metal-50"
      role="img"
      aria-label="절삭열 접촉부 강조 및 절삭유 노즐 공급 개념도"
    >
      <defs>
        <radialGradient id="heatGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="560" height="185" fill="#F8FAFC" />

      {/* 좌측: 절삭유 없이 열 집중 */}
      <g transform="translate(16, 14)">
        <rect x="0" y="0" width="256" height="156" rx="10" fill="#FFFFFF" stroke="#FCD34D" strokeWidth="2" />
        <rect x="12" y="10" width="112" height="22" rx="6" fill="#FEF3C7" />
        <text x="68" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">접촉부 절삭열 집중</text>

        <rect x="28" y="64" width="96" height="44" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
        <polygon points="122,82 178,66 178,96" fill="#475569" />
        <circle cx="122" cy="82" r="24" fill="url(#heatGlow)" />
        <circle cx="122" cy="82" r="6" fill="#DC2626" />
        <text x="128" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#92400E">
          열 축적 → 공구 마모 및 공작물 열팽창 증가
        </text>
      </g>

      {/* 우측: 절삭유 노즐 공급 */}
      <g transform="translate(288, 14)">
        <rect x="0" y="0" width="256" height="156" rx="10" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
        <rect x="12" y="10" width="118" height="22" rx="6" fill="#DBEAFE" />
        <text x="71" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1E40AF">절삭유 냉각 · 윤활</text>

        <rect x="28" y="64" width="96" height="44" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
        <polygon points="122,82 178,66 178,96" fill="#475569" />
        {/* 노즐 */}
        <path d="M168 32 L144 50" stroke="#1D4ED8" strokeWidth="6" strokeLinecap="round" />
        <line x1="142" y1="52" x2="124" y2="78" stroke="#3B82F6" strokeWidth="2.5" strokeDasharray="4 3" />
        <line x1="146" y1="54" x2="128" y2="82" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="4 3" />
        <circle cx="122" cy="82" r="9" fill="#93C5FD" opacity="0.65" />
        <text x="128" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1E40AF">
          노즐을 절삭점에 맞춰 냉각·윤활·칩 세척
        </text>
      </g>
    </svg>
  );
}
