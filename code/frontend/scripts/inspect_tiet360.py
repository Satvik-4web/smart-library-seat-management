import urllib.request
import ssl
import re
import os

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

url = 'https://tiet360.in/library/index.htm'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})

with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

with open('qa/tiet360_index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print('Saved qa/tiet360_index.html')

# Find script tags and data
for line in html.splitlines():
    if '<script' in line or 'tdv' in line or 'player' in line or 'data' in line.lower():
        print(line[:120])
