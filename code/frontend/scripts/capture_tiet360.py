from playwright.sync_api import sync_playwright
import time

print('Launching Playwright to capture Thapar Nava Nalanda 360 tour...')
with sync_playwright() as p:
    browser = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
    page = browser.new_page(viewport={'width': 1600, 'height': 900})
    
    page.goto('https://tiet360.in/library/index.htm', timeout=60000)
    print('Page loaded, waiting for 3DVista viewer to render...')
    time.sleep(8)
    
    page.screenshot(path='D:/sih/SE project/code/frontend/qa/shots/tiet360_view1.png')
    print('Captured tiet360_view1.png')
    
    # Try dragging / rotating to capture another angle
    page.mouse.move(800, 450)
    page.mouse.down()
    page.mouse.move(400, 450, steps=20)
    page.mouse.up()
    time.sleep(3)
    
    page.screenshot(path='D:/sih/SE project/code/frontend/qa/shots/tiet360_view2.png')
    print('Captured tiet360_view2.png')

    # Try dragging / rotating up/down
    page.mouse.move(800, 450)
    page.mouse.down()
    page.mouse.move(800, 250, steps=20)
    page.mouse.up()
    time.sleep(3)
    
    page.screenshot(path='D:/sih/SE project/code/frontend/qa/shots/tiet360_view3.png')
    print('Captured tiet360_view3.png')

    # Click on floor buttons if available (GFLOOR, 1FLOOR, 3FLOOR)
    try:
        fBtn = page.locator('text=1FLOOR').first
        if fBtn.is_visible():
            fBtn.click()
            time.sleep(6)
            page.screenshot(path='D:/sih/SE project/code/frontend/qa/shots/tiet360_floor1.png')
            print('Captured tiet360_floor1.png')
    except Exception as e:
        print('Floor button click note:', e)

    browser.close()
print('Done capturing tiet360 reference screenshots!')
