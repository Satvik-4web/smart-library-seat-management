import urllib.request
import ssl
import re

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

url = 'https://tiet360.in/library/script_general.js?v=1687386464572'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})

print('Downloading script_general.js...')
with urllib.request.urlopen(req, context=ctx, timeout=30) as resp:
    data = resp.read().decode('utf-8', errors='ignore')

print('Length of script_general.js:', len(data))

# Extract all readable strings / labels / titles
titles = re.findall(r'\"(?:title|text|name|description|label)\"\s*:\s*\"([^\"]+)\"', data)
print('\nUnique Titles / Labels in tour (first 50):')
for t in list(set(titles))[:50]:
    if len(t) > 2 and not t.startswith('http'):
        print(' -', t)

# Extract any floor references or room names
floors = re.findall(r'(?:Floor|Level|Reading|Stack|Atrium|Lobby|Entry|Circulation|Librarian|Study|Reference|Wing)[^\"]*', data, re.I)
print('\nFloor / Area references found:')
for f in set(floors[:40]):
    print(' *', f)
