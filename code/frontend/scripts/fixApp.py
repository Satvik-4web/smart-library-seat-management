import re
with open('src/App.jsx', 'r') as f: code = f.read()
code = re.sub(r"\{currentView !== 'student' && <Navbar([\s\S]*?)navigate=\{navigate\} />", r"{currentView !== 'student' && <Navbar\1navigate={navigate} />}", code)
code = code.replace("navigate={navigate} />}}", "navigate={navigate} />")
with open('src/App.jsx', 'w') as f: f.write(code)
