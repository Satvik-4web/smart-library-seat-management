import React, { useState, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { Bounds } from '@react-three/drei';
import Lights from './Lights';
import FloorShell from './FloorShell';
import Bookcases from './Bookcases';
import ArchitecturalPillars from './ArchitecturalPillars';
import PlantsAndDecor from './PlantsAndDecor';
import SeatsInstanced from './SeatsInstanced';
import CameraRig from './CameraRig';

export default function Library3D({ book, entrance, consumeEntrance, floor = 2, 
  seats = [], 
  selectedSeatId, 
  onSelectSeat, 
  cameraPreset = 'iso', 
  presetNonce = 0 
}) {
  const [hoveredSeatId, setHoveredSeatId] = useState(null);

  const selectedSeat = useMemo(
    () => seats.find((s) => s.id === selectedSeatId),
    [seats, selectedSeatId]
  );

  // Standard architectural bounds of Nava Nalanda Library floor
  const layout = useMemo(() => ({
    bounds: { width: 28, depth: 18 }
  }), []);

  return (
    <Canvas
      shadows={{ type: THREE.PCFSoftShadowMap }}
      dpr={[1, 1.5]}
      camera={{ position: [18, 17, 21], fov: 34, near: 0.1, far: 120 }}
      gl={{ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.08, outputColorSpace: THREE.SRGBColorSpace }}
      className="w-full h-full"
    >
      {/* Warm architectural studio environment background */}
      <color attach="background" args={['#FAF7F2']} />

      <Lights />

      {/* Structural Floor, Walls, Windows, Entrance & Reception */}
      <FloorShell floor={floor} layout={layout} />

      {/* Library Bookcase Stacks with hundreds of books & category signs */}
      <Bookcases book={book} floor={floor} />

      {/* Architectural Fluted Columns with TIET brass rings & signage */}
      <ArchitecturalPillars />

      {/* Foliage Planters, Armchair Reading Lounge, Periodicals & Water Cooler */}
      <PlantsAndDecor floor={floor} />

      {/* Modern Study Desks, Privacy Screens, Lamps, Laptops, Books & Chairs */}
      <SeatsInstanced
        seats={seats}
        onSelect={onSelectSeat}
        selectedSeatId={selectedSeatId}
        hoveredSeatId={hoveredSeatId}
        onHover={setHoveredSeatId}
      />

      {/* Dynamic Camera Controller with Presets */}
      <CameraRig book={book} entrance={entrance} consumeEntrance={consumeEntrance} floor={floor} 
        selectedSeat={selectedSeat} 
        floorCenter={[0, 0.4, 0]} 
        cameraPreset={cameraPreset}
        presetNonce={presetNonce}
      />
    </Canvas>
  );
}



