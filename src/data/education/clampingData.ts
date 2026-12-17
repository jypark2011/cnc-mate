import type { MachineId } from '../../types/machine';

export interface ClampingCheckPoint {
  id: string;
  title: string;
  description: string;
}

export interface ClampingComparison {
  goodTitle: string;
  goodDescription: string;
  badTitle: string;
  badDescription: string;
  impactNote: string;
}

export interface MachineClampingGuide {
  machine: MachineId;
  title: string;
  summary: string;
  checkPoints: ClampingCheckPoint[];
  comparison: ClampingComparison;
  disclaimer: string;
}

export const CLAMPING_GUIDES: Record<MachineId, MachineClampingGuide> = {
  lathe: {
    machine: 'lathe',
    title: '선반 소재 고정 관리 (척 물림 안내)',
    summary:
      '선반은 공작물이 고속으로 회전하므로 척 조(Jaw)의 접촉 상태, 물림 길이, 돌출 길이 및 공구 간섭을 철저히 확인해야 합니다.',
    checkPoints: [
      {
        id: 'lathe-clamp-1',
        title: '척과 공작물의 접촉 상태',
        description:
          '척 조의 접촉면과 공작물 외경에 칩이나 버, 기름찌꺼기가 끼지 않았는지 닦아낸 뒤 밀착시킵니다.',
      },
      {
        id: 'lathe-clamp-2',
        title: '소재 물림 길이',
        description:
          '가공 중 절삭 부하를 견딜 수 있도록 척 조 안쪽으로 충분한 물림 길이를 확보해야 합니다.',
      },
      {
        id: 'lathe-clamp-3',
        title: '소재 돌출 길이',
        description:
          '척 밖으로 공작물이 지나치게 길게 돌출되면 진동(떨림)이 커지고 공작물이 휘거나 튕겨 나갈 위험이 있습니다.',
      },
      {
        id: 'lathe-clamp-4',
        title: '소재 중심 및 체결 상태',
        description:
          '3조 척 등에서 공작물이 기울어지거나 편심 물림되지 않았는지 확인하고, 유압/수동 척 체결 압력을 점검합니다.',
      },
      {
        id: 'lathe-clamp-5',
        title: '척과 공구의 간섭 가능성',
        description:
          '바이트가 Z- 방향으로 이동할 때 척 조나 척 본체에 부딪히지 않도록 가공 길이와 여유 거리를 확인합니다.',
      },
      {
        id: 'lathe-clamp-6',
        title: '장비별 척 운용 안전사항',
        description:
          '수동 척 키는 조임 직후 즉시 빼내고, 유압 척은 발판 오조작 방지와 안전문 닫힘 상태를 확인합니다.',
      },
    ],
    comparison: {
      goodTitle: '정상적인 고정 상태',
      goodDescription:
        '소재가 척 조에 편심 없이 충분히 물려 있고, 가공 길이만큼만 안정적으로 돌출되어 있으며, 공구 이동 시 척과 간섭이 없습니다.',
      badTitle: '과도한 돌출 및 불량 고정 상태',
      badDescription:
        '물림 길이가 짧고 돌출 길이가 과도하게 길어 절삭 중 떨림·휨·이탈 위험이 크거나, 공구가 척 조에 근접해 충돌할 수 있습니다.',
      impactNote:
        '실제 허용 물림 길이와 돌출 길이는 장비, 척 사양, 소재 종류 및 절삭 조건에 따라 달라지므로 본 앱에서는 임의의 기준 수치를 제시하지 않습니다.',
    },
    disclaimer:
      '실제 허용 물림 길이 및 돌출 길이는 장비·소재·가공 조건에 따라 결정되므로 반드시 지도자와 장비 매뉴얼 기준을 확인하세요.',
  },
  milling: {
    machine: 'milling',
    title: '밀링 소재 고정 관리 (바이스 및 평행대 안내)',
    summary:
      '밀링은 바이스와 평행대(Parallels)의 청결 상태, 소재 밀착 및 들뜸 여부가 직각도와 높이 치수 정확도를 좌우합니다.',
    checkPoints: [
      {
        id: 'milling-clamp-1',
        title: '바이스 접촉면 청결',
        description:
          '바이스 바닥면, 고정 조, 이동 조, 평행대 표면의 칩과 이물질을 브러시와 천으로 깨끗이 제거합니다.',
      },
      {
        id: 'milling-clamp-2',
        title: '평행대(Parallels) 사용',
        description:
          '공작물 높이와 가공 깊이를 고려해 한 쌍의 평행대를 바이스 바닥에 수평으로 안정감 있게 놓습니다.',
      },
      {
        id: 'milling-clamp-3',
        title: '소재 밀착 확인',
        description:
          '공작물을 고정 조에 기대어 놓고 바이스 핸들을 회전시켜 이동 조가 공작물을 고르게 밀착하도록 조입니다.',
      },
      {
        id: 'milling-clamp-4',
        title: '소재 들뜸 및 기울어짐 점검',
        description:
          '바이스를 조일 때 공작물이 살짝 위로 떠오르거나 한쪽이 들릴 수 있으므로, 가볍게 두드려 밀착시킨 뒤 평행대가 손으로 헛돌지 않는지 확인합니다.',
      },
      {
        id: 'milling-clamp-5',
        title: '바이스 체결 상태',
        description:
          '바이스 본체가 테이블 T-홈에 단단히 고정되어 있고, 바이스 핸들 조임이 충분한지 확인합니다.',
      },
      {
        id: 'milling-clamp-6',
        title: '소재 돌출 확인',
        description:
          '바이스 조 밖으로 소재가 과도하게 돌출되어 진동이나 휨이 생기지 않도록 균형 있게 배치합니다.',
      },
      {
        id: 'milling-clamp-7',
        title: '공구와 바이스의 간섭',
        description:
          '공구가 외곽이나 바닥 관통 가공 시 바이스 고정 조·이동 조·평행대를 건드리지 않도록 가공 여유 높이를 확보합니다.',
      },
    ],
    comparison: {
      goodTitle: '평행대에 정상 밀착된 상태',
      goodDescription:
        '소재 바닥면이 좌우 평행대 양쪽에 틈 없이 밀착되어 상면이 테이블과 평행을 이루고, 측면 가공 시 직각도가 안정적으로 유지됩니다.',
      badTitle: '소재 들뜸 및 기울어진 상태',
      badDescription:
        '칩이 끼거나 이동 조 압력으로 소재 한쪽이 들뜨면 상면 높이가 기울어지고, 전체 두께 치수와 측면 직각도에 오차가 발생합니다.',
      impactNote:
        '들뜬 상태로 상면(Z0) 원점을 잡으면 가공 후 반대쪽 두께가 달라지거나 바이스·평행대와 공구가 간섭할 수 있습니다.',
    },
    disclaimer:
      '가공 전 평행대가 흔들리지 않고 공작물 바닥이 완전히 밀착되었는지 손과 눈으로 반드시 재확인하세요.',
  },
};
