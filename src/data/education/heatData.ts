export interface HeatConceptItem {
  id: string;
  title: string;
  description: string;
}

export const HEAT_CONCEPT_ITEMS: HeatConceptItem[] = [
  {
    id: 'heat-source',
    title: '절삭열 발생 원리',
    description:
      '공구 날끝이 소재를 전단(깎아냄)할 때의 변형 에너지와 공구-칩-공작물 사이의 마찰로 인해 열이 발생합니다.',
  },
  {
    id: 'coolant-role',
    title: '절삭유의 냉각 및 윤활 역할',
    description:
      '절삭유는 발생한 열을 식히는 냉각 작용과 날끝 마찰·용착을 줄이는 윤활 작용, 칩을 씻어내는 세척 역할을 합니다.',
  },
  {
    id: 'coolant-supply',
    title: '절삭유 공급 상태 확인',
    description:
      '펌프 작동 시 절삭유가 끊김 없이 충분한 유량으로 분사되는지 가동 전후로 확인합니다.',
  },
  {
    id: 'nozzle-direction',
    title: '노즐 방향 확인',
    description:
      '노즐이 공구와 공작물이 실제 만나는 절삭점(인선 부위)을 정확히 향하도록 방향을 맞춥니다.',
  },
  {
    id: 'concentration-level',
    title: '절삭유 농도와 수위 확인',
    description:
      '탱크 내 절삭유 수위가 부족하거나 농도가 너무 묽으면 냉각·방청·윤활 성능이 떨어집니다.',
  },
  {
    id: 'cutting-load',
    title: '과도한 절삭 부하',
    description:
      '무리한 절입량이나 맞지 않는 조건은 절삭 부하를 높여 급격한 발열을 일으킵니다.',
  },
  {
    id: 'tool-wear',
    title: '공구 마모와 발열의 악순환',
    description:
      '공구 날이 무뎌지면 마찰열이 더 커지고, 높아진 온도는 다시 공구 마모를 가속시킵니다.',
  },
  {
    id: 'thermal-expansion',
    title: '공작물 열팽창',
    description:
      '금속 공작물은 온도가 올라가면 미세하게 늘어나며, 식으면 다시 원래 크기로 수축합니다.',
  },
  {
    id: 'dimension-change',
    title: '온도에 따른 치수 변화',
    description:
      '뜨거운 상태에서 맞춘 치수가 상온으로 식은 뒤 공차를 벗어날 수 있으므로 열 관리와 냉각 후 확인이 중요합니다.',
  },
];
