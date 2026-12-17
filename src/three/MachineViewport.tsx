import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import {
  Box,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Tag,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { AnimationSpeed } from '../types/animation';
import type { MachineId, WorkpieceDimensions } from '../types/machine';
import type { MaterialId } from '../types/material';
import type { PracticeStep } from '../types/step';
import { useAnimationPlayer } from '../hooks/useAnimationPlayer';
import { isWebGLAvailable } from '../utils/webgl';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  getLatheStepTimeline,
  getMillingStepTimeline,
  interpolateLathePose,
  interpolateMillingPose,
} from './animations/animationRegistry';
import { LatheModel, type LatheToolNumber } from './models/LatheModel';
import { MillingModel, type MillingToolNumber } from './models/MillingModel';
import { WebGLFallback } from './WebGLFallback';

interface MachineViewportProps {
  machine: MachineId;
  dimensions: WorkpieceDimensions;
  materialId: MaterialId | null;
  currentStep: PracticeStep | null;
  replaySeq?: number;
  continuousPreview?: boolean;
  autoPlay?: boolean;
  onContinuousStepEnd?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // WebGL 컨텍스트 오류 시 정적 대체 도식 표시
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const CAMERA_PRESETS: Record<
  MachineId,
  { position: [number, number, number]; target: [number, number, number] }
> = {
  lathe: {
    position: [3.8, 5.8, 19.8],
    target: [1.5, 0.9, 0],
  },
  milling: {
    position: [13.8, 11.5, 19.2],
    target: [-0.3, 1.8, 0],
  },
};

function CameraRig({
  machine,
  zoomSignal,
}: {
  machine: MachineId;
  zoomSignal: { action: 'in' | 'out' | 'reset'; seq: number };
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const applyDefaultView = () => {
    const preset = CAMERA_PRESETS[machine];
    camera.position.set(...preset.position);
    if (controlsRef.current) {
      controlsRef.current.target.set(...preset.target);
      controlsRef.current.update();
    }
  };

  useEffect(() => {
    applyDefaultView();
  }, [machine]);

  useEffect(() => {
    if (zoomSignal.seq === 0) return;
    if (zoomSignal.action === 'reset') {
      applyDefaultView();
      return;
    }

    const controls = controlsRef.current;
    const target = controls
      ? controls.target.clone()
      : new THREE.Vector3(...CAMERA_PRESETS[machine].target);
    const offset = camera.position.clone().sub(target);
    const dist = offset.length();
    const factor = zoomSignal.action === 'in' ? 0.82 : 1.22;
    const nextDist = THREE.MathUtils.clamp(dist * factor, 7.5, 34);
    offset.normalize().multiplyScalar(nextDist);
    camera.position.copy(target.clone().add(offset));
    if (controls) {
      controls.update();
    }
  }, [zoomSignal]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      minDistance={7.5}
      maxDistance={34}
      maxPolarAngle={Math.PI * 0.48}
    />
  );
}

const LATHE_TOOL_OPTIONS: { num: LatheToolNumber; label: string }[] = [
  { num: 1, label: '1번 황삭' },
  { num: 3, label: '3번 정삭' },
  { num: 5, label: '5번 홈' },
  { num: 7, label: '7번 나사' },
];

const MILLING_TOOL_OPTIONS: { num: MillingToolNumber; label: string }[] = [
  { num: 1, label: '1.센터' },
  { num: 2, label: '2.드릴' },
  { num: 3, label: '3.탭' },
  { num: 4, label: '4.엔드밀' },
  { num: 5, label: '5.모따기' },
  { num: 6, label: '6.볼엔드밀' },
  { num: 7, label: '7.아큐센터' },
];

const SPEED_OPTIONS: AnimationSpeed[] = [0.5, 1, 1.5, 2];

export function MachineViewport({
  machine,
  dimensions,
  materialId,
  currentStep,
  replaySeq = 0,
  continuousPreview = false,
  autoPlay = true,
  onContinuousStepEnd,
}: MachineViewportProps) {
  const [webglSupported, setWebglSupported] = useState<boolean>(() =>
    isWebGLAvailable()
  );
  const [contextLost, setContextLost] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [manualLatheTool, setManualLatheTool] =
    useState<LatheToolNumber | null>(null);
  const [manualMillingTool, setManualMillingTool] =
    useState<MillingToolNumber | null>(null);
  const [zoomSignal, setZoomSignal] = useState<{
    action: 'in' | 'out' | 'reset';
    seq: number;
  }>({ action: 'reset', seq: 0 });
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextLostHandlerRef = useRef<((e: Event) => void) | null>(null);

  useEffect(() => {
    return () => {
      if (glCanvasRef.current && contextLostHandlerRef.current) {
        glCanvasRef.current.removeEventListener(
          'webglcontextlost',
          contextLostHandlerRef.current
        );
      }
    };
  }, []);

  const fallbackStep: PracticeStep = useMemo(
    () =>
      currentStep ?? {
        id: `${machine}-default`,
        machine,
        stage: 'origin_setup',
        stepNumber: 1,
        title: '기본 대기 상태',
        description: '',
        workMode: 'SETUP',
        currentTool: null,
        command: null,
        highlightedButtons: [],
        animationId: null,
        eduCategory: 'none',
        materialNotes: {},
        safetyNotes: [],
        verificationStatus: '미검증',
        verificationItems: [],
        prevStepId: null,
        nextStepId: null,
      },
    [currentStep, machine]
  );

  const latheTimeline = useMemo(
    () =>
      machine === 'lathe'
        ? getLatheStepTimeline(fallbackStep, dimensions.lathe)
        : null,
    [machine, fallbackStep, dimensions.lathe]
  );

  const millingTimeline = useMemo(
    () =>
      machine === 'milling'
        ? getMillingStepTimeline(fallbackStep, dimensions.milling)
        : null,
    [machine, fallbackStep, dimensions.milling]
  );

  const durationSec =
    latheTimeline?.durationSec ?? millingTimeline?.durationSec ?? 2.0;

  const player = useAnimationPlayer({
    stepKey: `${machine}-${fallbackStep.id}`,
    durationSec,
    autoPlayOnStepChange: autoPlay,
    continuousPreview,
    onContinuousStepEnd,
  });

  // 하단 '반복 재생' 버튼 신호 및 단계 변경 시 수동 공구 프리뷰 초기화
  useEffect(() => {
    setManualLatheTool(null);
    setManualMillingTool(null);
  }, [machine, fallbackStep.id]);

  useEffect(() => {
    if (replaySeq > 0) {
      setManualLatheTool(null);
      setManualMillingTool(null);
      player.replay();
    }
  }, [replaySeq]);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  const lathePose = useMemo(() => {
    if (!latheTimeline) return undefined;
    const pose = latheTimeline.evaluate
      ? latheTimeline.evaluate(player.progress)
      : interpolateLathePose(
          latheTimeline.start,
          latheTimeline.end,
          player.progress
        );
    if (manualLatheTool !== null) {
      const manualAngles: Record<LatheToolNumber, number> = {
        3: 0,
        1: -Math.PI / 2,
        5: Math.PI,
        7: Math.PI / 2,
      };
      return {
        ...pose,
        activeToolNumber: manualLatheTool,
        turretAngle: manualAngles[manualLatheTool],
      };
    }
    return pose;
  }, [latheTimeline, player.progress, manualLatheTool]);

  const millingPose = useMemo(() => {
    if (!millingTimeline) return undefined;
    const pose = millingTimeline.evaluate
      ? millingTimeline.evaluate(player.progress)
      : interpolateMillingPose(
          millingTimeline.start,
          millingTimeline.end,
          player.progress
        );
    if (manualMillingTool !== null) {
      return {
        ...pose,
        activeToolNumber: manualMillingTool,
      };
    }
    return pose;
  }, [millingTimeline, player.progress, manualMillingTool]);

  const activeLatheTool = lathePose?.activeToolNumber ?? 3;
  const activeMillingTool = millingPose?.activeToolNumber ?? 4;

  const statusText =
    latheTimeline?.phaseLabel?.(player.progress) ??
    latheTimeline?.statusLabel ??
    millingTimeline?.phaseLabel?.(player.progress) ??
    millingTimeline?.statusLabel ??
    fallbackStep.title;
  const isUnverifiedPreview =
    latheTimeline?.isUnverifiedPreview ??
    millingTimeline?.isUnverifiedPreview ??
    true;

  const dimsLabel =
    machine === 'lathe'
      ? `Ø${dimensions.lathe.diameter} × ${dimensions.lathe.length}mm`
      : `${dimensions.milling.width} × ${dimensions.milling.depth} × ${dimensions.milling.height}mm`;

  const triggerZoom = (action: 'in' | 'out' | 'reset') => {
    setZoomSignal((prev) => ({ action, seq: prev.seq + 1 }));
  };

  const progressPct = Math.round(player.progress * 100);
  const animStateLabel = player.isPlaying
    ? '재생 중'
    : player.isCompleted
      ? '동작 완료 · 정지됨'
      : '일시정지';

  const fallbackView = (
    <WebGLFallback
      machine={machine}
      dimensions={dimensions}
      activeToolLabel={fallbackStep.currentTool}
    />
  );

  return (
    <div className="flex h-full flex-col justify-between gap-2.5">
      {/* 상단 제목 및 상태 배지 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Box className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <h2 className="text-sm font-bold text-metal-900 sm:text-base">
            가상 기계 화면 (3D 애니메이션)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge
            tone={player.isPlaying ? 'blue' : player.isCompleted ? 'green' : 'amber'}
            icon={player.isPlaying ? 'info' : player.isCompleted ? 'check' : 'pending'}
            label={animStateLabel}
          />
          <span className="rounded-md border border-metal-200 bg-metal-50 px-2 py-1 text-[11px] font-bold text-metal-700">
            {dimsLabel}
          </span>
        </div>
      </div>

      {/* 현재 단계 애니메이션 설명 + 미검증 개념 미리보기 배너 */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-brand-200 bg-brand-50 px-3 py-2 text-xs">
        <div className="min-w-0 flex-1">
          <span className="font-bold text-brand-900">
            {fallbackStep.stepNumber}번: {statusText}
          </span>
          {isUnverifiedPreview && (
            <span className="ml-2 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
              미검증 절차 · 교육용 개념 미리보기
            </span>
          )}
        </div>
        <span className="shrink-0 text-[11px] font-bold text-brand-700">
          {progressPct}%
        </span>
      </div>

      {/* 시점 제어 및 애니메이션 재생 컨트롤 바 */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-metal-200 bg-metal-50 px-2.5 py-1.5">
        {/* 재생 / 일시정지 / 반복 / 속도 */}
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={player.togglePlay}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-brand-600 bg-brand-600 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-brand-700"
            title={player.isPlaying ? '애니메이션 일시정지' : '애니메이션 재생'}
          >
            {player.isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>일시정지</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{player.isCompleted ? '다시 재생' : '재생'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setManualLatheTool(null);
              setManualMillingTool(null);
              player.replay();
            }}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-metal-300 bg-white px-2 py-1 text-xs font-semibold text-metal-700 transition hover:bg-metal-100"
            title="현재 단계 애니메이션 처음부터 반복 재생"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>반복</span>
          </button>

          <div
            className="flex items-center gap-0.5 rounded-md border border-metal-200 bg-white px-1 py-0.5"
            aria-label="재생 속도 조절"
          >
            <Gauge className="mx-1 h-3.5 w-3.5 text-metal-500" aria-hidden="true" />
            {SPEED_OPTIONS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => player.setSpeed(spd)}
                className={`rounded px-1.5 py-0.5 text-[11px] font-bold transition ${
                  player.speed === spd
                    ? 'bg-brand-600 text-white'
                    : 'text-metal-600 hover:bg-metal-100'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* 시점 회전/확대/축소/복귀/명칭 */}
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => triggerZoom('in')}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-metal-300 bg-white px-2 py-1 text-xs font-semibold text-metal-700 transition hover:bg-metal-100"
            title="확대"
            aria-label="3D 화면 확대"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">확대</span>
          </button>
          <button
            type="button"
            onClick={() => triggerZoom('out')}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-metal-300 bg-white px-2 py-1 text-xs font-semibold text-metal-700 transition hover:bg-metal-100"
            title="축소"
            aria-label="3D 화면 축소"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">축소</span>
          </button>
          <button
            type="button"
            onClick={() => triggerZoom('reset')}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-brand-200 bg-brand-50 px-2 py-1 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
            title="기본 시점 복귀"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>기본 시점</span>
          </button>
          <button
            type="button"
            onClick={() => setShowLabels((prev) => !prev)}
            className={`inline-flex min-h-[32px] items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold transition ${
              showLabels
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-metal-300 bg-white text-metal-700 hover:bg-metal-100'
            }`}
            aria-pressed={showLabels}
          >
            <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>명칭</span>
          </button>
        </div>
      </div>

      {/* 애니메이션 진행률 바 */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-metal-200">
        <div
          className="h-full rounded-full bg-brand-600 transition-[width] duration-75"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* 3D Canvas 또는 WebGL 대체 화면 */}
      <div className="relative h-[280px] w-full overflow-hidden rounded-xl border border-metal-200 bg-metal-100 sm:h-[360px] lg:h-[400px]">
        {!webglSupported || contextLost ? (
          fallbackView
        ) : (
          <CanvasErrorBoundary fallback={fallbackView}>
            <div className="h-full w-full touch-none">
              <Canvas
                dpr={[1, 1.5]}
                camera={{
                  position: CAMERA_PRESETS[machine].position,
                  fov: 42,
                  near: 0.1,
                  far: 120,
                }}
                gl={{ antialias: true, powerPreference: 'default' }}
                onCreated={({ gl }) => {
                  const dom = gl.domElement;
                  if (glCanvasRef.current && contextLostHandlerRef.current) {
                    glCanvasRef.current.removeEventListener(
                      'webglcontextlost',
                      contextLostHandlerRef.current
                    );
                  }
                  const handler = (event: Event) => {
                    event.preventDefault();
                    setContextLost(true);
                  };
                  glCanvasRef.current = dom;
                  contextLostHandlerRef.current = handler;
                  dom.addEventListener('webglcontextlost', handler, false);
                }}
              >
                <color attach="background" args={['#F1F5F9']} />
                <ambientLight intensity={0.78} />
                <hemisphereLight args={['#FFFFFF', '#CBD5E1', 0.68]} />
                <directionalLight position={[12, 18, 12]} intensity={1.15} />
                <directionalLight position={[-10, 8, -8]} intensity={0.45} />

                <gridHelper
                  args={[28, 28, '#CBD5E1', '#E2E8F0']}
                  position={[0, machine === 'lathe' ? -4.2 : -2.15, 0]}
                />

                <CameraRig machine={machine} zoomSignal={zoomSignal} />

                {machine === 'lathe' ? (
                  <LatheModel
                    dimensions={dimensions.lathe}
                    materialId={materialId}
                    activeToolNumber={activeLatheTool}
                    showLabels={showLabels}
                    pose={lathePose}
                    isPlaying={player.isPlaying}
                  />
                ) : (
                  <MillingModel
                    dimensions={dimensions.milling}
                    materialId={materialId}
                    activeToolNumber={activeMillingTool}
                    showLabels={showLabels}
                    pose={millingPose}
                    isPlaying={player.isPlaying}
                  />
                )}
              </Canvas>
            </div>
          </CanvasErrorBoundary>
        )}
      </div>

      {/* 공구 형상 확인용 빠른 전환 바 */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-lg border border-metal-200 bg-white px-2.5 py-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-metal-700">3D 공구 모양 확인:</span>
          {(manualLatheTool !== null || manualMillingTool !== null) && (
            <button
              type="button"
              onClick={() => {
                setManualLatheTool(null);
                setManualMillingTool(null);
              }}
              className="rounded bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700 hover:bg-brand-100"
            >
              단계 공구 복귀
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {machine === 'lathe'
            ? LATHE_TOOL_OPTIONS.map((t) => {
                const isActive = activeLatheTool === t.num;
                return (
                  <button
                    key={t.num}
                    type="button"
                    onClick={() => setManualLatheTool(t.num)}
                    className={`rounded-md border px-2 py-1 text-[11px] font-bold transition ${
                      isActive
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-metal-200 bg-metal-50 text-metal-700 hover:bg-metal-100'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })
            : MILLING_TOOL_OPTIONS.map((t) => {
                const isActive = activeMillingTool === t.num;
                return (
                  <button
                    key={t.num}
                    type="button"
                    onClick={() => setManualMillingTool(t.num)}
                    className={`rounded-md border px-2 py-1 text-[11px] font-bold transition ${
                      isActive
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-metal-200 bg-metal-50 text-metal-700 hover:bg-metal-100'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
        </div>
      </div>

      {/* 안전 면책 문구 */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
        <span className="font-medium">
          교육용 개념 시각화이며 실제 장비의 안전성을 보증하지 않습니다.
        </span>
        <span className="text-[11px] font-semibold text-metal-600">
          {continuousPreview
            ? '전체 작업 순서 연속 미리보기 모드'
            : '실습 모드: 1동작 재생 후 정지 (자동 진행 안 함)'}
        </span>
      </div>
    </div>
  );
}
