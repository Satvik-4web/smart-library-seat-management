import React from 'react';
import { Text } from '@react-three/drei';
import { materials } from './materials';

export default function ZoneTiles({ zones }) {
  if (!zones) return null;

  return (
    <group position={[0, 0.01, 0]}>
      {zones.map(zone => {
        const { x, z, w, h } = zone.rect;
        const centerX = x + w / 2;
        const centerZ = z + h / 2;

        return (
          <group key={zone.id} position={[centerX, 0, centerZ]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} material={materials.zoneTile(zone.color)} receiveShadow>
              <planeGeometry args={[w, h]} />
            </mesh>
            <Text
              position={[0, 0.02, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={1.5}
              color={zone.color}
              anchorX="center"
              anchorY="middle"
              opacity={0.8}
              font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf"
            >
              {zone.name}
            </Text>
          </group>
        );
      })}
    </group>
  );
}
