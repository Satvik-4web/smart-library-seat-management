import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import floor1 from '../components/Library3D/layouts/floor1.json';
import floor2 from '../components/Library3D/layouts/floor2.json';
import floor3 from '../components/Library3D/layouts/floor3.json';
import floor4 from '../components/Library3D/layouts/floor4.json';
import floor5 from '../components/Library3D/layouts/floor5.json';

const allFloors = [floor1, floor2, floor3, floor4, floor5];

const initialSeats = {};
allFloors.forEach(floor => {
  floor.seats.forEach(seat => {
    initialSeats[seat.id] = { ...seat, floor: floor.floor };
  });
});

export const deriveStatus = (seat, session, now) => {
  if (seat.maintenance) return 'Maintenance';
  if (!session) return 'Available';
  if (session.status === 'on_break') {
    return now < session.breakEndsAt ? 'Away' : 'Available';
  }
  return session.status === 'reserved' ? 'Reserved' : 'Occupied';
};

export const useLibraryStore = create(
  persist(
    (set, get) => ({
      seats: initialSeats,
      sessions: {}, connection: "connecting",
      selectedSeatId: null,
      filters: { zone: 'All Zones', type: 'All Types', powerOutlet: false, nearWindow: false, availableOnly: true },
      view: '3d',
      activeFloor: 2,

      actions: {
        setFilters: (newFilters) => set({ filters: newFilters }),
        setView: (view) => set({ view }),
        setActiveFloor: (floor) => set({ activeFloor: floor }),
        selectSeat: (seatId) => set({ selectedSeatId: seatId }),

        sync: async () => {
          const version = ++requestVersion;
          const response = await fetch('/api/sessions', {cache:'no-store'});
          if (!response.ok) throw new Error('Booking server unavailable');
          const sessions = await response.json();
          if (version === requestVersion) set({sessions, connection:"online"});
        },
        command: async (action, payload) => {
          const response = await fetch('/api/sessions/' + action, {
            method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.detail || 'Booking failed');
          ++requestVersion;
          set({sessions:data});
        }
      }
    }),
    { name:'libraryos-preferences', partialize: ({view,activeFloor}) => ({view,activeFloor}) }
  )
);
let requestVersion = 0;

