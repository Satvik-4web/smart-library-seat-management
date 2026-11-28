import re

path = 'D:/sih/SE project/code/frontend/src/App.jsx'
with open(path, 'r', encoding='utf-8') as f:
    c = f.read()

replacement = '''      {currentView !== 'student' && (
        <Navbar 
          currentView={currentView}
          studentId={studentId} 
          isAdmin={currentView === 'admin'} 
          onLogout={handleLogout}
          navigate={navigate}
        />
      )}'''

c2 = re.sub(r"\{\s*currentView !== 'student' && <Navbar[\s\S]*?navigate=\{navigate\}\s*/>", replacement, c)
if c2 != c:
    with open(path, 'w', encoding='utf-8') as f:
        f.write(c2)
    print("SUCCESS: App.jsx fixed")
else:
    print("FAILED to match regex")
