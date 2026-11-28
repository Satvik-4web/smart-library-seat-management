import React, { useMemo } from 'react';
import * as THREE from 'three';
import { materials, colors } from './materials';
import LibraryOfficeChair from './LibraryOfficeChair';
import SeatMarker from './SeatMarker';

// The 4 authentic Nava Nalanda grand communal study benches
const communalBenches = [
  { id: 'w1', x: -5.25, z: -3.3, label: 'West Silent Bench A' },
  { id: 'w2', x: -5.25, z: 1.2,  label: 'West Silent Bench B' },
  { id: 'e1', x: 5.25,  z: -3.3, label: 'East Commons Bench A' },
  { id: 'e2', x: 5.25,  z: 1.2,  label: 'East Commons Bench B' }
];

// Canonical Nava Nalanda desk station mapping for all 40 seats across any floor
function getCanonicalSeatStation(s, idx) {
  const direction = Math.cos(s.rot || 0);
  return {x:s.x, deskZ:s.z + direction * 0.22, chairZ:s.z - direction * 0.28, chairRot:s.rot || 0};
}

export default function SeatsInstanced({ seats, onSelect, selectedSeatId, hoveredSeatId, onHover }) {
  const getStatusColor = (status) => colors.status[status] || colors.status.Maintenance;

  // Study props (laptops, notebooks, textbooks)
  const deskProps = useMemo(() => {
    return seats.map((s, idx) => {
      const hash = (s.id.charCodeAt(s.id.length - 1) * 31 + idx * 19) % 100;
      return {
        hasLaptop: hash < 60,
        hasBook: hash >= 25 && hash < 75,
      };
    });
  }, [seats]);

  return (
    <group name="nava-nalanda-study-furniture">
      
      {/* ========================================================
          1. CONTINUOUS PANORAMIC NORTH WINDOW STUDY BAR
         ======================================================== */}
      <group position={[0, 0, -7.6]} name="north-window-bar">
        {/* Solid Honey Teak Window Countertop (22.5 meters long) */}
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow material={materials.deskTeak}>
          <boxGeometry args={[22.5, 0.05, 0.72]} />
        </mesh>

        {/* Steel Support Trestles along window sill */}
        {[-9.5, -6.5, -3.5, 0, 3.5, 6.5, 9.5].map((lx, idx) => (
          <mesh key={`win-leg-${idx}`} position={[lx, 0.36, -0.05]} material={materials.chairFrame} castShadow>
            <boxGeometry args={[0.06, 0.71, 0.6]} />
          </mesh>
        ))}

        {/* Continuous Dark Power & Cable Raceway behind counter */}
        <mesh position={[0, 0.82, -0.32]} material={materials.deskRiserMetal}>
          <boxGeometry args={[22.4, 0.12, 0.06]} />
        </mesh>

        {/* Continuous Linear LED Reading Strip along Window Edge */}
        <mesh position={[0, 0.88, -0.30]} material={materials.deskLedStrip}>
          <boxGeometry args={[22.2, 0.015, 0.02]} />
        </mesh>
      </group>

      {/* ========================================================
          2. THE 4 GRAND COMMUNAL STUDY BENCHES (Authentic Thapar)
         ======================================================== */}
      {communalBenches.map(bench => (
        <group key={bench.id} position={[bench.x, 0, bench.z]} name={bench.label}>
          {/* Woven study island with a narrow bound edge. */}
          <mesh position={[0, 0.023, 0]} receiveShadow>
            <boxGeometry args={[8.85, 0.018, 3.35]} />
            <meshStandardMaterial color="#a58c63" roughness={1} />
          </mesh>
          <mesh position={[0, 0.035, 0]} receiveShadow>
            <boxGeometry args={[8.72, 0.012, 3.22]} />
            <meshStandardMaterial color={bench.x < 0 ? '#385852' : '#435465'} roughness={1} />
          </mesh>
          {/* Brass library reading lamps, with low enamel shades on both sides. */}
          {[-2.1, 2.1].map(x => (
            <group key={x} position={[x, 0.985, 0]}>
              <mesh position={[0, 0.21, 0]}><cylinderGeometry args={[0.027,0.038,0.42,12]} /><meshStandardMaterial color="#ac8551" metalness={0.38} roughness={0.36} /></mesh>
              <mesh position={[0, 0.43, 0]} rotation={[0,0,Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.14,0.14,1.23,20,1,false,0,Math.PI]} />
                <meshStandardMaterial color="#24443c" side={THREE.DoubleSide} />
              </mesh>
              <mesh position={[0,0.4,0]}><boxGeometry args={[1.16,0.024,0.21]} /><meshBasicMaterial color="#ffebbd" /></mesh>
            </group>
          ))}
          {/* Main Thick Solid Teak Communal Tabletop (7.6m x 1.45m) */}
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow material={materials.deskTeak}>
            <boxGeometry args={[7.6, 0.05, 1.45]} />
          </mesh>

          {/* Heavy Architectural Dark Steel Trestle Legs */}
          {[-3.5, -1.2, 1.2, 3.5].map((lx, lidx) => (
            <group key={`bench-leg-${lidx}`} position={[lx, 0.36, 0]}>
              <mesh material={materials.chairFrame} castShadow>
                <boxGeometry args={[0.08, 0.71, 1.35]} />
              </mesh>
              {/* Trestle Foot Pad */}
              <mesh position={[0, -0.34, 0]} material={materials.chairFrame}>
                <boxGeometry args={[0.14, 0.04, 1.4]} />
              </mesh>
            </group>
          ))}

          {/* Central Dark Metal Privacy Divider / Power Runner (Lengthwise) */}
          <mesh position={[0, 0.86, 0]} castShadow material={materials.deskRiserMetal}>
            <boxGeometry args={[7.5, 0.22, 0.06]} />
          </mesh>

          {/* Built-in Linear LED Reading Light Strip on Divider Top */}
          <mesh position={[0, 0.975, 0]} material={materials.deskLedStrip}>
            <boxGeometry args={[7.4, 0.02, 0.03]} />
          </mesh>

          {/* AC Power Outlet Duplex Modules along both sides of runner */}
          {[-2.8, -1.0, 1.0, 2.8].map((ox, oidx) => (
            <React.Fragment key={`outlets-${oidx}`}>
              <mesh position={[ox, 0.81, 0.035]} material={materials.chairFrame}>
                <boxGeometry args={[0.14, 0.08, 0.015]} />
              </mesh>
              <mesh position={[ox, 0.81, -0.035]} material={materials.chairFrame}>
                <boxGeometry args={[0.14, 0.08, 0.015]} />
              </mesh>
            </React.Fragment>
          ))}
        </group>
      ))}

      {/* ========================================================
          3. INDIVIDUAL SEATS: TUCKED CHAIRS & MATCHING DESK SURFACES
         ======================================================== */}
      {seats.map((s, idx) => {
        const prop = deskProps[idx];
        const station = getCanonicalSeatStation(s, idx);
        const { x: posX, chairZ, chairRot, deskZ } = station;

        const isSelected = selectedSeatId === s.id;
        const isHovered = hoveredSeatId === s.id;

        return (
          <group key={`seat-station-${s.id}`}>
            
            {/* A. Neatly Tucked Ergonomic Swivel Chair */}
            <group position={[posX, 0, chairZ]} rotation={[0, chairRot, 0]}>
              <LibraryOfficeChair 
                isAway={s.status === 'Away'} 
                isSelected={isSelected} 
              />
            </group>

            {/* B. Academic Study Laptop & Textbook on Desk Surface */}
            <group position={[posX, 0.765, deskZ]} rotation={[0, chairRot, 0]}>
              {/* Laptop with screen correctly facing the seated student */}
              {prop.hasLaptop && (
                <group position={[-0.04, 0, 0]}>
                  {/* Laptop keyboard base */}
                  <mesh position={[0, 0.006, -0.02]} material={materials.laptopSilver} castShadow>
                    <boxGeometry args={[0.32, 0.012, 0.20]} />
                  </mesh>
                  {/* Laptop screen lid angled facing the student */}
                  <group position={[0, 0.012, 0.08]} rotation={[1.2, 0, 0]}>
                    <mesh position={[0, 0.1, 0]} material={materials.laptopSilver} castShadow>
                      <boxGeometry args={[0.32, 0.2, 0.008]} />
                    </mesh>
                    <mesh position={[0, 0.1, -0.005]} material={materials.laptopScreen}>
                      <boxGeometry args={[0.3, 0.18, 0.002]} />
                    </mesh>
                  </group>
                </group>
              )}

              {/* Textbook */}
              {prop.hasBook && (
                <group position={[prop.hasLaptop ? 0.32 : -0.12, 0.005, 0]} rotation={[0, 0.08, 0]}>
                  <mesh position={[0, 0.008, 0]} material={materials.bookPages} castShadow>
                    <boxGeometry args={[0.26, 0.016, 0.19]} />
                  </mesh>
                  <mesh position={[0, 0.001, 0]} material={materials.bookshelfTeakEnd}>
                    <boxGeometry args={[0.27, 0.004, 0.2]} />
                  </mesh>
                </group>
              )}
            </group>

            {/* C. Interactive Hitbox & Glanceable Status Beacon Puck on Desk */}
            <group position={[posX, 0, deskZ]} rotation={[0, chairRot, 0]}>
              <mesh
                visible={false}
                position={[0, 0.65, 0]}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  onHover(s.id);
                }}
                onPointerOut={(e) => {
                  e.stopPropagation();
                  onHover(null);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(s.id);
                }}
              >
                <boxGeometry args={[1.5, 1.2, 1.2]} />
                <meshBasicMaterial />
              </mesh>

              <SeatMarker
                seat={s}
                isSelected={isSelected}
                isHovered={isHovered}
                statusColor={getStatusColor(s.status)}
                onSelect={onSelect}
              />
            </group>

          </group>
        );
      })}

    </group>
  );
}



