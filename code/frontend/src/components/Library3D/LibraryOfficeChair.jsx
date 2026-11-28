import React from 'react';
import { materials } from './materials';

/**
 * Authentic Nava Nalanda Ergonomic Office Swivel Chair
 * Designed directly from tiet360.in (panorama_BF872179 and panorama_BF86BAF2).
 * Fully unified geometry hierarchy so cushion, backrest, stem, and base never desynchronize.
 */
function LibraryOfficeChair({ isAway = false, isSelected = false }) {
  // Pull chair back slightly if student is on break
  const localZ = isAway ? -0.22 : 0;

  return (
    <group position={[0, 0, localZ]}>
      {/* 1. 5-Star Spider Swivel Base with Castors */}
      <group position={[0, 0.035, 0]}>
        {/* Center Hub */}
        <mesh material={materials.chairFrame}>
          <cylinderGeometry args={[0.045, 0.055, 0.05, 16]} />
        </mesh>
        {/* 5 Radiating Spider Legs */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i * 2 * Math.PI) / 5;
          return (
            <group key={`leg-${i}`} rotation={[0, angle, 0]}>
              <mesh position={[0.13, -0.005, 0]} rotation={[0, 0, -0.08]} material={materials.chairFrame}>
                <boxGeometry args={[0.24, 0.02, 0.03]} />
              </mesh>
              {/* Castor Wheel */}
              <mesh position={[0.24, -0.02, 0]} material={materials.chairFrame}>
                <sphereGeometry args={[0.022, 8, 8]} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* 2. Pneumatic Steel Center Gas-Lift Piston */}
      <mesh position={[0, 0.22, 0]} material={materials.chairFrame}>
        <cylinderGeometry args={[0.022, 0.022, 0.32, 12]} />
      </mesh>

      {/* 3. Under-Seat Mechanism Cradle */}
      <mesh position={[0, 0.38, 0]} material={materials.chairFrame}>
        <boxGeometry args={[0.22, 0.03, 0.22]} />
      </mesh>

      {/* 4. Contoured Black Mesh Seat Cushion */}
      <mesh position={[0, 0.43, 0.02]} castShadow receiveShadow material={materials.chairMesh}>
        <boxGeometry args={[0.46, 0.055, 0.44]} />
      </mesh>

      {/* 5. Curved Ergonomic Mesh Lumbar Backrest */}
      <group position={[0, 0.68, -0.19]} rotation={[0.08, 0, 0]}>
        {/* Breathable Mesh Backrest Panel */}
        <mesh castShadow receiveShadow material={materials.chairMesh}>
          <boxGeometry args={[0.42, 0.44, 0.03]} />
        </mesh>
        {/* Steel Spine Support Bar */}
        <mesh position={[0, -0.06, -0.02]} material={materials.chairFrame}>
          <boxGeometry args={[0.05, 0.36, 0.02]} />
        </mesh>
        {/* Contoured Lumbar Support Pad */}
        <mesh position={[0, -0.07, 0.018]} material={materials.chairMesh}>
          <boxGeometry args={[0.34, 0.11, 0.015]} />
        </mesh>
      </group>

      {/* 6. Dual Streamlined Armrests */}
      {[-0.23, 0.23].map((armX, idx) => (
        <group key={`arm-${idx}`} position={[armX, 0.45, 0.02]}>
          {/* Vertical Arm Upright */}
          <mesh position={[0, 0.08, 0]} material={materials.chairFrame}>
            <boxGeometry args={[0.025, 0.16, 0.035]} />
          </mesh>
          {/* Armrest Soft Pad */}
          <mesh position={[0, 0.16, 0.01]} material={materials.chairFrame}>
            <boxGeometry args={[0.05, 0.02, 0.22]} />
          </mesh>
        </group>
      ))}

      {/* Subtle Gold Selection Glow Ring around Chair Base if selected */}
      {isSelected && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.32, 0.36, 32]} />
          <meshBasicMaterial color="#C9A227" />
        </mesh>
      )}
    </group>
  );
}

export default React.memo(LibraryOfficeChair);
