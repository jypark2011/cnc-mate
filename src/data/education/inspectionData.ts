import type { MeasuringToolId, VernierMeasureMode } from '../../types/inspection';

export interface VernierModeGuide {
  id: VernierMeasureMode;
  tabLabel: string;
  toolPartName: string;
  contactLocation: string;
  methodSummary: string;
  tiltCaution: string;
  miscontactCaution: string;
}

export const VERNIER_MODE_GUIDES: Record<VernierMeasureMode, VernierModeGuide> = {
  od: {
    id: 'od',
    tabLabel: '외경 측정',
    toolPartName: '버니어캘리퍼스 (외측 측정용 조)',
    contactLocation: '외측 측정용 조의 안쪽 평평한 측정면이 공작물 외경 양쪽 모선에 밀착',
    methodSummary:
      '공작물 축과 어미자가 직각을 이루도록 놓은 뒤, 이동 조를 부드럽게 닫아 외측 측정면 양쪽이 공작물 외경에 고르게 닿도록 합니다.',
    tiltCaution:
      '조가 앞뒤·좌우로 기울어지면 외경이 실제보다 크게 읽히므로 평행 밀착 상태를 확인합니다.',
    miscontactCaution:
      '조 끝단의 아주 얇은 날끝 부분만 걸치거나 엄지 롤러를 과도하게 누르면 측정 오차 및 조 변형이 생깁니다.',
  },
  id: {
    id: 'id',
    tabLabel: '내경 측정',
    toolPartName: '버니어캘리퍼스 (상단 내측 측정용 조)',
    contactLocation: '상단 내측 측정용 조의 바깥쪽 칼날 측정면이 구멍 서로 마주 보는 내벽에 접촉',
    methodSummary:
      '구멍 크기보다 약간 오므린 상태에서 상단 내측 조를 구멍 내부에 넣고, 양쪽 조를 벌려 구멍 중심을 지나는 지름 방향 내벽에 가볍게 접촉합니다.',
    tiltCaution:
      '캘리퍼스가 구멍 축 방향으로 기울거나 중심선을 벗어나면 지름이 아닌 짧은 현의 길이가 측정되어 실제보다 작게 읽힙니다.',
    miscontactCaution:
      '측정용 조의 평행부(날끝 안쪽)가 충분히 들어가지 않고 끝점만 걸치거나 모서리 버에 닿지 않도록 주의합니다.',
  },
  depth: {
    id: 'depth',
    tabLabel: '깊이 측정',
    toolPartName: '버니어캘리퍼스 (깊이 기준면 + 깊이 측정용 바)',
    contactLocation: '어미자 끝단 깊이 기준면이 공작물 상면에 밀착 + 깊이 측정용 바 끝단이 구멍 바닥에 접촉',
    methodSummary:
      '먼저 어미자 끝단의 평평한 기준면을 구멍·홈 주변의 공작물 상면에 흔들림 없이 수직 밀착시킨 뒤, 깊이 측정용 바를 내려 바닥면에 닿게 합니다.',
    tiltCaution:
      '어미자 기준면이 공작물 상면에서 한쪽이라도 뜨거나 측정 바가 수직이 아니면 깊이가 실제보다 크게 측정됩니다.',
    miscontactCaution:
      '구멍 바닥 모서리에 칩·버가 남아 있거나 바닥 모서리 라운드(R) 위에 바가 얹히면 정확한 바닥 깊이를 읽을 수 없습니다.',
  },
};

export const VERNIER_MODE_LIST: VernierModeGuide[] = [
  VERNIER_MODE_GUIDES.od,
  VERNIER_MODE_GUIDES.id,
  VERNIER_MODE_GUIDES.depth,
];

export interface MeasuringToolGuide {
  id: MeasuringToolId;
  name: string;
  roleSummary: string;
  isDirectMeasuringTool: boolean;
  keyPoints: { title: string; description: string }[];
  readingGuide: string;
  caution: string;
}

export const MEASURING_TOOLS: MeasuringToolGuide[] = [
  {
    id: 'vernier',
    name: '버니어캘리퍼스',
    roleSummary: '외경, 내경, 깊이, 단차를 폭넓게 측정하는 기본 측정기입니다.',
    isDirectMeasuringTool: true,
    keyPoints: [
      { title: '외경 측정', description: '큰 어미자/아들자 외측 측정 조(죠) 사이에 공작물 축과 직각이 되도록 물리며 잽니다.' },
      { title: '내경 측정', description: '상단의 내측 측정 조를 구멍 중심선에 맞춰 넣은 뒤 가장 넓은 지점을 읽습니다.' },
      { title: '깊이 측정', description: '끝단의 깊이 바(Depth Bar)를 구멍이나 단차 바닥에 수직으로 세워 잽니다.' },
      { title: '측정면 청결', description: '측정 조와 공작물 측정면의 칩·기름을 천으로 닦은 뒤 측정합니다.' },
      { title: '영점 확인', description: '측정 조를 가볍게 닫았을 때 어미자 0과 아들자 0 눈금이 일치하는지 먼저 확인합니다.' },
      { title: '올바른 접촉 위치', description: '조 끝의 아주 좁은 날끝만 걸치지 말고 측정면 안쪽 평평한 부분으로 바르게 밀착합니다.' },
      { title: '과도한 측정 압력 방지', description: '엄지 롤러를 너무 세게 밀면 조가 휘거나 연질 소재가 눌려 오차가 생깁니다.' },
      { title: '간단한 눈금 읽기', description: '아들자 0 눈금 직전의 어미자 눈금(1mm 단위) + 어미자와 일직선으로 일치하는 아들자 눈금(예: 0.05mm 단위)을 더합니다.' },
    ],
    readingGuide:
      '예시: 어미자 50mm와 51mm 사이에 아들자 0이 있고, 아들자 눈금 4(0.20mm)가 어미자와 일직선이면 50.20mm로 읽습니다. (측정기 최소 눈금 표기 확인 필요)',
    caution: '회전 중이거나 버(Burr)가 제거되지 않은 상태에서는 측정하지 마십시오.',
  },
  {
    id: 'micrometer',
    name: '마이크로미터',
    roleSummary: '0.01mm(또는 0.001mm) 단위로 외경이나 두께를 정밀 측정하는 측정기입니다.',
    isDirectMeasuringTool: true,
    keyPoints: [
      { title: '정밀 외경 측정', description: '버니어캘리퍼스보다 좁은 공차의 외경·두께를 정밀하게 확인할 때 사용합니다.' },
      { title: '영점 확인', description: '측정 전 앤빌과 스핀들 접촉면을 닦고 래칫 스톱으로 닫아 0 기준을 확인합니다(0~25mm 기준, 큰 규격은 기준봉 사용).' },
      { title: '측정면 청결', description: '작은 먼지나 유막 하나도 0.01mm 이상 오차를 만들 수 있으므로 깨끗이 닦습니다.' },
      { title: '래칫 스톱 사용', description: '공작물에 거의 닿은 후에는 심블을 직접 돌리지 말고 끝단의 래칫 스톱을 돌립니다.' },
      { title: '일정한 측정력 유지', description: '래칫 스톱이 2~3회 딸깍거릴 때 멈추면 매번 일정한 측정압을 유지할 수 있습니다.' },
      { title: '간단한 눈금 읽기', description: '슬리브의 1mm·0.5mm 눈금 값에 심블 원주 눈금(1눈금 0.01mm)을 더하여 읽습니다.' },
    ],
    readingGuide:
      '예시: 슬리브 눈금이 25mm와 0.5mm 선을 지난 상태에서 심블 눈금이 12에 맞으면 25 + 0.5 + 0.12 = 25.62mm입니다.',
    caution: '심블을 강하게 조이면 나사산과 프레임이 변형되어 영구 오차가 생깁니다.',
  },
  {
    id: 'gauge_block',
    name: '게이지 블록 (기준 게이지)',
    roleSummary:
      '직접 공작물을 재는 도구가 아니라, 정밀 길이의 표준 기준으로서 측정기 교정 및 비교측정에 사용하는 기준 게이지입니다.',
    isDirectMeasuringTool: false,
    keyPoints: [
      { title: '정밀 길이 기준의 개념', description: '단독으로 자처럼 공작물에 대고 눈금을 읽는 도구가 아니라, 정확한 치수 기준값을 제공하는 표준 블록입니다.' },
      { title: '블록 조합 (링잉)', description: '필요한 기준 길이를 만들기 위해 여러 장의 블록을 겹쳐 밀착(링잉)해 조합합니다.' },
      { title: '측정면 청결', description: '측정면의 미세 먼지·지문·방청유를 전용 천으로 닦아야 정확한 밀착과 기준 길이가 유지됩니다.' },
      { title: '측정기 정확도 확인', description: '마이크로미터, 캘리퍼스, 다이얼 게이지의 영점과 오차를 점검·교정하는 기준 길이로 활용합니다.' },
      { title: '비교측정의 개념', description: '게이지 블록 조합 높이에 다이얼 게이지(비교측정기)의 0점을 맞춘 뒤, 공작물과의 높이 차이(±편차)를 비교해 잽니다.' },
    ],
    readingGuide:
      '게이지 블록 자체에는 눈금이 없으며, 조합한 블록의 합산 길이(예: 20mm + 10.05mm = 30.05mm)를 기준 길이로 삼아 측정기를 확인하거나 비교측정을 수행합니다.',
    caution: '게이지 블록을 일반 버니어캘리퍼스처럼 공작물에 대고 직접 치수를 읽는 도구로 오해하지 마십시오. 떨어뜨리거나 맨손 땀을 남기면 녹·손상 원인이 됩니다.',
  },
];
