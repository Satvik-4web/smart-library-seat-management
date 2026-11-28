import { chromium } from 'playwright';

async function testAllFloors() {
  const browser = await chromium.launch({
    args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist']
  });

  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();
  await page.goto('http://localhost:5173');
  // Clear any old local storage so store v8 re-inits cleanly
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('libraryos_current_user', 'TIET201');
  });
  await page.goto('http://localhost:5173');
  await page.waitForTimeout(2000);

  // 1. Test Floor 5 (User's specific case)
  console.log('Testing Floor 5...');
  await page.evaluate(() => window.__setActiveFloor && window.__setActiveFloor(5));
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'qa/shots/floor5-fixed-chairs.png' });

  // 2. Test Floor 1
  console.log('Testing Floor 1...');
  await page.evaluate(() => window.__setActiveFloor && window.__setActiveFloor(1));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'qa/shots/floor1-fixed-chairs.png' });

  // 3. Test Floor 2
  console.log('Testing Floor 2...');
  await page.evaluate(() => window.__setActiveFloor && window.__setActiveFloor(2));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'qa/shots/floor2-fixed-chairs.png' });

  console.log('All floor tests finished!');
  await browser.close();
}

testAllFloors();
