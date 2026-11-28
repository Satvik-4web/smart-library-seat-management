import EntranceDoors from './EntranceDoors';
import React from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { materials, colors } from './materials';
import { ArchitecturalSignPlane } from './signTextures';

/**
 * Panoramic Sloping Glass Curtain Facade (North Wall - directly from tiet360.in)
 */
function NorthCurtainWall({ width = 28, height = 4.0, depth = 18 }) {
  const bayCount = 12;
  const bayWidth = width / bayCount;

  return (
    <group position={[0, 0, -depth / 2]}>
      {/* Heavy Concrete Window Base Sill */}
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow material={materials.concrete}>
        <boxGeometry args={[width, 0.76, 0.45]} />
      </mesh>

      {/* Main Glass Facade (Slightly tilted outward matching Nava Nalanda architectural profile) */}
      <mesh position={[0, height / 2 + 0.38, 0.16]} rotation={[-0.045, 0, 0]} material={materials.windowGlass}>
        <boxGeometry args={[width - 0.15, height - 0.65, 0.06]} />
      </mesh>

      {/* Concrete Top Header Eave Beam */}
      <mesh position={[0, height + 0.15, 0.32]} castShadow material={materials.concrete}>
        <boxGeometry args={[width + 0.4, 0.4, 0.6]} />
      </mesh>

      {/* Vertical Structural Steel Mullions */}
      {Array.from({ length: bayCount + 1 }).map((_, i) => {
        const x = -width / 2 + i * bayWidth;
        return (
          <mesh 
            key={`mullion-${i}`} 
            position={[x, height / 2 + 0.38, 0.16]} 
            rotation={[-0.045, 0, 0]} 
            castShadow 
            material={materials.windowMullion}
          >
            <boxGeometry args={[0.07, height - 0.6, 0.18]} />
          </mesh>
        );
      })}

      {/* Horizontal Transom Mullions */}
      {[1.4, 2.5, 3.5].map((y, idx) => (
        <mesh 
          key={`transom-${idx}`} 
          position={[0, y, 0.16]} 
          rotation={[-0.045, 0, 0]} 
          material={materials.windowMullion}
        >
          <boxGeometry args={[width, 0.05, 0.14]} />
        </mesh>
      ))}

      {/* Exterior Campus Lawn, Garden Terraces & Horizon */}
      <group position={[0, 0, -2.2]}>
        {/* Exterior Paved Terrace Walkway */}
        <mesh position={[0, -0.01, 0.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[width + 8, 1.8]} />
          <meshStandardMaterial color="#D8D2C5" roughness={0.8} />
        </mesh>

        {/* Manicured Lawn */}
        <mesh position={[0, -0.05, -1.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[width + 10, 4.5]} />
          <meshStandardMaterial color="#3B6B31" roughness={0.92} />
        </mesh>

        {/* Stone Boundary Parapet */}
        <mesh position={[0, 0.45, -2.2]} castShadow material={materials.concrete}>
          <boxGeometry args={[width + 6, 0.9, 0.4]} />
        </mesh>

        {/* Lush Green Exterior Hedges */}
        {Array.from({ length: 22 }).map((_, idx) => {
          const x = -width / 2 - 0.5 + idx * ((width + 3) / 21);
          return (
            <mesh key={`hedge-${idx}`} position={[x, 1.05, -2.1]} castShadow material={materials.plantLeaf}>
              <sphereGeometry args={[0.42, 12, 10]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/**
 * West Wall: Double-Height Vertical Teak Timber Fins & Red Agra Stone Wall (tiet360.in)
 */
function WestCoreWall({ x = -14, depth = 18, height = 4.0 }) {
  const finCount = 36;
  const finSpacing = depth / finCount;

  return (
    <group position={[x, 0, 0]} name="west-core-wall">
      {/* Red Agra Stone Architectural Base Plinth & Wall */}
      <mesh position={[0.06, height / 2, 0]} material={materials.agraStone}>
        <boxGeometry args={[0.16, height, depth]} />
      </mesh>

      {/* Rhythmic Vertical Teak Timber Louvers */}
      {Array.from({ length: finCount }).map((_, i) => {
        const z = -depth / 2 + (i + 0.5) * finSpacing;
        return (
          <mesh 
            key={`fin-${i}`} 
            position={[0.18, height / 2, z]} 
            castShadow 
            receiveShadow 
            material={materials.timberLouver}
          >
            <boxGeometry args={[0.06, height, 0.22]} />
          </mesh>
        );
      })}

      {/* Architectural Teak Fascia Caps */}
      <mesh position={[0.2, 0.12, 0]} material={materials.bookshelfTeakEnd}>
        <boxGeometry args={[0.08, 0.24, depth]} />
      </mesh>
      <mesh position={[0.2, height - 0.12, 0]} material={materials.bookshelfTeakEnd}>
        <boxGeometry args={[0.08, 0.24, depth]} />
      </mesh>
    </group>
  );
}

/**
 * Iconic Central Grand Staircase of Nava Nalanda Library (tiet360.in panorama_A0528587)
 * Features solid architectural fair-faced concrete parapets with teak handrails.
 */
function ThaparGrandStaircase({ position = [-0.1, 0, 7.2], width = 3.6, steps = 6 }) {
  const stepDepth = 0.38;
  const stepHeight = 0.18;
  const totalLength = steps * stepDepth;
  const totalHeight = steps * stepHeight;
  const slopeAngle = Math.atan2(totalHeight, totalLength);
  const railLength = Math.hypot(totalHeight, totalLength);

  return (
    <group position={position} name="nava-nalanda-grand-staircase">
      {/* Fair-Faced Architectural Concrete Solid Stringer Base */}
      <mesh 
        position={[0, totalHeight / 2 - 0.05, 0]} 
        rotation={[-slopeAngle, 0, 0]} 
        material={materials.stairConcrete} 
        receiveShadow
      >
        <boxGeometry args={[width + 0.2, 0.22, railLength]} />
      </mesh>

      {/* Individual Steps with Polished White Limestone Treads */}
      {Array.from({ length: steps }).map((_, i) => {
        const stepY = i * stepHeight + stepHeight / 2;
        const stepZ = -totalLength / 2 + i * stepDepth + stepDepth / 2;

        return (
          <group key={`step-${i}`} position={[0, stepY, stepZ]}>
            {/* Concrete Riser Body */}
            <mesh castShadow receiveShadow material={materials.stairConcrete}>
              <boxGeometry args={[width, stepHeight, stepDepth]} />
            </mesh>
            {/* Polished White Limestone Step Tread Cap */}
            <mesh position={[0, stepHeight / 2 + 0.01, 0]} receiveShadow material={materials.stairTread}>
              <boxGeometry args={[width + 0.04, 0.024, stepDepth + 0.03]} />
            </mesh>
          </group>
        );
      })}

      {/* Flanking Solid Architectural Side Stringer Parapets */}
      {[-width / 2 - 0.11, width / 2 + 0.11].map((sideX, sIdx) => (
        <group key={`stair-parapet-${sIdx}`} position={[sideX, 0, 0]}>
          {/* Solid Concrete Side Parapet Wall */}
          <mesh 
            position={[0, totalHeight / 2 + 0.32, 0]} 
            rotation={[-slopeAngle, 0, 0]} 
            castShadow 
            receiveShadow 
            material={materials.concrete}
          >
            <boxGeometry args={[0.18, 0.64, railLength + 0.28]} />
          </mesh>
          {/* Smooth Golden Teak Cap Handrail */}
          <mesh 
            position={[0, totalHeight / 2 + 0.66, 0]} 
            rotation={[-slopeAngle, 0, 0]} 
            castShadow 
            material={materials.deskTeak}
          >
            <boxGeometry args={[0.22, 0.06, railLength + 0.32]} />
          </mesh>
        </group>
      ))}

      {/* Upper Landing Platform Curb */}
      <mesh position={[0, totalHeight + 0.06, totalLength / 2 + 0.32]} material={materials.stairConcrete}>
        <boxGeometry args={[width + 0.44, 0.14, 0.65]} />
      </mesh>
    </group>
  );
}

/**
 * Atrium Mezzanine Edge with White Steel Railings & Teak Cap (East & South Perimeter)
 */
function MezzanineBalustrade({ width = 28, depth = 18 }) {
  const railingHeight = 1.05;

  return (
    <group name="mezzanine-balustrades">
      {/* East Edge Balustrade (Overlooking Grand Atrium Canyon) */}
      <group position={[width / 2, 0, 0]}>
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow material={materials.concrete}>
          <boxGeometry args={[0.26, 0.3, depth]} />
        </mesh>
        <mesh position={[0, railingHeight, 0]} castShadow material={materials.deskTeak}>
          <boxGeometry args={[0.12, 0.06, depth]} />
        </mesh>
        {Array.from({ length: Math.floor(depth / 0.22) }).map((_, i) => {
          const z = -depth / 2 + 0.1 + i * 0.22;
          return (
            <mesh key={`east-baluster-${i}`} position={[0, railingHeight / 2 + 0.15, z]} material={materials.railingWhite}>
              <cylinderGeometry args={[0.012, 0.012, railingHeight - 0.3]} />
            </mesh>
          );
        })}
      </group>

      {/* South Edge Perimeter Balustrades flanking the Grand Staircase */}
      {[-9.5, 9.5].map((bx, bIdx) => (
        <group key={`south-balustrade-${bIdx}`} position={[bx, 0, depth / 2]}>
          <mesh position={[0, 0.15, 0]} castShadow receiveShadow material={materials.concrete}>
            <boxGeometry args={[6.5, 0.3, 0.26]} />
          </mesh>
          <mesh position={[0, railingHeight, 0]} castShadow material={materials.deskTeak}>
            <boxGeometry args={[6.5, 0.06, 0.12]} />
          </mesh>
          {Array.from({ length: 28 }).map((_, i) => {
            const x = -3.25 + 0.12 + i * 0.22;
            return (
              <mesh key={`s-baluster-${bIdx}-${i}`} position={[x, railingHeight / 2 + 0.15, 0]} material={materials.railingWhite}>
                <cylinderGeometry args={[0.012, 0.012, railingHeight - 0.3]} />
              </mesh>
            );
          })}
        </group>
      ))}
    </group>
  );
}

/**
 * Architectural Cantilevered Ceiling Ribs (Framing the North & West Perimeter)
 */
function ArchitecturalCeilingRibs({ width = 28, depth = 18, height = 4.0 }) {
  const ribCount = 11;
  const ribSpacing = width / (ribCount - 1);
  const ribLength = 2.6;

  return (
    <group name="architectural-ceiling-ribs">
      {/* North Wall Cantilevered Concrete Rib Beams */}
      {Array.from({ length: ribCount }).map((_, i) => {
        const x = -width / 2 + i * ribSpacing;
        return (
          <group key={`north-rib-${i}`} position={[x, height, -depth / 2 + ribLength / 2]}>
            <mesh castShadow material={materials.concrete}>
              <boxGeometry args={[0.22, 0.42, ribLength]} />
            </mesh>
            <mesh position={[0, -0.28, 0]}>
              <boxGeometry args={[0.08, 0.04, ribLength * 0.75]} />
              <meshBasicMaterial color="#FFF9EB" />
            </mesh>
          </group>
        );
      })}

      {/* West Core Wall Header Beam */}
      <group position={[-width / 2 + 1.2, height, 0]}>
        <mesh castShadow material={materials.concrete}>
          <boxGeometry args={[2.4, 0.36, depth]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Nava Nalanda Main Entrance Portal & Circulation Help Desk (tiet360.in)
 */
function EntranceAndCirculationDesk({ depth = 18 }) {
  const zPos = depth / 2 - 1.2;

  return (
    <group position={[0, 0, zPos]} name="circulation-entrance">
      {/* Circulation Help Desk Counter (Left of the Grand Staircase) */}
      <group position={[-6.2, 0, 0]}>
        <RoundedBox args={[3.2, 1.05, 1.2]} position={[0, 0.525, 0]} radius={0.06} smoothness={4} castShadow receiveShadow material={materials.deskTeak}>
          <mesh position={[0, 0, 0.61]} material={materials.bookshelfTeakEnd}>
            <boxGeometry args={[2.8, 0.75, 0.03]} />
          </mesh>
        </RoundedBox>

        {/* Counter Top Bevel */}
        <mesh position={[0, 1.06, 0]} castShadow material={materials.deskTeak}>
          <boxGeometry args={[3.3, 0.05, 1.3]} />
        </mesh>

        <ArchitecturalSignPlane
          title="CIRCULATION & HELP DESK"
          options={{ bg: '#780000', fg: '#FAF5EE', fontSize: 32 }}
          width={2.2}
          height={0.32}
          position={[0, 0.55, 0.63]}
        />

        {/* Desktop Terminals */}
        {[-0.6, 0.6].map((tx, idx) => (
          <group key={`pc-${idx}`} position={[tx, 1.1, 0.1]} rotation={[0, -Math.PI / 10, 0]}>
            <mesh position={[0, 0.18, 0]} material={materials.chairFrame}>
              <boxGeometry args={[0.42, 0.28, 0.02]} />
            </mesh>
            <mesh position={[0, 0.18, 0.012]} material={materials.laptopScreen}>
              <boxGeometry args={[0.38, 0.24, 0.005]} />
            </mesh>
            <mesh position={[0, 0.04, 0]} material={materials.chairFrame}>
              <cylinderGeometry args={[0.02, 0.02, 0.08]} />
            </mesh>
          </group>
        ))}

        {/* Book Return Trolley Cart */}
        <group position={[-2.1, 0, 0.2]}>
          <RoundedBox args={[0.75, 0.85, 0.55]} position={[0, 0.45, 0]} radius={0.03} castShadow material={materials.bookshelfTeakEnd}>
            <mesh position={[0, 0.2, 0.29]} material={materials.railingWhite}>
              <boxGeometry args={[0.5, 0.03, 0.03]} />
            </mesh>
          </RoundedBox>
          <ArchitecturalSignPlane
            title="BOOK RETURN"
            options={{ bg: '#2B2B2F', fg: '#CCA855', fontSize: 36 }}
            width={0.5}
            height={0.16}
            position={[0, 0.5, 0.3]}
          />
        </group>
      </group>

      {/* Interactive Library Directory Kiosk Totem */}
      <group position={[2.6, 0, 0.1]} rotation={[0, -Math.PI / 10, 0]}>
        <RoundedBox args={[0.45, 1.4, 0.16]} position={[0, 0.7, 0]} radius={0.04} castShadow material={materials.bookshelfSteel}>
          <mesh position={[0, 0.35, 0.085]} material={materials.laptopScreen}>
            <boxGeometry args={[0.34, 0.55, 0.01]} />
          </mesh>
        </RoundedBox>
        <ArchitecturalSignPlane
          title="FLOOR DIRECTORY"
          options={{ bg: '#18181A', fg: '#CCA855', fontSize: 34 }}
          width={0.36}
          height={0.12}
          position={[0, 1.25, 0.09]}
        />
      </group>
    </group>
  );
}

/**
 * Master Nava Nalanda Floor Shell Architecture
 */
export default function FloorShell({ layout, floor }) {
  if (!layout) return null;
  const { width = 28, depth = 18 } = layout.bounds || {};

  return (
    <group name="nava-nalanda-floor-shell">
      {/* 1. Heavy Architectural Concrete Podium Slab */}
      <RoundedBox 
        args={[width + 0.6, 0.4, depth + 0.6]} 
        position={[0, -0.2, 0]} 
        radius={0.08}
        smoothness={4}
        receiveShadow
        material={materials.floorBase}
      />

      {/* 2. Light Polished Sandstone / Limestone Floor Tiles (tiet360.in) */}
      <mesh position={[0, 0.005, 0]} receiveShadow material={materials.floorSandstone}>
        <boxGeometry args={[width, 0.01, depth]} />
      </mesh>

      {/* 3. Central Terrazzo Promenade Walkway */}
      <mesh position={[0, 0.01, 0]} receiveShadow material={materials.floorWalkway}>
        <boxGeometry args={[3.6, 0.01, depth - 0.8]} />
      </mesh>

      {/* Inlaid Floor Inscription along Central Promenade */}
      <ArchitecturalSignPlane
        title="NAVA NALANDA CENTRAL LIBRARY"
        options={{ bg: 'transparent', fg: '#8A4A1C', fontSize: 26 }}
        width={7.8}
        height={0.7}
        position={[0, 0.02, 1.6]}
        rotation={[-Math.PI / 2, 0, -Math.PI / 2]}
      />

      {/* 4. Panoramic Sloping Glass Window Wall */}
      <NorthCurtainWall width={width} height={4.0} depth={depth} />

      {/* 5. West Double-Height Teak Louver & Red Agra Stone Wall */}
      <WestCoreWall x={-width / 2} depth={depth} height={4.0} />

      {/* 6. Iconic Central Grand Staircase (tiet360.in) */}
      <ThaparGrandStaircase position={[-0.1, 0, 7.2]} width={3.6} steps={6} />

      {/* 7. Mezzanine Balustrades (Overlooking Atrium on East & South) */}
      <MezzanineBalustrade width={width} depth={depth} />

      {/* 8. Perimeter Architectural Cantilevered Ceiling Ribs */}
      <ArchitecturalCeilingRibs width={width} depth={depth} height={4.0} />

      {/* 9. Main Entrance & Circulation Help Desk */}
      {floor === 1 && <><EntranceDoors /><EntranceAndCirculationDesk depth={depth} /></>}
    </group>
  );
}



