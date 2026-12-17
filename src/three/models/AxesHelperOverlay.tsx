import { Html } from '@react-three/drei';

interface AxisArrowProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  length?: number;
  color: string;
  label: string;
  showLabel: boolean;
}

function AxisArrow({
  position,
  rotation = [0, 0, 0],
  length = 2.6,
  color,
  label,
  showLabel,
}: AxisArrowProps) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, length / 2, 0]}>
        <cylinderGeometry args={[0.07, 0.07, length, 10]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0, length + 0.25, 0]}>
        <coneGeometry args={[0.2, 0.55, 12]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.2} />
      </mesh>
      {showLabel && (
        <Html position={[0, length + 0.8, 0]} center distanceFactor={14} zIndexRange={[10, 0]}>
          <span
            className="pointer-events-none select-none whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm"
            style={{ backgroundColor: color }}
          >
            {label}
          </span>
        </Html>
      )}
    </group>
  );
}

interface AxesHelperOverlayProps {
  mode: 'lathe' | 'milling';
  origin: [number, number, number];
  showLabels: boolean;
}

export function AxesHelperOverlay({
  mode,
  origin,
  showLabels,
}: AxesHelperOverlayProps) {
  if (mode === 'lathe') {
    // 선반: +Z는 척에서 우측(길이 방향), +X는 상방/외경 방향
    return (
      <group position={origin}>
        <mesh>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <AxisArrow
          position={[0, 0, 0]}
          rotation={[0, 0, -Math.PI / 2]}
          length={2.8}
          color="#2563EB"
          label="+Z (길이)"
          showLabel={showLabels}
        />
        <AxisArrow
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          length={2.4}
          color="#DC2626"
          label="+X (직경)"
          showLabel={showLabels}
        />
      </group>
    );
  }

  // 밀링: +X(우), +Y(테이블 안쪽 -Z_three), +Z(상방 +Y_three)
  return (
    <group position={origin}>
      <mesh>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <AxisArrow
        position={[0, 0, 0]}
        rotation={[0, 0, -Math.PI / 2]}
        length={2.6}
        color="#DC2626"
        label="+X"
        showLabel={showLabels}
      />
      <AxisArrow
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        length={2.6}
        color="#059669"
        label="+Y"
        showLabel={showLabels}
      />
      <AxisArrow
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
        length={2.6}
        color="#2563EB"
        label="+Z"
        showLabel={showLabels}
      />
    </group>
  );
}
