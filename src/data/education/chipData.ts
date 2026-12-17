export interface ChipTypeInfo {
  id: string;
  name: string;
  description: string;
  risk: string;
}

export const CHIP_TYPES: ChipTypeInfo[] = [
  {
    id: 'short_broken',
    name: '짧게 끊어진 칩',
    description: '적당한 길이로 끊어져 칩 컨베이어나 바깥으로 쉽게 떨어지는 형태입니다.',
    risk: '일반적으로 배출이 원활한 편이나, 좁은 홈이나 구멍 내부에 쌓이지 않는지 확인해야 합니다.',
  },
  {
    id: 'long_curled',
    name: '길게 말린 칩',
    description: '끊어지지 않고 길게 이어져 꼬이면서 나오는 칩 형태입니다.',
    risk: '공작물 표면을 긁거나 칩 배출구를 막을 수 있으며, 회전부에 걸릴 위험이 큽니다.',
  },
  {
    id: 'tangled',
    name: '공구에 감긴 칩',
    description: '바이트 홀더, 드릴, 엔드밀 등 공구 주위에 칩이 뭉쳐 감겨 있는 상태입니다.',
    risk: '절삭유 공급을 막고 칩 재절삭을 유발하여 공구 파손 및 표면 손상의 원인이 됩니다.',
  },
  {
    id: 'heat_discolored',
    name: '열에 의해 변색된 칩',
    description: '높은 마찰열과 절삭열로 인해 갈색·보라색·청색 등으로 색이 변한 칩입니다.',
    risk: '칩 자체도 매우 뜨겁고 열 축적 신호일 수 있으나, 색상만으로 가공 상태를 단정할 수는 없습니다.',
  },
  {
    id: 'fine_dust',
    name: '미세 칩 및 분진',
    description: '주철 등 취성 재료나 고속 미세 가공 시 부스러기·가루 형태로 발생합니다.',
    risk: '기계 습동면·바이스·척 내부에 끼어 정밀도와 고정 상태를 저해할 수 있습니다.',
  },
];

export const CHIP_CORE_ITEMS: { title: string; detail: string }[] = [
  {
    title: '칩 재절삭으로 인한 가공면 손상',
    detail: '배출되지 못한 칩이 공구 날끝과 공작물 사이에 다시 끼어들면 가공면이 긁히고 날이 손상됩니다.',
  },
  {
    title: '칩 배출 상태 확인',
    detail: '가공 중 보호창 밖에서 칩이 정상적으로 떨어지는지, 공구 주변에 뭉치지 않는지 관찰합니다.',
  },
  {
    title: '장비 정지 후 전용 도구를 이용한 칩 제거',
    detail: '칩 제거가 필요하면 반드시 장비를 완전히 정지한 뒤 브러시·칩 후크 등 전용 도구를 사용합니다.',
  },
];
