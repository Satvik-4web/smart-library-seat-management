import re
with open('qa/shoot.mjs', 'r') as f: code = f.read()
code = re.sub(r"try \{[\s\S]*?catch \(e\) \{\n    // maybe we are already on the dashboard\n  \}", """try {
    const idInput = page.locator('input'); // just find any input
    if (await idInput.first().isVisible()) {
      await idInput.first().fill('101');
      await page.getByRole('button', { name: /continue to libraryos/i }).first().click();
      await page.waitForTimeout(1000);
    }
  } catch(e) {}""", code)
with open('qa/shoot.mjs', 'w') as f: f.write(code)
