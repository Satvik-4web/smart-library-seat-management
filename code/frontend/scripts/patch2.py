import re

with open('src/store/useLibraryStore.js', 'r') as f:
    code = f.read()

code = re.sub(r"migrate: \(persistedState, version\) => \{[\s\S]*?\}\n    \}", 
"""partialize: (state) => ({ seats: state.seats, sessions: state.sessions, selectedSeatId: state.selectedSeatId, filters: state.filters, view: state.view, activeFloor: state.activeFloor }),
      migrate: (persistedState, version) => {
        if (version === 0 || version < 6) {
          return {
            seats: initialSeats,
            sessions: {},
            selectedSeatId: null,
            filters: { zone: 'All Zones', type: 'All Types', powerOutlet: false, nearWindow: false, availableOnly: true },
            view: '3d',
            activeFloor: 2,
          };
        }
        return persistedState;
      }
    }""", code)

with open('src/store/useLibraryStore.js', 'w') as f:
    f.write(code)
