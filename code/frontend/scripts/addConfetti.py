import re

with open('src/pages/StudentDashboard.jsx', 'r') as f:
    code = f.read()

# Add confetti import
code = code.replace("import InteractiveSeatMap from '../components/InteractiveSeatMap';", "import InteractiveSeatMap from '../components/InteractiveSeatMap';\nimport confetti from 'canvas-confetti';")

# Find booking success and trigger confetti
code = code.replace("showToast(`Seat ${selectedSeat.id} booked successfully.`, 'success');", "showToast(`Seat ${selectedSeat.id} booked successfully.`, 'success');\n    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });")

with open('src/pages/StudentDashboard.jsx', 'w') as f:
    f.write(code)
