export function LatheClampingComparisonSvg() {
  return (
    <svg
      viewBox="0 0 560 190"
      className="w-full rounded-xl border border-metal-200 bg-metal-50"
      role="img"
      aria-label="선반 척 정상 고정 상태와 과도한 돌출 상태 비교"
    >
      <rect x="0" y="0" width="560" height="190" fill="#F8FAFC" />

      {/* 좌측: 정상 고정 */}
      <g transform="translate(16, 16)">
        <rect x="0" y="0" width="256" height="158" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
        <rect x="12" y="10" width="84" height="22" rx="6" fill="#D1FAE5" />
        <text x="54" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065F46">정상 고정 상태</text>

        {/* 척 본체 & 조 */}
        <rect x="20" y="46" width="38" height="74" rx="3" fill="#64748B" stroke="#334155" strokeWidth="1.8" />
        <rect x="58" y="52" width="36" height="16" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
        <rect x="58" y="98" width="36" height="16" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
        {/* 공작물 (충분한 물림 + 안정적 돌출) */}
        <rect x="64" y="68" width="96" height="30" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
        <line x1="64" y1="83" x2="160" y2="83" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="4 2" />
        {/* 바이트 여유 거리 */}
        <polygon points="184,92 216,92 216,112 174,104" fill="#334155" />
        <text x="128" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#065F46">
          충분한 물림 · 안정적 돌출 · 간섭 없음
        </text>
      </g>

      {/* 우측: 과도한 돌출 */}
      <g transform="translate(288, 16)">
        <rect x="0" y="0" width="256" height="158" rx="10" fill="#FFFFFF" stroke="#FECACA" strokeWidth="2" />
        <rect x="12" y="10" width="96" height="22" rx="6" fill="#FEE2E2" />
        <text x="60" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#991B1B">과도한 돌출 상태</text>

        {/* 척 본체 & 조 */}
        <rect x="20" y="46" width="38" height="74" rx="3" fill="#64748B" stroke="#334155" strokeWidth="1.8" />
        <rect x="58" y="52" width="24" height="16" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
        <rect x="58" y="98" width="24" height="16" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
        {/* 짧은 물림 + 너무 긴 돌출 + 떨림 표시 */}
        <rect x="70" y="68" width="154" height="30" fill="#FECACA" stroke="#DC2626" strokeWidth="2" />
        <path d="M228 64 Q234 74 228 84 Q222 94 228 104" fill="none" stroke="#DC2626" strokeWidth="2" />
        <path d="M236 66 Q242 75 236 84" fill="none" stroke="#DC2626" strokeWidth="2" />
        <text x="128" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#991B1B">
          물림 부족 · 과도한 돌출 → 떨림/이탈 위험
        </text>
      </g>
    </svg>
  );
}

export function MillingClampingComparisonSvg() {
  return (
    <svg
      viewBox="0 0 560 190"
      className="w-full rounded-xl border border-metal-200 bg-metal-50"
      role="img"
      aria-label="밀링 평행대 정상 밀착 상태와 들뜬 상태 비교"
    >
      <rect x="0" y="0" width="560" height="190" fill="#F8FAFC" />

      {/* 좌측: 평행대 정상 밀착 */}
      <g transform="translate(16, 16)">
        <rect x="0" y="0" width="256" height="158" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
        <rect x="12" y="10" width="108" height="22" rx="6" fill="#D1FAE5" />
        <text x="66" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065F46">평행대 정상 밀착</text>

        {/* 바이스 베이스 및 조 */}
        <rect x="26" y="108" width="204" height="14" fill="#475569" />
        <rect x="36" y="54" width="24" height="54" fill="#64748B" stroke="#334155" strokeWidth="1.6" />
        <rect x="196" y="54" width="24" height="54" fill="#94A3B8" stroke="#334155" strokeWidth="1.6" />
        {/* 평행대 한 쌍 */}
        <rect x="64" y="88" width="16" height="20" fill="#F59E0B" stroke="#92400E" strokeWidth="1.4" />
        <rect x="176" y="88" width="16" height="20" fill="#F59E0B" stroke="#92400E" strokeWidth="1.4" />
        {/* 공작물 밀착 */}
        <rect x="60" y="48" width="136" height="40" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
        <text x="128" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#065F46">
          양쪽 평행대 밀착 · 상면 평행/직각도 유지
        </text>
      </g>

      {/* 우측: 소재 들뜸 */}
      <g transform="translate(288, 16)">
        <rect x="0" y="0" width="256" height="158" rx="10" fill="#FFFFFF" stroke="#FECACA" strokeWidth="2" />
        <rect x="12" y="10" width="108" height="22" rx="6" fill="#FEE2E2" />
        <text x="66" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#991B1B">소재 들뜸 · 기울어짐</text>

        {/* 바이스 베이스 및 조 */}
        <rect x="26" y="108" width="204" height="14" fill="#475569" />
        <rect x="36" y="54" width="24" height="54" fill="#64748B" stroke="#334155" strokeWidth="1.6" />
        <rect x="196" y="54" width="24" height="54" fill="#94A3B8" stroke="#334155" strokeWidth="1.6" />
        {/* 평행대 */}
        <rect x="64" y="88" width="16" height="20" fill="#F59E0B" stroke="#92400E" strokeWidth="1.4" />
        <rect x="176" y="88" width="16" height="20" fill="#F59E0B" stroke="#92400E" strokeWidth="1.4" />
        {/* 기울어지고 들뜬 공작물 */}
        <polygon points="60,48 196,40 196,80 60,88" fill="#FECACA" stroke="#DC2626" strokeWidth="2" />
        <circle cx="184" cy="84" r="3" fill="#DC2626" />
        <text x="184" y="100" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#991B1B">틈새 들뜸</text>
        <text x="128" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#991B1B">
          높이 치수 오차 및 측면 직각도 불량 발생
        </text>
      </g>
    </svg>
  );
}
