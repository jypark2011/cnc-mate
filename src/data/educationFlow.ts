import type { MachineId, MachineSpec } from '../types/machine';
import type { EducationStageId, StageDefinition } from '../types/step';

export const MACHINE_SPECS: Record<MachineId, MachineSpec> = {
  lathe: {
    id: 'lathe',
    name: '현대위아 CNC 선반',
    shortName: 'CNC 선반',
    controllerNote: '실제 컨트롤러 모델 확인 필요 (미검증)',
    description:
      '원통형 공작물을 척에 고정해 회전시키고, 터릿에 장착된 바이트를 X·Z축으로 이동시켜 외경·단면·홈·나사를 가공하는 장비입니다.',
    axes: ['X축 (직경 방향)', 'Z축 (길이 방향)'],
    toolSummary: '1번 황삭 / 3번 정삭 / 5번 홈 / 7번 나사 바이트',
    defaultDimensionsLabel: '기본 규격: 직경 50mm × 길이 90mm',
    totalDraftSteps: 35,
  },
  milling: {
    id: 'milling',
    name: '두산 MCT 밀링',
    shortName: 'MCT 밀링',
    controllerNote: '실제 컨트롤러 모델 확인 필요 (미검증)',
    description:
      '직육면체 공작물을 바이스와 평행대에 고정하고, 스핀들에 장착된 공구를 회전시켜 X·Y·Z축으로 면·구멍·윤곽을 가공하는 장비입니다.',
    axes: ['X축 (좌우)', 'Y축 (전후)', 'Z축 (상하)'],
    toolSummary: '1번 센터드릴 ~ 7번 아큐센터 (7종)',
    defaultDimensionsLabel: '기본 규격: 70 × 70 × 30mm',
    totalDraftSteps: 60,
  },
};

export const EDUCATION_STAGES: StageDefinition[] = [
  {
    id: 'machine_select',
    order: 1,
    title: '장비 선택',
    shortTitle: '장비 선택',
    description: '실습할 장비(현대위아 CNC 선반 또는 두산 MCT 밀링)를 선택합니다.',
    screenType: 'machine_select',
  },
  {
    id: 'safety',
    order: 2,
    title: '안전교육',
    shortTitle: '안전교육',
    description: '장비 조작 전 반드시 지켜야 할 복장·회전부·비상정지 등 기본 안전 수칙을 학습합니다.',
    screenType: 'safety',
    guidanceModal: {
      id: 'modal-safety',
      title: '실습 시작 전 핵심 안전 안내',
      summary: 'CNC 장비는 고속 회전과 큰 힘이 작용하므로, 모든 조작 전 안전수칙과 지도자 확인이 최우선입니다.',
      details: [
        '보안경과 안전화를 반드시 착용하고, 회전부 근처에서는 장갑 착용을 피해야 합니다.',
        '비상정지 버튼 위치와 장비 안전문 잠금 상태를 가장 먼저 확인하세요.',
        '본 앱은 교육용 가이드이며, 실제 장비 가동은 반드시 지도자 감독과 장비 매뉴얼을 따릅니다.',
      ],
      caution: '위험 동작을 임의로 시도하지 말고, 이상 징후 시 즉시 장비를 정지한 뒤 지도자에게 알리세요.',
    },
  },
  {
    id: 'tool_edu',
    order: 3,
    title: '공구 관리 교육',
    shortTitle: '공구 관리',
    description: '선택한 장비에서 사용하는 지정 공구의 번호, 용도, 마모·파손 확인법을 학습합니다.',
    screenType: 'tool_edu',
    guidanceModal: {
      id: 'modal-tool-edu',
      title: '공구 관리 핵심 안내',
      summary: '프로그램의 공구 번호와 실제 장착된 공구 번호가 일치해야 하며, 가공 전 마모와 체결 상태를 확인해야 합니다.',
      details: [
        '공구 번호 오류는 공작물 불량이나 공구 충돌의 주요 원인이 됩니다.',
        '공구 돌출 길이는 필요 이상으로 길지 않게 유지해 진동과 파손을 예방합니다.',
        '공구 보정값 확인 여부를 실제 컨트롤러에서 반드시 점검해야 합니다.',
      ],
      caution: '지정되지 않은 공구를 임의로 추가하거나 교체하지 마세요.',
    },
  },
  {
    id: 'workpiece_setup',
    order: 4,
    title: '공작물 치수 확인 및 소재 선택',
    shortTitle: '소재 선택',
    description: '실습 소재(6종 중 선택)와 공작물 기본 규격을 확인하고 이후 공정에 반영합니다.',
    screenType: 'workpiece_setup',
    guidanceModal: {
      id: 'modal-workpiece-setup',
      title: '공작물 치수 및 소재 선택 안내',
      summary: '선택한 소재 특성에 따라 이후 칩 배출, 절삭열, 공구 관리, 품질 검사 안내 내용이 맞춰집니다.',
      details: [
        '실제 소재 치수를 먼저 측정·확인한 뒤 규격을 입력하면 3D 가상 모델 비율에 반영됩니다.',
        '소재 종류만으로 RPM이나 이송속도를 자동 결정할 수 없으며, 장비 조건과 지도자 지침에 따릅니다.',
      ],
      caution: '공작물 물림 단계에서는 고정 길이와 돌출 상태를 별도 안내창에서 다시 점검합니다.',
    },
  },
  {
    id: 'origin_setup',
    order: 5,
    title: '기본 장비 조작 및 원점 설정',
    shortTitle: '원점 설정',
    description: '공작물 고정, 공구 호출, MDI/HANDLE 모드를 이용한 기준면 및 원점 설정 절차를 학습합니다.',
    screenType: 'practice_step',
    guidanceModal: {
      id: 'modal-origin-setup',
      title: '기본 조작 및 원점 설정 유의사항',
      summary: '현재 표시되는 작업 절차 초안과 조작 패널 예시는 실제 장비·컨트롤러 확인 전까지 미검증 상태로 제공됩니다.',
      details: [
        '좌표계와 공구 보정 화면을 혼동하지 않도록 단계별 안내를 확인하세요.',
        '공작물 고정 시 척/바이스 접촉면 청결과 간섭 여부를 반드시 점검합니다.',
        '핸들 배율(X100, X10, X1)은 이동량 배율이며 축 이름이 아님에 유의하세요.',
      ],
      caution: '실제 장비에서 그대로 따라 하기 전 반드시 담당 지도자와 장비 컨트롤러 모델을 확인하세요.',
    },
  },
  {
    id: 'usb_load',
    order: 6,
    title: 'USB 프로그램 불러오기',
    shortTitle: 'USB 불러오기',
    description: 'EDIT 모드에서 USB 메모리 속 가공 프로그램을 장비 메모리로 불러오고 확인하는 절차를 학습합니다.',
    screenType: 'practice_step',
    guidanceModal: {
      id: 'modal-usb-load',
      title: '프로그램 전송 및 확인 안내',
      summary: '실제 컨트롤러 사양에 따라 READ 또는 F GET 등 소프트키 명칭과 입력 순서가 달라질 수 있습니다.',
      details: [
        'USB에서 불러온 파일 번호와 메인 프로그램 지정 상태를 반드시 확인합니다.',
        '프로그램을 불러온 직후 바로 가공하지 않고 칩·절삭열·치수 관리 교육과 최종 점검을 진행합니다.',
      ],
      caution: '불러온 프로그램은 GV CNC 등에서 사전 검증된 코드인지 먼저 확인해야 합니다.',
    },
  },
  {
    id: 'chip_edu',
    order: 7,
    title: '칩 배출 관리 교육',
    shortTitle: '칩 배출 관리',
    description: '소재별 칩 형태 확인, 칩 재절삭 방지 및 장비 정지 후 전용 도구를 이용한 칩 제거 방법을 배웁니다.',
    screenType: 'pre_machining',
    guidanceModal: {
      id: 'modal-chip-edu',
      title: '칩 배출 관리 포인트',
      summary: '칩이 공구나 공작물에 감기거나 쌓이면 가공면 손상과 공구 파손으로 이어질 수 있습니다.',
      details: [
        '장비가 완전히 정지한 상태에서 브러시·칩 후크 등 전용 도구로 칩을 제거하세요.',
        '칩의 색상이나 형태만으로 가공 상태를 단정하지 말고 전체 절삭 상태를 함께 살핍니다.',
      ],
      caution: '회전 중이거나 가동 중인 상태에서 절대 맨손으로 칩을 만지지 마세요.',
    },
  },
  {
    id: 'heat_edu',
    order: 8,
    title: '절삭열 관리 교육',
    shortTitle: '절삭열 관리',
    description: '절삭열 발생 원인과 절삭유 냉각·윤활, 열팽창에 따른 치수 변화 개념을 학습합니다.',
    screenType: 'pre_machining',
    guidanceModal: {
      id: 'modal-heat-edu',
      title: '절삭열 및 열팽창 안내',
      summary: '절삭유 노즐 방향과 농도·수위를 확인하면 과도한 절삭열과 공구 마모를 줄이는 데 도움이 됩니다.',
      details: [
        '공작물 온도가 올라가면 열팽창으로 측정 치수가 달라질 수 있습니다.',
        '제공되는 단순 열팽창 계산은 교육용 개념 이해 도구이며 실제 가공 오차를 예측하지 않습니다.',
      ],
      caution: '열이 축적된 공작물이나 칩은 화상 위험이 있으므로 정지 및 냉각 후 취급하세요.',
    },
  },
  {
    id: 'dimension_edu',
    order: 9,
    title: '치수 관리 교육',
    shortTitle: '치수 관리',
    description: '도면 공차, 황삭과 정삭의 정삭 여유, 중간 측정 시 안전 수칙을 학습합니다.',
    screenType: 'pre_machining',
    guidanceModal: {
      id: 'modal-dimension-edu',
      title: '가공 중 치수 관리 원칙',
      summary: '중간 측정은 공차가 정밀한 부위에서 필수적이지만, 반드시 장비가 안전하게 정지한 상태에서 수행해야 합니다.',
      details: [
        '황삭 후 정삭 여유가 충분한지 확인하고, 공구 마모나 열팽창이 측정값에 미치는 영향을 고려하세요.',
        '치수 오차가 발생했을 때 원인 확인 없이 임의로 보정값을 크게 변경하면 충돌 위험이 있습니다.',
      ],
      caution: '앱은 치수 불량에 따른 임의 보정값을 자동 제안하지 않습니다. 지도자와 함께 원인을 점검하세요.',
    },
  },
  {
    id: 'safety_check',
    order: 10,
    title: '가공 시작 전 안전 확인',
    shortTitle: '사전 안전확인',
    description: 'MEMORY 모드 진입 직전 8가지 필수 점검 항목을 사용자 스스로 최종 확인합니다.',
    screenType: 'pre_machining',
    guidanceModal: {
      id: 'modal-safety-check',
      title: '최종 점검 체크리스트 안내',
      summary: '체크리스트 완료 표시는 사용자가 직접 확인했음을 기록하는 것이며, 앱이 실제 장비의 안전성을 보증하지 않습니다.',
      details: [
        '프로그램 사전 검증, 공구 번호 일치, 원점/보정, 공작물 고정, 간섭, 절삭유, 안전문, 지도자 확인을 점검하세요.',
      ],
      caution: 'SINGLE BLOCK 사용만으로 모든 충돌이 방지되지는 않으므로 POS 화면과 안전거리를 함께 확인하세요.',
    },
  },
  {
    id: 'memory_machining',
    order: 11,
    title: 'MEMORY 모드 및 가공 안내',
    shortTitle: 'MEMORY 가공',
    description: 'MEMORY 모드에서 SINGLE BLOCK 및 POS 화면을 참고하며 가공을 진행하고 완료하는 흐름을 학습합니다.',
    screenType: 'practice_step',
    guidanceModal: {
      id: 'modal-memory-machining',
      title: 'MEMORY 모드 가공 시 주의사항',
      summary: '공구 호출 직후와 첫 진입 구간에서는 SINGLE BLOCK 및 POS 화면의 남은 거리를 확인하며 이상 여부를 살핍니다.',
      details: [
        '이상 소음·진동·칩 감김이 느껴지면 즉시 정지하고 상단(!) 돌발 상황 안내를 확인하세요.',
      ],
      caution: 'SINGLE BLOCK만으로 충돌이 예방되지 않으며, 실제 가동 전 지도자 확인이 필수입니다.',
    },
  },
  {
    id: 'finishing',
    order: 12,
    title: '줄질 및 마무리',
    shortTitle: '줄질·마무리',
    description: '장비 정지 및 공작물 안전 고정 상태에서 버(Burr) 제거, 모따기 유지, 세척 요령을 학습합니다.',
    screenType: 'finishing',
    guidanceModal: {
      id: 'modal-finishing',
      title: '안전한 마무리 작업 안내',
      summary: '줄질과 디버링은 반드시 장비가 완전히 정지하고 공작물이 안전하게 고정된 상태에서 진행해야 합니다.',
      details: [
        '과도한 줄질은 도면 치수와 모따기 규격을 훼손할 수 있으므로 필요한 버만 가볍게 제거합니다.',
      ],
      caution: '회전 중인 선반 공작물에 줄을 대는 작업은 매우 위험하므로 절대 금지됩니다.',
    },
  },
  {
    id: 'quality_inspect',
    order: 13,
    title: '품질 검사',
    shortTitle: '품질 검사',
    description: '버니어캘리퍼스, 마이크로미터, 게이지 블록 사용법과 입력값 기준 공차 판정을 실습합니다.',
    screenType: 'quality_inspect',
    guidanceModal: {
      id: 'modal-quality-inspect',
      title: '품질 검사 및 공차 판정 안내',
      summary: '측정기 영점과 측정면 청결을 먼저 확인하고, 게이지 블록은 비교 측정·교정 기준 용도로 구분하여 이해합니다.',
      details: [
        '공차 판정 계산기는 입력된 수치의 허용 범위 포함 여부를 시각화해 주는 학습 도구입니다.',
      ],
      caution: '입력값 기준 판정 결과는 실제 제품 전체의 공식 품질 인증을 대체하지 않습니다.',
    },
  },
  {
    id: 'completion',
    order: 14,
    title: '실습 완료',
    shortTitle: '실습 완료',
    description: '전체 CNC 실습 교육 과정을 마치고 학습 요약 및 재실습 메뉴를 확인합니다.',
    screenType: 'completion',
  },
];

export function getStageDefinition(stageId: EducationStageId): StageDefinition {
  return (
    EDUCATION_STAGES.find((stage) => stage.id === stageId) ?? EDUCATION_STAGES[0]
  );
}

export function getStageIndex(stageId: EducationStageId): number {
  const index = EDUCATION_STAGES.findIndex((stage) => stage.id === stageId);
  return index >= 0 ? index : 0;
}
