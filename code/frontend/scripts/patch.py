import re

with open('src/pages/StudentDashboard.jsx', 'r') as f:
    code = f.read()

# Add imports
code = code.replace("import { libraryConfig } from '../config/libraryConfig';", "import { libraryConfig } from '../config/libraryConfig';\nimport { useLibraryStore, deriveStatus } from '../store/useLibraryStore';\nimport { useNow } from '../hooks/useNow';")

# Update signature
code = code.replace(
    "export default function StudentDashboard({ studentId, seats, updateSeat, showToast, navigate }) {",
    """export default function StudentDashboard({ studentId, showToast, navigate }) {
  const store = useLibraryStore();
  const now = useNow(1000);
  
  const seatsList = Object.values(store.seats);
  const seats = seatsList.map(s => {
    const session = Object.values(store.sessions).find(sess => sess.seatId === s.id && sess.status !== 'ended' && sess.status !== 'expired');
    return { ...s, status: deriveStatus(s, session, now) };
  });
  
  const mySession = Object.values(store.sessions).find(s => s.studentId === studentId && (s.status === 'checked_in' || s.status === 'on_break'));
  const session = mySession ? {
    seatId: mySession.seatId,
    status: mySession.status === 'checked_in' ? 'active' : 'away',
    startTime: mySession.startedAt,
    breakEndTime: mySession.breakEndsAt
  } : null;
  
  const activeFloor = store.activeFloor;
  const setActiveFloor = store.actions.setActiveFloor;
  const viewMode = store.view;
  const setViewMode = store.actions.setView;
  const selectedSeatId = store.selectedSeatId;
  const setSelectedSeatId = store.actions.selectSeat;
  const filters = store.filters;
  const setFilters = store.actions.setFilters;
"""
)

# Remove the old state hooks and effects
code = re.sub(r'const \[session, setSession\].*?\}\);\s*const \[isDemoMode\] = useState\(false\);\s*const \[selectedSeatId, setSelectedSeatId\] = useState\(null\);\s*const selectedSeat = seats.find\(s => s\.id === selectedSeatId\) \|\| null;\s*const \[showConfirmDialog, setShowConfirmDialog\] = useState\(false\);\s*// UI States\s*const \[activeFloor, setActiveFloor\] = useState\(2\);\s*const \[viewMode, setViewMode\] = useState\(\'3d\'\);\s*const \[isFiltersOpen, setIsFiltersOpen\] = useState\(true\);\s*const \[filters, setFilters\] = useState\(\{[\s\S]*?\}\);\s*useEffect\(\(\) => \{[\s\S]*?\}, \[session, studentId\]\);\s*// Auto-release logic\s*useEffect\(\(\) => \{[\s\S]*?\}, \[session, updateSeat, showToast\]\);', 
"""const [isDemoMode] = useState(false);
  const selectedSeat = seats.find(s => s.id === selectedSeatId) || null;
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(true);
""", code)

# Fix book/break actions
code = code.replace(
    """    updateSeat(selectedSeat.id, 'Occupied', { studentId, startTime: Date.now(), breakEndTime: null }, `Student ${studentId} occupied ${selectedSeat.id}`);
    setSession({ seatId: selectedSeat.id, startTime: Date.now(), status: 'active', breakEndTime: null });""",
    """    store.actions.bookSeat({ seatId: selectedSeat.id, studentId, durationMin: 120 });"""
)

code = code.replace(
    """updateSeat(session.seatId, 'Away', { breakEndTime: Date.now() + dur });
                        setSession({...session, status: 'away', breakEndTime: Date.now() + dur});""",
    """store.actions.startBreak({ sessionId: mySession.id, minutes: 30 });"""
)

code = code.replace(
    """updateSeat(session.seatId, 'Occupied', { breakEndTime: null });
                        setSession({...session, status: 'active', breakEndTime: null});""",
    """store.actions.endBreak({ sessionId: mySession.id });"""
)

code = code.replace(
    """updateSeat(session.seatId, 'Available', { studentId: null, startTime: null, breakEndTime: null });
                      setSession(null);
                      setSelectedSeatId(null);""",
    """store.actions.checkout({ sessionId: mySession.id });"""
)

with open('src/pages/StudentDashboard.jsx', 'w') as f:
    f.write(code)
