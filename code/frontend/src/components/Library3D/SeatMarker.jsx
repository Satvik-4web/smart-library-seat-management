import { Html } from '@react-three/drei';
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { colors } from './materials';

function SeatMarker({ seat, isSelected, isHovered, statusColor, onSelect }) {
  const beaconRef = useRef();

  useFrame((state) => {
    if (beaconRef.current) {
      if (seat.status === 'Available') {
        const pulse = 1 + Math.sin(state.clock.elapsedTime * 3.5) * 0.16;
        beaconRef.current.scale.set(pulse, pulse, pulse);
      } else if (seat.status === 'Away') {
        const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.12;
        beaconRef.current.scale.set(pulse, pulse, pulse);
      } else if (isSelected || isHovered) {
        beaconRef.current.scale.set(1.22, 1.22, 1.22);
      } else {
        beaconRef.current.scale.set(1, 1, 1);
      }
    }
  });

  const seatNum = seat.id.includes('-') ? seat.id.split('-')[1] : seat.id;

  return (
    <group position={[0, 0.77, 0]}>
      {/* 1. Laser-etched Seat Number on Desk Surface */}
      {/* <Text
        position={[-0.38, 0.002, 0.18]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.08}
        color="#780000"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.06}
        fontWeight="bold"
      >
        {seatNum}
      </Text> */}

      {/* 2. High-Visibility Glanceable Status Beacon Puck */}
      <group position={[0.44, 0.002, 0.18]} ref={beaconRef}>
        {/* Outer illuminated beacon bezel */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.075, 0.125, 32]} />
          <meshBasicMaterial 
            color={statusColor} 
            transparent 
            opacity={isSelected ? 1.0 : isHovered ? 0.95 : seat.status === 'Available' ? 0.92 : 0.75} 
          />
        </mesh>

        {/* Center glowing LED status core */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.055, 24]} />
          <meshBasicMaterial color={statusColor} />
        </mesh>
      </group>

      {/* 3. Gold Selection Halo around Desk when chosen */}
      {isSelected && (
        <group position={[0, 0.001, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.72, 0.78, 36]} />
            <meshBasicMaterial color={colors.gold} />
          </mesh>
          <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.78, 0.84, 36]} />
            <meshBasicMaterial color={colors.gold} transparent opacity={0.3} />
          </mesh>
        </group>
      )}

      {(isHovered || isSelected) && (
        <Html center position={[0, 0.85, 0]} style={{ pointerEvents: 'none' }} zIndexRange={[12, 0]}>
          <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#491522] px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
            <i className="size-2 rounded-full" style={{ backgroundColor: statusColor }} />
            {seat.id} · {seat.status}
          </span>
        </Html>
      )}    </group>
  );
}

export default React.memo(SeatMarker);

