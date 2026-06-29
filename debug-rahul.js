const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/', { waitUntil: 'domcontentloaded' });
  console.log('title:', await page.title());
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('learning');
  await page.locator('input[value="user"]').check();
  const modal = page.getByRole('button', { name: /okay/i }).first();
  console.log('modal visible', await modal.isVisible().catch(() => false));
  if (await modal.isVisible().catch(() => false)) {
    await modal.click();
  }
  await page.locator('#terms').check();
  await page.locator('#signInBtn').click();
  await page.waitForTimeout(5000);
  console.log('url after click:', page.url());
  console.log('body text:', (await page.locator('body').textContent()).slice(0, 5000));
  await page.screenshot({ path: 'rahul-after-login.png', fullPage: true });
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
