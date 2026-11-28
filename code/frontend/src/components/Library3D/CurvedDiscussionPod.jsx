import React from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { materials, colors } from './materials';
import { ArchitecturalSignPlane } from './signTextures';

/**
 * Signature Nava Nalanda Curved Acoustic Wooden Discussion Pod (from tiet360.in)
 */
export default function CurvedDiscussionPod({ position = [9.8, 0, 4.8], radius = 2.1, height = 2.7 }) {
  const slatCount = 30;
  // Opening for pod entrance (towards center aisle: angle ~ PI)
  const openStart = Math.PI * 0.85;
  const openEnd = Math.PI * 1.25;

  return (
    <group position={position} name="nava-nalanda-discussion-pod">
      {/* Pod Interior Acoustic Carpet Disc */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[radius - 0.08, 36]} />
        <meshStandardMaterial color="#4A2510" roughness={0.85} />
      </mesh>

      {/* Acoustic Frosted Glass Cylinder Wall */}
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[radius - 0.06, radius - 0.06, height, 36, 1, true, 0, Math.PI * 1.62]} />
        <meshPhysicalMaterial 
          color="#E2EEF8" 
          roughness={0.2} 
          transmission={0.65} 
          transparent 
          opacity={0.82} 
          side={THREE.DoubleSide} 
        />
      </mesh>

      {/* Vertical Teak Wood Louver Fins around the curved perimeter (tiet360.in) */}
      {Array.from({ length: slatCount }).map((_, i) => {
        const angle = (i / slatCount) * (Math.PI * 2);
        // Skip doorway opening
        if (angle > openStart && angle < openEnd) return null;

        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <mesh 
            key={`pod-slat-${i}`} 
            position={[x, height / 2, z]} 
            rotation={[0, -angle, 0]} 
            castShadow 
            receiveShadow 
            material={materials.podLouver}
          >
            <boxGeometry args={[0.065, height, 0.18]} />
          </mesh>
        );
      })}

      {/* Top Circular Solid Teak Cornice Ring */}
      <mesh position={[0, height - 0.03, 0]}>
        <cylinderGeometry args={[radius + 0.04, radius + 0.04, 0.08, 36, 1, true]} />
        <meshStandardMaterial color={colors.teakWoodDark} roughness={0.5} />
      </mesh>

      {/* Pod Identification Placard */}
      <group position={[0, height - 0.25, -radius - 0.02]}>
        <mesh material={materials.noticeFelt}>
          <boxGeometry args={[0.8, 0.18, 0.02]} />
        </mesh>
        <ArchitecturalSignPlane
          title="COLLABORATION POD A"
          options={{ bg: '#780000', fg: '#FFF8E7', fontSize: 32 }}
          width={0.76}
          height={0.16}
          position={[0, 0, 0.015]}
        />
      </group>

      {/* Interior Collaboration Table & Chairs */}
      <group position={[0, 0, 0]}>
        {/* Round Wooden Conference Table */}
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow material={materials.deskTeak}>
          <cylinderGeometry args={[0.72, 0.72, 0.04, 32]} />
        </mesh>
        <mesh position={[0, 0.37, 0]} material={materials.chairFrame}>
          <cylinderGeometry args={[0.05, 0.05, 0.7, 16]} />
        </mesh>
        <mesh position={[0, 0.02, 0]} material={materials.chairFrame}>
          <cylinderGeometry args={[0.34, 0.34, 0.04, 20]} />
        </mesh>

        {/* 4 Conference Chairs around table */}
        {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((ca, idx) => {
          const cx = Math.cos(ca) * 1.12;
          const cz = Math.sin(ca) * 1.12;
          return (
            <group key={`pod-chair-${idx}`} position={[cx, 0, cz]} rotation={[0, -ca - Math.PI / 2, 0]}>
              <RoundedBox args={[0.42, 0.05, 0.4]} position={[0, 0.44, 0]} radius={0.04} castShadow material={materials.chairMesh} />
              <RoundedBox args={[0.4, 0.42, 0.04]} position={[0, 0.68, -0.18]} radius={0.04} castShadow material={materials.chairMesh} />
              <mesh position={[0, 0.22, 0]} material={materials.chairFrame}>
                <cylinderGeometry args={[0.025, 0.025, 0.4]} />
              </mesh>
            </group>
          );
        })}

        {/* Warm Interior Pod Downlight */}
        <pointLight position={[0, height - 0.25, 0]} intensity={1.1} distance={5.5} color="#FFE6B8" />
      </group>
    </group>
  );
}
