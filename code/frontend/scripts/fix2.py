with open('qa/shoot.mjs', 'r') as f: code = f.read()
code = code.replace(".fill('101')", ".fill('TIET101')")
with open('qa/shoot.mjs', 'w') as f: f.write(code)
