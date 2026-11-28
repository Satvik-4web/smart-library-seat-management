import React, { useMemo } from 'react';
import * as THREE from 'three';

function createShadowTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(256, 256, 40, 256, 256, 256);
  gradient.addColorStop(0, 'rgba(40, 28, 20, 0.55)');
  gradient.addColorStop(0.4, 'rgba(40, 28, 20, 0.35)');
  gradient.addColorStop(0.7, 'rgba(40, 28, 20, 0.12)');
  gradient.addColorStop(1, 'rgba(40, 28, 20, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export default function Lights() {
  const shadowTexture = useMemo(() => createShadowTexture(), []);

  return (
    <>
      {/* 1. Ambient Diffuse Interior Light (Natural Bright Daylight Interior) */}
      <ambientLight intensity={0.52} color="#FFFBF5" />

      {/* Broad skylight fill keeps shaded furniture readable without flattening the model. */}
      <hemisphereLight args={['#F4F8FF', '#8F7761', 0.72]} />

      {/* 2. Main Sunlight streaming from the North Glass Curtain Wall */}
      <directionalLight
        position={[14, 28, -18]}
        intensity={2.1}
        color="#FFF9F0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-camera-near={0.5}
        shadow-camera-far={65}
        shadow-bias={-0.00015}
        shadow-radius={4}
      />

      {/* 3. Soft Fill Light from Atrium (Illuminates Desk Fronts & Chairs) */}
      <directionalLight 
        position={[-12, 18, 18]} 
        intensity={0.65} 
        color="#F4F8FC" 
      />

      {/* 4. Warm Point Lights for Atmosphere */}
      <pointLight 
        position={[-5.6, 2.4, 7.0]} 
        intensity={0.8} 
        distance={7} 
        color="#FFE7BA" 
      />
      <pointLight 
        position={[0, 3.4, 0]} 
        intensity={0.55} 
        distance={14} 
        color="#FFF2D6" 
      />

      {/* 5. Smooth Ambient Contact Shadow underneath Floating Building */}
      {shadowTexture && (
        <mesh position={[0, -0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[36, 26]} />
          <meshBasicMaterial 
            map={shadowTexture} 
            transparent 
            opacity={0.85} 
            depthWrite={false} 
          />
        </mesh>
      )}
    </>
  );
}
