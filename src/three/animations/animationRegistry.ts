import type { LatheDimensions, MillingDimensions } from '../../types/machine';
import type { PracticeStep } from '../../types/step';
import type { LatheToolNumber } from '../models/LatheModel';
import type { MillingToolNumber } from '../models/MillingModel';

export type HighlightPartId =
  | 'none'
  | 'workpiece'
  | 'chuck'
  | 'turret'
  | 'tool'
  | 'vise'
  | 'handle'
  | 'spindle'
  | 'origin';

export interface MotionArrowSpec {
  position: [number, number, number];
  direction: [number, number, number];
  label: string;
  color: string;
}

export interface LathePose {
  workpieceVisible: boolean;
  workpieceScale: number;
  showDimensions: boolean;
  jawOpenOffset: number; // 0 = clamped onto workpiece, >0 = open
  activeToolNumber: LatheToolNumber;
  turretAngle: number;
  carriageOffset: [number, number]; // [dZ_threeX, dX_threeY] from safe home
  spindleRotating: boolean;
  showOriginMarker: boolean;
  originPosition: [number, number, number];
  originLabel: string;
  showDistanceIndicator: boolean;
  distanceLabel: string;
  motionArrow: MotionArrowSpec | null;
  coolantActive: boolean;
  chipsActive: boolean;
  burrActive: boolean;
  gaugeActive: boolean;
  highlightedPart: HighlightPartId;
}

export interface MillingPose {
  workpieceVisible: boolean;
  workpieceScale: number;
  showDimensions: boolean;
  jawOpenOffset: number; // 0 = clamped onto workpiece, >0 = open
  viseHandleAngle: number; // radians
  activeToolNumber: MillingToolNumber;
  spindleOffset: [number, number, number]; // [X_cnc, Z_up, -Y_cnc] relative to workpiece center top
  spindleRotating: boolean;
  accucenterMode: 'none' | 'wobble' | 'aligned' | 'deflected';
  showOriginMarker: boolean;
  originPosition: [number, number, number];
  originLabel: string;
  showDistanceIndicator: boolean;
  distanceLabel: string;
  motionArrow: MotionArrowSpec | null;
  coolantActive: boolean;
  chipsActive: boolean;
  burrActive: boolean;
  gaugeActive: boolean;
  highlightedPart: HighlightPartId;
}

export interface StepTimeline<TPose> {
  start: TPose;
  end: TPose;
  durationSec: number;
  statusLabel: string;
  phaseLabel?: (rawT: number) => string;
  evaluate?: (rawT: number) => TPose;
  isUnverifiedPreview: boolean;
}

const SCALE = 0.1;

export const LATHE_TOOL_ANGLES: Record<LatheToolNumber, number> = {
  3: 0,
  1: -Math.PI / 2,
  5: Math.PI,
  7: Math.PI / 2,
};

export function easeInOutCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export function interpolateLathePose(
  start: LathePose,
  end: LathePose,
  rawT: number
): LathePose {
  const t = easeInOutCubic(rawT);
  return {
    ...end,
    workpieceVisible: rawT > 0.05 ? end.workpieceVisible : start.workpieceVisible,
    workpieceScale: lerp(start.workpieceScale, end.workpieceScale, t),
    showDimensions: rawT > 0.25 ? end.showDimensions : start.showDimensions,
    jawOpenOffset: lerp(start.jawOpenOffset, end.jawOpenOffset, t),
    activeToolNumber: t < 0.5 ? start.activeToolNumber : end.activeToolNumber,
    turretAngle: lerp(start.turretAngle, end.turretAngle, t),
    carriageOffset: [
      lerp(start.carriageOffset[0], end.carriageOffset[0], t),
      lerp(start.carriageOffset[1], end.carriageOffset[1], t),
    ],
    spindleRotating: rawT > 0.15 ? end.spindleRotating : start.spindleRotating,
    showOriginMarker: rawT > 0.35 ? end.showOriginMarker : start.showOriginMarker,
    showDistanceIndicator:
      rawT > 0.35 ? end.showDistanceIndicator : start.showDistanceIndicator,
    motionArrow: rawT < 0.92 ? end.motionArrow : null,
    coolantActive: rawT > 0.25 ? end.coolantActive : start.coolantActive,
    chipsActive: rawT > 0.25 ? end.chipsActive : start.chipsActive,
    burrActive: rawT > 0.15 ? end.burrActive : start.burrActive,
    gaugeActive: rawT > 0.2 ? end.gaugeActive : start.gaugeActive,
  };
}

export function interpolateMillingPose(
  start: MillingPose,
  end: MillingPose,
  rawT: number
): MillingPose {
  const t = easeInOutCubic(rawT);
  return {
    ...end,
    workpieceVisible: rawT > 0.05 ? end.workpieceVisible : start.workpieceVisible,
    workpieceScale: lerp(start.workpieceScale, end.workpieceScale, t),
    showDimensions: rawT > 0.25 ? end.showDimensions : start.showDimensions,
    jawOpenOffset: lerp(start.jawOpenOffset, end.jawOpenOffset, t),
    viseHandleAngle: lerp(start.viseHandleAngle, end.viseHandleAngle, t),
    activeToolNumber: t < 0.5 ? start.activeToolNumber : end.activeToolNumber,
    spindleOffset: lerpVec3(start.spindleOffset, end.spindleOffset, t),
    spindleRotating: rawT > 0.15 ? end.spindleRotating : start.spindleRotating,
    accucenterMode: rawT > 0.55 ? end.accucenterMode : start.accucenterMode,
    showOriginMarker: rawT > 0.35 ? end.showOriginMarker : start.showOriginMarker,
    showDistanceIndicator:
      rawT > 0.35 ? end.showDistanceIndicator : start.showDistanceIndicator,
    motionArrow: rawT < 0.92 ? end.motionArrow : null,
    coolantActive: rawT > 0.25 ? end.coolantActive : start.coolantActive,
    chipsActive: rawT > 0.25 ? end.chipsActive : start.chipsActive,
    burrActive: rawT > 0.15 ? end.burrActive : start.burrActive,
    gaugeActive: rawT > 0.2 ? end.gaugeActive : start.gaugeActive,
  };
}

function getLatheToolForStep(stepNumber: number): LatheToolNumber {
  if (stepNumber <= 2) return 3;
  if (stepNumber <= 6) return 3;
  if (stepNumber === 7) return 1;
  if (stepNumber === 8) return 7; // 5번/7번 순차 호출 대표 표시
  if (stepNumber <= 15) return 3;
  if (stepNumber === 16) return 5;
  return 3;
}

export function getLatheStepTimeline(
  step: PracticeStep,
  dimensions: LatheDimensions
): StepTimeline<LathePose> {
  const n = step.stepNumber;
  const r = Math.max(0.75, (dimensions.diameter * SCALE) / 2);
  const len = Math.max(2.5, dimensions.length * SCALE);

  // 터릿 기준 위치(LatheModel 내 turret group 기준 상대 오프셋)
  // 활성 공구 팁 위치: [len - 1.9 + carriageOffset[0], r + 3.0 + carriageOffset[1], 0]
  const safeOffset: [number, number] = [0, 0];
  const safeClearanceOffset: [number, number] = [2.4, -0.5];
  const faceApproachOffset: [number, number] = [1.86, -3.1];
  const verifyOffset: [number, number] = [2.2, -2.7];
  const odApproachOffset: [number, number] = [-0.1, -3.0];

  const baseClamped = n > 2;
  const currentTool = getLatheToolForStep(n);
  const prevTool = getLatheToolForStep(Math.max(1, n - 1));

  const makeBase = (overrides: Partial<LathePose>): LathePose => ({
    workpieceVisible: true,
    workpieceScale: 1,
    showDimensions: n === 1,
    jawOpenOffset: baseClamped ? 0 : 0.9,
    activeToolNumber: currentTool,
    turretAngle: LATHE_TOOL_ANGLES[currentTool],
    carriageOffset: safeOffset,
    spindleRotating: false,
    showOriginMarker: false,
    originPosition: [len, 0, 0],
    originLabel: '기준 원점 (Z0 / X0)',
    showDistanceIndicator: false,
    distanceLabel: '안전거리 확인',
    motionArrow: null,
    coolantActive: false,
    chipsActive: false,
    burrActive: false,
    gaugeActive: false,
    highlightedPart: 'none',
    ...overrides,
  });

  const isUnverifiedPreview = step.verificationStatus !== '검증 완료';

  if (n === 1) {
    return {
      start: makeBase({ workpieceScale: 0.2, jawOpenOffset: 1.0, showDimensions: false }),
      end: makeBase({
        workpieceScale: 1,
        jawOpenOffset: 1.0,
        showDimensions: true,
        highlightedPart: 'workpiece',
      }),
      durationSec: 2.0,
      statusLabel: '공작물 등장 및 기본 직경·길이 치수 확인',
      isUnverifiedPreview,
    };
  }

  if (n === 2) {
    return {
      start: makeBase({ jawOpenOffset: 1.0, highlightedPart: 'chuck' }),
      end: makeBase({ jawOpenOffset: 0, highlightedPart: 'chuck' }),
      durationSec: 2.2,
      statusLabel: '척의 3개 조가 공작물 외경을 감싸 고정',
      isUnverifiedPreview,
    };
  }

  if (n === 3 || n === 12 || n === 17) {
    return {
      start: makeBase({
        activeToolNumber: prevTool,
        turretAngle: LATHE_TOOL_ANGLES[prevTool],
        highlightedPart: 'turret',
      }),
      end: makeBase({
        activeToolNumber: 3,
        turretAngle: LATHE_TOOL_ANGLES[3],
        highlightedPart: 'tool',
      }),
      durationSec: 1.8,
      statusLabel: 'T0303 (3번 정삭 바이트) 호출 및 터릿 위치 정렬',
      isUnverifiedPreview,
    };
  }

  if (n === 4) {
    return {
      start: makeBase({ spindleRotating: false, highlightedPart: 'chuck' }),
      end: makeBase({ spindleRotating: true, highlightedPart: 'workpiece' }),
      durationSec: 2.2,
      statusLabel: '주축 회전(S1000 M03 예시) 개념 표현',
      isUnverifiedPreview,
    };
  }

  if (n === 5) {
    const startPose = makeBase({
      spindleRotating: true,
      carriageOffset: safeClearanceOffset,
      highlightedPart: 'tool',
    });
    const endPose = makeBase({
      spindleRotating: true,
      carriageOffset: faceApproachOffset,
      highlightedPart: 'tool',
    });

    const phaseLabel = (rawT: number) => {
      if (rawT < 0.38) {
        return '1단계: X100 배율 — 안전거리 상태에서 빠른 접근';
      }
      if (rawT < 0.72) {
        return '2단계: X10 배율 — 공작물 근접 감속 이동';
      }
      return '3단계: X1 배율 — 최종 미세 접근 및 기준면 접촉(미검증)';
    };

    const evaluate = (rawT: number): LathePose => {
      const p = Math.min(1, Math.max(0, rawT));
      let carriageOffset: [number, number];
      let motionArrow: MotionArrowSpec | null = null;

      if (p < 0.38) {
        const k = easeInOutCubic(p / 0.38);
        carriageOffset = [
          lerp(safeClearanceOffset[0], 1.98, k),
          lerp(safeClearanceOffset[1], -1.9, k),
        ];
        motionArrow = {
          position: [len + 1.25, r + 1.8, 0],
          direction: [-0.35, -0.94, 0],
          label: '1) X100 빠른 접근',
          color: '#2563EB',
        };
      } else if (p < 0.72) {
        const k = easeInOutCubic((p - 0.38) / 0.34);
        carriageOffset = [
          lerp(1.98, 1.88, k),
          lerp(-1.9, -2.72, k),
        ];
        motionArrow = {
          position: [len + 1.15, r + 1.15, 0],
          direction: [0, -1, 0],
          label: '2) X10 감속 근접',
          color: '#D97706',
        };
      } else {
        const k = easeInOutCubic((p - 0.72) / 0.28);
        carriageOffset = [
          lerp(1.88, faceApproachOffset[0], k),
          lerp(-2.72, faceApproachOffset[1], k),
        ];
        if (p < 0.96) {
          motionArrow = {
            position: [len + 1.1, r + 0.75, 0],
            direction: [0, -1, 0],
            label: '3) X1 미세 접근(미검증)',
            color: '#DC2626',
          };
        }
      }

      return makeBase({
        spindleRotating: true,
        carriageOffset,
        highlightedPart: 'tool',
        motionArrow,
      });
    };

    return {
      start: startPose,
      end: endPose,
      durationSec: 3.4,
      statusLabel: '핸들 배율 전환(X100 → X10 → X1) 기준면 접근 개념',
      phaseLabel,
      evaluate,
      isUnverifiedPreview,
    };
  }

  if (n === 6 || n === 15) {
    return {
      start: makeBase({
        spindleRotating: true,
        carriageOffset: faceApproachOffset,
        showOriginMarker: false,
        highlightedPart: 'origin',
      }),
      end: makeBase({
        spindleRotating: true,
        carriageOffset: faceApproachOffset,
        showOriginMarker: true,
        originPosition: [len, 0, 0],
        originLabel: n === 6 ? 'OFFSET 좌표계 X0. 입력 후 [측정]' : 'OFFSET 좌표계 Z0. 측정',
        highlightedPart: 'origin',
      }),
      durationSec: 2.0,
      statusLabel:
        n === 6
          ? 'OFFSET 좌표계 X0. 입력 후 측정 버튼 안내'
          : 'OFFSET 좌표계 3번 공구 Z0. 입력 후 측정 안내',
      isUnverifiedPreview,
    };
  }

  if (n === 7 || n === 8 || n === 16) {
    const isZ = n === 16;
    const zFaceTouchOffset: [number, number] = [1.9, -3.0 - r * 0.3];
    const targetOffset = isZ ? zFaceTouchOffset : odApproachOffset;

    const phaseLabel = (rawT: number) => {
      if (rawT < 0.22) {
        return isZ
          ? '1단계: 공구 호출(T0101·T0505·T0707) 및 터릿 정렬'
          : n === 8
            ? '1단계: 공구 호출(5번 홈·7번 나사) 및 안전 위치 대기'
            : '1단계: T0101(1번 황삭 바이트) 호출 및 안전 위치 대기';
      }
      if (rawT < 0.52) {
        return '2단계: 핸들 배율 X100 — 안전거리 빠른 접근';
      }
      if (rawT < 0.78) {
        return '3단계: 핸들 배율 X10 — 공작물 근접 감속';
      }
      return isZ
        ? '4단계: X1 미세 접근 및 단면 Z0. 측정(미검증 · 7번 절차 확인 필요)'
        : n === 8
          ? '4단계: X1 미세 접근 · X0. 측정(미검증 · 7번 절차 확인 필요)'
          : '4단계: X1 미세 접근 · 외경 접촉 후 X0. 측정(미검증)';
    };

    const evaluate = (rawT: number): LathePose => {
      const p = Math.min(1, Math.max(0, rawT));
      const toolIndexDone = p >= 0.2;
      const turretT = easeInOutCubic(Math.min(1, p / 0.22));
      const activeTool = toolIndexDone ? currentTool : prevTool;
      const turretAngle = lerp(
        LATHE_TOOL_ANGLES[prevTool],
        LATHE_TOOL_ANGLES[currentTool],
        turretT
      );

      let carriageOffset: [number, number] = safeClearanceOffset;
      let motionArrow: MotionArrowSpec | null = null;
      let showOrigin = false;

      if (p >= 0.22) {
        if (p < 0.52) {
          const k = easeInOutCubic((p - 0.22) / 0.3);
          carriageOffset = isZ
            ? [lerp(safeClearanceOffset[0], 2.25, k), lerp(safeClearanceOffset[1], zFaceTouchOffset[1], k)]
            : [lerp(safeClearanceOffset[0], 0.3, k), lerp(safeClearanceOffset[1], -1.95, k)];
          motionArrow = {
            position: [len + 1.3, r + 1.6, 0],
            direction: isZ ? [-0.6, -0.8, 0] : [-0.7, -0.7, 0],
            label: '1) X100 빠른 접근',
            color: '#2563EB',
          };
        } else if (p < 0.78) {
          const k = easeInOutCubic((p - 0.52) / 0.26);
          carriageOffset = isZ
            ? [lerp(2.25, 1.98, k), zFaceTouchOffset[1]]
            : [lerp(0.3, -0.1, k), lerp(-1.95, -2.72, k)];
          motionArrow = {
            position: isZ ? [len + 1.3, r * 0.9, 0] : [len * 0.75, r + 1.35, 0],
            direction: isZ ? [-1, 0, 0] : [0, -1, 0],
            label: '2) X10 감속 근접',
            color: '#D97706',
          };
        } else {
          const k = easeInOutCubic((p - 0.78) / 0.22);
          carriageOffset = isZ
            ? [lerp(1.98, zFaceTouchOffset[0], k), zFaceTouchOffset[1]]
            : [-0.1, lerp(-2.72, odApproachOffset[1], k)];
          showOrigin = k > 0.45;
          if (p < 0.97) {
            motionArrow = {
              position: isZ ? [len + 1.25, r * 0.9, 0] : [len * 0.75, r + 1.1, 0],
              direction: isZ ? [-1, 0, 0] : [0, -1, 0],
              label: isZ ? '3) X1 미세 Z 접근(미검증)' : '3) X1 미세 X 접근(미검증)',
              color: '#DC2626',
            };
          }
        }
      }

      return makeBase({
        activeToolNumber: activeTool,
        turretAngle,
        carriageOffset,
        showOriginMarker: showOrigin,
        originPosition: isZ ? [len, 0, 0] : [len * 0.72, r, 0],
        originLabel: isZ ? '단면 Z0. 측정(미검증)' : '외경 X0. 측정(미검증)',
        highlightedPart: p < 0.22 ? 'turret' : 'tool',
        motionArrow,
      });
    };

    return {
      start: makeBase({
        activeToolNumber: prevTool,
        turretAngle: LATHE_TOOL_ANGLES[prevTool],
        carriageOffset: safeClearanceOffset,
        highlightedPart: 'turret',
      }),
      end: makeBase({
        activeToolNumber: currentTool,
        turretAngle: LATHE_TOOL_ANGLES[currentTool],
        carriageOffset: targetOffset,
        showOriginMarker: true,
        originPosition: isZ ? [len, 0, 0] : [len * 0.72, r, 0],
        originLabel: isZ ? '단면 Z0. 측정(미검증)' : '외경 X0. 측정(미검증)',
        highlightedPart: 'tool',
      }),
      durationSec: 3.5,
      statusLabel: isZ
        ? '배율 전환(X100 → X10 → X1) 단면 접근 및 Z0. 측정 개념'
        : '배율 전환(X100 → X10 → X1) 외경 접근 및 X0. 측정 개념',
      phaseLabel,
      evaluate,
      isUnverifiedPreview,
    };
  }

  if (n === 9) {
    return {
      start: makeBase({
        spindleRotating: false,
        gaugeActive: false,
        highlightedPart: 'workpiece',
      }),
      end: makeBase({
        spindleRotating: false,
        gaugeActive: true,
        showDimensions: true,
        highlightedPart: 'workpiece',
      }),
      durationSec: 2.2,
      statusLabel: '정지 상태에서 버니어캘리퍼스 외경 측정 개념',
      isUnverifiedPreview,
    };
  }

  if (n === 10 || n === 11) {
    return {
      start: makeBase({ showOriginMarker: false, highlightedPart: 'origin' }),
      end: makeBase({
        showOriginMarker: true,
        showDimensions: true,
        originPosition: [len * 0.5, r, 0],
        originLabel: n === 11 ? '직경 50mm → X -50. (+입력 예시)' : '좌표계 X 직경 음수값 적용',
        highlightedPart: 'origin',
      }),
      durationSec: 2.0,
      statusLabel: '좌표계 X 직경 기준 위치 표시',
      isUnverifiedPreview,
    };
  }

  if (n === 13) {
    // 1단계: Z축 방향 위치 설정 (단면 기준 Z 이동)
    // 2단계: 설정된 Z 위치 고정 상태에서 X축(반경) 방향으로 단면 가공
    const zStartOffset = 2.8;
    const zFixedCutOffset = 1.85; // 팁이 공작물 단면(x = len)에 정렬되는 고정 Z 위치
    const xOuterOffset = -2.65; // 외경 위 (y = r + 0.35)
    const xCenterOffset = -3.0 - r; // 중심축까지 반경 방향 단면 이송 (y = 0)

    const phaseLabel = (rawT: number) => {
      if (rawT < 0.38) {
        return '1단계: Z축 위치 설정 (단면을 가공할 Z 위치 맞춤)';
      }
      return '2단계: X축 반경 방향 단면 가공 (Z 고정 · 초안 절차)';
    };

    const evaluate = (rawT: number): LathePose => {
      const p = Math.min(1, Math.max(0, rawT));

      if (p < 0.38) {
        const k = easeInOutCubic(p / 0.38);
        return makeBase({
          spindleRotating: true,
          carriageOffset: [lerp(zStartOffset, zFixedCutOffset, k), xOuterOffset],
          highlightedPart: 'tool',
          showOriginMarker: k > 0.65,
          originPosition: [len, r + 0.1, 0],
          originLabel: '단면 Z 위치 맞춤(0.5mm 초안)',
          motionArrow: {
            position: [len + 1.3, r + 1.15, 0],
            direction: [-1, 0, 0],
            label: '1) Z축 위치 설정',
            color: '#2563EB',
          },
        });
      }

      const k = easeInOutCubic((p - 0.38) / 0.62);
      return makeBase({
        spindleRotating: true,
        // Z 위치(zFixedCutOffset)를 고정한 채 X축 반경 방향으로만 이송
        carriageOffset: [zFixedCutOffset, lerp(xOuterOffset, xCenterOffset, k)],
        highlightedPart: 'tool',
        showOriginMarker: true,
        originPosition: [len, 0, 0],
        originLabel: '설정 Z 위치 고정 · X축 단면 가공',
        chipsActive: p > 0.48 && p < 0.96,
        motionArrow:
          p < 0.96
            ? {
                position: [len + 1.05, r * 0.72, 0],
                direction: [0, -1, 0],
                label: '2) X축 단면 가공 (반경 이동)',
                color: '#DC2626',
              }
            : null,
      });
    };

    return {
      start: makeBase({
        spindleRotating: true,
        carriageOffset: [zStartOffset, xOuterOffset],
        highlightedPart: 'tool',
      }),
      end: makeBase({
        spindleRotating: true,
        carriageOffset: [zFixedCutOffset, xCenterOffset],
        highlightedPart: 'tool',
        showOriginMarker: true,
        originPosition: [len, 0, 0],
        originLabel: '설정 Z 위치 고정 · X축 단면 가공',
      }),
      durationSec: 3.4,
      statusLabel: 'Z 위치 설정 후 X축(반경) 단면 가공 개념 애니메이션',
      phaseLabel,
      evaluate,
      isUnverifiedPreview,
    };
  }

  if (n === 14 || n === 27) {
    return {
      start: makeBase({
        spindleRotating: n === 14,
        coolantActive: false,
        highlightedPart: 'workpiece',
      }),
      end: makeBase({
        spindleRotating: n === 14,
        coolantActive: true,
        highlightedPart: 'workpiece',
      }),
      durationSec: 2.2,
      statusLabel: '절삭유 냉각·윤활 공급 개념 시각화',
      isUnverifiedPreview,
    };
  }

  if (n === 18) {
    return {
      start: makeBase({
        carriageOffset: safeOffset,
        showDistanceIndicator: false,
      }),
      end: makeBase({
        carriageOffset: verifyOffset,
        showOriginMarker: true,
        originPosition: [len, 0, 0],
        originLabel: '원점 기준 (X0, Z0)',
        showDistanceIndicator: true,
        distanceLabel: '안전거리 예시: G00 X51. Z3.',
        highlightedPart: 'tool',
        motionArrow: {
          position: [len + 1.8, r + 1.5, 0],
          direction: [-1, -0.5, 0],
          label: '안전 위치 접근 (예시)',
          color: '#059669',
        },
      }),
      durationSec: 2.4,
      statusLabel: 'G00 X51. Z3. 예시 원점 및 안전거리 개념 확인',
      isUnverifiedPreview,
    };
  }

  if (n >= 19 && n <= 25) {
    return {
      start: makeBase({ highlightedPart: 'none' }),
      end: makeBase({ highlightedPart: 'none' }),
      durationSec: 1.5,
      statusLabel: 'USB 프로그램 불러오기 및 확인 단계 (조작 패널 참조)',
      isUnverifiedPreview,
    };
  }

  if (n === 26 || n === 33) {
    return {
      start: makeBase({ chipsActive: false, highlightedPart: 'workpiece' }),
      end: makeBase({
        chipsActive: true,
        spindleRotating: false,
        highlightedPart: 'workpiece',
      }),
      durationSec: 2.2,
      statusLabel: n === 26 ? '칩 발생 및 배출 관리 개념' : '가공 완료 후 정지 및 칩 정리',
      isUnverifiedPreview,
    };
  }

  if (n === 30 || n === 31 || n === 32) {
    return {
      start: makeBase({
        spindleRotating: n !== 30,
        carriageOffset: n === 30 ? safeOffset : verifyOffset,
      }),
      end: makeBase({
        spindleRotating: true,
        carriageOffset: n === 31 ? odApproachOffset : verifyOffset,
        coolantActive: n === 31,
        chipsActive: n === 31,
        showDistanceIndicator: n === 32,
        distanceLabel: 'SINGLE BLOCK + POS 안전거리 확인',
        highlightedPart: n === 32 ? 'tool' : 'workpiece',
      }),
      durationSec: 2.4,
      statusLabel:
        n === 32
          ? '공구 호출 시 SINGLE BLOCK & POS 안전거리 확인 개념'
          : 'MEMORY 모드 가공 개념 시각화',
      isUnverifiedPreview,
    };
  }

  if (n === 34) {
    return {
      start: makeBase({ spindleRotating: false, burrActive: true, highlightedPart: 'workpiece' }),
      end: makeBase({ spindleRotating: false, burrActive: false, highlightedPart: 'workpiece' }),
      durationSec: 2.2,
      statusLabel: '완전 정지 상태에서 모서리 버 제거 개념',
      isUnverifiedPreview,
    };
  }

  // n === 28, 29, 35
  return {
    start: makeBase({
      gaugeActive: n === 35,
      showDimensions: n === 28 || n === 35,
      highlightedPart: 'workpiece',
    }),
    end: makeBase({
      gaugeActive: n === 35,
      showDimensions: n === 28 || n === 35,
      highlightedPart: 'workpiece',
    }),
    durationSec: 1.8,
    statusLabel: step.title,
    isUnverifiedPreview,
  };
}

function getMillingToolForStep(stepNumber: number): MillingToolNumber {
  if (stepNumber <= 4) return 4;
  if (stepNumber <= 23) return 7; // 아큐센터
  if (stepNumber <= 32) return 4; // 엔드밀
  if (stepNumber <= 35) return 1; // 센터드릴
  if (stepNumber <= 38) return 2; // 드릴
  return 4; // 기준 공구 T04
}

export function getMillingStepTimeline(
  step: PracticeStep,
  dimensions: MillingDimensions
): StepTimeline<MillingPose> {
  const n = step.stepNumber;
  const w = Math.max(2.0, dimensions.width * SCALE);
  const d = Math.max(2.0, dimensions.depth * SCALE);
  const h = Math.max(1.0, dimensions.height * SCALE);

  const currentTool = getMillingToolForStep(n);
  const prevTool = getMillingToolForStep(Math.max(1, n - 1));
  const clamped = n > 4;

  // 스핀들 기본 위치 대비 상대 오프셋 [dx, dy(Z_cnc), dz(-Y_cnc)]
  const homeOffset: [number, number, number] = [0, 0.8, 0];
  const xSideStart: [number, number, number] = [-w / 2 - 2.0, -0.6, 0];
  const xSideTouch: [number, number, number] = [-w / 2 - 0.25, -0.6, 0];
  const ySideStart: [number, number, number] = [0, -0.6, d / 2 + 2.0];
  const ySideTouch: [number, number, number] = [0, -0.6, d / 2 + 0.25];
  const topHigh: [number, number, number] = [0, 0.4, 0];
  const topTouch: [number, number, number] = [0, -1.9, 0];

  const makeBase = (overrides: Partial<MillingPose>): MillingPose => ({
    workpieceVisible: true,
    workpieceScale: 1,
    showDimensions: n === 1,
    jawOpenOffset: clamped ? 0 : 1.4,
    viseHandleAngle: clamped ? Math.PI * 6 : 0,
    activeToolNumber: currentTool,
    spindleOffset: [0, 0, 0],
    spindleRotating: false,
    accucenterMode: 'none',
    showOriginMarker: false,
    originPosition: [-w / 2, h / 2, d / 2],
    originLabel: '기준 원점',
    showDistanceIndicator: false,
    distanceLabel: '안전거리 확인',
    motionArrow: null,
    coolantActive: false,
    chipsActive: false,
    burrActive: false,
    gaugeActive: false,
    highlightedPart: 'none',
    ...overrides,
  });

  const isUnverifiedPreview = step.verificationStatus !== '검증 완료';

  if (n === 1) {
    return {
      start: makeBase({ workpieceScale: 0.2, jawOpenOffset: 1.4, showDimensions: false }),
      end: makeBase({
        workpieceScale: 1,
        jawOpenOffset: 1.4,
        showDimensions: true,
        highlightedPart: 'workpiece',
      }),
      durationSec: 2.0,
      statusLabel: '공작물 등장 및 가로·세로·높이 치수 확인',
      isUnverifiedPreview,
    };
  }

  if (n === 2) {
    return {
      start: makeBase({ jawOpenOffset: 1.4, spindleOffset: [0, -0.8, 0], highlightedPart: 'spindle' }),
      end: makeBase({
        jawOpenOffset: 1.4,
        spindleOffset: [1.6, 1.0, -1.2],
        highlightedPart: 'spindle',
        motionArrow: {
          position: [2.4, 5.2, -1.0],
          direction: [0.6, 0.8, -0.5],
          label: 'REF +X, +Y, +Z 복귀 (개념)',
          color: '#2563EB',
        },
      }),
      durationSec: 2.2,
      statusLabel: '기계 원점 복귀(REF) 개념 이동 (축 순서 확인 필요)',
      isUnverifiedPreview,
    };
  }

  if (n === 3) {
    return {
      start: makeBase({ jawOpenOffset: 1.4, spindleOffset: [1.5, 0.6, -1.0], highlightedPart: 'vise' }),
      end: makeBase({
        jawOpenOffset: 1.4,
        spindleOffset: [0, 0.4, 0],
        highlightedPart: 'vise',
        motionArrow: {
          position: [0, 3.6, 2.5],
          direction: [0, 0, 1],
          label: 'JOG 위치 조정 (개념)',
          color: '#2563EB',
        },
      }),
      durationSec: 2.0,
      statusLabel: 'JOG 모드 축 및 바이스 위치 조정 개념',
      isUnverifiedPreview,
    };
  }

  if (n === 4) {
    return {
      start: makeBase({
        jawOpenOffset: 1.5,
        viseHandleAngle: 0,
        highlightedPart: 'handle',
      }),
      end: makeBase({
        jawOpenOffset: 0,
        viseHandleAngle: Math.PI * 6,
        highlightedPart: 'vise',
        motionArrow: {
          position: [0, 2.2, d / 2 + 2.4],
          direction: [0, 0, -1],
          label: '핸들 회전 → 이동 조 밀착 고정',
          color: '#059669',
        },
      }),
      durationSec: 2.5,
      statusLabel: '바이스 핸들이 회전하며 이동 조가 공작물을 고정',
      isUnverifiedPreview,
    };
  }

  if (n === 5 || n === 24 || n === 33 || n === 36 || n === 39) {
    return {
      start: makeBase({
        activeToolNumber: prevTool,
        spindleOffset: [0, 0.9, 0],
        highlightedPart: 'spindle',
      }),
      end: makeBase({
        activeToolNumber: currentTool,
        spindleOffset: [0, 0.2, 0],
        highlightedPart: 'tool',
      }),
      durationSec: 1.9,
      statusLabel: `스핀들 공구 교환 → ${step.currentTool ?? `${currentTool}번 공구`}`,
      isUnverifiedPreview,
    };
  }

  if (n === 6 || n === 25) {
    return {
      start: makeBase({ spindleRotating: false, accucenterMode: n === 6 ? 'wobble' : 'none' }),
      end: makeBase({
        spindleRotating: true,
        accucenterMode: n === 6 ? 'wobble' : 'none',
        highlightedPart: 'tool',
      }),
      durationSec: 2.1,
      statusLabel: n === 6 ? '아큐센터 회전 개념 표현 (S800 M03 예시)' : '엔드밀 회전 개념 표현 (S1000 M03 예시)',
      isUnverifiedPreview,
    };
  }

  if (n >= 7 && n <= 14) {
    if (n === 7 || n === 8) {
      return {
        start: makeBase({ spindleRotating: true, spindleOffset: homeOffset, accucenterMode: 'wobble' }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: [-w / 2 - 2.0, 0.3, 0],
          accucenterMode: 'wobble',
          motionArrow: {
            position: [-w / 2 - 1.4, 5.2, 0],
            direction: [-1, 0, 0],
            label: 'X축 여유 거리 확보',
            color: '#2563EB',
          },
          highlightedPart: 'tool',
        }),
        durationSec: 2.0,
        statusLabel: '아큐센터 X축 여유 거리 확보',
        isUnverifiedPreview,
      };
    }
    if (n === 9) {
      return {
        start: makeBase({ spindleRotating: true, spindleOffset: [-w / 2 - 2.0, 0.3, 0], accucenterMode: 'wobble' }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: xSideStart,
          accucenterMode: 'wobble',
          motionArrow: {
            position: [-w / 2 - 2.2, 3.8, 0],
            direction: [0, -1, 0],
            label: '측면 높이 Z 하강',
            color: '#2563EB',
          },
          highlightedPart: 'tool',
        }),
        durationSec: 2.0,
        statusLabel: '공작물 측면에 접근할 수 있도록 Z축 조정',
        isUnverifiedPreview,
      };
    }
    if (n === 10 || n === 11) {
      return {
        start: makeBase({ spindleRotating: true, spindleOffset: xSideStart, accucenterMode: 'wobble' }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: [-w / 2 - 0.85, -0.6, 0],
          accucenterMode: 'wobble',
          motionArrow: {
            position: [-w / 2 - 1.2, 3.6, 0],
            direction: [1, 0, 0],
            label: n === 11 ? '배율 X100 → X10 미세 접근' : 'X축 측면 접근',
            color: '#D97706',
          },
          highlightedPart: 'tool',
        }),
        durationSec: 2.2,
        statusLabel: n === 11 ? '배율 X100 → X10 전환 후 미세 접근' : 'X축 방향으로 아큐센터 측면 접근',
        isUnverifiedPreview,
      };
    }
    if (n === 12 || n === 13) {
      return {
        start: makeBase({
          spindleRotating: true,
          spindleOffset: [-w / 2 - 0.65, -0.6, 0],
          accucenterMode: n === 12 ? 'wobble' : 'aligned',
        }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: xSideTouch,
          accucenterMode: n === 12 ? 'aligned' : 'deflected',
          highlightedPart: 'tool',
        }),
        durationSec: 2.2,
        statusLabel:
          n === 12
            ? '아큐센터 일직선 정렬 후 미세 이동 (개념)'
            : '측면 접촉 시 아큐센터 살짝 틀어짐 확인 (개념)',
        isUnverifiedPreview,
      };
    }
    // n === 14
    return {
      start: makeBase({
        spindleRotating: true,
        spindleOffset: xSideTouch,
        accucenterMode: 'deflected',
        showOriginMarker: false,
      }),
      end: makeBase({
        spindleRotating: true,
        spindleOffset: xSideTouch,
        accucenterMode: 'deflected',
        showOriginMarker: true,
        originPosition: [-w / 2, 0.2, 0],
        originLabel: 'X-5. 측정 (접근 방향 확인 필요)',
        highlightedPart: 'origin',
      }),
      durationSec: 2.0,
      statusLabel: 'X축 기준 위치(X-5. 예시) 표시',
      isUnverifiedPreview,
    };
  }

  if (n === 15 || n === 23 || n === 32) {
    const startOffset =
      n === 15 ? xSideTouch : n === 23 ? ySideTouch : topTouch;
    return {
      start: makeBase({
        spindleRotating: true,
        spindleOffset: startOffset,
        accucenterMode: n === 32 ? 'none' : 'deflected',
      }),
      end: makeBase({
        spindleRotating: true,
        spindleOffset: [startOffset[0], 0.8, startOffset[2]],
        accucenterMode: n === 32 ? 'none' : 'aligned',
        motionArrow: {
          position: [startOffset[0], 4.8, startOffset[2]],
          direction: [0, 1, 0],
          label: 'Z+ 안전 후퇴',
          color: '#059669',
        },
        highlightedPart: 'spindle',
      }),
      durationSec: 1.9,
      statusLabel: 'Z+ 방향 안전 후퇴 이동',
      isUnverifiedPreview,
    };
  }

  if (n >= 16 && n <= 22) {
    if (n === 16) {
      return {
        start: makeBase({ spindleRotating: true, spindleOffset: [-w / 2 - 0.3, 0.7, 0], accucenterMode: 'wobble' }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: [0, 0.4, d / 2 + 2.0],
          accucenterMode: 'wobble',
          motionArrow: {
            position: [0, 5.2, d / 2 + 1.2],
            direction: [0, 0, 1],
            label: 'Y축 여유 거리 확보',
            color: '#2563EB',
          },
        }),
        durationSec: 2.0,
        statusLabel: 'Y축 방향으로 공작물과 여유 거리 확보',
        isUnverifiedPreview,
      };
    }
    if (n === 17) {
      return {
        start: makeBase({ spindleRotating: true, spindleOffset: [0, 0.4, d / 2 + 2.0], accucenterMode: 'wobble' }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: ySideStart,
          accucenterMode: 'wobble',
          motionArrow: {
            position: [0, 3.8, d / 2 + 2.2],
            direction: [0, -1, 0],
            label: '측면 높이 Z 하강',
            color: '#2563EB',
          },
        }),
        durationSec: 2.0,
        statusLabel: 'Y측면 접근을 위한 Z축 조정',
        isUnverifiedPreview,
      };
    }
    if (n === 18 || n === 19) {
      return {
        start: makeBase({ spindleRotating: true, spindleOffset: ySideStart, accucenterMode: 'wobble' }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: [0, -0.6, d / 2 + 0.85],
          accucenterMode: 'wobble',
          motionArrow: {
            position: [0, 3.6, d / 2 + 1.4],
            direction: [0, 0, -1],
            label: n === 19 ? '배율 X100 → X10 미세 접근' : 'Y축 측면 접근',
            color: '#D97706',
          },
        }),
        durationSec: 2.2,
        statusLabel: 'Y축 방향 아큐센터 측면 접근 (개념)',
        isUnverifiedPreview,
      };
    }
    if (n === 20 || n === 21) {
      return {
        start: makeBase({
          spindleRotating: true,
          spindleOffset: [0, -0.6, d / 2 + 0.65],
          accucenterMode: n === 20 ? 'wobble' : 'aligned',
        }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: ySideTouch,
          accucenterMode: n === 20 ? 'aligned' : 'deflected',
          highlightedPart: 'tool',
        }),
        durationSec: 2.2,
        statusLabel:
          n === 20
            ? 'Y측면 아큐센터 정렬 및 미세 이동 (개념)'
            : 'Y측면 접촉 시 아큐센터 살짝 틀어짐 확인 (개념)',
        isUnverifiedPreview,
      };
    }
    // n === 22
    return {
      start: makeBase({
        spindleRotating: true,
        spindleOffset: ySideTouch,
        accucenterMode: 'deflected',
      }),
      end: makeBase({
        spindleRotating: true,
        spindleOffset: ySideTouch,
        accucenterMode: 'deflected',
        showOriginMarker: true,
        originPosition: [0, 0.2, d / 2],
        originLabel: 'Y-5. 측정 (접근 방향 확인 필요)',
        highlightedPart: 'origin',
      }),
      durationSec: 2.0,
      statusLabel: 'Y축 기준 위치(Y-5. 예시) 표시',
      isUnverifiedPreview,
    };
  }

  if (n >= 26 && n <= 31) {
    if (n === 26 || n === 27) {
      return {
        start: makeBase({ spindleRotating: true, spindleOffset: [0, 0.6, d / 2 + 0.8] }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: topHigh,
          motionArrow: {
            position: [0, 5.0, 0],
            direction: [0, 0, -1],
            label: '상면 중앙 위치 이동',
            color: '#2563EB',
          },
          highlightedPart: 'spindle',
        }),
        durationSec: 1.9,
        statusLabel: '엔드밀을 공작물 상면 위쪽으로 이동',
        isUnverifiedPreview,
      };
    }
    if (n === 28 || n === 29 || n === 30) {
      return {
        start: makeBase({
          spindleRotating: true,
          spindleOffset: n === 28 ? topHigh : [0, -1.1, 0],
        }),
        end: makeBase({
          spindleRotating: true,
          spindleOffset: n === 28 ? [0, -1.1, 0] : topTouch,
          motionArrow: {
            position: [1.4, 4.2, 0],
            direction: [0, -1, 0],
            label: n === 29 ? '배율 X100 → X10 Z 접근' : '상면 접촉 (확인 필요)',
            color: '#D97706',
          },
          highlightedPart: 'tool',
        }),
        durationSec: 2.2,
        statusLabel:
          n === 30
            ? '엔드밀 상면 접촉 개념 (회전 접촉 적합성 확인 필요)'
            : '엔드밀 Z축 상면 접근',
        isUnverifiedPreview,
      };
    }
    // n === 31
    return {
      start: makeBase({ spindleRotating: true, spindleOffset: topTouch }),
      end: makeBase({
        spindleRotating: true,
        spindleOffset: topTouch,
        showOriginMarker: true,
        originPosition: [0, h / 2, 0],
        originLabel: 'Z0. 기준면 설정',
        highlightedPart: 'origin',
      }),
      durationSec: 2.0,
      statusLabel: 'Z축 기준면(Z0.) 위치 표시',
      isUnverifiedPreview,
    };
  }

  if (n === 34 || n === 37) {
    return {
      start: makeBase({ spindleRotating: false, spindleOffset: topHigh }),
      end: makeBase({
        spindleRotating: false,
        spindleOffset: [0, -1.85, 0],
        motionArrow: {
          position: [1.4, 4.0, 0],
          direction: [0, -1, 0],
          label: '스핀들 정지 상태 Z 접근',
          color: '#2563EB',
        },
        highlightedPart: 'tool',
      }),
      durationSec: 2.2,
      statusLabel: `${n === 34 ? '1번 센터드릴' : '2번 드릴'} 스핀들 정지 상태에서 상면 접근`,
      isUnverifiedPreview,
    };
  }

  if (n === 35 || n === 38) {
    return {
      start: makeBase({ spindleRotating: false, spindleOffset: [0, -1.85, 0] }),
      end: makeBase({
        spindleRotating: false,
        spindleOffset: [0, -1.85, 0],
        showOriginMarker: true,
        originPosition: [0, h / 2, 0],
        originLabel: `${n === 35 ? 'T01 센터드릴' : 'T02 드릴'} Z C입력 (확인 필요)`,
        highlightedPart: 'origin',
      }),
      durationSec: 2.0,
      statusLabel: '공구 길이 보정(Z C입력) 기준 위치 표시',
      isUnverifiedPreview,
    };
  }

  if (n === 40) {
    return {
      start: makeBase({ spindleOffset: [0, 0.8, 0] }),
      end: makeBase({
        spindleOffset: [-w / 2, -0.9, d / 2],
        showOriginMarker: true,
        originPosition: [-w / 2, h / 2, d / 2],
        originLabel: 'G00 X0. Y0. Z10. 예시 원점',
        showDistanceIndicator: true,
        distanceLabel: '안전거리 예시: Z10. 위',
        motionArrow: {
          position: [-w / 2 + 0.8, 4.4, d / 2 + 0.6],
          direction: [-0.6, -0.8, 0.6],
          label: '원점 확인 이동 (예시)',
          color: '#059669',
        },
        highlightedPart: 'tool',
      }),
      durationSec: 2.4,
      statusLabel: 'G00 X0. Y0. Z10. 예시를 통한 원점 및 안전거리 표시',
      isUnverifiedPreview,
    };
  }

  if (n >= 41 && n <= 51) {
    return {
      start: makeBase({ spindleOffset: homeOffset }),
      end: makeBase({ spindleOffset: homeOffset }),
      durationSec: 1.5,
      statusLabel: 'USB 프로그램 불러오기 및 메인 지정 단계 (조작 패널 참조)',
      isUnverifiedPreview,
    };
  }

  if (n === 52 || n === 58) {
    return {
      start: makeBase({ chipsActive: false, highlightedPart: 'workpiece' }),
      end: makeBase({
        chipsActive: true,
        spindleOffset: homeOffset,
        highlightedPart: 'workpiece',
      }),
      durationSec: 2.2,
      statusLabel: n === 52 ? '칩 발생 및 배출 관리 개념' : '가공 완료 후 정지 및 칩 정리',
      isUnverifiedPreview,
    };
  }

  if (n === 53) {
    return {
      start: makeBase({ coolantActive: false, highlightedPart: 'workpiece' }),
      end: makeBase({ coolantActive: true, highlightedPart: 'workpiece' }),
      durationSec: 2.2,
      statusLabel: '절삭유 냉각·윤활 공급 개념 시각화',
      isUnverifiedPreview,
    };
  }

  if (n === 56 || n === 57) {
    return {
      start: makeBase({
        spindleOffset: homeOffset,
        spindleRotating: n === 57,
      }),
      end: makeBase({
        spindleOffset: n === 57 ? [0.6, -1.5, 0.2] : homeOffset,
        spindleRotating: n === 57,
        coolantActive: n === 57,
        chipsActive: n === 57,
        showDistanceIndicator: n === 57,
        distanceLabel: 'SINGLE BLOCK + POS 안전거리 확인',
        highlightedPart: n === 57 ? 'tool' : 'spindle',
      }),
      durationSec: 2.4,
      statusLabel: 'MEMORY 모드 가공 안내 개념 시각화',
      isUnverifiedPreview,
    };
  }

  if (n === 59) {
    return {
      start: makeBase({ burrActive: true, highlightedPart: 'workpiece' }),
      end: makeBase({ burrActive: false, highlightedPart: 'workpiece' }),
      durationSec: 2.2,
      statusLabel: '정지 및 고정 상태에서 버 제거 마무리 개념',
      isUnverifiedPreview,
    };
  }

  return {
    start: makeBase({
      gaugeActive: n === 60,
      showDimensions: n === 54 || n === 60,
      highlightedPart: 'workpiece',
    }),
    end: makeBase({
      gaugeActive: n === 60,
      showDimensions: n === 54 || n === 60,
      highlightedPart: 'workpiece',
    }),
    durationSec: 1.8,
    statusLabel: step.title,
    isUnverifiedPreview,
  };
}
