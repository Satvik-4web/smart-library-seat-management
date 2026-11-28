import * as THREE from 'three';

// Exact Palette from Thapar Nava Nalanda Central Library (tiet360.in)
export const colors = {
  // Thapar Institutional Branding
  maroon: '#780000',
  maroonDark: '#500000',
  gold: '#C9A227',
  
  // Real Nava Nalanda Woods
  teakWood: '#CE8638',         // Signature golden teak of study desks & wall louvers
  teakWoodDark: '#A65E1E',     // Bookshelf end panels & pod vertical timber fins
  teakWoodDeep: '#6A3A13',     // Dark plinth & trim
  
  // Architecture (from tiet360.in)
  agraStone: '#8E382A',        // McCullough Mulvin's signature Red Agra Stone
  agraStoneTrim: '#742C20',
  concreteBeams: '#D6D0C5',    // Smooth fair-faced architectural concrete
  floorSandstone: '#EAE4DC',   // Polished light sandstone/terrazzo floor slabs
  floorWalkway: '#E2DBD0',     // Central circulation limestone
  steelShelves: '#262629',     // Charcoal-black steel bookcase frames & desk troughs
  railingWhite: '#F3F4F6',     // Mezzanine white balustrades
  glassCurtain: '#C2E5F2',     // Double-height glass curtain wall
  glassFrosted: '#EAF0F6',
  bulletinFelt: '#8A2525',     // Red felt notice boards on concrete columns
  
  // Furniture
  chairMesh: '#222226',
  chairFrame: '#18181A',
  linearLight: '#FFF8E7',      // Built-in desk LED reading strip
  
  // Foliage
  plantGreen: '#2D5E2E',
  plantPot: '#ECEBE4',
  
  // Real Academic Book Spines
  bookSpines: [
    '#780000', // TIET Maroon
    '#1E3A8A', // Deep Navy
    '#065F46', // Forest Emerald
    '#B45309', // Amber Leather
    '#4C1D95', // Rich Purple
    '#2563EB', // Blue
    '#C2410C', // Burnt Orange
    '#0F766E', // Teal
    '#92400E', // Cognac
    '#1F2937', // Black leather
    '#A16207', // Antique Gold
    '#D97706', // Ocre
    '#E11D48', // Crimson
    '#059669', // Emerald
  ],

  // Glanceable Status Colors
  status: {
    Available: '#22C55E',  // Glowing Emerald Green
    Occupied: '#DC2626',   // Bright Red
    Away: '#F59E0B',       // Warm Amber (15m Break)
    Reserved: '#3B82F6',   // Electric Blue
    Maintenance: '#6B7280' // Muted Slate
  }
};

export const materials = {
  // Real Nava Nalanda Flooring
  floorSandstone: new THREE.MeshStandardMaterial({
    color: colors.floorSandstone,
    roughness: 0.38,
    metalness: 0.04
  }),
  floorWalkway: new THREE.MeshStandardMaterial({
    color: colors.floorWalkway,
    roughness: 0.42,
    metalness: 0.02
  }),
  floorBase: new THREE.MeshStandardMaterial({
    color: colors.teakWoodDeep,
    roughness: 0.5,
    metalness: 0.1
  }),

  // Furniture & Teak Wood
  deskTeak: new THREE.MeshStandardMaterial({
    color: colors.teakWood,
    roughness: 0.48,
    metalness: 0.05
  }),
  deskRiserMetal: new THREE.MeshStandardMaterial({
    color: colors.steelShelves,
    roughness: 0.35,
    metalness: 0.6
  }),
  deskLedStrip: new THREE.MeshBasicMaterial({
    color: colors.linearLight
  }),
  chairMesh: new THREE.MeshStandardMaterial({
    color: colors.chairMesh,
    roughness: 0.75,
    metalness: 0.1
  }),
  chairFrame: new THREE.MeshStandardMaterial({
    color: colors.chairFrame,
    roughness: 0.3,
    metalness: 0.7
  }),

  // Bookshelves
  bookshelfTeakEnd: new THREE.MeshStandardMaterial({
    color: colors.teakWoodDark,
    roughness: 0.52,
    metalness: 0.05
  }),
  bookshelfSteel: new THREE.MeshStandardMaterial({
    color: colors.steelShelves,
    roughness: 0.4,
    metalness: 0.7
  }),

  // Architecture (Concrete, Timber Louvers, Glass, Red Agra Stone)
  agraStone: new THREE.MeshStandardMaterial({
    color: colors.agraStone,
    roughness: 0.68,
    metalness: 0.04
  }),
  stairConcrete: new THREE.MeshStandardMaterial({
    color: '#D2CCC0',
    roughness: 0.6,
    metalness: 0.02
  }),
  stairTread: new THREE.MeshStandardMaterial({
    color: '#FAF6EE',
    roughness: 0.35,
    metalness: 0.02
  }),
  concrete: new THREE.MeshStandardMaterial({
    color: colors.concreteBeams,
    roughness: 0.85,
    metalness: 0.02
  }),
  timberLouver: new THREE.MeshStandardMaterial({
    color: colors.teakWood,
    roughness: 0.55
  }),
  podLouver: new THREE.MeshStandardMaterial({
    color: colors.teakWoodDark,
    roughness: 0.52
  }),
  railingWhite: new THREE.MeshStandardMaterial({
    color: colors.railingWhite,
    roughness: 0.25,
    metalness: 0.8
  }),
  windowGlass: new THREE.MeshPhysicalMaterial({
    color: colors.glassCurtain,
    roughness: 0.04,
    transmission: 0.92,
    transparent: true,
    opacity: 0.88
  }),
  windowMullion: new THREE.MeshStandardMaterial({
    color: colors.steelShelves,
    roughness: 0.3,
    metalness: 0.8
  }),
  noticeFelt: new THREE.MeshStandardMaterial({
    color: colors.bulletinFelt,
    roughness: 0.9
  }),

  // Foliage & Props
  plantLeaf: new THREE.MeshStandardMaterial({
    color: colors.plantGreen,
    roughness: 0.45
  }),
  plantPot: new THREE.MeshStandardMaterial({
    color: colors.plantPot,
    roughness: 0.5
  }),
  laptopSilver: new THREE.MeshStandardMaterial({
    color: '#D1D5DB',
    roughness: 0.25,
    metalness: 0.85
  }),
  laptopScreen: new THREE.MeshBasicMaterial({
    color: '#38BDF8'
  }),
  bookPages: new THREE.MeshStandardMaterial({
    color: '#FAF8F2',
    roughness: 0.9
  })
};

// Zone tile helper for compatibility
materials.zoneTile = (colorHex) => new THREE.MeshStandardMaterial({
  color: colorHex || '#FAF8F5',
  roughness: 0.8,
  transparent: true,
  opacity: 0.3
});

// Repeating material samples shared by every surface of the same finish.
function surfaceSample(wood) {
  const side = 256;
  const pixels = new Uint8Array(side * side * 4);
  let seed = 71;
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = seed / 4294967296;
      const phase = 2 * Math.PI * x / side;
      const grain = Math.sin(y * Math.PI / 4 + 2 * Math.sin(phase) + Math.sin(phase * 3));
      const shade = wood ? 229 + grain * 13 + noise * 10 :
        (x < 2 || y < 2 ? 202 : noise > 0.96 ? 209 : 240 + noise * 12);
      pixels.set([shade, shade, shade, 255], (y * side + x) * 4);
    }
  }
  const texture = new THREE.DataTexture(pixels, side, side);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(wood ? 2 : 14, wood ? 1 : 9);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
materials.deskTeak.map = surfaceSample(true);
materials.bookshelfTeakEnd.map = materials.deskTeak.map;
materials.floorSandstone.map = surfaceSample(false);

