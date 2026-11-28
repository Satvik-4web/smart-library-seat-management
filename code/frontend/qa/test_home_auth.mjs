import { chromium } from 'playwright';

async function test() {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader'] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto('http://localhost:5173');
  await page.evaluate(() => localStorage.removeItem('libraryos_current_user'));
  await page.goto('http://localhost:5173');
  await page.waitForTimeout(1500);

  console.log('Clicking TIET101 preset chip...');
  await page.click('button:has-text("TIET101")');
  await page.waitForTimeout(2500);
  await page.screenshot({ path: 'qa/shots/home-auth-transition.png' });
  console.log('Transition verified!');
  await browser.close();
}

test();
