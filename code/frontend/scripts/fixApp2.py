with open('src/App.jsx', 'r') as f: code = f.read()
code = code.replace("<About navigate={navigate} />\n", "<About navigate={navigate} />}\n")
code = code.replace("<Rules navigate={navigate} />\n", "<Rules navigate={navigate} />}\n")
with open('src/App.jsx', 'w') as f: f.write(code)
