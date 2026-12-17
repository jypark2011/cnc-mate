import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { Box, Pause, Play, RotateCcw, Tag } from 'lucide-react';
import type { VernierMeasureMode } from '../../types/inspection';
import { VERNIER_MODE_GUIDES } from '../../data/education/inspectionData';
import { isWebGLAvailable } from '../../utils/webgl';
import { InspectionAnimationSvg } from '../../components/illustrations/InspectionAnimationSvg';

interface CaliperInspection3DProps {
  mode: VernierMeasureMode;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // WebGL 예외 시 정적 SVG 대체 도식 표시
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function easeInOutCubic(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function CaliperCameraRig({
  mode,
  resetTrigger,
}: {
  mode: VernierMeasureMode;
  resetTrigger: number;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  useEffect(() => {
    const preset: {
      pos: [number, number, number];
      target: [number, number, number];
    } =
      mode === 'id'
        ? { pos: [2.4, 2.2, 7.6], target: [0, 0.7, 0] }
        : mode === 'depth'
          ? { pos: [3.2, 1.9, 7.6], target: [0.1, 0.4, 0] }
          : { pos: [2.5, 1.6, 7.4], target: [0.5, -0.35, 0] };

    camera.position.set(preset.pos[0], preset.pos[1], preset.pos[2]);
    if (controlsRef.current) {
      controlsRef.current.target.set(
        preset.target[0],
        preset.target[1],
        preset.target[2]
      );
      controlsRef.current.update();
    }
  }, [mode, resetTrigger, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      minDistance={4}
      maxDistance={15}
      maxPolarAngle={Math.PI * 0.88}
    />
  );
}

function DimensionArrow({
  from,
  to,
  color = '#2563EB',
  label,
  showLabel,
  labelOffset = [0, 0.45, 0],
}: {
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  label: string;
  showLabel: boolean;
  labelOffset?: [number, number, number];
}) {
  const { mid, length, quaternion } = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const dir = end.clone().sub(start);
    const len = Math.max(0.05, dir.length());
    const midpoint = start.clone().add(end).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { mid: midpoint, length: len, quaternion: quat };
  }, [from, to]);

  return (
    <group>
      <group position={[mid.x, mid.y, mid.z]} quaternion={quaternion}>
        <mesh>
          <cylinderGeometry args={[0.035, 0.035, Math.max(0.1, length - 0.32), 10]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0, length / 2 - 0.12, 0]}>
          <coneGeometry args={[0.11, 0.28, 12]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0, -length / 2 + 0.12, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.11, 0.28, 12]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
        </mesh>
      </group>
      {showLabel && (
        <Html
          position={[
            mid.x + labelOffset[0],
            mid.y + labelOffset[1],
            mid.z + labelOffset[2],
          ]}
          center
          distanceFactor={11}
          zIndexRange={[10, 0]}
        >
          <span
            className="pointer-events-none select-none whitespace-nowrap rounded px-2 py-0.5 text-[10px] font-extrabold text-white shadow"
            style={{ backgroundColor: color }}
          >
            {label}
          </span>
        </Html>
      )}
    </group>
  );
}

function ContactSpot({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.12, 14, 14]} />
        <meshStandardMaterial color="#059669" emissive="#10B981" emissiveIntensity={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.025, 8, 20]} />
        <meshStandardMaterial color="#059669" emissive="#10B981" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function HorizontalVernierCaliper({
  fixedX,
  slideX,
  yPos,
  highlightOuterJaws,
  highlightInnerJaws,
}: {
  fixedX: number;
  slideX: number;
  yPos: number;
  highlightOuterJaws: boolean;
  highlightInnerJaws: boolean;
}) {
  const jawColor = '#64748B';
  const sliderColor = '#E2E8F0';

  return (
    <group position={[0, yPos, 0]}>
      {/* 어미자 본체 (Main Beam) */}
      <mesh position={[fixedX + 2.55, 0, 0]}>
        <boxGeometry args={[5.9, 0.42, 0.14]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.55} roughness={0.32} />
      </mesh>

      {/* 눈금 표현 라인 */}
      <mesh position={[fixedX + 2.55, -0.05, 0.075]}>
        <boxGeometry args={[5.5, 0.04, 0.01]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>

      {/* 고정 측 외측 측정용 조 (아래쪽, 내측 측정면 x = fixedX) */}
      <group position={[fixedX - 0.16, -0.95, 0]}>
        <mesh>
          <boxGeometry args={[0.32, 1.5, 0.14]} />
          <meshStandardMaterial
            color={jawColor}
            metalness={0.55}
            roughness={0.35}
            emissive={highlightOuterJaws ? '#2563EB' : '#000000'}
            emissiveIntensity={highlightOuterJaws ? 0.25 : 0}
          />
        </mesh>
        {/* 측정면 강조 띠 (x = fixedX) */}
        <mesh position={[0.165, -0.1, 0]}>
          <boxGeometry args={[0.02, 1.15, 0.15]} />
          <meshStandardMaterial
            color={highlightOuterJaws ? '#10B981' : '#334155'}
            emissive={highlightOuterJaws ? '#059669' : '#000000'}
            emissiveIntensity={highlightOuterJaws ? 0.4 : 0}
          />
        </mesh>
      </group>

      {/* 고정 측 상단 내측 측정용 조 (위쪽, 외측 측정면 x = fixedX) */}
      <group position={[fixedX + 0.12, 0.62, 0.03]}>
        <mesh>
          <boxGeometry args={[0.24, 0.84, 0.08]} />
          <meshStandardMaterial
            color={jawColor}
            metalness={0.55}
            roughness={0.35}
            emissive={highlightInnerJaws ? '#2563EB' : '#000000'}
            emissiveIntensity={highlightInnerJaws ? 0.25 : 0}
          />
        </mesh>
        <mesh position={[-0.125, 0.08, 0]}>
          <boxGeometry args={[0.02, 0.68, 0.09]} />
          <meshStandardMaterial
            color={highlightInnerJaws ? '#10B981' : '#334155'}
            emissive={highlightInnerJaws ? '#059669' : '#000000'}
            emissiveIntensity={highlightInnerJaws ? 0.45 : 0}
          />
        </mesh>
      </group>

      {/* 아들자 + 이동 측 조 */}
      <group position={[slideX, 0, 0]}>
        {/* 아들자 슬라이더 박스 */}
        <mesh position={[0.56, 0, 0]}>
          <boxGeometry args={[1.18, 0.56, 0.22]} />
          <meshStandardMaterial color={sliderColor} metalness={0.4} roughness={0.35} />
        </mesh>

        {/* 이동 측 외측 측정용 조 (좌측 측정면 x = slideX) */}
        <group position={[0.16, -0.95, 0]}>
          <mesh>
            <boxGeometry args={[0.32, 1.5, 0.14]} />
            <meshStandardMaterial
              color="#CBD5E1"
              metalness={0.5}
              roughness={0.35}
              emissive={highlightOuterJaws ? '#2563EB' : '#000000'}
              emissiveIntensity={highlightOuterJaws ? 0.25 : 0}
            />
          </mesh>
          <mesh position={[-0.165, -0.1, 0]}>
            <boxGeometry args={[0.02, 1.15, 0.15]} />
            <meshStandardMaterial
              color={highlightOuterJaws ? '#10B981' : '#334155'}
              emissive={highlightOuterJaws ? '#059669' : '#000000'}
              emissiveIntensity={highlightOuterJaws ? 0.4 : 0}
            />
          </mesh>
        </group>

        {/* 이동 측 상단 내측 측정용 조 (우측 측정면 x = slideX) */}
        <group position={[-0.12, 0.62, -0.03]}>
          <mesh>
            <boxGeometry args={[0.24, 0.84, 0.08]} />
            <meshStandardMaterial
              color="#CBD5E1"
              metalness={0.5}
              roughness={0.35}
              emissive={highlightInnerJaws ? '#2563EB' : '#000000'}
              emissiveIntensity={highlightInnerJaws ? 0.25 : 0}
            />
          </mesh>
          <mesh position={[0.125, 0.08, 0]}>
            <boxGeometry args={[0.02, 0.68, 0.09]} />
            <meshStandardMaterial
              color={highlightInnerJaws ? '#10B981' : '#334155'}
              emissive={highlightInnerJaws ? '#059669' : '#000000'}
              emissiveIntensity={highlightInnerJaws ? 0.45 : 0}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function CaliperSceneContent({
  mode,
  progress,
  showLabels,
}: {
  mode: VernierMeasureMode;
  progress: number;
  showLabels: boolean;
}) {
  // 내경 측정용 구멍 공작물 형상
  const boredBlockGeo = useMemo(() => {
    const outer = new THREE.Shape();
    outer.moveTo(-2.25, -1.35);
    outer.lineTo(2.25, -1.35);
    outer.lineTo(2.25, 1.35);
    outer.lineTo(-2.25, 1.35);
    outer.closePath();

    const hole = new THREE.Path();
    hole.absarc(0, 0, 1.05, 0, Math.PI * 2, true);
    outer.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(outer, {
      depth: 0.9,
      bevelEnabled: false,
      curveSegments: 36,
    });
    geo.translate(0, 0, -0.45);
    return geo;
  }, []);

  useEffect(() => {
    return () => boredBlockGeo.dispose();
  }, [boredBlockGeo]);

  if (mode === 'od') {
    const eased = easeInOutCubic(progress);
    const slideX = lerp(2.2, 1.05, eased);
    const contacted = progress > 0.88;

    return (
      <group>
        {/* 원통형 공작물 (반지름 1.05, 중심 y = -1.1) */}
        <mesh position={[0, -1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 2.3, 32]} />
          <meshStandardMaterial color="#93C5FD" metalness={0.45} roughness={0.35} />
        </mesh>

        {showLabels && (
          <Html position={[0, -2.5, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold text-brand-900 shadow-sm ring-1 ring-brand-200">
              공작물 외경 (직각 밀착)
            </span>
          </Html>
        )}

        <HorizontalVernierCaliper
          fixedX={-1.05}
          slideX={slideX}
          yPos={0.05}
          highlightOuterJaws
          highlightInnerJaws={false}
        />

        {showLabels && (
          <Html position={[1.35, 0.72, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-metal-800/90 px-2 py-0.5 text-[10px] font-bold text-white shadow">
              버니어캘리퍼스 (외측 측정용 조)
            </span>
          </Html>
        )}

        {contacted && (
          <>
            <ContactSpot position={[-1.05, -1.1, 0.75]} />
            <ContactSpot position={[1.05, -1.1, 0.75]} />
            <DimensionArrow
              from={[-1.05, -1.1, 1.32]}
              to={[1.05, -1.1, 1.32]}
              color="#059669"
              label="외경 접촉 완료"
              showLabel={showLabels}
              labelOffset={[0, -0.45, 0]}
            />
          </>
        )}
      </group>
    );
  }

  if (mode === 'id') {
    const enterT = easeInOutCubic(Math.min(1, progress / 0.45));
    const spreadT = easeInOutCubic(Math.max(0, Math.min(1, (progress - 0.45) / 0.45)));

    const caliperY = lerp(-1.35, 0.45, enterT);
    const fixedX = lerp(-0.35, -1.05, enterT);
    const slideX = lerp(0.35, lerp(-0.4, 1.05, spreadT), enterT);
    const contacted = progress > 0.88;

    return (
      <group>
        {/* 구멍(내경)이 있는 공작물 */}
        <mesh geometry={boredBlockGeo} position={[0, 1.45, 0]}>
          <meshStandardMaterial color="#93C5FD" metalness={0.42} roughness={0.36} />
        </mesh>

        {showLabels && (
          <Html position={[0, 3.05, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold text-brand-900 shadow-sm ring-1 ring-brand-200">
              구멍(내경) 가공 공작물
            </span>
          </Html>
        )}

        <HorizontalVernierCaliper
          fixedX={fixedX}
          slideX={slideX}
          yPos={caliperY}
          highlightOuterJaws={false}
          highlightInnerJaws
        />

        {showLabels && (
          <Html position={[1.55, caliperY - 0.55, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-metal-800/90 px-2 py-0.5 text-[10px] font-bold text-white shadow">
              상단 내측 측정용 조 (구멍 내벽 접촉)
            </span>
          </Html>
        )}

        <DimensionArrow
          from={[-1.05, 1.45, 0.75]}
          to={[1.05, 1.45, 0.75]}
          color={contacted ? '#059669' : '#2563EB'}
          label={contacted ? '내경 측정 위치 (양쪽 내벽 접촉)' : '내경 치수 방향'}
          showLabel={showLabels}
          labelOffset={[0, 0.45, 0]}
        />

        {contacted && (
          <>
            <ContactSpot position={[-1.05, 1.25, 0.2]} />
            <ContactSpot position={[1.05, 1.25, 0.2]} />
          </>
        )}
      </group>
    );
  }

  // mode === 'depth' (깊이 측정 - 단면 표현)
  const seatT = easeInOutCubic(Math.min(1, progress / 0.38));
  const rodT = easeInOutCubic(Math.max(0, Math.min(1, (progress - 0.38) / 0.5)));
  const bodyLift = lerp(0.75, 0, seatT);
  const rodExtend = lerp(0.08, 1.6, rodT); // top y=0.4 ~ floor y=-1.2 => depth 1.6
  const seated = progress >= 0.36;
  const bottomReached = progress > 0.88;

  return (
    <group>
      {/* 깊이가 있는 홈/구멍 단면 공작물: 상면 y=0.4, 바닥 상면 y=-1.2 */}
      {/* 좌측 벽: x=[-2.2, -0.55] */}
      <mesh position={[-1.375, -0.55, 0]}>
        <boxGeometry args={[1.65, 1.9, 1.3]} />
        <meshStandardMaterial color="#93C5FD" metalness={0.42} roughness={0.38} />
      </mesh>
      {/* 우측 벽: x=[+1.05, +2.2] */}
      <mesh position={[1.625, -0.55, 0]}>
        <boxGeometry args={[1.15, 1.9, 1.3]} />
        <meshStandardMaterial color="#93C5FD" metalness={0.42} roughness={0.38} />
      </mesh>
      {/* 바닥판: 상면 y=-1.2 */}
      <mesh position={[0.25, -1.35, 0]}>
        <boxGeometry args={[1.6, 0.3, 1.3]} />
        <meshStandardMaterial color="#60A5FA" metalness={0.42} roughness={0.38} />
      </mesh>
      {/* 뒷벽 (단면 깊이감 표현) */}
      <mesh position={[0.25, -0.55, -0.56]}>
        <boxGeometry args={[1.6, 1.9, 0.18]} />
        <meshStandardMaterial color="#3B82F6" metalness={0.38} roughness={0.45} />
      </mesh>
      {/* 앞면 반투명 단면 절단 표시 */}
      <mesh position={[0.25, -0.4, 0.64]}>
        <planeGeometry args={[1.6, 1.6]} />
        <meshStandardMaterial color="#DBEAFE" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>

      {/* 세로로 세운 버니어캘리퍼스 본체 + 깊이 기준면 + 깊이 측정 바 */}
      <group position={[-0.64, 0.4 + bodyLift, 0]}>
        {/* 세로 어미자 본체 (밑면 y=0이 기준면!) */}
        <mesh position={[0, 1.65, 0]}>
          <boxGeometry args={[0.42, 3.3, 0.16]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.55} roughness={0.32} />
        </mesh>

        {/* 하단 깊이 측정 기준면 강조 (공작물 상면 x=[-0.85, -0.55]과 밀착) */}
        <mesh position={[0, 0.03, 0]}>
          <boxGeometry args={[0.46, 0.06, 0.2]} />
          <meshStandardMaterial
            color={seated ? '#10B981' : '#1D4ED8'}
            emissive={seated ? '#059669' : '#2563EB'}
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* 아들자 슬라이더 (바를 밀어 내림) */}
        <mesh position={[0.02, 2.2 - rodExtend * 0.72, 0]}>
          <boxGeometry args={[0.56, 0.9, 0.24]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.4} roughness={0.35} />
        </mesh>

        {/* 깊이 측정용 바 (구멍 내부 xOffset = +0.26 -> world x = -0.38로 벽을 피해 바닥까지 내려감) */}
        <mesh position={[0.26, -rodExtend / 2, 0]}>
          <boxGeometry args={[0.075, rodExtend, 0.06]} />
          <meshStandardMaterial
            color="#F59E0B"
            metalness={0.45}
            roughness={0.3}
            emissive="#D97706"
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      {showLabels && (
        <>
          <Html position={[-1.4, 1.15, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-emerald-700 px-2 py-0.5 text-[10px] font-bold text-white shadow">
              깊이 기준면 (상면 수직 밀착)
            </span>
          </Html>
          <Html position={[0.3, 2.5, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-metal-800/90 px-2 py-0.5 text-[10px] font-bold text-white shadow">
              버니어캘리퍼스 (깊이 측정용 바)
            </span>
          </Html>
          <Html position={[1.55, -1.1, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold text-brand-900 shadow-sm ring-1 ring-brand-200">
              홈/구멍 단면 표현
            </span>
          </Html>
        </>
      )}

      {/* 깊이 방향 화살표 */}
      <DimensionArrow
        from={[0.58, 0.4, 0.35]}
        to={[0.58, -1.2, 0.35]}
        color={bottomReached ? '#059669' : '#2563EB'}
        label="깊이 측정 방향"
        showLabel={showLabels}
        labelOffset={[0.68, 0, 0]}
      />

      {seated && <ContactSpot position={[-0.68, 0.4, 0.14]} />}
      {bottomReached && <ContactSpot position={[-0.38, -1.2, 0.08]} />}
    </group>
  );
}

export function CaliperInspection3D({ mode }: CaliperInspection3DProps) {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextLostHandlerRef = useRef<((e: Event) => void) | null>(null);

  const guide = VERNIER_MODE_GUIDES[mode];

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
    return () => {
      if (glCanvasRef.current && contextLostHandlerRef.current) {
        glCanvasRef.current.removeEventListener(
          'webglcontextlost',
          contextLostHandlerRef.current
        );
      }
    };
  }, []);

  useEffect(() => {
    setProgress(0);
    setIsPlaying(true);
  }, [mode]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTime = performance.now();
    const durationMs = 2600;

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      setProgress((prev) => {
        const next = Math.min(1, prev + dt / durationMs);
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, mode]);

  const handleReplay = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  const fallbackView = <InspectionAnimationSvg toolId="vernier" vernierMode={mode} />;

  return (
    <div className="space-y-3 rounded-xl border border-metal-200 bg-metal-50 p-3.5">
      {/* 상단 제목 및 제어 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Box className="h-4 w-4 text-brand-600" aria-hidden="true" />
          <span className="text-xs font-extrabold text-metal-900">
            {guide.toolPartName} — {guide.tabLabel} 3D 안내
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (progress >= 1) {
                handleReplay();
              } else {
                setIsPlaying((prev) => !prev);
              }
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-brand-700"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>일시정지</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>{progress >= 1 ? '다시 보기' : '재생'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 rounded-lg border border-metal-300 bg-white px-2.5 py-1 text-xs font-semibold text-metal-700 transition hover:bg-metal-100"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>반복</span>
          </button>

          <button
            type="button"
            onClick={() => setResetTrigger((n) => n + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-metal-300 bg-white px-2 py-1 text-xs font-semibold text-metal-700 transition hover:bg-metal-100"
          >
            <span>기본 시점</span>
          </button>

          <button
            type="button"
            onClick={() => setShowLabels((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold transition ${
              showLabels
                ? 'border-brand-300 bg-brand-50 text-brand-800'
                : 'border-metal-300 bg-white text-metal-700 hover:bg-metal-100'
            }`}
            aria-pressed={showLabels}
          >
            <Tag className="h-3 w-3" aria-hidden="true" />
            <span>명칭</span>
          </button>
        </div>
      </div>

      {/* 3D Canvas 또는 SVG 대체 화면 */}
      {!webglSupported || contextLost ? (
        fallbackView
      ) : (
        <CanvasErrorBoundary fallback={fallbackView}>
          <div className="relative h-[260px] w-full overflow-hidden rounded-xl border border-metal-200 bg-metal-100 sm:h-[300px]">
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [2.5, 1.6, 7.4], fov: 40, near: 0.1, far: 80 }}
              gl={{ antialias: true, powerPreference: 'default' }}
              onCreated={({ gl }) => {
                const dom = gl.domElement;
                if (glCanvasRef.current && contextLostHandlerRef.current) {
                  glCanvasRef.current.removeEventListener(
                    'webglcontextlost',
                    contextLostHandlerRef.current
                  );
                }
                const handler = (e: Event) => {
                  e.preventDefault();
                  setContextLost(true);
                };
                glCanvasRef.current = dom;
                contextLostHandlerRef.current = handler;
                dom.addEventListener('webglcontextlost', handler, false);
              }}
            >
              <color attach="background" args={['#F1F5F9']} />
              <ambientLight intensity={0.82} />
              <hemisphereLight args={['#FFFFFF', '#CBD5E1', 0.65]} />
              <directionalLight position={[8, 12, 10]} intensity={1.1} />
              <directionalLight position={[-6, 6, -5]} intensity={0.45} />
              <gridHelper args={[14, 14, '#CBD5E1', '#E2E8F0']} position={[0, -2.15, 0]} />

              <CaliperCameraRig mode={mode} resetTrigger={resetTrigger} />
              <CaliperSceneContent mode={mode} progress={progress} showLabels={showLabels} />
            </Canvas>

            <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-metal-600 shadow-sm">
              드래그: 회전 · 휠: 확대/축소 (교육용 시각화)
            </span>
          </div>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
