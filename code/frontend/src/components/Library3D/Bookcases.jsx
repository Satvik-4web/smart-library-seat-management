import { stacks } from '../../data/bookCatalogue';
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { materials, colors } from './materials';
import { ArchitecturalSignPlane } from './signTextures';

// Pre-create book materials
const bookMaterials = colors.bookSpines.map(c => 
  new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.05 })
);

/**
 * Thapar Library Authentic Double-Sided Bookcase Stack (Directly from tiet360.in)
 */
export function ThaparBookcaseStack({ width = 3.2, height = 2.3, depth = 0.72, shelves = 4, category = "COMPUTER SCIENCE", callNo = "004-006", seed = 1, book }) {
  const books = useMemo(() => {
    const list = [];
    let rng = seed;
    const pseudoRandom = () => {
      rng = (rng * 9301 + 49297) % 233280;
      return rng / 233280;
    };

    const shelfSpacing = (height - 0.2) / shelves;

    for (let s = 0; s < shelves; s++) {
      const y = 0.18 + s * shelfSpacing + 0.02;
      let curX = -width / 2 + 0.1;
      const maxX = width / 2 - 0.1;

      while (curX < maxX - 0.1) {
        if (pseudoRandom() > 0.94) {
          curX += 0.08 + pseudoRandom() * 0.12;
          continue;
        }

        const bWidth = 0.035 + pseudoRandom() * 0.048;
        const bHeight = Math.min(shelfSpacing - 0.06, 0.2 + pseudoRandom() * 0.11);
        const bDepth = depth * 0.75 - pseudoRandom() * 0.04;
        const matIndex = Math.floor(pseudoRandom() * bookMaterials.length);
        const tilt = pseudoRandom() > 0.88 ? (pseudoRandom() - 0.5) * 0.14 : 0;

        list.push({
          row: s + 1,
          x: curX + bWidth / 2,
          y: y + bHeight / 2,
          z: 0,
          w: bWidth,
          h: bHeight,
          d: bDepth,
          tilt,
          mat: bookMaterials[matIndex]
        });

        curX += bWidth + 0.003;
      }
    }
    return list;
  }, [width, height, depth, shelves, seed]);

  const shelfSpacing = (height - 0.2) / shelves;

  const located = book && books.reduce((nearest, item) => (
    item.row === book.shelf && (!nearest || Math.abs(item.x) < Math.abs(nearest.x)) ? item : nearest
  ), null);

  return (
    <group>
      {/* 1. Golden Teak Wood End Panels (Distinctive Nava Nalanda Design) */}
      {/* Left End Panel */}
      <mesh position={[-width / 2 + 0.03, height / 2, 0]} castShadow receiveShadow material={materials.bookshelfTeakEnd}>
        <boxGeometry args={[0.06, height, depth]} />
      </mesh>
      {/* Right End Panel */}
      <mesh position={[width / 2 - 0.03, height / 2, 0]} castShadow receiveShadow material={materials.bookshelfTeakEnd}>
        <boxGeometry args={[0.06, height, depth]} />
      </mesh>
      {/* Top Teak Cap */}
      <mesh position={[0, height - 0.03, 0]} castShadow material={materials.bookshelfTeakEnd}>
        <boxGeometry args={[width + 0.02, 0.06, depth + 0.02]} />
      </mesh>
      {/* Base Plinth */}
      <mesh position={[0, 0.08, 0]} castShadow material={materials.bookshelfSteel}>
        <boxGeometry args={[width, 0.16, depth]} />
      </mesh>

      {/* 2. Steel Interior Shelving (Black/Charcoal Metal) */}
      {Array.from({ length: shelves }).map((_, i) => (
        <mesh 
          key={`shelf-${i}`} 
          position={[0, 0.18 + i * shelfSpacing, 0]} 
          castShadow 
          receiveShadow 
          material={materials.bookshelfSteel}
        >
          <boxGeometry args={[width - 0.08, 0.035, depth - 0.04]} />
        </mesh>
      ))}

      {/* 3. Real 3D Academic Books */}
      {books.map((b, idx) => (
        <mesh 
          key={`bk-${idx}`} 
          position={[b.x, b.y, b.z]} 
          rotation={[0, 0, b.tilt]} 
          castShadow 
          material={b === located ? undefined : b.mat}
        >
          {b === located && <meshStandardMaterial color="#ffd466" emissive="#ffb020" emissiveIntensity={1.1}/>}
          <boxGeometry args={[b.w, b.h, b.d]} />
        </mesh>
      ))}

      {located && <Html center position={[located.x, located.y + .32, .42]} style={{pointerEvents:'none'}}>
        <div className="book-pin">{book.title}<small>Shelf {book.shelf} · highlighted spine</small></div>
      </Html>}

      {/* 4. White/Gold Category Placards mounted on Teak End Panels */}
      {category && (
        <group position={[-width / 2 - 0.005, height * 0.72, 0]} rotation={[0, -Math.PI / 2, 0]}>
          {/* Placard Plate */}
          <mesh material={materials.noticeFelt}>
            <boxGeometry args={[0.45, 0.28, 0.01]} />
          </mesh>
          <ArchitecturalSignPlane
            title={callNo}
            subtitle={category.toUpperCase()}
            options={{ bg: '#780000', fg: '#FFFFFF', subFg: '#FFD494', fontSize: 36, subFontSize: 22 }}
            width={0.43}
            height={0.26}
            position={[0, 0, 0.01]}
          />
        </group>
      )}
    </group>
  );
}

/**
 * Full Bookcase Stacks Layout for Nava Nalanda Central Library
 */
export default function Bookcases({ floor, book }) {


  return (
    <group name="nava-nalanda-bookcases">
      {stacks.filter((_, i) => floor === 5 || (floor === 4 ? i >= 2 : floor === 3 ? i < 2 : floor === 2 ? i !== 2 && i !== 3 : i >= 4)).map((s, i) => (
        <group key={`stack-${i}`} position={s.pos} rotation={s.rot}>
          <ThaparBookcaseStack 
            book={book && stacks[book.stack] === s ? book : null}
            width={s.w} 
            category={s.cat} 
            callNo={s.call} 
            shelves={s.shelves || 4} 
            seed={i * 83 + 29} 
          />
        </group>
      ))}
    </group>
  );
}

