export interface DimensionConceptItem {
  id: string;
  title: string;
  description: string;
}

export const DIMENSION_CONCEPT_ITEMS: DimensionConceptItem[] = [
  {
    id: 'dim-drawing',
    title: '도면 치수 확인',
    description:
      '가공 전 도면의 기준면, 외경/내경, 길이/깊이 및 모따기 치수를 정확히 읽고 혼동하지 않도록 체크합니다.',
  },
  {
    id: 'dim-tolerance',
    title: '목표 치수와 공차',
    description:
      '목표 치수(기준 치수)뿐만 아니라 허용되는 상한·하한 편차(공차 범위)를 함께 확인해 합격 기준을 파악합니다.',
  },
  {
    id: 'dim-rough-finish',
    title: '황삭과 정삭의 차이',
    description:
      '황삭은 살을 빠르게 제거하는 공정이고, 정삭은 목표 치수와 매끄러운 표면을 완성하는 최종 다듬질 공정입니다.',
  },
  {
    id: 'dim-allowance',
    title: '정삭 여유',
    description:
      '황삭에서 바로 목표 치수까지 깎지 않고 정삭 공구가 깎을 최소한의 여유 살을 남겨 두어야 정밀도가 유지됩니다.',
  },
  {
    id: 'dim-intermediate',
    title: '중간 치수 측정의 중요성',
    description:
      '정삭 전이나 핵심 구간 이후 중간 치수를 확인하면 불량을 미리 예방할 수 있습니다. (반드시 장비 정지 후 측정)',
  },
  {
    id: 'dim-wear',
    title: '공구 마모에 따른 치수 변화',
    description:
      '공구 날끝이 닳으면 선반 외경은 커지고 내경은 작아지는 등 가공 치수가 점차 목표에서 멀어집니다.',
  },
  {
    id: 'dim-thermal',
    title: '열팽창에 따른 측정 오차',
    description:
      '가공열이 남아 있는 공작물을 바로 측정하면 팽창된 치수가 읽히므로 상온 냉각 상태를 고려해야 합니다.',
  },
  {
    id: 'dim-final',
    title: '최종 치수 검사',
    description:
      '가공과 버 제거, 세척이 끝난 후 검증된 측정기(버니어캘리퍼스, 마이크로미터 등)로 도면 공차 내 여부를 확인합니다.',
  },
];

export interface SafetyChecklistItem {
  id: string;
  order: number;
  question: string;
  detail: string;
}

export const PRE_MACHINING_CHECKLIST: SafetyChecklistItem[] = [
  {
    id: 'chk-1',
    order: 1,
    question: 'GV CNC 등에서 가공 프로그램을 사전 검증했는가?',
    detail: '경로 오류나 비정상 급속 이송(G00) 구간이 없는지 시뮬레이션/백플롯으로 먼저 점검합니다.',
  },
  {
    id: 'chk-2',
    order: 2,
    question: '프로그램과 실제 공구 번호가 일치하는가?',
    detail: '터릿/매거진의 실제 공구 번호(T코드)와 길이/형상 보정 번호가 일치하는지 확인합니다.',
  },
  {
    id: 'chk-3',
    order: 3,
    question: '원점 및 공구 보정값을 확인했는가?',
    detail: '작업좌표계(G54 등)와 각 공구의 X/Y/Z 보정값이 올바르게 입력되었는지 점검합니다.',
  },
  {
    id: 'chk-4',
    order: 4,
    question: '공작물 고정 상태를 확인했는가?',
    detail: '척 조 물림·돌출 상태 또는 바이스·평행대 밀착 및 조임 상태를 최종 확인합니다.',
  },
  {
    id: 'chk-5',
    order: 5,
    question: '공구와 척 또는 바이스 사이의 간섭 가능성을 확인했는가?',
    detail: '가공 경로 및 공구 교환 위치에서 척 조, 바이스 조, 평행대와 부딪히지 않는지 확인합니다.',
  },
  {
    id: 'chk-6',
    order: 6,
    question: '절삭유 공급 상태를 확인했는가?',
    detail: '절삭유 수위, 농도 및 노즐 분사 방향이 절삭 지점을 향하는지 확인합니다.',
  },
  {
    id: 'chk-7',
    order: 7,
    question: '장비 문과 안전장치를 확인했는가?',
    detail: '안전문이 완전히 닫혔고 비상정지 버튼이 해제/작동 가능 상태인지 확인합니다.',
  },
  {
    id: 'chk-8',
    order: 8,
    question: '지도자의 작업 확인을 받았는가?',
    detail: '실제 가동 전 담당 교수 또는 실습 지도자에게 세팅 상태와 프로그램 확인을 받습니다.',
  },
];
