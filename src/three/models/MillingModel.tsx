import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type * as THREE from 'three';
import type { MillingDimensions } from '../../types/machine';
import type { MaterialId } from '../../types/material';
import {
  CaliperGauge3D,
  ChipParticles3D,
  CoolantStream3D,
  DistanceIndicator3D,
  MotionArrow3D,
  OriginDatum3D,
} from '../animations/AnimationVisualCues';
import type { HighlightPartId, MillingPose } from '../animations/animationRegistry';
import { AxesHelperOverlay } from './AxesHelperOverlay';
import { getWorkpieceMaterialStyle } from './materialAppearances';

export type MillingToolNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

interface MillingModelProps {
  dimensions: MillingDimensions;
  materialId: MaterialId | null;
  activeToolNumber: MillingToolNumber;
  showLabels: boolean;
  pose?: MillingPose;
  isPlaying?: boolean;
}

const SCALE = 0.1; // 10mm = 1 unit

const MILLING_TOOL_LABELS: Record<MillingToolNumber, string> = {
  1: 'T01 센터드릴',
  2: 'T02 드릴',
  3: 'T03 탭',
  4: 'T04 엔드밀',
  5: 'T05 모따기 밀링',
  6: 'T06 볼엔드밀',
  7: 'T07 아큐센터',
};

function MillingCutterMesh({
  toolNumber,
  isHighlighted = false,
  accucenterMode = 'none',
}: {
  toolNumber: MillingToolNumber;
  isHighlighted?: boolean;
  accucenterMode?: 'none' | 'wobble' | 'aligned' | 'deflected';
}) {
  const shankColor = isHighlighted ? '#1D4ED8' : '#64748B';
  const tipColor = isHighlighted ? '#60A5FA' : '#CBD5E1';
  const accuTipRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (toolNumber !== 7 || !accuTipRef.current) return;
    if (accucenterMode === 'wobble') {
      const t = clock.getElapsedTime() * 14;
      accuTipRef.current.position.set(Math.sin(t) * 0.08, 0, Math.cos(t) * 0.08);
    } else if (accucenterMode === 'deflected') {
      accuTipRef.current.position.set(0.14, 0, 0.04);
    } else {
      accuTipRef.current.position.set(0, 0, 0);
    }
  });

  return (
    <group>
      {/* 공통 홀더 생크 */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.38, 0.34, 0.7, 14]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.35} />
      </mesh>

      {toolNumber === 1 && (
        <group>
          <mesh position={[0, -1.1, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.85, 14]} />
            <meshStandardMaterial color={shankColor} metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh position={[0, -1.68, 0]}>
            <cylinderGeometry args={[0.26, 0.09, 0.32, 14]} />
            <meshStandardMaterial color={tipColor} metalness={0.65} roughness={0.28} />
          </mesh>
          <mesh position={[0, -1.96, 0]}>
            <cylinderGeometry args={[0.09, 0.04, 0.28, 12]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.4} roughness={0.3} />
          </mesh>
        </group>
      )}

      {toolNumber === 2 && (
        <group>
          <mesh position={[0, -1.5, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 1.7, 14]} />
            <meshStandardMaterial color={shankColor} metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh position={[0, -1.25, 0]}>
            <cylinderGeometry args={[0.215, 0.215, 0.14, 14]} />
            <meshStandardMaterial color="#1E293B" metalness={0.3} roughness={0.6} />
          </mesh>
          <mesh position={[0, -1.75, 0]}>
            <cylinderGeometry args={[0.215, 0.215, 0.14, 14]} />
            <meshStandardMaterial color="#1E293B" metalness={0.3} roughness={0.6} />
          </mesh>
          <mesh position={[0, -2.5, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.2, 0.32, 14]} />
            <meshStandardMaterial color={tipColor} metalness={0.65} roughness={0.28} />
          </mesh>
        </group>
      )}

      {toolNumber === 3 && (
        <group>
          <mesh position={[0, -1.4, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 1.5, 14]} />
            <meshStandardMaterial color={shankColor} metalness={0.6} roughness={0.32} />
          </mesh>
          {[-1.35, -1.52, -1.69, -1.86, -2.03].map((yPos) => (
            <mesh key={yPos} position={[0, yPos, 0]}>
              <cylinderGeometry args={[0.24, 0.17, 0.1, 14]} />
              <meshStandardMaterial color={tipColor} metalness={0.65} roughness={0.26} />
            </mesh>
          ))}
        </group>
      )}

      {toolNumber === 4 && (
        <group>
          <mesh position={[0, -1.45, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 1.6, 16]} />
            <meshStandardMaterial
              color={isHighlighted ? '#2563EB' : '#64748B'}
              metalness={0.6}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[0, -2.23, 0]}>
            <cylinderGeometry args={[0.31, 0.31, 0.08, 16]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.45} roughness={0.3} />
          </mesh>
        </group>
      )}

      {toolNumber === 5 && (
        <group>
          <mesh position={[0, -1.1, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.9, 14]} />
            <meshStandardMaterial color={shankColor} metalness={0.6} roughness={0.32} />
          </mesh>
          <mesh position={[0, -1.85, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.45, 0.65, 16]} />
            <meshStandardMaterial color={tipColor} metalness={0.65} roughness={0.28} />
          </mesh>
        </group>
      )}

      {toolNumber === 6 && (
        <group>
          <mesh position={[0, -1.35, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 1.35, 16]} />
            <meshStandardMaterial color={shankColor} metalness={0.6} roughness={0.28} />
          </mesh>
          <mesh position={[0, -2.02, 0]}>
            <sphereGeometry args={[0.28, 16, 12]} />
            <meshStandardMaterial
              color={isHighlighted ? '#3B82F6' : '#93C5FD'}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
        </group>
      )}

      {toolNumber === 7 && (
        <group>
          <mesh position={[0, -1.0, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.65, 14]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
          </mesh>
          <group ref={accuTipRef}>
            <mesh position={[0, -1.45, 0]}>
              <cylinderGeometry args={[0.14, 0.14, 0.3, 12]} />
              <meshStandardMaterial color="#F59E0B" metalness={0.4} roughness={0.35} />
            </mesh>
            <mesh position={[0, -1.9, 0]}>
              <cylinderGeometry args={[0.25, 0.25, 0.65, 16]} />
              <meshStandardMaterial
                color={accucenterMode === 'deflected' ? '#F59E0B' : '#E2E8F0'}
                metalness={0.7}
                roughness={0.2}
              />
            </mesh>
          </group>
        </group>
      )}
    </group>
  );
}

export function MillingModel({
  dimensions,
  materialId,
  activeToolNumber,
  showLabels,
  pose,
  isPlaying = false,
}: MillingModelProps) {
  const spindleToolRotateRef = useRef<THREE.Group>(null);

  const workWidth = Math.max(2.0, dimensions.width * SCALE);
  const workDepth = Math.max(2.0, dimensions.depth * SCALE);
  const workHeight = Math.max(1.0, dimensions.height * SCALE);
  const wpStyle = getWorkpieceMaterialStyle(materialId);

  const effectiveTool = pose?.activeToolNumber ?? activeToolNumber;
  const jawOpenOffset = pose?.jawOpenOffset ?? 0;
  const viseHandleAngle = pose?.viseHandleAngle ?? Math.PI * 6;
  const spindleOffset = pose?.spindleOffset ?? [0, 0, 0];
  const wpScale = pose?.workpieceScale ?? 1;
  const highlighted: HighlightPartId = pose?.highlightedPart ?? 'none';

  const tableWidth = Math.max(18, workWidth + 11);
  const tableDepth = Math.max(12, workDepth + 5);
  const viseJawWidth = Math.max(7.6, workWidth + 1.2);
  const parallelHeight = 1.1;
  const viseBedTopY = 1.0;
  const workpieceBottomY = viseBedTopY + parallelHeight;
  const workpieceCenterY = workpieceBottomY + workHeight / 2;
  const workpieceTopY = workpieceBottomY + workHeight;

  const fixedJawZ = -workDepth / 2 - 0.75;
  const movableJawZ = workDepth / 2 + 0.75 + jawOpenOffset;
  const spindleY = workpieceTopY + 4.4;

  const spindlePos: [number, number, number] = [
    spindleOffset[0],
    spindleY + spindleOffset[1],
    spindleOffset[2],
  ];
  const spindleTipWorld: [number, number, number] = [
    spindlePos[0],
    spindlePos[1] - 2.6,
    spindlePos[2],
  ];

  const rackTools: MillingToolNumber[] = [1, 2, 3, 4, 5, 6, 7];

  useFrame((_, delta) => {
    if (!spindleToolRotateRef.current) return;
    if (pose?.spindleRotating) {
      const spinRate = isPlaying ? 8.0 : 2.2;
      spindleToolRotateRef.current.rotation.y += delta * spinRate;
    }
  });

  const highlightProps = (target: HighlightPartId) =>
    highlighted === target
      ? { emissive: '#2563EB', emissiveIntensity: 0.25 }
      : { emissive: '#000000', emissiveIntensity: 0 };

  return (
    <group position={[0.6, -1.2, 0]}>
      {/* 머시닝 센터 테이블 */}
      <mesh position={[0, -0.45, 0]}>
        <boxGeometry args={[tableWidth, 0.9, tableDepth]} />
        <meshStandardMaterial color="#64748B" metalness={0.45} roughness={0.48} />
      </mesh>
      {[-3.2, 0, 3.2].map((zOffset) => (
        <mesh key={zOffset} position={[0, 0.01, zOffset]}>
          <boxGeometry args={[tableWidth - 0.6, 0.04, 0.25]} />
          <meshStandardMaterial color="#334155" metalness={0.3} roughness={0.6} />
        </mesh>
      ))}

      {/* 바이스 본체 (베이스) */}
      <mesh position={[0, 0.5, 0.2]}>
        <boxGeometry args={[viseJawWidth, 1.0, workDepth + 5.6]} />
        <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.42} />
      </mesh>

      {/* 바이스 고정 조 (뒤쪽) */}
      <mesh position={[0, viseBedTopY + 1.4, fixedJawZ]}>
        <boxGeometry args={[viseJawWidth, 2.8, 1.5]} />
        <meshStandardMaterial
          color="#334155"
          metalness={0.55}
          roughness={0.38}
          {...highlightProps('vise')}
        />
      </mesh>

      {/* 바이스 이동 조 (앞쪽 - 애니메이션으로 이동) */}
      <mesh position={[0, viseBedTopY + 1.4, movableJawZ]}>
        <boxGeometry args={[viseJawWidth, 2.8, 1.5]} />
        <meshStandardMaterial
          color="#64748B"
          metalness={0.55}
          roughness={0.38}
          {...highlightProps('vise')}
        />
      </mesh>

      {/* 바이스 리드 스크류 및 회전 핸들 */}
      <group position={[0, viseBedTopY + 0.75, movableJawZ + 1.4]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 2.2, 12]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.65} roughness={0.3} />
        </mesh>
        <group position={[0, 0, 1.15]} rotation={[0, 0, viseHandleAngle]}>
          <mesh>
            <boxGeometry args={[0.32, 2.4, 0.32]} />
            <meshStandardMaterial
              color="#1E293B"
              metalness={0.5}
              roughness={0.4}
              {...highlightProps('handle')}
            />
          </mesh>
          <mesh position={[0, 1.05, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.65, 10]} />
            <meshStandardMaterial color="#1D4ED8" roughness={0.35} />
          </mesh>
        </group>
      </group>

      {/* 평행대 한 쌍 */}
      <mesh position={[0, viseBedTopY + parallelHeight / 2, -workDepth / 2 + 0.45]}>
        <boxGeometry args={[workWidth - 0.3, parallelHeight, 0.5]} />
        <meshStandardMaterial color="#D97706" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, viseBedTopY + parallelHeight / 2, workDepth / 2 - 0.45]}>
        <boxGeometry args={[workWidth - 0.3, parallelHeight, 0.5]} />
        <meshStandardMaterial color="#D97706" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* 직육면체 공작물 */}
      {pose?.workpieceVisible !== false && (
        <mesh
          position={[0, workpieceCenterY, 0]}
          scale={[wpScale, wpScale, wpScale]}
        >
          <boxGeometry args={[workWidth, workHeight, workDepth]} />
          <meshStandardMaterial
            color={wpStyle.color}
            metalness={wpStyle.metalness}
            roughness={wpStyle.roughness}
            {...highlightProps('workpiece')}
          />
        </mesh>
      )}

      {/* 버 강조 */}
      {pose?.burrActive && (
        <mesh position={[0, workpieceTopY + 0.05, dOffset(workDepth)]}>
          <boxGeometry args={[workWidth, 0.14, 0.14]} />
          <meshStandardMaterial
            color="#F59E0B"
            emissive="#F59E0B"
            emissiveIntensity={0.45}
          />
        </mesh>
      )}

      {/* 스핀들 헤드 및 현재 장착 공구 (단일 공구만 표시하여 중복 방지) */}
      <group position={spindlePos}>
        <mesh position={[0, 1.4, 0]}>
          <cylinderGeometry args={[1.35, 1.35, 2.6, 20]} />
          <meshStandardMaterial
            color="#334155"
            metalness={0.5}
            roughness={0.45}
            {...highlightProps('spindle')}
          />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[1.55, 1.55, 0.35, 20]} />
          <meshStandardMaterial color="#64748B" metalness={0.55} roughness={0.38} />
        </mesh>
        <group ref={spindleToolRotateRef}>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.7, 0.45, 0.65, 16]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.25} />
          </mesh>
          <group position={[0, -0.5, 0]}>
            <MillingCutterMesh
              toolNumber={effectiveTool}
              isHighlighted
              accucenterMode={pose?.accucenterMode ?? 'none'}
            />
          </group>
        </group>

        {showLabels && (
          <Html position={[2.2, 0.1, 0]} center distanceFactor={16} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-brand-700 px-2 py-0.5 text-[10px] font-bold text-white shadow">
              스핀들 · {MILLING_TOOL_LABELS[effectiveTool]}
              {pose?.spindleRotating ? ' (회전)' : ''}
            </span>
          </Html>
        )}
      </group>

      {/* 지정 공구 7종 트레이 (현재 스핀들에 장착된 공구 포켓은 비움 표시 → 중복 방지) */}
      <group position={[-tableWidth / 2 + 1.8, 0.15, -tableDepth / 2 + 1.3]}>
        <mesh position={[0, 0.15, 4.2]}>
          <boxGeometry args={[1.9, 0.3, 9.6]} />
          <meshStandardMaterial color="#475569" metalness={0.4} roughness={0.5} />
        </mesh>
        {rackTools.map((tNo, idx) => {
          const isInSpindle = tNo === effectiveTool;
          return (
            <group key={tNo} position={[0, 2.6, idx * 1.4]}>
              <mesh position={[0, -2.35, 0]}>
                <cylinderGeometry args={[0.45, 0.45, 0.15, 12]} />
                <meshStandardMaterial
                  color={isInSpindle ? '#2563EB' : '#94A3B8'}
                  roughness={0.4}
                />
              </mesh>
              {!isInSpindle && <MillingCutterMesh toolNumber={tNo} />}
            </group>
          );
        })}
        {showLabels && (
          <Html position={[-0.2, 3.1, 8.2]} center distanceFactor={16} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-metal-800/90 px-1.5 py-0.5 text-[10px] font-bold text-white">
              공구 1~7번 트레이 (장착 공구 제외)
            </span>
          </Html>
        )}
      </group>

      {showLabels && (
        <>
          <Html position={[0, workpieceTopY + 0.35, 0]} center distanceFactor={16} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold text-brand-800 shadow-sm ring-1 ring-brand-200">
              공작물 ({dimensions.width}×{dimensions.depth}×{dimensions.height}mm)
            </span>
          </Html>
          <Html position={[0, 0.4, movableJawZ + 3.4]} center distanceFactor={16} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-metal-800/90 px-1.5 py-0.5 text-[10px] font-bold text-white">
              바이스 · 핸들 · 평행대
            </span>
          </Html>
        </>
      )}

      {/* 단계별 교육용 시각 요소 */}
      {pose?.showOriginMarker && (
        <OriginDatum3D
          position={[
            pose.originPosition[0],
            workpieceCenterY + pose.originPosition[1],
            pose.originPosition[2],
          ]}
          label={pose.originLabel}
          showLabels={showLabels}
        />
      )}

      {pose?.showDistanceIndicator && (
        <DistanceIndicator3D
          from={spindleTipWorld}
          to={[-workWidth / 2, workpieceTopY, workDepth / 2]}
          label={pose.distanceLabel}
          showLabels={showLabels}
        />
      )}

      {pose?.motionArrow && (
        <MotionArrow3D spec={pose.motionArrow} showLabels={showLabels} />
      )}

      {pose?.coolantActive && (
        <CoolantStream3D targetPosition={[0, workpieceTopY + 0.2, 0]} />
      )}

      {pose?.chipsActive && (
        <ChipParticles3D origin={[0, workpieceTopY + 0.3, 0]} />
      )}

      {pose?.gaugeActive && (
        <CaliperGauge3D
          position={[0, workpieceTopY + 0.25, 0]}
          showLabels={showLabels}
        />
      )}

      {/* X, Y, Z축 방향 표시 */}
      <AxesHelperOverlay
        mode="milling"
        origin={[tableWidth / 2 - 2.2, 0.5, tableDepth / 2 - 1.4]}
        showLabels={showLabels}
      />
    </group>
  );
}

function dOffset(workDepth: number): number {
  return workDepth / 2;
}
