import type { SafetyItem } from '../../data/education/safetyData';

interface SafetyIllustrationProps {
  id: SafetyItem['illustrationId'];
}

export function SafetyIllustration({ id }: SafetyIllustrationProps) {
  return (
    <svg
      viewBox="0 0 180 120"
      className="h-28 w-full rounded-lg border border-metal-200 bg-metal-50"
      role="img"
      aria-label={`산업안전 일러스트: ${id}`}
    >
      {/* 공통 배경 그리드 라인 */}
      <rect x="0" y="0" width="180" height="120" fill="#F8FAFC" />
      <line x1="12" y1="106" x2="168" y2="106" stroke="#CBD5E1" strokeWidth="2" />

      {id === 'ppe' && (
        <g>
          {/* 보안경 */}
          <rect x="22" y="28" width="58" height="24" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M48 38 Q51 34 54 38" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          <line x1="22" y1="36" x2="14" y2="40" stroke="#334155" strokeWidth="2.5" />
          <line x1="80" y1="36" x2="88" y2="40" stroke="#334155" strokeWidth="2.5" />
          <text x="51" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A8A">보안경</text>

          {/* 안전화 */}
          <path
            d="M104 42 L126 42 L130 62 L156 68 Q162 70 160 80 L102 80 Z"
            fill="#DBEAFE"
            stroke="#1D4ED8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M138 64 Q158 66 158 76 L138 76 Z" fill="#94A3B8" />
          <rect x="102" y="78" width="58" height="6" rx="2" fill="#334155" />
          <text x="131" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E3A8A">안전화</text>
        </g>
      )}

      {id === 'sleeve_jewelry' && (
        <g>
          {/* 단정한 소매 */}
          <rect x="24" y="34" width="48" height="28" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
          <rect x="64" y="34" width="12" height="28" rx="2" fill="#1D4ED8" />
          <circle cx="88" cy="48" r="10" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
          <path d="M40 82 L46 88 L56 76" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
          <text x="56" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fill="#065F46">단정한 소매</text>

          {/* 반지/시계 금지 */}
          <circle cx="132" cy="48" r="16" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <circle cx="132" cy="48" r="7" fill="none" stroke="#334155" strokeWidth="2" />
          <line x1="120" y1="36" x2="144" y2="60" stroke="#DC2626" strokeWidth="2.5" />
          <text x="132" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">장신구 제거</text>
        </g>
      )}

      {id === 'no_gloves_rotating' && (
        <g>
          {/* 회전 척 심볼 */}
          <circle cx="52" cy="54" r="24" fill="#E2E8F0" stroke="#334155" strokeWidth="2.2" />
          <circle cx="52" cy="54" r="9" fill="#94A3B8" stroke="#334155" strokeWidth="1.8" />
          <path d="M36 28 A28 28 0 0 1 68 28" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="70,28 63,24 66,32" fill="#D97706" />

          {/* 장갑 금지 */}
          <circle cx="128" cy="54" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <path
            d="M118 66 L118 46 L122 46 L122 54 L125 42 L129 42 L129 54 L132 43 L136 43 L136 56 L140 50 L143 52 L137 66 Z"
            fill="#FFFFFF"
            stroke="#334155"
            strokeWidth="1.6"
          />
          <line x1="111" y1="37" x2="145" y2="71" stroke="#DC2626" strokeWidth="3" />
          <text x="90" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">회전부 작업 시 장갑 금지</text>
        </g>
      )}

      {id === 'keep_clear_spindle' && (
        <g>
          {/* 스핀들 & 회전 영역 */}
          <rect x="34" y="18" width="34" height="30" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
          <rect x="44" y="48" width="14" height="26" fill="#94A3B8" stroke="#334155" strokeWidth="1.8" />
          <ellipse cx="51" cy="64" rx="22" ry="7" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="26" y="82" width="50" height="14" rx="2" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.8" />

          {/* 접근 금지 */}
          <circle cx="132" cy="52" r="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <line x1="116" y1="36" x2="148" y2="68" stroke="#DC2626" strokeWidth="3" />
          <text x="132" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#991B1B">STOP</text>
          <text x="132" y="94" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">회전 중 접근 금지</text>
        </g>
      )}

      {id === 'estop' && (
        <g>
          <rect x="52" y="22" width="76" height="66" rx="10" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="90" cy="55" r="20" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
          <circle cx="90" cy="55" r="13" fill="#EF4444" />
          <text x="90" y="58" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">E-STOP</text>
          <text x="90" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">비상정지 위치 숙지</text>
        </g>
      )}

      {id === 'door_interlock' && (
        <g>
          {/* 장비 캐비닛과 닫힌 안전문 */}
          <rect x="34" y="22" width="112" height="68" rx="6" fill="#E2E8F0" stroke="#334155" strokeWidth="2.2" />
          <rect x="50" y="32" width="52" height="44" rx="3" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
          <line x1="58" y1="40" x2="72" y2="54" stroke="#93C5FD" strokeWidth="2" />
          {/* 잠금 자물쇠 */}
          <rect x="114" y="48" width="20" height="16" rx="3" fill="#10B981" stroke="#065F46" strokeWidth="1.8" />
          <path d="M118 48 V42 A6 6 0 0 1 130 42 V48" fill="none" stroke="#065F46" strokeWidth="2" />
          <text x="90" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="#065F46">안전문 닫힘 · 인터록 확인</text>
        </g>
      )}

      {id === 'interference' && (
        <g>
          {/* 척/바이스와 공구 사이의 경고 거리 */}
          <rect x="24" y="42" width="38" height="40" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
          <rect x="62" y="52" width="32" height="20" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.8" />
          <polygon points="122,40 156,40 156,56 112,56" fill="#334155" />
          <line x1="94" y1="54" x2="112" y2="54" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />
          <polygon points="103,24 94,40 112,40" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
          <text x="103" y="37" textAnchor="middle" fontSize="9" fontWeight="800" fill="#78350F">!</text>
          <text x="90" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400E">공구 · 척 · 바이스 간섭 주의</text>
        </g>
      )}

      {id === 'housekeeping' && (
        <g>
          {/* 정리된 공구대 및 빗자루/정돈 */}
          <rect x="28" y="34" width="70" height="46" rx="5" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
          <rect x="38" y="44" width="14" height="26" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <rect x="58" y="44" width="14" height="26" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <rect x="78" y="44" width="12" height="26" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.6" />
          <circle cx="134" cy="56" r="18" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          <path d="M126 56 L132 62 L144 49" fill="none" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
          <text x="90" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fill="#065F46">작업장 주변 정돈 · 청결 유지</text>
        </g>
      )}

      {id === 'chip_tool' && (
        <g>
          {/* 정지 상태 + 전용 칩 브러시/후크 */}
          <rect x="24" y="24" width="38" height="20" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="43" y="37" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#991B1B">완전 정지</text>
          {/* 칩 후크/브러시 */}
          <line x1="72" y1="74" x2="122" y2="34" stroke="#1D4ED8" strokeWidth="4" strokeLinecap="round" />
          <path d="M122 34 L132 26 Q138 30 132 38" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          {/* 칩 */}
          <path d="M116 74 Q124 68 132 76 Q140 82 148 74" fill="none" stroke="#64748B" strokeWidth="2.2" />
          <path d="M126 84 Q134 78 142 86" fill="none" stroke="#64748B" strokeWidth="2.2" />
          <text x="90" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1E3A8A">정지 후 전용 도구로 칩 제거</text>
        </g>
      )}
    </svg>
  );
}
