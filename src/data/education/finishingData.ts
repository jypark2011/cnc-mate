export interface FinishingTopic {
  id: string;
  order: number;
  title: string;
  description: string;
  caution: string;
}

export const FINISHING_TOPICS: FinishingTopic[] = [
  {
    id: 'finish-1',
    order: 1,
    title: '날카로운 모서리 확인',
    description:
      '가공이 끝난 공작물 외경, 단면, 구멍 입구 및 윤곽 모서리를 눈과 장갑/보호 상태에서 조심히 살펴 날카로운 끝단을 확인합니다.',
    caution: '가공 직후 날카로운 모서리와 칩에 맨손이 베이지 않도록 주의하세요.',
  },
  {
    id: 'finish-2',
    order: 2,
    title: '버(Burr)의 개념',
    description:
      '버(Burr)란 절삭 가공 시 재료가 밀려나며 모서리에 얇고 거칠게 말려 남아 있는 불필요한 돌기를 말합니다.',
    caution: '버가 남아 있으면 조립 불량, 측정 오차, 작업자 손 베임 사고의 원인이 됩니다.',
  },
  {
    id: 'finish-3',
    order: 3,
    title: '줄(File)의 용도',
    description:
      '평줄, 반원줄, 삼각줄 등 형상에 맞는 수공구 줄을 사용해 모서리의 날카로운 버를 부드럽게 다듬습니다.',
    caution: '줄의 이(눈)에 칩이 끼면 가공면에 긁힘을 남기므로 줄 브러시로 자주 털어냅니다.',
  },
  {
    id: 'finish-4',
    order: 4,
    title: '필요한 부분의 버 제거',
    description:
      '장비가 완전히 정지하고 공작물이 바이스나 작업대에 안전하게 고정된 상태에서 버가 생긴 모서리만 가볍게 밀어 제거합니다.',
    caution: '회전 중인 선반 공작물에 줄을 대는 작업은 말림·튕김 사고 위험이 매우 크므로 절대 금지됩니다.',
  },
  {
    id: 'finish-5',
    order: 5,
    title: '과도한 줄질에 따른 치수 손상',
    description:
      '줄로 같은 부위를 너무 세거나 여러 번 갈아내면 정밀하게 가공한 외경·폭·높이 치수가 공차를 벗어날 수 있습니다.',
    caution: '치수를 깎는 것이 아니라 모서리의 버만 살짝 제거한다는 느낌으로 작업합니다.',
  },
  {
    id: 'finish-6',
    order: 6,
    title: '도면상의 모따기 치수 유지',
    description:
      '도면에 지정된 C모따기나 라운드(R) 규격을 벗어나 과도하게 모서리를 깎지 않도록 각도와 횟수를 절제합니다.',
    caution: '정밀 모따기 부위는 프로그램 모따기 가공 상태를 유지하고 미세 버만 정리합니다.',
  },
  {
    id: 'finish-7',
    order: 7,
    title: '표면 긁힘 방지',
    description:
      '줄의 날이나 바이스 조가 정삭된 깨끗한 기준면에 닿아 긁히지 않도록 공작물 고정 위치와 줄 각도를 조절합니다.',
    caution: '연질 소재(AL6061, 황동)는 특히 줄 자국과 바이스 자국이 남기 쉬우므로 보호 패드 등을 활용합니다.',
  },
  {
    id: 'finish-8',
    order: 8,
    title: '세척 및 칩 제거',
    description:
      '버 제거 후 구멍, 나사산, 모서리에 남은 미세 칩과 절삭유를 깨끗이 세척·건조해 품질 검사 전 오염을 없앱니다.',
    caution: '세척이 덜 된 상태로 측정하면 칩이 끼어 측정기 손상과 치수 오차가 발생합니다.',
  },
];
