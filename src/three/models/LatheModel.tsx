import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type * as THREE from 'three';
import type { LatheDimensions } from '../../types/machine';
import type { MaterialId } from '../../types/material';
import {
  ChipParticles3D,
  CoolantStream3D,
  CaliperGauge3D,
  DistanceIndicator3D,
  MotionArrow3D,
  OriginDatum3D,
} from '../animations/AnimationVisualCues';
import {
  LATHE_TOOL_ANGLES,
  type HighlightPartId,
  type LathePose,
} from '../animations/animationRegistry';
import { AxesHelperOverlay } from './AxesHelperOverlay';
import { getWorkpieceMaterialStyle } from './materialAppearances';

export type LatheToolNumber = 1 | 3 | 5 | 7;

interface LatheModelProps {
  dimensions: LatheDimensions;
  materialId: MaterialId | null;
  activeToolNumber: LatheToolNumber;
  showLabels: boolean;
  pose?: LathePose;
  isPlaying?: boolean;
}

const SCALE = 0.1; // 10mm = 1 unit

function LatheBite({
  toolNumber,
  label,
  isActive,
  showLabel,
  highlightTool,
}: {
  toolNumber: LatheToolNumber;
  label: string;
  isActive: boolean;
  showLabel: boolean;
  highlightTool: boolean;
}) {
  const holderColor = isActive ? '#334155' : '#64748B';
  const tipColor = isActive ? '#F59E0B' : '#CBD5E1';
  const emissive = isActive && highlightTool ? '#2563EB' : '#000000';
  const emissiveIntensity = isActive && highlightTool ? 0.3 : 0;

  return (
    <group>
      {/* 기본 공구 홀더 */}
      <mesh position={[-1.4, 0, 0]}>
        <boxGeometry
          args={
            toolNumber === 1
              ? [2.6, 0.72, 0.72]
              : toolNumber === 3
                ? [2.5, 0.56, 0.56]
                : toolNumber === 5
                  ? [2.1, 0.65, 0.65]
                  : [2.5, 0.62, 0.62]
          }
        />
        <meshStandardMaterial
          color={holderColor}
          metalness={0.5}
          roughness={0.4}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>

      {/* 공구별 구분 가능한 팁 형상 */}
      {toolNumber === 1 && (
        <mesh position={[-2.75, 0, 0]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[0.55, 0.35, 0.55]} />
          <meshStandardMaterial color={tipColor} metalness={0.35} roughness={0.3} />
        </mesh>
      )}

      {toolNumber === 3 && (
        <mesh position={[-2.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.32, 0.75, 4]} />
          <meshStandardMaterial
            color={isActive ? '#2563EB' : '#93C5FD'}
            metalness={0.45}
            roughness={0.25}
          />
        </mesh>
      )}

      {toolNumber === 5 && (
        <group>
          <mesh position={[-2.6, 0, 0]}>
            <boxGeometry args={[1.1, 0.52, 0.2]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[-3.2, 0, 0]}>
            <boxGeometry args={[0.25, 0.38, 0.22]} />
            <meshStandardMaterial color={tipColor} metalness={0.35} roughness={0.3} />
          </mesh>
        </group>
      )}

      {toolNumber === 7 && (
        <mesh position={[-2.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.34, 0.68, 3]} />
          <meshStandardMaterial color={tipColor} metalness={0.4} roughness={0.28} />
        </mesh>
      )}

      {showLabel && isActive && (
        <Html position={[-2.5, 0.95, 0]} center distanceFactor={14} zIndexRange={[10, 0]}>
          <span className="pointer-events-none select-none whitespace-nowrap rounded bg-brand-700 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
            {label}
          </span>
        </Html>
      )}
    </group>
  );
}

export function LatheModel({
  dimensions,
  materialId,
  activeToolNumber,
  showLabels,
  pose,
  isPlaying = false,
}: LatheModelProps) {
  const rotatingSpindleRef = useRef<THREE.Group>(null);

  const workRadius = Math.max(0.75, (dimensions.diameter * SCALE) / 2);
  const workLength = Math.max(2.5, dimensions.length * SCALE);
  const wpStyle = getWorkpieceMaterialStyle(materialId);

  const effectiveTool = pose?.activeToolNumber ?? activeToolNumber;
  const turretAngle = pose?.turretAngle ?? LATHE_TOOL_ANGLES[effectiveTool] ?? 0;
  const jawOpenOffset = pose?.jawOpenOffset ?? 0;
  const carriageOffset = pose?.carriageOffset ?? [0, 0];
  const wpScale = pose?.workpieceScale ?? 1;
  const highlighted: HighlightPartId = pose?.highlightedPart ?? 'none';

  const chuckRadius = Math.max(3.6, workRadius + 1.5);
  const jawHeight = Math.max(1.1, chuckRadius - workRadius + 0.15);
  const jawRadiusCenter = workRadius + jawHeight / 2 - 0.12 + jawOpenOffset;

  const turretBaseX = workLength + 2.5 + carriageOffset[0];
  const turretBaseY = workRadius + 3.0 + carriageOffset[1];
  const toolTipWorld: [number, number, number] = [
    turretBaseX - 4.4,
    turretBaseY,
    0,
  ];

  useFrame((_, delta) => {
    if (!rotatingSpindleRef.current) return;
    if (pose?.spindleRotating) {
      const spinSpeed = isPlaying ? 7.0 : 2.0;
      rotatingSpindleRef.current.rotation.x += delta * spinSpeed;
    }
  });

  const highlightProps = (target: HighlightPartId) =>
    highlighted === target
      ? { emissive: '#2563EB', emissiveIntensity: 0.25 }
      : { emissive: '#000000', emissiveIntensity: 0 };

  return (
    <group position={[-workLength * 0.28, 0, 0]}>
      {/* 주축 하우징 */}
      <mesh position={[-3.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[chuckRadius * 0.82, chuckRadius * 0.86, 2.2, 24]} />
        <meshStandardMaterial color="#475569" metalness={0.45} roughness={0.5} />
      </mesh>

      {/* 회전 주축 그룹: 척 + 척 조 + 원통형 공작물 */}
      <group ref={rotatingSpindleRef}>
        <mesh position={[-1.0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[chuckRadius, chuckRadius, 2.2, 28]} />
          <meshStandardMaterial
            color="#64748B"
            metalness={0.55}
            roughness={0.38}
            {...highlightProps('chuck')}
          />
        </mesh>
        <mesh position={[0.11, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[chuckRadius * 0.94, chuckRadius * 0.94, 0.05, 28]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.6} roughness={0.35} />
        </mesh>

        {/* 3개 척 조 */}
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, idx) => (
          <group key={idx} rotation={[angle, 0, 0]}>
            <mesh position={[0.75, jawRadiusCenter, 0]}>
              <boxGeometry args={[1.3, jawHeight, 0.95]} />
              <meshStandardMaterial
                color="#334155"
                metalness={0.6}
                roughness={0.35}
                {...highlightProps('chuck')}
              />
            </mesh>
            <mesh position={[1.1, workRadius + 0.28 + jawOpenOffset, 0]}>
              <boxGeometry args={[0.7, 0.56, 0.85]} />
              <meshStandardMaterial
                color="#475569"
                metalness={0.65}
                roughness={0.32}
                {...highlightProps('chuck')}
              />
            </mesh>
          </group>
        ))}

        {/* 원통형 공작물 */}
        {pose?.workpieceVisible !== false && (
          <mesh
            position={[workLength / 2, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            scale={[wpScale, wpScale, wpScale]}
          >
            <cylinderGeometry args={[workRadius, workRadius, workLength, 28]} />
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
          <mesh position={[workLength, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[workRadius, 0.09, 8, 24]} />
            <meshStandardMaterial
              color="#F59E0B"
              emissive="#F59E0B"
              emissiveIntensity={0.45}
            />
          </mesh>
        )}
      </group>

      {showLabels && (
        <>
          <Html position={[-1.0, chuckRadius + 0.7, 0]} center distanceFactor={15} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-metal-800/90 px-1.5 py-0.5 text-[10px] font-bold text-white">
              척 · 조{pose?.spindleRotating ? ' (회전 중)' : ''}
            </span>
          </Html>
          <Html position={[workLength / 2, -workRadius - 0.85, 0]} center distanceFactor={15} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold text-brand-800 shadow-sm ring-1 ring-brand-200">
              공작물 (Ø{dimensions.diameter} × {dimensions.length}mm)
            </span>
          </Html>
        </>
      )}

      {/* 터릿 및 4종 바이트 */}
      <group position={[turretBaseX, turretBaseY, 0]}>
        <mesh position={[2.1, 0.6, 0]}>
          <boxGeometry args={[2.6, 2.2, 3.0]} />
          <meshStandardMaterial
            color="#334155"
            metalness={0.45}
            roughness={0.5}
            {...highlightProps('turret')}
          />
        </mesh>

        <group rotation={[0, 0, turretAngle]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.65, 1.65, 1.5, 8]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.55}
              roughness={0.38}
              {...highlightProps('turret')}
            />
          </mesh>

          <group position={[-1.2, 0, 0]} rotation={[0, 0, 0]}>
            <LatheBite
              toolNumber={3}
              label="T03 정삭 바이트"
              isActive={effectiveTool === 3}
              showLabel={showLabels}
              highlightTool={highlighted === 'tool'}
            />
          </group>

          <group position={[0, -1.2, 0]} rotation={[0, 0, Math.PI / 2]}>
            <LatheBite
              toolNumber={1}
              label="T01 황삭 바이트"
              isActive={effectiveTool === 1}
              showLabel={showLabels}
              highlightTool={highlighted === 'tool'}
            />
          </group>

          <group position={[1.2, 0, 0]} rotation={[0, 0, Math.PI]}>
            <LatheBite
              toolNumber={5}
              label="T05 홈 바이트"
              isActive={effectiveTool === 5}
              showLabel={showLabels}
              highlightTool={highlighted === 'tool'}
            />
          </group>

          <group position={[0, 1.2, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <LatheBite
              toolNumber={7}
              label="T07 나사 바이트"
              isActive={effectiveTool === 7}
              showLabel={showLabels}
              highlightTool={highlighted === 'tool'}
            />
          </group>
        </group>

        {showLabels && (
          <Html position={[2.1, 2.3, 0]} center distanceFactor={15} zIndexRange={[10, 0]}>
            <span className="pointer-events-none select-none whitespace-nowrap rounded bg-metal-800/90 px-1.5 py-0.5 text-[10px] font-bold text-white">
              터릿 (1·3·5·7번)
            </span>
          </Html>
        )}
      </group>

      {/* 단계별 교육용 시각 요소 */}
      {pose?.showOriginMarker && (
        <OriginDatum3D
          position={pose.originPosition}
          label={pose.originLabel}
          showLabels={showLabels}
        />
      )}

      {pose?.showDistanceIndicator && (
        <DistanceIndicator3D
          from={toolTipWorld}
          to={[workLength, 0, 0]}
          label={pose.distanceLabel}
          showLabels={showLabels}
        />
      )}

      {pose?.motionArrow && (
        <MotionArrow3D spec={pose.motionArrow} showLabels={showLabels} />
      )}

      {pose?.coolantActive && (
        <CoolantStream3D targetPosition={[workLength * 0.88, workRadius * 0.6, 0]} />
      )}

      {pose?.chipsActive && (
        <ChipParticles3D origin={[workLength * 0.85, -workRadius * 0.4, 0]} />
      )}

      {pose?.gaugeActive && (
        <CaliperGauge3D
          position={[workLength * 0.55, workRadius + 0.3, 0]}
          showLabels={showLabels}
        />
      )}

      {/* X축 및 Z축 방향 표시 */}
      <AxesHelperOverlay
        mode="lathe"
        origin={[workLength + 1.8, -chuckRadius * 0.75, 2.2]}
        showLabels={showLabels}
      />
    </group>
  );
}
