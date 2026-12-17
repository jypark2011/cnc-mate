export interface SafetyItem {
  id: string;
  order: number;
  title: string;
  shortRule: string;
  description: string;
  whyImportant: string;
  illustrationId:
    | 'ppe'
    | 'sleeve_jewelry'
    | 'no_gloves_rotating'
    | 'keep_clear_spindle'
    | 'estop'
    | 'door_interlock'
    | 'interference'
    | 'housekeeping'
    | 'chip_tool';
}

export const SAFETY_ITEMS: SafetyItem[] = [
  {
    id: 'safety-01',
    order: 1,
    title: '보안경 및 안전화 착용',
    shortRule: '눈과 발 보호구 필수 착용',
    description: '실습실 입장 후 작업 전 반드시 보안경과 안전화를 착용합니다.',
    whyImportant: '날아오는 칩·절삭유로부터 눈을 보호하고 무거운 공작물·공구 낙하 사고를 예방합니다.',
    illustrationId: 'ppe',
  },
  {
    id: 'safety-02',
    order: 2,
    title: '작업복 소매 및 장신구 관리',
    shortRule: '헐렁한 소매·반지·목걸이 제거',
    description: '작업복 소매는 단정히 여미고 시계, 반지, 목걸이 등 장신구는 착용하지 않습니다.',
    whyImportant: '회전체에 소매나 장신구가 걸리면 큰 부상으로 이어질 수 있습니다.',
    illustrationId: 'sleeve_jewelry',
  },
  {
    id: 'safety-03',
    order: 3,
    title: '회전부 작업 시 장갑 말림 위험',
    shortRule: '회전 기계 앞 면장갑 착용 금지',
    description: '척, 스핀들 등 회전부 근처에서 작업할 때는 장갑이 말려 들어갈 위험이 있습니다.',
    whyImportant: '장갑 실밥이나 천이 회전부에 감기면 손까지 함께 끌려 들어가는 중대 사고가 발생합니다.',
    illustrationId: 'no_gloves_rotating',
  },
  {
    id: 'safety-04',
    order: 4,
    title: '척과 스핀들 접근 금지',
    shortRule: '회전 중 손·얼굴·측정기 접근 금지',
    description: '스핀들과 척이 회전하는 동안 절대 내부로 손을 넣거나 가까이 다가가지 않습니다.',
    whyImportant: '공구·척 조에 부딪히거나 칩이 튀어 심각한 부상을 입을 수 있습니다.',
    illustrationId: 'keep_clear_spindle',
  },
  {
    id: 'safety-05',
    order: 5,
    title: '비상정지 버튼 위치 확인',
    shortRule: '작업 전 빨간 버섯형 E-STOP 숙지',
    description: '조작 패널과 장비 본체의 비상정지(E-STOP) 버튼 위치를 가장 먼저 확인합니다.',
    whyImportant: '이상 소음, 충돌 위험, 돌발 상황 시 즉시 누를 수 있어야 피해를 최소화합니다.',
    illustrationId: 'estop',
  },
  {
    id: 'safety-06',
    order: 6,
    title: '장비 문 및 안전장치 확인',
    shortRule: '가공 시 안전문 닫힘 및 인터록 유지',
    description: '가공 실행 전 장비 문이 완전히 닫히고 안전 인터록이 정상 작동하는지 확인합니다.',
    whyImportant: '칩·절삭유 비산과 회전부 노출을 막아주는 핵심 보호 장치입니다.',
    illustrationId: 'door_interlock',
  },
  {
    id: 'safety-07',
    order: 7,
    title: '공구와 공작물 사이의 간섭 주의',
    shortRule: '급속 이송 전 척·바이스 간섭 점검',
    description: '공구 교환, 원점 설정, 프로그램 실행 전 척·바이스와 공구가 부딪히지 않는지 살핍니다.',
    whyImportant: '공구나 고정 장치 충돌은 장비 손상과 파편 비산 사고를 일으킵니다.',
    illustrationId: 'interference',
  },
  {
    id: 'safety-08',
    order: 8,
    title: '작업장 정리',
    shortRule: '바닥 유분·공구·이물질 즉시 정돈',
    description: '장비 주변 바닥의 절삭유 물기와 불필요한 공구·측정기를 항상 정돈합니다.',
    whyImportant: '미끄러짐·넘어짐 사고를 막고 공구 혼동을 줄입니다.',
    illustrationId: 'housekeeping',
  },
  {
    id: 'safety-09',
    order: 9,
    title: '장비 정지 후 전용 도구를 이용한 칩 제거',
    shortRule: '완전 정지 후 브러시·칩 후크 사용',
    description: '칩 제거는 반드시 장비가 완전히 정지한 뒤 브러시나 칩 후크 등 전용 도구로 수행합니다.',
    whyImportant: '맨손으로 만지면 날카로운 칩에 베이거나 화상을 입을 수 있습니다.',
    illustrationId: 'chip_tool',
  },
];
