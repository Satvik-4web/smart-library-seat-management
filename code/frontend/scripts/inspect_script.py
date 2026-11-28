import urllib.request
import ssl
import re

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

url = 'https://tiet360.in/library/script.js?v=1687386464572'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})

with urllib.request.urlopen(req, context=ctx, timeout=15) as resp:
    js_content = resp.read().decode('utf-8', errors='ignore')

print('script.js length:', len(js_content))

# Look for room names, panorama names, floor names, media URLs
panoramas = re.findall(r'\"name\"\s*:\s*\"([^\"]+)\"', js_content)
print('Found panorama / node names:', set(panoramas))

# Find media images
images = re.findall(r'[\w\/\.\-\_]+\.(?:jpg|png)', js_content)
print('Found sample images:', set(images[:30]))

with open('qa/tiet360_script_sample.txt', 'w', encoding='utf-8') as f:
    f.write(js_content[:15000])
