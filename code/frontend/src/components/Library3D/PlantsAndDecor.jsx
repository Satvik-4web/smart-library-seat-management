import React from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { materials, colors } from './materials';
import { ThaparBookcaseStack } from './Bookcases';
import CurvedDiscussionPod from './CurvedDiscussionPod';

/**
 * Potted Indoor Ficus / Fiddle Leaf Tree in Ceramic Architectural Planter
 */
function PottedPlant({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Cylindrical Ceramic Planter Pot */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow material={materials.plantPot}>
        <cylinderGeometry args={[0.3, 0.22, 0.7, 24]} />
      </mesh>
      {/* Pot Rim Soil */}
      <mesh position={[0, 0.68, 0]} material={materials.bookshelfSteel}>
        <cylinderGeometry args={[0.28, 0.28, 0.05, 24]} />
      </mesh>
      {/* Wooden Trunk */}
      <mesh position={[0, 0.95, 0]} castShadow material={materials.bookshelfTeakEnd}>
        <cylinderGeometry args={[0.04, 0.05, 0.7, 10]} />
      </mesh>
      {/* Organic Foliage Canopy */}
      {[
        { pos: [0, 1.35, 0], r: 0.44 },
        { pos: [-0.15, 1.55, 0.1], r: 0.38 },
        { pos: [0.18, 1.6, -0.1], r: 0.40 },
        { pos: [0, 1.82, 0], r: 0.34 },
      ].map((leaf, idx) => (
        <mesh key={`leaf-${idx}`} position={leaf.pos} castShadow material={materials.plantLeaf}>
          <sphereGeometry args={[leaf.r, 14, 12]} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Thapar Red/Orange Velvet Breakout Armchairs (Directly from tiet360.in)
 */
function BreakoutReadingLounge({ position = [3.4, 0, 4.8] }) {
  const velvetRed = new THREE.MeshStandardMaterial({ color: '#8A1C1C', roughness: 0.82 });
  const velvetOrange = new THREE.MeshStandardMaterial({ color: '#C45D18', roughness: 0.82 });

  return (
    <group position={position}>
      {/* Circular Area Rug */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={materials.floorBase}>
        <circleGeometry args={[1.4, 32]} />
      </mesh>

      {/* Red Armchair */}
      <group position={[-0.7, 0, -0.15]} rotation={[0, Math.PI / 4, 0]}>
        <RoundedBox args={[0.68, 0.22, 0.68]} position={[0, 0.35, 0]} radius={0.06} castShadow receiveShadow material={velvetRed} />
        <RoundedBox args={[0.68, 0.48, 0.18]} position={[0, 0.65, -0.25]} radius={0.06} castShadow material={velvetRed} />
        <RoundedBox args={[0.14, 0.34, 0.65]} position={[-0.31, 0.5, 0]} radius={0.04} castShadow material={velvetRed} />
        <RoundedBox args={[0.14, 0.34, 0.65]} position={[0.31, 0.5, 0]} radius={0.04} castShadow material={velvetRed} />
      </group>

      {/* Orange Armchair */}
      <group position={[0.7, 0, -0.15]} rotation={[0, -Math.PI / 4, 0]}>
        <RoundedBox args={[0.68, 0.22, 0.68]} position={[0, 0.35, 0]} radius={0.06} castShadow receiveShadow material={velvetOrange} />
        <RoundedBox args={[0.68, 0.48, 0.18]} position={[0, 0.65, -0.25]} radius={0.06} castShadow material={velvetOrange} />
        <RoundedBox args={[0.14, 0.34, 0.65]} position={[-0.31, 0.5, 0]} radius={0.04} castShadow material={velvetOrange} />
        <RoundedBox args={[0.14, 0.34, 0.65]} position={[0.31, 0.5, 0]} radius={0.04} castShadow material={velvetOrange} />
      </group>

      {/* Round Wooden Coffee Table */}
      <group position={[0, 0, 0.15]}>
        <mesh position={[0, 0.38, 0]} castShadow receiveShadow material={materials.deskTeak}>
          <cylinderGeometry args={[0.4, 0.4, 0.04, 32]} />
        </mesh>
        <mesh position={[0, 0.19, 0]} material={materials.chairFrame}>
          <cylinderGeometry args={[0.03, 0.03, 0.38]} />
        </mesh>
      </group>
    </group>
  );
}

export default function PlantsAndDecor({ floor }) {
  return (
    <group name="nava-nalanda-plants-and-decor">
      {/* Potted Indoor Ficus Trees at Key Architectural Corners */}
      <PottedPlant position={[-11.5, 0, -7.5]} scale={1.1} />
      <PottedPlant position={[11.5, 0, -7.5]} scale={1.1} />
      <PottedPlant position={[-11.8, 0, 2.2]} scale={1.0} />
      <PottedPlant position={[11.8, 0, 2.2]} scale={1.0} />

      {/* Signature Curved Wooden Acoustic Discussion Pod (tiet360.in) */}
      {(floor === 2 || floor === 3) && (floor === 3 ? [-9, 8] : [9]).map(x =>
        <CurvedDiscussionPod key={x} position={[x,0,5.6]} radius={2} height={2.7} />)}
      {floor === 3 && <group position={[0,0,-5.8]}>
        <mesh position={[0,1.7,0]} material={materials.chairFrame}><boxGeometry args={[3.8,2.2,0.12]} /></mesh>
        <mesh position={[0,1.7,0.08]} material={materials.bookPages}><boxGeometry args={[3.55,1.95,0.03]} /></mesh>
        <mesh position={[0,0.45,0]} material={materials.chairFrame}><boxGeometry args={[0.15,0.9,0.3]} /></mesh>
      </group>}
      {floor === 4 && [-8,7].map(x => <group key={x} position={[x,0,5.7]}>
        <mesh position={[0,0.4,0]} material={materials.bookshelfTeakEnd}><boxGeometry args={[5,0.8,0.95]} /></mesh>
        {[-1.6,0,1.6].map(dx => <group key={dx} position={[dx,0.8,0]}>
          <mesh position={[0,0.2,0]} material={materials.chairFrame}><boxGeometry args={[0.12,0.4,0.2]} /></mesh>
          <mesh position={[0,0.55,0]} material={materials.chairFrame}><boxGeometry args={[1.05,0.66,0.09]} /></mesh>
          <mesh position={[0,0.55,0.05]} material={materials.laptopScreen}><planeGeometry args={[0.94,0.55]} /></mesh>
        </group>)}
      </group>)}
      {floor === 5 && [-9,-5,5,9].map((x,i) => <group key={x} position={[x,0,5.8]} rotation={[0,Math.PI/2,0]}>
        <ThaparBookcaseStack category="Special collections" callNo="Rare books" seed={i+12} height={2.8} />
      </group>)}

      {/* Breakout Reading Lounge */}
      {floor <= 2 && <BreakoutReadingLounge position={[4.2, 0, 5.2]} />}
    </group>
  );
}

