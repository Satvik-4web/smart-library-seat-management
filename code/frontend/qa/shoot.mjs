import { chromium } from 'playwright';
import fs from 'node:fs';

const sizes = [
  { name: 'desktop', width: 1920, height: 1080 },
  { name: 'laptop',  width: 1366, height: 768 },
  { name: 'mobile',  width: 390,  height: 844 },
];
const phase = process.argv[2] || 'x';
fs.mkdirSync('qa/shots', { recursive: true });

const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
for (const s of sizes) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height } });
  const errors = [];
  page.on('console', m => ['error', 'warning'].includes(m.type()) && errors.push(m.text()));
  
  // Go to student dashboard route directly or click through
  await page.goto('http://localhost:5173');
  
  // Wait for React and canvas to mount and render
  await page.waitForTimeout(1000);
  
  // If we're on the home page, click "Student Login" to go to dashboard
  try {
    const idInput = page.locator('input'); // just find any input
    if (await idInput.first().isVisible()) {
      await idInput.first().fill('TIET101');
      await page.getByRole('button', { name: /continue to libraryos/i }).first().click();
      await page.waitForTimeout(1000);
    }
  } catch(e) {}

  await page.waitForTimeout(3800); // let the camera fit settle
  await page.screenshot({ path: `qa/shots/${phase}-${s.name}-default.png` });
  
  console.log(s.name, 'console issues:', errors.length, errors.slice(0, 3));
  await page.close();
}
await browser.close();
