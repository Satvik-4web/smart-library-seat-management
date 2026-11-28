import React from 'react';
import { RoundedBox } from '@react-three/drei';
import { materials, colors } from './materials';
import { ArchitecturalSignPlane } from './signTextures';

function ThaparConcretePillar({ x, z, signText = "SILENT ZONE", height = 3.8 }) {
  return (
    <group position={[x, 0, z]}>
      {/* Heavy Fair-Faced Architectural Concrete Square Column (tiet360.in) */}
      <RoundedBox 
        args={[0.58, height, 0.58]} 
        position={[0, height / 2, 0]} 
        radius={0.03} 
        smoothness={4} 
        castShadow 
        receiveShadow 
        material={materials.concrete}
      />

      {/* Red Felt Bulletin Notice Board (Directly from tiet360.in) */}
      <group position={[0, 1.8, 0.30]}>
        {/* Red Felt Board */}
        <mesh material={materials.noticeFelt}>
          <boxGeometry args={[0.46, 0.34, 0.015]} />
        </mesh>
        {/* Pinned White Academic Notices */}
        <mesh position={[-0.1, 0.03, 0.01]} material={materials.bookPages}>
          <boxGeometry args={[0.16, 0.2, 0.005]} />
        </mesh>
        <mesh position={[0.11, -0.04, 0.01]} material={materials.bookPages}>
          <boxGeometry args={[0.15, 0.18, 0.005]} />
        </mesh>
        {/* Clean Sign Title */}
        <ArchitecturalSignPlane
          title={signText}
          options={{ bg: '#780000', fg: '#FAF5EE', fontSize: 34 }}
          width={0.42}
          height={0.08}
          position={[0, 0.13, 0.015]}
        />
      </group>
    </group>
  );
}

export default function ArchitecturalPillars() {
  const pillars = [
    { x: -1.6, z: -1.0, sign: "WIFI 6E ZONE" },
    { x: 1.6,  z: -1.0, sign: "DIGITAL COMMONS" },
    { x: -1.6, z: 4.2,  sign: "SILENT ZONE" },
    { x: 1.6,  z: 4.2,  sign: "QUIET STUDY" },
  ];

  return (
    <group name="nava-nalanda-concrete-columns">
      {pillars.map((p, i) => (
        <ThaparConcretePillar key={`pillar-${i}`} x={p.x} z={p.z} signText={p.sign} />
      ))}
    </group>
  );
}
