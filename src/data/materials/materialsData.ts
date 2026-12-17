import type { MaterialId, MaterialInfo } from '../../types/material';

export interface MaterialDetail extends MaterialInfo {
  shortBadge: string;
  chipProfile: {
    typicalShape: string;
    emphasis: string;
    warning: string;
    recommendedAction: string;
  };
  heatProfile: {
    thermalCharacteristic: string;
    emphasis: string;
    coolantNote: string;
  };
  toolProfile: {
    wearTendency: string;
    toolCheckFocus: string;
  };
  dimensionProfile: {
    measurementFocus: string;
    inspectionChecklist: string[];
  };
  machiningEnvironment: {
    summary: string;
    points: string[];
    caution: string;
  };
}

export const CUTTING_BASICS_GUIDE = {
  title: '기초 절삭 조건 이해: 회전수(RPM) · 절삭속도 · 직경 관계',
  summary:
    '소재가 같더라도 공구(밀링)나 공작물(선반)의 지름이 달라지면 적절한 주축 회전수(RPM)는 달라집니다.',
  items: [
    {
      label: '절삭속도 (V, m/min)',
      description:
        '공구 인선과 소재가 맞닿는 지점의 선속도입니다. 소재 성질(열전도율·경도)과 공구 재종에 따라 공구 제조사가 적정 범위를 제시합니다.',
    },
    {
      label: '회전수 (RPM, N)',
      description:
        '주축이 1분에 회전하는 횟수입니다. 선반은 공작물 직경(D), 밀링은 공구 직경(D)을 기준으로 회전수를 정합니다.',
    },
    {
      label: '직경(D)과의 관계',
      description:
        '같은 절삭속도라도 직경이 작으면 RPM이 높아지고, 직경이 크면 원주가 길어 RPM을 낮춰야 같은 날끝 속도가 유지됩니다.',
    },
  ],
  disclaimer:
    '공구 재질·직경·절삭 깊이·소재 경도·장비 강성이 확인되지 않은 상태에서 소재명만으로 특정 RPM이나 이송속도를 고정 권장값으로 사용하지 않습니다. 실제 수치는 검증된 공구 제조사 카탈로그 조건을 기준으로 적용 조건과 지도자 확인을 거쳐 결정합니다.',
};

export const MATERIALS_DATA: Record<MaterialId, MaterialDetail> = {
  AL6061: {
    id: 'AL6061',
    name: 'AL6061 알루미늄',
    category: '비철금속 · 알루미늄 합금',
    shortBadge: 'AL6061',
    characteristics: '가볍고 비교적 가공성이 좋음',
    issues: '용착(구성인선), 긴 연속 칩, 가공면 손상',
    managementPoints: '적절한 공구 선정, 냉각 및 윤활, 칩 배출 관리',
    inspectionPoints: '버(Burr), 표면 긁힘, 공구 날끝 용착 여부',
    chipProfile: {
      typicalShape: '길게 말리거나 연속적으로 이어지는 칩이 발생하기 쉽습니다.',
      emphasis:
        'AL6061은 칩이 공구나 공작물에 감기기 쉬워, 가공면 긁힘과 칩 막힘에 특히 주의해야 합니다.',
      warning: '길게 감긴 칩은 회전부에 말릴 위험이 있으므로 정지 후 전용 도구로 제거합니다.',
      recommendedAction: '칩 배출 통로가 막히지 않는지 수시로 확인하고 재절삭을 방지하세요.',
    },
    heatProfile: {
      thermalCharacteristic: '열전도율이 높은 편이나, 날끝에 소재가 들러붙는 용착 현상이 발생하기 쉽습니다.',
      emphasis:
        'AL6061은 냉각뿐 아니라 날끝 용착을 줄이는 윤활 관리와 절삭유 공급 상태 확인이 핵심입니다.',
      coolantNote: '절삭유가 공구와 공작물 접촉 부위에 고르게 닿도록 노즐 방향을 확인하세요.',
    },
    toolProfile: {
      wearTendency: '날끝에 알루미늄이 녹아 붙는 구성인선(용착)이 생겨 표면 조도가 나빠질 수 있습니다.',
      toolCheckFocus: '인선 부위의 소재 용착 여부와 칩 플루트(홈) 막힘 상태를 중점 점검하세요.',
    },
    dimensionProfile: {
      measurementFocus: '연질 금속이므로 측정기 과압 시 눌림 오차나 표면 긁힘이 생길 수 있습니다.',
      inspectionChecklist: [
        '모서리 버(Burr)가 측정값에 끼지 않았는지 확인',
        '표면 긁힘 및 칩 찍힘 자국 확인',
        '공구 날끝 용착으로 인한 치수 흔들림 점검',
      ],
    },
    machiningEnvironment: {
      summary: '비교적 높은 절삭속도 검토 가능 · 예리한 인선 · 용착/칩 배출 관리',
      points: [
        '비교적 높은 절삭속도: 경도가 낮고 열전도율이 높아 절삭 저항이 작으며, 열이 빠르게 분산되어 높은 절삭속도 영역을 검토하기 유리합니다.',
        '날카로운 절삭공구: 뭉툭한 날은 알루미늄을 눌러 문지르므로 예리한 인선(큰 경사각, 알루미늄용 공구)이 유리합니다.',
        '공구 용착 방지: 마찰열로 소재가 인선에 들러붙는 구성인선(BUE)을 막기 위해 윤활·냉각 관리가 중요합니다.',
        '칩 배출 및 윤활·냉각: 길게 이어지는 연속 칩이 플루트나 공구에 감기지 않도록 충분한 절삭유와 칩 배출 공간을 확보합니다.',
      ],
      caution:
        '높은 절삭속도가 가능하다고 해서 무턱대고 RPM을 올리면 안 되며, 공구/공작물 직경과 장비 허용 회전수를 함께 확인해야 합니다.',
    },
  },
  S45C: {
    id: 'S45C',
    name: 'S45C 탄소강',
    category: '철강 · 기계구조용 중탄소강',
    shortBadge: 'S45C',
    characteristics: '기계 부품에 널리 사용되는 중탄소강',
    issues: '절삭열 증가, 공구 마모',
    managementPoints: '공구 상태 및 절삭유 공급 확인',
    inspectionPoints: '열팽창에 따른 치수 변화, 가공면 상태',
    chipProfile: {
      typicalShape: '조건에 따라 적당히 끊어지거나 C자/나선형 칩이 발생합니다.',
      emphasis:
        'S45C는 절삭열을 머금은 뜨거운 칩이 많이 나오므로 화상 주의와 칩 적체 방지가 중요합니다.',
      warning: '칩 색상이 짙게 변하더라도 색상만으로 절삭 상태를 단정하지 말고 전체 조건을 점검하세요.',
      recommendedAction: '칩 배출구가 막히지 않도록 장비 정지 후 브러시/후크로 정리합니다.',
    },
    heatProfile: {
      thermalCharacteristic: '절삭 시 발생하는 열이 공구와 공작물에 전달되어 공구 마모와 열팽창을 유발합니다.',
      emphasis:
        'S45C는 연속 가공 중 공작물 온도가 올라 치수가 변할 수 있으므로 절삭유 공급과 냉각 후 측정이 중요합니다.',
      coolantNote: '절삭유 농도와 수위, 노즐 분사 위치를 작업 전 반드시 확인하세요.',
    },
    toolProfile: {
      wearTendency: '절삭열과 마찰로 인해 여유면 마모 및 크레이터 마모가 점진적으로 진행됩니다.',
      toolCheckFocus: '공구 인선의 마모 정도와 치핑(미세 깨짐) 여부를 가공 전후로 확인하세요.',
    },
    dimensionProfile: {
      measurementFocus: '가공 직후 뜨거운 상태에서 측정하면 상온 기준 치수와 차이가 날 수 있습니다.',
      inspectionChecklist: [
        '공작물이 충분히 식은 뒤 최종 치수 재확인',
        '정삭 가공면의 거칠기 및 채터링(떨림 자국) 확인',
        '공구 마모에 따른 외경/내경 변화 추이 점검',
      ],
    },
    machiningEnvironment: {
      summary: '공구 맞춤형 속도·이송 설정 · 절삭열/마모 관리 · 황삭·정삭 구분',
      points: [
        '적합한 절삭속도와 이송량: 중탄소강은 사용하는 공구 재종(초경·서멧·HSS 등)과 코팅 사양에 맞는 절삭속도·이송량 범위 설정이 핵심입니다.',
        '절삭열 및 공구 마모: 연속 절삭 시 마찰열이 누적되어 여유면 마모가 진행되므로 공구 상태를 주기적으로 확인합니다.',
        '적절한 절삭유 공급: 발열과 공작물 열팽창을 억제하고 칩 배출을 돕기 위해 절삭유 노즐 방향과 공급 상태를 유지합니다.',
        '황삭과 정삭의 차이: 황삭은 효율적인 칩 제거와 안정된 칩 끊김(칩 브레이커)에, 정삭은 얕은 절입과 균일한 이송으로 표면 조도·치수 유지에 초점을 둡니다.',
      ],
      caution:
        '황삭 조건과 정삭 조건을 섞어 쓰면 표면이 거칠어지거나 과부하가 걸릴 수 있으므로 공구 제조사 기준 조건을 구분해 적용합니다.',
    },
  },
  SUS304: {
    id: 'SUS304',
    name: 'SUS304 스테인리스',
    category: '합금강 · 오스테나이트계 스테인리스강',
    shortBadge: 'SUS304',
    characteristics: '내식성이 좋고 열전도율이 낮은 편',
    issues: '가공경화, 열 축적, 빠른 공구 마모',
    managementPoints: '불필요한 마찰 방지, 적절한 절삭 조건',
    inspectionPoints: '열 변색, 표면 상태, 공구 손상',
    chipProfile: {
      typicalShape: '질기고 끈적한 연속 칩이 형성되어 잘 끊어지지 않는 경향이 있습니다.',
      emphasis:
        'SUS304는 칩이 질기고 날카로우며 열을 머금기 쉬워 칩 감김과 재절삭을 철저히 경계해야 합니다.',
      warning: '날카로운 칩에 의한 손 베임 위험이 크므로 정지 후 반드시 전용 도구를 사용하세요.',
      recommendedAction: '공구 주변에 칩이 엉키지 않았는지 수시로 확인합니다.',
    },
    heatProfile: {
      thermalCharacteristic: '열전도율이 낮아 절삭열이 공작물로 빠져나가지 못하고 공구 날끝에 집중됩니다.',
      emphasis:
        'SUS304는 날끝 열 축적과 가공경화가 동시에 일어나기 쉬워 불필요한 마찰(공회전·문지름)을 피해야 합니다.',
      coolantNote: '충분하고 안정적인 절삭유 공급으로 열 축적을 줄이는 것이 중요합니다.',
    },
    toolProfile: {
      wearTendency: '경계 마모와 열 충격, 치핑·파손이 일반 탄소강보다 빠르게 나타날 수 있습니다.',
      toolCheckFocus: '공구 마모가 심해진 상태로 계속 가공하면 가공경화가 악화되므로 조기 점검이 필수입니다.',
    },
    dimensionProfile: {
      measurementFocus: '열 축적과 공구 마모로 인해 치수가 급격히 변하거나 표면이 거칠어질 수 있습니다.',
      inspectionChecklist: [
        '가공면 열 변색(노랑/파랑 변색) 유무 확인',
        '공구 손상에 의한 뜯김·거친 표면 점검',
        '목표 치수 및 공차 이탈 여부 중간 확인(정지 상태)',
      ],
    },
    machiningEnvironment: {
      summary: '상대적으로 낮은 절삭속도 · 가공경화 방지(문지름 금지) · 열 축적 억제',
      points: [
        '낮은 절삭속도 고려: 열전도율이 낮아 절삭열이 소재로 빠져나가지 못하고 공구 날끝에 집중되므로, 탄소강보다 상대적으로 낮은 절삭속도 영역을 고려합니다.',
        '작은 이송·마찰에 의한 가공경화 주의: 이송량이 지나치게 작거나 공구가 표면을 문지르면 가공경화층이 형성되어 다음 패스에서 공구가 쉽게 손상됩니다.',
        '열 축적 방지: 절삭유가 중단되지 않고 절삭 지점에 안정적으로 닿아 열 축적을 막는지 확인합니다.',
        '적절한 공구·절삭유 선정: 스테인리스 전용 인선/코팅 공구와 냉각·윤활 성능이 확인된 절삭유를 선정합니다.',
      ],
      caution:
        '공회전이나 극단적으로 느린 이송은 오히려 가공경화를 키워 공구를 부러뜨릴 수 있으므로 공구 제조사의 권장 최소 이송 영역을 참고해야 합니다.',
    },
  },
  BRASS: {
    id: 'BRASS',
    name: '황동 (Brass)',
    category: '비철금속 · 동합금',
    shortBadge: '황동',
    characteristics: '합금에 따라 우수한 절삭성을 가짐',
    issues: '체결 자국, 합금별 칩 특성 차이',
    managementPoints: '소재 고정 상태 및 공구 적합성 확인',
    inspectionPoints: '버(Burr), 치수, 척/바이스 체결 자국',
    chipProfile: {
      typicalShape: '쾌삭 황동은 작고 잘게 부서지는 칩이 나오지만, 합금 성분에 따라 길게 나올 수도 있습니다.',
      emphasis:
        '황동은 미세 칩이 장비 틈새나 바이스 접촉면에 끼기 쉬워 고정 전 청소가 중요합니다.',
      warning: '미세 칩이 날릴 수 있으므로 보안경 착용과 정지 후 청소를 철저히 하세요.',
      recommendedAction: '가공 후 바이스·평행대·척 조 사이에 낀 황동 칩을 깨끗이 제거합니다.',
    },
    heatProfile: {
      thermalCharacteristic: '비교적 열전도율이 좋고 절삭 저항이 낮아 과열 위험은 적은 편이나, 마찰 조건 확인이 필요합니다.',
      emphasis:
        '황동 가공 시에는 열 문제뿐 아니라 공구 형상 적합성과 표면 눌림 방지에 함께 유의하세요.',
      coolantNote: '실습실 지정 절삭유 사용 여부는 지도자 및 가공 조건 지침에 따릅니다.',
    },
    toolProfile: {
      wearTendency: '공구 마모는 비교적 완만하나, 공구 날 각도에 따라 파고듦(물림) 현상에 주의해야 합니다.',
      toolCheckFocus: '사용 공구가 황동 가공에 적합한 인선 상태인지 확인하세요.',
    },
    dimensionProfile: {
      measurementFocus: '척이나 바이스에 과도하게 물려 표면 체결 자국이나 변형이 생기지 않았는지 살핍니다.',
      inspectionChecklist: [
        '척 조/바이스 물림 부위의 눌림·체결 자국 확인',
        '모서리 버 발생 여부 확인',
        '정밀 측정 전 측정면과 공작물 이물질 제거',
      ],
    },
    machiningEnvironment: {
      summary: '합금별 조건 차이 · 적정 공구 형상(파고듦 방지) · 체결 자국/칩 관리',
      points: [
        '합금 종류에 따른 차이: 납·아연 등이 첨가된 쾌삭 황동인지 일반/특수 황동인지에 따라 적정 절삭 조건과 절삭 저항이 달라집니다.',
        '적절한 공구 형상 선정: 양(+)의 경사각이 너무 크면 공구가 소재로 파고드는 물림(자려진동) 현상이 생길 수 있어 적합한 날 형상을 고릅니다.',
        '소재 고정 및 체결 자국 관리: 비교적 무른 동합금이므로 척 조·바이스에 과도한 체결 압력을 주면 찍힘이나 진원도 변형이 생길 수 있습니다.',
        '합금별 칩 배출 특성: 미세 분말형부터 길게 말리는 칩까지 합금별로 달라지므로 틈새 끼임과 날림에 대비합니다.',
      ],
      caution:
        '황동이라는 이름만으로 같은 조건을 적용하지 말고, 지급된 소재 규격과 공구 경사각 적합 여부를 먼저 확인하세요.',
    },
  },
  FC250: {
    id: 'FC250',
    name: 'FC250 주철',
    category: '철강 · 회주철',
    shortBadge: 'FC250',
    characteristics: '진동 감쇠성이 좋은 회주철',
    issues: '미세 칩, 흑연 분진, 공구 마모',
    managementPoints: '분진 및 칩 관리, 적절한 공구 선정',
    inspectionPoints: '표면 기공/상태, 공구 마모',
    chipProfile: {
      typicalShape: '연속 칩이 거의 생기지 않고 짧게 부서지는 미세 칩과 가루(분진) 형태로 배출됩니다.',
      emphasis:
        'FC250은 미세 칩과 분진이 장비 습동면·바이스·측정면에 달라붙어 오염과 마모를 유발하기 쉽습니다.',
      warning: '분진 흡입 방지 및 습동면·조 사이 침투 방지를 위해 정지 후 꼼꼼히 청소하세요.',
      recommendedAction: '에어건 남용으로 분진을 날리지 말고, 실습실 수칙에 따라 브러시·집진 방식으로 정리합니다.',
    },
    heatProfile: {
      thermalCharacteristic: '내부 흑연 성분으로 윤활 특성이 있으나, 연마성 마모로 공구 온도가 오를 수 있습니다.',
      emphasis:
        'FC250은 주철 특유의 분진과 절삭유 혼합(슬러지) 관리 및 공구 마모 점검이 중요합니다.',
      coolantNote: '건식/습식 가공 여부는 학교 실습실 지침과 장비 매뉴얼을 따릅니다.',
    },
    toolProfile: {
      wearTendency: '주철의 단단한 조직과 분진으로 인해 공구 날끝 마모가 빠르게 누적될 수 있습니다.',
      toolCheckFocus: '마모된 공구로 계속 가공 시 표면이 뜯기거나 치수가 변하므로 인선 마모를 자주 확인하세요.',
    },
    dimensionProfile: {
      measurementFocus: '표면 분진이 측정기에 묻어 오차가 생기거나 주철 표면 상태가 거칠어질 수 있습니다.',
      inspectionChecklist: [
        '측정 전 주철 분진과 유분 완전 세척',
        '가공면 뜯김·기공(블로우홀) 여부 확인',
        '공구 마모에 따른 치수 변화 확인',
      ],
    },
    machiningEnvironment: {
      summary: '분진·미세 칩 관리 · 내마모성 공구 선정 · 제조사 기준 건식/냉각 검토',
      points: [
        '분진 및 미세 칩 관리: 주철 칩은 짧게 끊어지며 흑연 가루가 섞여 나오므로 습동면·고정구 오염을 막는 청소·집진 관리가 중요합니다.',
        '내마모성 공구 선정: 흑연 주변 조직과 단단한 탄화물로 연마성 마모가 빨라 내마모성이 우수한 주철 대응 공구 재종을 고릅니다.',
        '건식 또는 냉각 방식 검토: 주철 가공 시 열충격 방지를 위해 건식을 권장하거나 슬러지 관리 하에 습식을 쓰는 등 공구 제조사 조건과 실습실 지침에 따라 결정합니다.',
      ],
      caution:
        '주철 가루에 절삭유가 닿으면 진흙 같은 슬러지가 되어 배수·필터를 막을 수 있으므로 장비 및 지도자의 냉각 방식 지침을 반드시 확인합니다.',
    },
  },
  SKD11: {
    id: 'SKD11',
    name: 'SKD11 공구강',
    category: '특수강 · 냉간 합금공구강',
    shortBadge: 'SKD11',
    characteristics: '내마모성이 우수한 합금공구강',
    issues: '경도에 따른 큰 절삭 부하, 공구 손상 위험',
    managementPoints: '열처리 상태와 경도에 맞는 공구 및 조건 선정',
    inspectionPoints: '공구 손상 여부, 가공면 상태, 치수 정확도',
    chipProfile: {
      typicalShape: '단단하고 높은 열을 띤 짧거나 분할된 칩이 발생할 수 있습니다.',
      emphasis:
        'SKD11은 소재 강도가 높아 칩 배출 불량 시 절삭 부하가 급증하고 공구 파손으로 이어질 수 있습니다.',
      warning: '칩 재절삭은 고경도 소재에서 공구 치핑·파손의 직접적 원인이 됩니다.',
      recommendedAction: '칩이 가공 부위에 머물지 않고 원활히 빠져나가는지 확인하세요.',
    },
    heatProfile: {
      thermalCharacteristic: '높은 절삭 저항으로 큰 마찰열이 발생하며, 공구 날끝 손상 위험이 높습니다.',
      emphasis:
        'SKD11은 열처리 여부(생재 vs 열처리재)에 따라 발열과 부하가 크게 달라지므로 사전 확인이 필수입니다.',
      coolantNote: '열충격에 주의하며 지정된 절삭유·냉각 조건을 지도자에게 확인한 뒤 사용합니다.',
    },
    toolProfile: {
      wearTendency: '고부하로 인해 공구 인선 치핑, 균열, 급격한 마모 또는 파손이 발생하기 쉽습니다.',
      toolCheckFocus: '소재 경도에 적합한 공구 재종인지, 체결 강성과 돌출 길이가 안전한지 최우선 점검합니다.',
    },
    dimensionProfile: {
      measurementFocus: '절삭 부하에 의한 공구 휨(처짐)이나 공구 마모로 치수 편차가 생길 수 있습니다.',
      inspectionChecklist: [
        '공구 미세 파손·치핑 여부 먼저 확인',
        '가공면 진동 자국 및 표면 조도 확인',
        '정지 상태에서 목표 치수·공차 도달 여부 정밀 점검',
      ],
    },
    machiningEnvironment: {
      summary: '열처리·경도 확인 · 경도별 속도/이송 조정 · 내충격 공구 재질 · 부하 억제',
      points: [
        '열처리 상태 및 경도 확인: 어닐링된 생재(비교적 가공 가능)인지 담금질·뜨임 처리된 고경도재(HRC 상승)인지 작업 전 확인이 필수입니다.',
        '경도에 따른 절삭속도·이송량 조정: 경도가 높을수록 절삭속도를 크게 낮추고 무리하지 않는 이송과 얕은 절입으로 조건을 조정합니다.',
        '공구 재질 선정의 중요성: 일반 고속도강(HSS)으로는 급속 마모·파손될 수 있어 경도에 맞는 초경·내열 코팅·CBN 등 적합한 공구 재질을 선정합니다.',
        '과도한 절삭 부하 방지: 공구 돌출 길이를 최소화하고 분할 가공으로 충격을 줄여 치핑과 파손을 예방합니다.',
      ],
      caution:
        '열처리 상태와 경도(HRC) 확인 없이 일반 강재 조건을 그대로 적용하면 즉시 공구 파손이 발생할 수 있습니다.',
    },
  },
};

export const MATERIAL_LIST: MaterialDetail[] = [
  MATERIALS_DATA.AL6061,
  MATERIALS_DATA.S45C,
  MATERIALS_DATA.SUS304,
  MATERIALS_DATA.BRASS,
  MATERIALS_DATA.FC250,
  MATERIALS_DATA.SKD11,
];
