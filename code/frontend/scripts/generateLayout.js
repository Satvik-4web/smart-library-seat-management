import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../src/components/Library3D/layouts');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const floors = [
  { id: 1, name: 'Silent Study', type: 'individual' },
  { id: 2, name: 'General Study', type: 'individual' },
  { id: 3, name: 'Group Study', type: 'group' },
  { id: 4, name: 'Journals & Reading', type: 'reading' },
  { id: 5, name: 'Research & Special', type: 'carrel' },
];

floors.forEach(floor => {
  const seats = [];
  let seatCounter = 1;

  // Let's create a 5x8 grid of seats for simplicity (40 seats per floor)
  // X range: -12 to 12
  // Z range: -6 to 6
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      const x = -10.5 + (col * 3);
      const z = -6 + (row * 3);
      const isWindow = z < -3; // North wall is window
      
      const zoneId = col < 4 ? 'z-left' : 'z-right';
      const type = floor.type;

      seats.push({
        id: `F${floor.id}-${String(seatCounter).padStart(3, '0')}`,
        zone: zoneId,
        type: type,
        x: x,
        z: z,
        rot: 0,
        nearWindow: isWindow,
        hasPower: row % 2 === 0
      });
      seatCounter++;
    }
  }

  const layout = {
    floor: floor.id,
    name: floor.name,
    bounds: { width: 28, depth: 18 },
    origin: [0, 0, 0],
    zones: [
      { id: "z-left", name: "West Wing", color: "#DBEAFE", rect: { x: -14, z: -9, w: 14, h: 18 } },
      { id: "z-right", name: "East Wing", color: "#FEF3C7", rect: { x: 0, z: -9, w: 14, h: 18 } }
    ],
    fixtures: [
      { type: "window", wall: "north", from: -14, to: 14 },
      { type: "stairs", x: 13, z: 7, rot: 0 }
    ],
    seats: seats
  };

  fs.writeFileSync(path.join(outDir, `floor${floor.id}.json`), JSON.stringify(layout, null, 2));
  console.log(`Generated floor${floor.id}.json with ${seats.length} seats.`);
});
