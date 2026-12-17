import { useMemo } from 'react';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { MotionArrowSpec } from './animationRegistry';

export function MotionArrow3D({
  spec,
  showLabels,
}: {
  spec: MotionArrowSpec;
  showLabels: boolean;
}) {
  const quaternion = useMemo(() => {
    const dir = new THREE.Vector3(...spec.direction);
    if (dir.lengthSq() === 0) dir.set(0, 1, 0);
    dir.normalize();
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir
    );
  }, [spec.direction]);

  return (
    <group position={spec.position}>
      <group quaternion={quaternion}>
        <mesh position={[0, 0.75, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 1.5, 10]} />
          <meshStandardMaterial
            color={spec.color}
            emissive={spec.color}
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh position={[0, 1.75, 0]}>
          <coneGeometry args={[0.24, 0.6, 12]} />
          <meshStandardMaterial
            color={spec.color}
            emissive={spec.color}
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      {showLabels && (
        <Html position={[0, 1.4, 0]} center distanceFactor={15} zIndexRange={[10, 0]}>
          <span
            className="pointer-events-none select-none whitespace-nowrap rounded px-2 py-0.5 text-[10px] font-extrabold text-white shadow"
            style={{ backgroundColor: spec.color }}
          >
            {spec.label}
          </span>
        </Html>
      )}
    </group>
  );
}

export function OriginDatum3D({
  position,
  label,
  showLabels,
}: {
  position: [number, number, number];
  label: string;
  showLabels: boolean;
}) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.2, 14, 14]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#F59E0B"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.48, 0.06, 10, 24]} />
        <meshStandardMaterial
          color="#2563EB"
          emissive="#2563EB"
          emissiveIntensity={0.35}
        />
      </mesh>
      {showLabels && (
        <Html position={[0, 0.9, 0]} center distanceFactor={14} zIndexRange={[10, 0]}>
          <span className="pointer-events-none select-none whitespace-nowrap rounded bg-amber-600 px-2 py-0.5 text-[10px] font-extrabold text-white shadow">
            {label}
          </span>
        </Html>
      )}
    </group>
  );
}

export function DistanceIndicator3D({
  from,
  to,
  label,
  showLabels,
}: {
  from: [number, number, number];
  to: [number, number, number];
  label: string;
  showLabels: boolean;
}) {
  const mid: [number, number, number] = [
    (from[0] + to[0]) / 2,
    (from[1] + to[1]) / 2 + 0.45,
    (from[2] + to[2]) / 2,
  ];

  return (
    <group>
      <Line
        points={[from, to]}
        color="#059669"
        lineWidth={2.5}
        dashed
        dashSize={0.35}
        gapSize={0.2}
      />
      <mesh position={from}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial color="#059669" />
      </mesh>
      <mesh position={to}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial color="#059669" />
      </mesh>
      {showLabels && (
        <Html position={mid} center distanceFactor={15} zIndexRange={[10, 0]}>
          <span className="pointer-events-none select-none whitespace-nowrap rounded bg-emerald-700 px-2 py-0.5 text-[10px] font-bold text-white shadow">
            {label}
          </span>
        </Html>
      )}
    </group>
  );
}

export function CoolantStream3D({
  targetPosition,
}: {
  targetPosition: [number, number, number];
}) {
  return (
    <group position={targetPosition}>
      <mesh position={[1.1, 1.4, 0.5]} rotation={[0.3, 0, 0.65]}>
        <cylinderGeometry args={[0.14, 0.14, 1.4, 10]} />
        <meshStandardMaterial color="#1D4ED8" metalness={0.4} roughness={0.3} />
      </mesh>
      <mesh position={[0.45, 0.6, 0.2]} rotation={[0.3, 0, 0.65]}>
        <coneGeometry args={[0.45, 1.5, 12]} />
        <meshStandardMaterial
          color="#60A5FA"
          transparent
          opacity={0.45}
          roughness={0.15}
        />
      </mesh>
    </group>
  );
}

export function ChipParticles3D({
  origin,
}: {
  origin: [number, number, number];
}) {
  const offsets: [number, number, number][] = [
    [0.2, -0.4, 0.3],
    [-0.3, -0.7, -0.2],
    [0.5, -1.0, 0.1],
    [-0.1, -1.2, 0.45],
    [0.35, -1.4, -0.3],
  ];
  return (
    <group position={origin}>
      {offsets.map((off, idx) => (
        <mesh key={idx} position={off} rotation={[idx, idx * 0.6, 0]}>
          <boxGeometry args={[0.24, 0.12, 0.16]} />
          <meshStandardMaterial color="#64748B" metalness={0.65} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

export function CaliperGauge3D({
  position,
  showLabels,
}: {
  position: [number, number, number];
  showLabels: boolean;
}) {
  return (
    <group position={position}>
      {/* 단순화된 버니어캘리퍼스 접촉 개념 도형 */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[2.8, 0.28, 0.2]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[-1.1, 0.45, 0]}>
        <boxGeometry args={[0.25, 1.3, 0.2]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[1.1, 0.45, 0]}>
        <boxGeometry args={[0.25, 1.3, 0.2]} />
        <meshStandardMaterial color="#1D4ED8" metalness={0.5} roughness={0.3} />
      </mesh>
      {showLabels && (
        <Html position={[0, 1.75, 0]} center distanceFactor={14} zIndexRange={[10, 0]}>
          <span className="pointer-events-none select-none whitespace-nowrap rounded bg-brand-700 px-2 py-0.5 text-[10px] font-bold text-white shadow">
            정지 상태 치수 측정(개념)
          </span>
        </Html>
      )}
    </group>
  );
}
