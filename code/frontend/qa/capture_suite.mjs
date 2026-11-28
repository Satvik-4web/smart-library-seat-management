import { chromium } from 'playwright';
import fs from 'node:fs';

const outDir = 'qa/shots';
fs.mkdirSync(outDir, { recursive: true });

async function run() {
  const browser = await chromium.launch({
    args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist']
  });

  // Helper to init page with student session
  async function setupPage(width, height) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    await page.goto('http://localhost:5173');
    await page.evaluate(() => localStorage.setItem('libraryos_current_user', 'TIET101'));
    await page.goto('http://localhost:5173');
    await page.waitForTimeout(3000);
    return { context, page };
  }

  // 1. Desktop Default (1920x1080)
  {
    console.log('Capturing Desktop Default...');
    const { context, page } = await setupPage(1920, 1080);
    await page.screenshot({ path: `${outDir}/suite-desktop.png` });
    await context.close();
  }

  // 2. Desktop with Seat F2-001 Selected (North Window Bay)
  {
    console.log('Capturing Desktop Seat Selected...');
    const { context, page } = await setupPage(1920, 1080);
    await page.evaluate(() => window.__selectSeat && window.__selectSeat('F2-001'));
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `${outDir}/suite-seat-selected.png` });
    await context.close();
  }

  // 3. Laptop View (1366x768)
  {
    console.log('Capturing Laptop View...');
    const { context, page } = await setupPage(1366, 768);
    await page.screenshot({ path: `${outDir}/suite-laptop.png` });
    await context.close();
  }

  // 4. Mobile View (390x844)
  {
    console.log('Capturing Mobile View...');
    const { context, page } = await setupPage(390, 844);
    await page.screenshot({ path: `${outDir}/suite-mobile.png` });
    await context.close();
  }

  // 5. 2D Blueprint View
  {
    console.log('Capturing 2D Plan View...');
    const { context, page } = await setupPage(1920, 1080);
    await page.evaluate(() => window.__setView && window.__setView('2d'));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${outDir}/suite-2d-plan.png` });
    await context.close();
  }

  // 6. Roster / List View
  {
    console.log('Capturing Roster View...');
    const { context, page } = await setupPage(1920, 1080);
    await page.evaluate(() => window.__setView && window.__setView('list'));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${outDir}/suite-roster.png` });
    await context.close();
  }

  await browser.close();
  console.log('ALL SUITE SCREENSHOTS CAPTURED SUCCESSFULLY!');
}

run().catch(console.error);
